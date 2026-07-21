import React, { useEffect, useRef } from 'react';

/**
 * The "Ingestion" Effect — data particles drifting from the screen edges
 * toward the central neural spine, signifying the unification of disparate tools.
 */
export default function DataParticles({ density = 28 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let particles = [];
    let w, h, dpr;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const seed = () => {
      particles = [];
      const count = Math.round(density * (w / 1400));
      for (let i = 0; i < count; i++) {
        particles.push(spawn());
      }
    };

    const spawn = () => {
      const edge = Math.floor(Math.random() * 4);
      const cx = w / 2;
      const cy = h / 2;
      let x, y;
      if (edge === 0) { x = Math.random() * w; y = -20; }
      else if (edge === 1) { x = w + 20; y = Math.random() * h; }
      else if (edge === 2) { x = Math.random() * w; y = h + 20; }
      else { x = -20; y = Math.random() * h; }
      const speed = 0.25 + Math.random() * 0.5;
      const dx = cx - x;
      const dy = cy - y;
      const dist = Math.max(1, Math.hypot(dx, dy));
      return {
        x, y,
        vx: (dx / dist) * speed,
        vy: (dy / dist) * speed,
        r: 0.6 + Math.random() * 1.6,
        life: 0,
        maxLife: 200 + Math.random() * 220,
        amber: Math.random() > 0.55,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        const toCenter = Math.hypot(cx - p.x, cy - p.y);
        const fadeIn = Math.min(1, p.life / 30);
        const fadeOut = Math.min(1, toCenter / 60);
        const alpha = Math.max(0, Math.min(1, fadeIn) * Math.min(1, fadeOut) * 0.7);
        if (p.amber) {
          ctx.fillStyle = `rgba(255, 184, 0, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha * 0.5})`;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // recycle
      particles = particles.filter((p) => p.life < p.maxLife && Math.hypot(cx - p.x, cy - p.y) > 6);
      while (particles.length < density) particles.push(spawn());
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}