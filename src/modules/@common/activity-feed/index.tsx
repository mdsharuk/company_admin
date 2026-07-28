"use client";

import React from "react";

export type ActivityItem = {
  id: number | string;
  text: string;
  time: string;
};

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="flex items-start gap-3">
          <div className="mt-1 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
          <div className="min-w-0">
            <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
            <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
