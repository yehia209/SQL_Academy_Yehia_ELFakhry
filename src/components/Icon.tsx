/**
 * ═══════════════════════════════════════════
 * Yehia Khalaf SQL Academy — Icon set
 * Single-stroke line icons on a 24px grid.
 * © 2026 Yehia Khalaf. All Rights Reserved.
 * ═══════════════════════════════════════════
 */

import type { ReactElement, SVGProps } from 'react';

export type IconName =
  | 'home' | 'book' | 'bookOpen' | 'flask' | 'target' | 'trophy' | 'user'
  | 'menu' | 'close' | 'globe' | 'zap' | 'award' | 'flame' | 'arrowRight'
  | 'arrowLeft' | 'check' | 'chevronDown' | 'play' | 'send' | 'bulb' | 'eye'
  | 'table' | 'database' | 'code' | 'keyboard' | 'layers' | 'sparkles'
  | 'refresh' | 'clock' | 'lock' | 'search' | 'filter' | 'terminal' | 'chart'
  | 'star' | 'cap' | 'external' | 'dot';

const PATHS: Record<IconName, ReactElement> = {
  home: (
    <>
      <path d="M3 10.6 12 3.4l9 7.2" />
      <path d="M5.4 9.6V20a.9.9 0 0 0 .9.9h11.4a.9.9 0 0 0 .9-.9V9.6" />
    </>
  ),
  book: (
    <>
      <path d="M4.2 5.4A2.4 2.4 0 0 1 6.6 3H20v18H6.6a2.4 2.4 0 0 1-2.4-2.4z" />
      <path d="M4.2 17.4h15.8" />
    </>
  ),
  bookOpen: (
    <>
      <path d="M12 6.6C10.4 5.1 8 4 4.2 4v14c3.8 0 6.2 1.1 7.8 2.6 1.6-1.5 4-2.6 7.8-2.6V4c-3.8 0-6.2 1.1-7.8 2.6z" />
      <path d="M12 6.6v14" />
    </>
  ),
  flask: (
    <>
      <path d="M9.4 3h5.2" />
      <path d="M10.2 3v5.6L5.6 17a2.4 2.4 0 0 0 2.1 3.6h8.6a2.4 2.4 0 0 0 2.1-3.6L13.8 8.6V3" />
      <path d="M7.6 14.6h8.8" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.1" />
    </>
  ),
  trophy: (
    <>
      <path d="M8.2 4h7.6v4.8a3.8 3.8 0 0 1-7.6 0z" />
      <path d="M8.2 5.2H5.4v1.6a3 3 0 0 0 3 3" />
      <path d="M15.8 5.2h2.8v1.6a3 3 0 0 1-3 3" />
      <path d="M12 12.6v3.6" />
      <path d="M8.6 20.2h6.8" />
      <path d="M12 16.2v4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.2" r="3.6" />
      <path d="M4.8 20.2a7.2 7.2 0 0 1 14.4 0" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="M6.2 6.2l11.6 11.6" />
      <path d="M17.8 6.2 6.2 17.8" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M3.4 12h17.2" />
      <path d="M12 3.4c2.4 2.4 2.4 14.8 0 17.2" />
      <path d="M12 3.4c-2.4 2.4-2.4 14.8 0 17.2" />
    </>
  ),
  zap: <path d="M13.4 2.6 4.8 13.8h6.1l-.9 7.6 8.6-11.2h-6.1z" />,
  award: (
    <>
      <circle cx="12" cy="9.2" r="5.4" />
      <path d="M8.7 13.6 7.2 20.8l4.8-2.4 4.8 2.4-1.5-7.2" />
    </>
  ),
  flame: (
    <path d="M12 3.2c3.4 3.4 5.4 5.9 5.4 8.8a5.4 5.4 0 0 1-10.8 0c0-1.9.9-3.4 2.4-4.9.5 1.5 1.5 2 2.4 2 .5-1.9-.4-3.9-1.4-5.9z" />
  ),
  arrowRight: (
    <>
      <path d="M4.6 12h14.8" />
      <path d="M13.2 5.8 19.4 12l-6.2 6.2" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M19.4 12H4.6" />
      <path d="M10.8 5.8 4.6 12l6.2 6.2" />
    </>
  ),
  check: <path d="M4.8 12.6 9.6 17.4 19.2 6.6" />,
  chevronDown: <path d="M6.4 9.4 12 15l5.6-5.6" />,
  play: <path d="M8.2 5.4v13.2L19 12z" />,
  send: (
    <>
      <path d="M20.6 3.4 10.4 13.6" />
      <path d="M20.6 3.4 14.2 20.6l-3.8-7-7-3.8z" />
    </>
  ),
  bulb: (
    <>
      <path d="M9.4 18h5.2" />
      <path d="M10.2 20.6h3.6" />
      <path d="M12 3.4a5.8 5.8 0 0 0-3.4 10.5c.6.4.9 1 .9 1.7v.4h5v-.4c0-.7.3-1.3.9-1.7A5.8 5.8 0 0 0 12 3.4z" />
    </>
  ),
  eye: (
    <>
      <path d="M2.6 12S6.2 5.8 12 5.8 21.4 12 21.4 12 17.8 18.2 12 18.2 2.6 12 2.6 12z" />
      <circle cx="12" cy="12" r="2.9" />
    </>
  ),
  table: (
    <>
      <rect x="3.4" y="4.6" width="17.2" height="14.8" rx="2" />
      <path d="M3.4 9.8h17.2" />
      <path d="M9.4 9.8v9.6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7.8" ry="2.9" />
      <path d="M4.2 6v12c0 1.6 3.5 2.9 7.8 2.9s7.8-1.3 7.8-2.9V6" />
      <path d="M4.2 12c0 1.6 3.5 2.9 7.8 2.9s7.8-1.3 7.8-2.9" />
    </>
  ),
  code: (
    <>
      <path d="M8.6 7.2 4 12l4.6 4.8" />
      <path d="M15.4 7.2 20 12l-4.6 4.8" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2.6" y="6.4" width="18.8" height="11.2" rx="2" />
      <path d="M7 10.4h.02M11 10.4h.02M15 10.4h.02M8.4 14h7.2" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.2 3.4 8 12 12.8 20.6 8z" />
      <path d="M3.4 13 12 17.8 20.6 13" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11.4 3.4l1.7 4 4 1.7-4 1.7-1.7 4-1.7-4-4-1.7 4-1.7z" />
      <path d="M17.8 14.4l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11.4A8 8 0 1 0 17.6 17" />
      <path d="M20 4.8v6.4h-6.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.2v5.2l3.6 2.1" />
    </>
  ),
  lock: (
    <>
      <rect x="4.4" y="10.2" width="15.2" height="10.4" rx="2" />
      <path d="M8.2 10.2V7.4a3.8 3.8 0 0 1 7.6 0v2.8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.4" />
      <path d="M15.8 15.8 20.6 20.6" />
    </>
  ),
  filter: (
    <>
      <path d="M3.4 6.4h17.2" />
      <path d="M6.4 12h11.2" />
      <path d="M10 17.6h4" />
    </>
  ),
  terminal: (
    <>
      <path d="M6.4 8.4 10.6 12l-4.2 3.6" />
      <path d="M12.8 15.8h5" />
    </>
  ),
  chart: (
    <>
      <path d="M3.4 20.4h17.2" />
      <path d="M6.8 20.4v-6.2" />
      <path d="M12 20.4V7.4" />
      <path d="M17.2 20.4v-9.4" />
    </>
  ),
  star: <path d="M12 3.4l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.8l6-.9z" />,
  cap: (
    <>
      <path d="M2.6 9 12 4.4 21.4 9 12 13.6z" />
      <path d="M6.4 11v4.8c0 1.6 2.5 2.9 5.6 2.9s5.6-1.3 5.6-2.9V11" />
    </>
  ),
  external: (
    <>
      <path d="M13.6 4.4h6v6" />
      <path d="M19.6 4.4 11 13" />
      <path d="M18 14.4v4.6a1 1 0 0 1-1 1H5.4a1 1 0 0 1-1-1V7.4a1 1 0 0 1 1-1H10" />
    </>
  ),
  dot: <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />,
};

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}

export default function Icon({ name, size = 18, strokeWidth = 1.6, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
