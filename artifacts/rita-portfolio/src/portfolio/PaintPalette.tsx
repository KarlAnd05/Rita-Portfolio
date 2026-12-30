import type { MouseEvent } from 'react';

import { pageById, paints, sectionId } from './data';

/** Lighting that makes flat shapes look like wet paint. Rendered once, used by every Blob. */
export function PaintFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="wet-paint" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="height" />
        <feDiffuseLighting in="height" surfaceScale="1.7" diffuseConstant="1.2" lightingColor="#fff" result="shade">
          <feDistantLight azimuth="235" elevation="55" />
        </feDiffuseLighting>
        <feComposite in="shade" in2="SourceGraphic" operator="arithmetic" k1="1" result="body" />
        <feSpecularLighting in="height" surfaceScale="3" specularConstant="0.8" specularExponent="38" lightingColor="#fff" result="gloss">
          <feDistantLight azimuth="235" elevation="52" />
        </feSpecularLighting>
        <feComposite in="gloss" in2="SourceAlpha" operator="in" result="gloss" />
        <feMerge>
          <feMergeNode in="body" />
          <feMergeNode in="gloss" />
        </feMerge>
      </filter>
    </svg>
  );
}

/** A squeezed-out dollop of paint, about 32 units wide, centred on 0,0. */
export function Blob({ color }: { color: string }) {
  return (
    <g className="blob__body" fill={color}>
      <path filter="url(#wet-paint)" d="M-3-15C2-17 5-13 9-12C15-10 16-5 15 0C18 5 14 11 9 12C6 17-1 16-5 14C-11 15-15 10-14 4C-18-1-15-8-10-10C-9-13-6-14-3-15Z" />
      <path filter="url(#wet-paint)" d="M-7 4C-10-3-5-10 3-9C6-9 8-11 7-14C13-12 13-3 9 2C5 8-4 10-7 4Z" />
    </g>
  );
}

type Props = {
  current: number;
  onHover: (page: number | null) => void;
  onPick: (page: number) => void;
};

/** The paint board: each blob jumps to a page, and the current page's paint gets smudged. */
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
        // smear towards the middle of the board
        const angle = (Math.atan2(108 - p.y, 126 - p.x) * 180) / Math.PI;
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
              <g transform={`rotate(${angle})`}>
                <path
                  className="blob__smear"
                  filter="url(#wet-paint)"
                  fill={page.color}
                  d="M-4-13C12-16 30-14 52-10C45-8 42-7 40-5C50-5 58-3 64 0C54 1 46 1 43 3C50 4 54 6 57 9C40 9 16 15-4 13Z"
                />
              </g>
              <Blob color={page.color} />
            </g>
          </a>
        );
      })}
    </svg>
  );
}
