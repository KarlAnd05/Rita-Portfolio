import { inkOf, pages } from './data';

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Pops confetti up from both bottom corners, in the site's paints. Each piece removes itself. */
export function popConfetti() {
  for (let i = 0; i < 120; i++) {
    const fromLeft = i % 2 === 0;
    const bit = document.createElement('i');
    bit.className = 'bit';
    bit.setAttribute('aria-hidden', 'true');
    bit.style.left = fromLeft ? '0' : '100%';
    bit.style.background = inkOf(pages[Math.floor(Math.random() * pages.length)]);
    document.body.append(bit);

    const x = (fromLeft ? 1 : -1) * between(0.02, 0.6) * innerWidth;
    const y = -between(0.35, 0.95) * innerHeight;
    const spin = between(-540, 540);
    bit.animate(
      [
        { transform: 'translate(0, 0)', easing: 'cubic-bezier(0.1, 0.7, 0.4, 1)' },
        { transform: `translate(${x}px, ${y}px) rotate(${spin}deg)`, offset: 0.35, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
        { transform: `translate(${x * 1.2}px, 40px) rotate(${spin * 2.5}deg)` },
      ],
      { duration: between(2200, 3600) },
    ).onfinish = () => bit.remove();
  }
}
