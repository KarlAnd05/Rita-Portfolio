import { useEffect, useRef } from 'react';

const LIFE = 700; // ms before a stroke has dried up
const WIDTH = 14; // px, right behind the brush tip

type Point = { x: number; y: number; t: number; color: string };

/** Fading paint stroke that follows the brush cursor (mouse and pen only). */
export function PaintTrail({ color }: { color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef(color);

  useEffect(() => {
    colorRef.current = color;
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let points: Point[] = [];
    let frame = 0;

    const resize = () => {
      canvas.width = canvas.clientWidth * devicePixelRatio;
      canvas.height = canvas.clientHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      ctx.lineCap = 'round';
    };

    const draw = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.t < LIFE);
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        // a long gap means the mouse left the window, so don't join the two strokes
        if (b.t - a.t > 100) continue;
        ctx.strokeStyle = b.color;
        ctx.lineWidth = WIDTH * (1 - (now - b.t) / LIFE);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      frame = points.length ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      points.push({ x: e.clientX, y: e.clientY, t: performance.now(), color: colorRef.current });
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="trail" aria-hidden="true" />;
}
