import { useEffect, useRef } from 'react';

const LIFE = 700; // ms before a stroke has dried up
const WIDTH = 14; // px, right behind the brush tip

/** The brush as an SVG, its bristles dipped in the given paint. Drawn on a 76 x 90 box with the tip at 4,88. */
export const brush = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="52" viewBox="0 0 76 90"><g stroke="#111" stroke-width="3" stroke-linejoin="round"><path fill="#bc935b" d="M73 2C65 4 50 20 33 48L42 55C59 35 73 14 73 2ZM28 55L23 65L29 70L37 61Z"/><path fill="#fff" d="M33 48L28 55L37 61L42 55Z"/><path fill="${color}" d="M23 65C12 63 8 70 7 78L4 88C16 89 32 87 30 75L29 70Z"/></g></svg>`,
  )}`;

type Point = { x: number; y: number; t: number; color: string };

/** Fading paint stroke that follows the brush. Phones have no cursor, so there the brush is drawn at the finger too. */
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
    let touching = false;
    const img = new Image();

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
      // a white edge first, so paint still shows on a box of its own colour
      for (const edge of [4, 0]) {
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1];
          const b = points[i];
          // a long gap means the mouse left the window, so don't join the two strokes
          if (b.t - a.t > 100) continue;
          const life = 1 - (now - b.t) / LIFE;
          ctx.strokeStyle = edge ? '#fff' : b.color;
          ctx.lineWidth = (WIDTH + edge) * life;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      const tip = points[points.length - 1];
      if (touching && tip) ctx.drawImage(img, tip.x - 2.3, tip.y - 51, 44, 52);
      frame = points.length ? requestAnimationFrame(draw) : 0;
    };

    const add = ({ clientX: x, clientY: y }: { clientX: number; clientY: number }) => {
      points.push({ x, y, t: performance.now(), color: colorRef.current });
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      touching = false;
      add(e);
    };
    // touch events, because pointer events stop as soon as the finger starts scrolling
    const onTouch = (e: TouchEvent) => {
      touching = true;
      const src = brush(colorRef.current);
      if (img.src !== src) img.src = src;
      add(e.touches[0]);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onTouch);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="trail" aria-hidden="true" />;
}
