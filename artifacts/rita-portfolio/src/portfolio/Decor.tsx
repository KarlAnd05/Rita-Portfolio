import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Three overlapping paint dots — the site's logo mark. */
export function PaintDots({ size = 30, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true" {...rest}>
      <circle cx="10" cy="11" r="7" fill="#D41F26" />
      <circle cx="20" cy="10" r="6" fill="#FEC20F" />
      <circle cx="15" cy="20" r="7" fill="#3F4DA1" />
    </svg>
  );
}

/** Hand-drawn underline used under nav links. */
export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="44" height="6" viewBox="0 0 44 6" aria-hidden="true" {...props}>
      <path
        d="M1 4c6-3 10 1 15-1s9-2 14 0 9 1 13-1"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StickFigure(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="22" height="40" viewBox="0 0 22 40" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="11" cy="6" r="5" />
        <path d="M11 11v16M4 17l7 4 7-4M11 27l-6 11M11 27l6 11" />
      </g>
    </svg>
  );
}
