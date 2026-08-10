import React, { useEffect, useRef } from 'react';
import { ConditionType } from '../types';

interface DynamicBackgroundProps {
  condition: ConditionType;
  isDay: boolean;
  theme: 'dark' | 'light' | 'auto';
}

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({
  condition,
  isDay,
  theme,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle state arrays
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      pulseSpeed?: number;
      angle?: number;
    }

    const particles: Particle[] = [];
    const count = condition === 'rain' ? 80 : condition === 'snow' ? 60 : 40;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size:
          condition === 'snow'
            ? Math.random() * 3.5 + 1.5
            : condition === 'rain'
            ? Math.random() * 2 + 1
            : Math.random() * 3 + 1,
        speedX:
          condition === 'snow'
            ? Math.sin(i) * 0.5
            : condition === 'rain'
            ? (Math.random() - 0.5) * 0.5
            : (Math.random() - 0.5) * 0.4,
        speedY:
          condition === 'snow'
            ? Math.random() * 1.2 + 0.5
            : condition === 'rain'
            ? Math.random() * 12 + 10
            : (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.7 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        angle: Math.random() * Math.PI * 2,
      });
    }

    let lightningTimer = 0;
    let lightningFlash = false;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render condition-specific particle dynamics
      if (condition === 'rain' || condition === 'thunderstorm') {
        ctx.strokeStyle = condition === 'thunderstorm' ? 'rgba(180, 210, 255, 0.6)' : 'rgba(120, 190, 255, 0.5)';
        ctx.lineWidth = 1.2;

        particles.forEach((p) => {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.speedX * 2, p.y + p.size * 8);
          ctx.stroke();

          p.y += p.speedY;
          p.x += p.speedX;

          if (p.y > height) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        });

        // Thunderstorm lightning effect
        if (condition === 'thunderstorm') {
          lightningTimer++;
          if (lightningTimer > 180 && Math.random() > 0.95) {
            lightningFlash = true;
            lightningTimer = 0;
            setTimeout(() => {
              lightningFlash = false;
            }, 120);
          }

          if (lightningFlash) {
            ctx.fillStyle = 'rgba(230, 240, 255, 0.25)';
            ctx.fillRect(0, 0, width, height);
          }
        }
      } else if (condition === 'snow') {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          p.y += p.speedY;
          p.x += Math.sin(p.y * 0.02) * 0.8;

          if (p.y > height) {
            p.y = -10;
            p.x = Math.random() * width;
          }
        });
      } else if (!isDay) {
        // Night stars & celestial glow
        particles.forEach((p) => {
          p.angle = (p.angle || 0) + (p.pulseSpeed || 0.01);
          const currentOpacity = 0.2 + (Math.sin(p.angle) + 1) * 0.35;

          ctx.fillStyle = `rgba(220, 235, 255, ${currentOpacity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        // Clear Day ambient floating warm light particles
        particles.forEach((p) => {
          p.x += p.speedX;
          p.y += p.speedY;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.fillStyle = `rgba(255, 220, 160, ${p.opacity * 0.4})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [condition, isDay]);

  // Compute futuristic background gradient overlay
  const getGradientClass = () => {
    if (!isDay) {
      if (condition === 'thunderstorm') return 'bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900';
      if (condition === 'rain') return 'bg-gradient-to-b from-gray-950 via-blue-950 to-slate-900';
      return 'bg-gradient-to-b from-slate-950 via-sky-950 to-indigo-950';
    }

    // Daytime gradients
    switch (condition) {
      case 'clear':
        return 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950';
      case 'cloudy':
        return 'bg-gradient-to-br from-slate-400 via-sky-600 to-slate-700 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950';
      case 'rain':
        return 'bg-gradient-to-br from-slate-600 via-blue-800 to-indigo-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900';
      case 'thunderstorm':
        return 'bg-gradient-to-br from-slate-900 via-purple-950 to-slate-950 dark:from-slate-950 dark:via-purple-950 dark:to-black';
      case 'snow':
        return 'bg-gradient-to-br from-sky-200 via-blue-300 to-slate-400 dark:from-slate-900 dark:via-sky-950 dark:to-slate-950';
      case 'fog':
        return 'bg-gradient-to-br from-slate-300 via-sky-300 to-slate-500 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900';
      default:
        return 'bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950';
    }
  };

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 transition-colors duration-1000 ${getGradientClass()}`}>
      {/* Sun glow effect for clear day */}
      {isDay && condition === 'clear' && (
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-amber-300/30 blur-[120px] animate-pulse" />
      )}

      {/* Moon glow effect for night */}
      {!isDay && (
        <div className="absolute top-10 right-16 w-32 h-32 rounded-full bg-cyan-200/10 blur-[60px]" />
      )}

      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
