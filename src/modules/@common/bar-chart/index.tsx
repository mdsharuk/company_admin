"use client";

import React from "react";

export type BarChartData = {
  label: string;
  values: number[];
};

export type BarChartProps = {
  data: BarChartData[];
  colors?: string[];
  labels?: string[];
  maxValue?: number;
  height?: number;
};

export function BarChart({
  data,
  colors = ["bg-blue-500"],
  labels,
  maxValue,
  height = 190,
}: BarChartProps) {
  const max = maxValue || Math.max(...data.flatMap((d) => d.values), 1);
  const barCount = data[0]?.values.length || 1;

  return (
    <div>
      {labels && (
        <div className="flex items-center gap-4 text-xs mb-4">
          {labels.map((label, i) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${colors[i] || colors[0]}`} />
              {label}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-end gap-3" style={{ height: `${height + 30}px` }}>
        {data.map((d) => (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full flex items-end justify-center gap-1" style={{ height: `${height}px` }}>
              {d.values.map((v, i) => (
                <div
                  key={i}
                  className={`${colors[i] || colors[0]} rounded-t`}
                  style={{ width: barCount > 1 ? `${Math.floor(100 / barCount) - 4}%` : "60%", height: `${(v / max) * 100}%`, minHeight: v > 0 ? "4px" : "0" }}
                  title={`${v}`}
                />
              ))}
            </div>
            <span className="text-[10px] text-gray-500">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
