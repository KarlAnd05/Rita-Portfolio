import type { MouseEvent } from 'react';

import { pageById, paints, sectionId } from './data';

const SPOT = 'M-1-14C6-16 9-10 13-7C17-2 12 4 11 8C7 15-1 13-7 13C-14 12-14 5-13 0C-15-7-9-13-1-14Z';

/** A flat spot of paint, about 28 units wide, centred on 0,0. Its drops splash out when `.blob` is current. */
export function Blob({ color }: { color: string }) {
  return (
    <g className="blob__body" fill={color}>
      <g className="blob__drops">
        <circle cx="-18" cy="-8" r="2.6" />
        <circle cx="-9" cy="-19" r="1.8" />
        <circle cx="13" cy="-16" r="2.8" />
        <circle cx="20" cy="2" r="1.9" />
        <circle cx="12" cy="17" r="2.4" />
        <circle cx="-13" cy="16" r="2" />
      </g>
      <path d={SPOT} transform="translate(0.8 1.8)" />
      <path d={SPOT} transform="translate(0.8 1.8)" fill="#000" opacity="0.2" />
      <path d={SPOT} stroke="#000" strokeOpacity="0.16" strokeWidth="0.8" />
      <path d="M-8.5-1.5C-8.5-5.5-6-8.5-2-9.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
    </g>
  );
}

type Props = {
  current: number;
  onHover: (page: number | null) => void;
  onPick: (page: number) => void;
};

/** The paint board: each blob jumps to a page, and the current page's paint grows and splashes. */
export function PaintPalette({ current, onHover, onPick }: Props) {
  return (
    <svg
      className="palette"
      viewBox="0 0 268 224"
      role="group"
      aria-label="Paint board: each colour opens a page"
      onMouseLeave={() => onHover(null)}
    >
      <path
        fillRule="evenodd"
        d="M130 6C203 4 260 46 262 104C263 141 243 152 222 150C201 149 194 160 197 178C200 203 172 218 130 217C58 215 7 168 7 111C7 52 60 8 130 6ZM172 134C160 134 151 142 151 152C151 162 160 170 170 170C181 170 188 161 188 151C188 141 182 134 172 134Z"
        fill="#D7B58F"
        stroke="#664219"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {paints.map((p) => {
        const page = pageById(p.page);
        return (
          <a
            key={p.page}
            className="blob"
            href={`#${sectionId(p.page)}`}
            aria-label={`${page.title}, page ${page.num}`}
            aria-current={p.page === current ? 'true' : undefined}
            onMouseEnter={() => onHover(p.page)}
            onFocus={() => onHover(p.page)}
            onBlur={() => onHover(null)}
            onClick={(e: MouseEvent) => {
              e.preventDefault();
              onPick(p.page);
            }}
          >
            <title>{page.title}</title>
            <g transform={`translate(${p.x} ${p.y})`}>
              <circle r="20" fill="transparent" />
              <Blob color={page.color} />
            </g>
          </a>
        );
      })}
    </svg>
  );
}
