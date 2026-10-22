import React, { useEffect, useRef } from 'react';

interface SparkleCursorProps {
  enabled?: boolean;
}

export const SparkleNetworkCursor: React.FC<SparkleCursorProps> = ({ enabled = true }) => {
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const bg = bgCanvasRef.current;
    const cu = cursorCanvasRef.current;
    if (!bg || !cu) return;

    const b = bg.getContext('2d');
    const c = cu.getContext('2d');
    if (!b || !c) return;

    const touch = window.matchMedia('(hover: none)').matches;
    const LINK = 120;
    const MOUSE_LINK = 180;
    // Cyber blue, electric teal, and vivid violet hues
    const HUES = [195, 225, 270, 325];

    let W = window.innerWidth;
    let H = window.innerHeight;
    let dpr = window.devicePixelRatio || 1;
    let mx = W / 2;
    let my = H / 2;
    let isMouseOnScreen = false;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      h: number;
    }

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      s: number;
      h: number;
    }

    let parts: Particle[] = [];
    let sparks: Spark[] = [];
    let animId: number;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      W = window.innerWidth;
      H = window.innerHeight;

      [bg, cu].forEach((cv) => {
        cv.width = W * dpr;
        cv.height = H * dpr;
        const ctx = cv.getContext('2d');
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      });

      parts = Array.from({ length: Math.min(110, Math.floor((W * H) / 14000)) }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: 1.6 + Math.random() * 2.2,
        h: HUES[Math.floor(Math.random() * HUES.length)]
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const star = (vx: number, vy: number): Spark => ({
      x: mx,
      y: my,
      vx,
      vy,
      life: 1,
      s: 9 + Math.random() * 14,
      h: [45, 195, 225, 280, 325][Math.floor(Math.random() * 5)]
    });

    const onMouseMove = (e: MouseEvent) => {
      isMouseOnScreen = true;
      mx = e.clientX;
      my = e.clientY;
      for (let i = 0; i < 2; i++) {
        sparks.push(star((Math.random() - 0.5) * 2, Math.random() * 2 + 0.4));
      }
    };

    const onMouseDown = () => {
      isMouseOnScreen = true;
      // Burst 18 sparkling stars on click
      for (let i = 0; i < 18; i++) {
        sparks.push(star((Math.random() - 0.5) * 7.5, (Math.random() - 0.5) * 7.5));
      }
      // Physics pulse repelling nearby network nodes
      parts.forEach((p) => {
        const dx = p.x - mx;
        const dy = p.y - my;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 260) {
          p.vx += (dx / d) * 3.2;
          p.vy += (dy / d) * 3.2;
        }
      });
    };

    const onMouseLeave = () => {
      isMouseOnScreen = false;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseleave', onMouseLeave);

    const drawBackground = () => {
      b.clearRect(0, 0, W, H);

      // Update particle positions
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.995;
        p.vy *= 0.995;
        if (Math.abs(p.vx) < 0.15) p.vx += (Math.random() - 0.5) * 0.03;
        if (Math.abs(p.vy) < 0.15) p.vy += (Math.random() - 0.5) * 0.03;

        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        if (!touch && isMouseOnScreen) {
          const dx = mx - p.x;
          const dy = my - p.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_LINK && d > 40) {
            p.vx += (dx / d) * 0.035;
            p.vy += (dy / d) * 0.035;
          }
        }
      }

      // Draw inter-particle constellation lines
      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i];
          const q = parts[j];
          const d = Math.hypot(a.x - q.x, a.y - q.y);
          if (d < LINK) {
            b.strokeStyle = `hsla(${a.h}, 85%, 48%, ${(1 - d / LINK) * 0.28})`;
            b.lineWidth = 1;
            b.beginPath();
            b.moveTo(a.x, a.y);
            b.lineTo(q.x, q.y);
            b.stroke();
          }
        }
      }

      // Draw mouse-to-particle network links
      if (!touch && isMouseOnScreen) {
        for (const p of parts) {
          const d = Math.hypot(mx - p.x, my - p.y);
          if (d < MOUSE_LINK) {
            b.strokeStyle = `hsla(${p.h}, 90%, 50%, ${(1 - d / MOUSE_LINK) * 0.75})`;
            b.lineWidth = 1.4;
            b.beginPath();
            b.moveTo(mx, my);
            b.lineTo(p.x, p.y);
            b.stroke();
          }
        }
      }

      // Draw particle nodes
      for (const p of parts) {
        b.fillStyle = `hsl(${p.h}, 85%, 52%)`;
        b.shadowColor = `hsl(${p.h}, 90%, 55%)`;
        b.shadowBlur = 8;
        b.beginPath();
        b.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        b.fill();
      }
      b.shadowBlur = 0;
    };

    const drawSparkle = () => {
      c.clearRect(0, 0, W, H);
      c.textAlign = 'center';
      c.textBaseline = 'middle';

      // Draw flying sparkles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05;
        s.life -= 0.022;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        c.globalAlpha = Math.max(0, s.life);
        c.fillStyle = `hsl(${s.h}, 95%, 52%)`;
        c.shadowColor = c.fillStyle;
        c.shadowBlur = 8;
        c.font = `${Math.max(4, s.s * s.life)}px Georgia, serif`;
        c.fillText('✦', s.x, s.y);
      }

      // Draw glowing mouse cursor head
      if (isMouseOnScreen) {
        c.globalAlpha = 0.95;
        c.fillStyle = '#2563eb';
        c.shadowColor = '#3b82f6';
        c.shadowBlur = 12;
        c.beginPath();
        c.arc(mx, my, 4, 0, Math.PI * 2);
        c.fill();

        // Inner specular white bead
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.arc(mx, my, 2, 0, Math.PI * 2);
        c.fill();
      }
      c.shadowBlur = 0;
      c.globalAlpha = 1;
    };

    const loop = () => {
      drawBackground();
      if (!touch) drawSparkle();
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseleave', onMouseLeave);
      b.clearRect(0, 0, W, H);
      c.clearRect(0, 0, W, H);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Background Interactive Constellation Network */}
      <canvas
        ref={bgCanvasRef}
        id="bg-network-canvas"
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ pointerEvents: 'none' }}
      />
      {/* Foreground Sparkling Cursor Stars */}
      <canvas
        ref={cursorCanvasRef}
        id="cursor-sparkle-canvas"
        className="fixed inset-0 w-full h-full pointer-events-none z-[9999]"
        style={{ pointerEvents: 'none' }}
      />
    </>
  );
};
