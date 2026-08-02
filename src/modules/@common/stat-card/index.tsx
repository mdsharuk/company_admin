"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react";

export type StatCardProps = {
  label: string;
  value: string;
  change?: string;
  up?: boolean;
  icon: LucideIcon;
  color?: string;
};

export function StatCard({ label, value, change, up = true, icon: Icon, color = "bg-blue-50 text-blue-600" }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon size={18} />
        </div>
        {change && (
          <span className={`text-xs font-medium flex items-center gap-0.5 ${up ? "text-emerald-600" : "text-red-500"}`}>
            {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {change}
          </span>
        )}
      </div>
      <p className="text-xl font-bold text-gray-900 leading-tight line-clamp-2" title={value}>{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export function StatCardGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {children}
    </div>
  );
}
