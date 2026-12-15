import { useEffect, useRef } from 'react';

interface Blob {
  /** base position as fraction of viewport */
  bx: number;
  by: number;
  /** wander radius as fraction of viewport */
  rx: number;
  ry: number;
  /** independent drift speeds/phases per blob keep motion organic, never looping */
  sx: number;
  sy: number;
  px: number;
  py: number;
  /** blob radius as fraction of viewport */
  r: number;
  rgb: [number, number, number];
  /** 0..1 how strongly this blob follows the cursor */
  pull: number;
  /** live current position */
  x: number;
  y: number;
}

const PALETTE: [number, number, number][] = [
  [255, 106, 90], // coral
  [255, 176, 76], // amber
  [45, 212, 168], // emerald-teal
  [56, 189, 248], // sky
  [244, 114, 141], // rose
  [34, 211, 190], // turquoise
];

function makeBlobs(): Blob[] {
  return [
    { bx: 0.18, by: 0.25, rx: 0.16, ry: 0.2, sx: 0.11, sy: 0.07, px: 0.0, py: 1.7, r: 0.55, pull: 0.55, x: 0, y: 0 },
    { bx: 0.82, by: 0.2, rx: 0.14, ry: 0.18, sx: 0.09, sy: 0.13, px: 2.1, py: 0.4, r: 0.5, pull: 0.2, x: 0, y: 0 },
    { bx: 0.7, by: 0.85, rx: 0.2, ry: 0.14, sx: 0.07, sy: 0.1, px: 4.2, py: 2.8, r: 0.6, pull: 0.3, x: 0, y: 0 },
    { bx: 0.25, by: 0.8, rx: 0.18, ry: 0.16, sx: 0.12, sy: 0.08, px: 1.2, py: 5.0, r: 0.5, pull: 0.25, x: 0, y: 0 },
    { bx: 0.5, by: 0.5, rx: 0.22, ry: 0.24, sx: 0.06, sy: 0.09, px: 3.3, py: 1.1, r: 0.65, pull: 0.4, x: 0, y: 0 },
    { bx: 0.9, by: 0.6, rx: 0.15, ry: 0.2, sx: 0.1, sy: 0.06, px: 5.6, py: 3.9, r: 0.45, pull: 0.15, x: 0, y: 0 },
  ].map((b, i) => ({ ...b, rgb: PALETTE[i % PALETTE.length] }));
}

/**
 * Living aurora backdrop: large, softly blurred color fields that drift on
 * independent organic paths and lean toward the cursor. Rendered at low
 * resolution and upscaled for a smooth "ink in water" glow.
 */
export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const blobs = makeBlobs();
    const RENDER_SCALE = 0.22; // low-res render, CSS upscales + blurs
    let w = 0;
    let h = 0;
    let raf = 0;
    const mouse = { x: 0.5, y: 0.35, active: false };

    const resize = () => {
      w = Math.max(2, Math.floor(window.innerWidth * RENDER_SCALE));
      h = Math.max(2, Math.floor(window.innerHeight * RENDER_SCALE));
      canvas.width = w;
      canvas.height = h;
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = e.clientY / window.innerHeight;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    const tick = (tms: number) => {
      const t = tms / 1000;

      // slow, endless color drift between the base palette and a shifted one
      const breathe = 0.5 + 0.5 * Math.sin(t * 0.05);

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (const b of blobs) {
        const targetX =
          (b.bx + b.rx * Math.sin(t * b.sx + b.px) * Math.cos(t * 0.031 + b.py)) * w;
        const targetY =
          (b.by + b.ry * Math.cos(t * b.sy + b.py) * Math.sin(t * 0.024 + b.px)) * h;

        if (b.pull > 0 && mouse.active) {
          const mx = mouse.x * w;
          const my = mouse.y * h;
          b.x += (targetX + (mx - targetX) * b.pull * 0.35 - b.x) * 0.02;
          b.y += (targetY + (my - targetY) * b.pull * 0.35 - b.y) * 0.02;
        } else {
          b.x += (targetX - b.x) * 0.02;
          b.y += (targetY - b.y) * 0.02;
        }

        const radius = b.r * Math.min(w, h) * (1 + 0.08 * Math.sin(t * 0.4 + b.px));
        const drift = 30 * breathe;
        const [r, g, bl] = b.rgb;
        const alpha = 0.5;
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, radius + drift);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${bl}, ${alpha})`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${bl}, ${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${bl}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius + drift, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-surface-950">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full scale-110 opacity-70 blur-3xl saturate-150"
      />
      {/* organic film grain for a hand-made feel */}
      <div className="aurora-grain absolute inset-0" />
      {/* readability veils: darker where content sits */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950/70 via-surface-950/30 to-surface-950/80" />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_30%,rgba(6,10,18,0.55)_100%)]" />
    </div>
  );
}
