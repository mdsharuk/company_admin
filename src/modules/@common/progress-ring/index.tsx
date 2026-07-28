"use client";

import React from "react";

export type ProgressRingProps = {
  value: number;
  label: string;
  sublabel?: string;
  color?: string;
  size?: number;
};

export function ProgressRing({ value, label, sublabel, color = "#10b981", size = 128 }: ProgressRingProps) {
  const r = 50;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r={r} fill="none" stroke="#f1f5f9" strokeWidth="10" />
          <circle
            cx="60" cy="60" r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeDasharray={`${circumference - offset} ${circumference}`}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-900">{value}%</span>
          <span className="text-[10px] text-gray-500">{label}</span>
        </div>
      </div>
      {sublabel && <p className="text-xs text-gray-500 mt-2">{sublabel}</p>}
    </div>
  );
}
