"use client";

import React from "react";

export type ProgressItem = {
  label: string;
  count: number;
  pct: number;
  color?: string;
};

export function ProgressBar({ items }: { items: ProgressItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="text-xs text-gray-600 w-36 shrink-0">{item.label}</span>
          <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
            <div
              className={`h-full rounded-full ${item.color || "bg-blue-500"} flex items-center justify-end pr-2`}
              style={{ width: `${item.pct}%` }}
            >
              {item.pct >= 15 && (
                <span className="text-[10px] font-medium text-white">{item.count}</span>
              )}
            </div>
          </div>
          <span className="text-xs text-gray-400 w-8 text-right">{item.pct}%</span>
        </div>
      ))}
    </div>
  );
}

export function ProgressBarVertical({ items }: { items: ProgressItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-gray-600">{item.label}</span>
            <span className="text-xs font-medium text-gray-900">{item.count}</span>
          </div>
          <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
            <div className={`h-full rounded-full ${item.color || "bg-blue-500"}`} style={{ width: `${item.pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
