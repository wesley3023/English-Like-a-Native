import type { ReactNode, SVGProps } from "react";

type Extra = Omit<SVGProps<SVGPathElement>, "d" | "fill">;

export const P = ({ d, f, o, ...rest }: { d: string; f: string; o?: number } & Extra) => (
  <path d={d} fill={f} opacity={o} {...rest} />
);

export const C = ({ at, r, f, o }: { at: [number, number]; r: number; f: string; o?: number }) => (
  <circle cx={at[0]} cy={at[1]} r={r} fill={f} opacity={o} />
);

export const E = ({
  at,
  r,
  f,
  o,
  rot,
}: {
  at: [number, number];
  r: [number, number];
  f: string;
  o?: number;
  rot?: number;
}) => (
  <ellipse
    cx={at[0]}
    cy={at[1]}
    rx={r[0]}
    ry={r[1]}
    fill={f}
    opacity={o}
    transform={rot ? `rotate(${rot} ${at[0]} ${at[1]})` : undefined}
  />
);

/** Rounded rectangle: b = [x, y, w, h]. */
export const R = ({
  b,
  r = 0,
  f,
  o,
  rot,
}: {
  b: [number, number, number, number];
  r?: number;
  f: string;
  o?: number;
  rot?: number;
}) => (
  <rect
    x={b[0]}
    y={b[1]}
    width={b[2]}
    height={b[3]}
    rx={r}
    fill={f}
    opacity={o}
    transform={rot ? `rotate(${rot} ${b[0] + b[2] / 2} ${b[1] + b[3] / 2})` : undefined}
  />
);

/** Round-ended line. */
export const L = ({
  d,
  c,
  w,
  o,
  cls,
}: {
  d: string;
  c: string;
  w: number;
  o?: number;
  cls?: string;
}) => (
  <path
    d={d}
    fill="none"
    stroke={c}
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
    opacity={o}
    className={cls}
  />
);

export const Shadow = ({ x, y, w }: { x: number; y: number; w: number }) => (
  <ellipse cx={x} cy={y} rx={w} ry={Math.max(4, w * 0.1)} fill="#2A1E12" opacity={0.14} />
);

export type Draw = (state: string) => ReactNode;
