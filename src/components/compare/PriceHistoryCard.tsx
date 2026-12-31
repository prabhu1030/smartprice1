import React from "react";
import { formatINR } from "@/lib/format";
import type { PriceHistoryPoint } from "@/lib/types";

interface PriceHistoryCardProps {
  points: PriceHistoryPoint[];
  avg90dInr: number;
}

export function PriceHistoryCard({ points, avg90dInr }: PriceHistoryCardProps) {
  const prices = points.map((p) => p.priceInr);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const range = Math.max(1, maxPrice - minPrice);

  const width = 280;
  const height = 100;
  const padX = 12;
  const padY = 16;

  const coords = points.map((point, idx) => {
    const x =
      padX +
      (points.length > 1
        ? (idx / (points.length - 1)) * (width - padX * 2)
        : (width - padX * 2) / 2);
    const normalized = (point.priceInr - minPrice) / range;
    const y = height - padY - normalized * (height - padY * 2);
    return { x, y, point };
  });

  const pathD = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const firstPoint = points[0];
  const lastPoint = points[points.length - 1];
  const midPoint = points[Math.floor(points.length / 2)];

  return (
    <section className="rounded-lg bg-surface-container-lowest border border-outline-variant p-gutter-lg shadow-card flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-title text-title-lg text-on-surface">
          90-Day Price History
        </h2>
        <span className="font-label text-label-sm text-outline">Sample price</span>
      </div>

      <div className="w-full bg-surface-container-low rounded-md p-gutter-sm border border-outline-variant flex flex-col justify-between gap-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-36"
          role="img"
          aria-label={`90-day sample price history from ${formatINR(
            firstPoint.priceInr
          )} to ${formatINR(lastPoint.priceInr)}`}
        >
          <line
            x1="0"
            y1="20"
            x2={width}
            y2="20"
            stroke="#E2E8F0"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="50"
            x2={width}
            y2="50"
            stroke="#E2E8F0"
            strokeDasharray="3 3"
          />
          <line
            x1="0"
            y1="80"
            x2={width}
            y2="80"
            stroke="#E2E8F0"
            strokeDasharray="3 3"
          />
          <path
            d={pathD}
            fill="none"
            stroke="#312E81"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {coords.length > 0 && (
            <circle
              cx={coords[coords.length - 1].x}
              cy={coords[coords.length - 1].y}
              r="4.5"
              fill="#312E81"
            />
          )}
        </svg>

        <div className="flex items-center justify-between text-outline font-label text-label-sm tabular-nums gap-1">
          <span>
            {firstPoint.label} ({formatINR(firstPoint.priceInr)})
          </span>
          {midPoint && (
            <span className="hidden sm:inline">
              {midPoint.label} ({formatINR(midPoint.priceInr)})
            </span>
          )}
          <span>
            {lastPoint.label} ({formatINR(lastPoint.priceInr)})
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
        <div className="p-gutter-sm rounded-md bg-surface-container-low">
          <p className="font-label text-label-sm text-on-surface-variant">
            90-Day Low
          </p>
          <p className="font-title text-title-md text-on-surface tabular-nums">
            {formatINR(minPrice)}
          </p>
          <p className="font-label text-label-sm text-outline">Sample price</p>
        </div>
        <div className="p-gutter-sm rounded-md bg-surface-container-low">
          <p className="font-label text-label-sm text-on-surface-variant">
            90-Day Avg
          </p>
          <p className="font-title text-title-md text-on-surface tabular-nums">
            {formatINR(avg90dInr)}
          </p>
          <p className="font-label text-label-sm text-outline">Sample price</p>
        </div>
      </div>
    </section>
  );
}
