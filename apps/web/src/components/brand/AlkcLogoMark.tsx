import type { CSSProperties } from "react";

const solidPolygons = [
  {
    id: "a",
    points:
      "47.23 74.02 47.19 21.25 21.27 67.82 6.14 95.08 0 94.98 52.55 .65 52.58 79.35 40.81 79.34 40.8 74.06 47.23 74.02",
  },
  {
    id: "k",
    points:
      "84.21 89.66 87.79 89.74 90.81 95.07 81.14 95.07 61.99 61.54 61.94 95.06 56.66 95.07 56.65 0 61.93 4.29 61.95 44.88 74 28.63 77.16 33.25 63.02 52.49 84.21 89.66",
  },
  {
    id: "l",
    points:
      "47.25 84.5 52.58 84.5 52.58 95.07 11.68 95.07 44.31 36.61 44.34 47.59 20.78 89.73 47.23 89.74 47.25 84.5",
  },
  {
    id: "c",
    points:
      "103.71 89.73 100.56 83.98 105.18 81.34 112.79 95.07 93.23 95.08 68.98 53 79.96 38.26 87.14 45.16 83.2 48.75 80.55 46.33 75.37 53.36 96.32 89.73 103.71 89.73",
  },
];

const drawPolygons = [
  { id: "a", points: solidPolygons[0].points },
  { id: "l", points: solidPolygons[2].points },
  { id: "k", points: solidPolygons[1].points },
  { id: "c", points: solidPolygons[3].points },
];

type AlkcLogoMarkProps = {
  className?: string;
  title?: string;
  mode?: "solid" | "outline";
  animate?: boolean;
  totalDurationMs?: number;
};

export function AlkcLogoMark({
  className,
  title = "Al Khazna Carpentry ALKC logo — Abu Dhabi UAE",
  mode = "solid",
  animate = false,
  totalDurationMs = 2200,
}: AlkcLogoMarkProps) {
  const baseDuration = totalDurationMs <= 1600 ? 620 : 860;
  const delays = totalDurationMs <= 1600 ? [0, 180, 450, 780] : [0, 280, 680, 1120];

  return (
    <svg
      viewBox="0 0 112.79 95.08"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className={className}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      {mode === "solid"
        ? solidPolygons.map((shape) => <polygon key={shape.id} points={shape.points} fill="currentColor" />)
        : drawPolygons.map((shape, index) => {
            const style: CSSProperties | undefined = animate
              ? {
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                  animation: `alkc-stroke-draw ${baseDuration}ms ease-in-out ${delays[index]}ms forwards`,
                }
              : undefined;

            return (
              <polygon
                key={shape.id}
                points={shape.points}
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                style={style}
              />
            );
          })}
    </svg>
  );
}
