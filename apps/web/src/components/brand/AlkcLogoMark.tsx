import type { CSSProperties } from "react";

/**
 * Official ALKC monogram letter polygons (from Logo/LOGO-svg.svg / letter exports).
 * Order matches brand spelling: A → L → K → C
 */
export const ALKC_LETTER_POLYGONS = [
  {
    id: "a",
    points:
      "47.23 74.02 47.19 21.25 21.27 67.82 6.14 95.08 0 94.98 52.55 .65 52.58 79.35 40.81 79.34 40.8 74.06 47.23 74.02",
  },
  {
    id: "l",
    points:
      "47.25 84.5 52.58 84.5 52.58 95.07 11.68 95.07 44.31 36.61 44.34 47.59 20.78 89.73 47.23 89.74 47.25 84.5",
  },
  {
    id: "k",
    points:
      "84.21 89.66 87.79 89.74 90.81 95.07 81.14 95.07 61.99 61.54 61.94 95.06 56.66 95.07 56.65 0 61.93 4.29 61.95 44.88 74 28.63 77.16 33.25 63.02 52.49 84.21 89.66",
  },
  {
    id: "c",
    points:
      "103.71 89.73 100.56 83.98 105.18 81.34 112.79 95.07 93.23 95.08 68.98 53 79.96 38.26 87.14 45.16 83.2 48.75 80.55 46.33 75.37 53.36 96.32 89.73 103.71 89.73",
  },
] as const;

export const ALKC_LOGO_VIEWBOX = "0 0 112.79 95.08";

function pointsToPath(points: string) {
  const nums = points
    .trim()
    .split(/[\s,]+/)
    .map(Number)
    .filter((n) => !Number.isNaN(n));

  if (nums.length < 4) return "";

  let d = `M ${nums[0]} ${nums[1]}`;
  for (let i = 2; i < nums.length; i += 2) {
    d += ` L ${nums[i]} ${nums[i + 1]}`;
  }
  return `${d} Z`;
}

const LETTER_PATHS = ALKC_LETTER_POLYGONS.map((shape) => ({
  id: shape.id,
  d: pointsToPath(shape.points),
}));

type AlkcLogoMarkProps = {
  className?: string;
  title?: string;
  /** Draw each letter’s outline, then fill to the exact solid mark. */
  animate?: boolean;
  totalDurationMs?: number;
};

export function AlkcLogoMark({
  className,
  title = "Al Khazna Carpentry ALKC logo — Abu Dhabi UAE",
  animate = false,
  totalDurationMs = 2000,
}: AlkcLogoMarkProps) {
  const letterMs = Math.round(totalDurationMs * 0.5);
  const step = Math.max(Math.round((totalDurationMs - letterMs) / 3), 120);
  const delays = [0, step, step * 2, step * 3];

  return (
    <svg
      viewBox={ALKC_LOGO_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width="54"
      height="44"
      className={className}
      role="img"
      aria-label={title}
      style={{ display: "block", overflow: "visible" }}
    >
      <title>{title}</title>
      {LETTER_PATHS.map((shape, index) => {
        if (!animate) {
          return <path key={shape.id} d={shape.d} fill="currentColor" />;
        }

        // Inline CSS vars keep timing in sync; opacity/transform are mobile-safe.
        // Stroke draw runs as progressive enhancement where supported.
        const style = {
          ["--alkc-letter-delay" as string]: `${delays[index]}ms`,
          ["--alkc-letter-duration" as string]: `${letterMs}ms`,
          animationDelay: `${delays[index]}ms`,
          animationDuration: `${letterMs}ms`,
        } as CSSProperties;

        return (
          <g key={shape.id} className="alkc-logo-letter" style={style}>
            <path
              className="alkc-logo-letter-stroke"
              d={shape.d}
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
            />
            <path className="alkc-logo-letter-fill" d={shape.d} fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}
