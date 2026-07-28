"use client";

import React from "react";
import { Activity, Users, GitBranch, HardDrive, GraduationCap, Zap } from "lucide-react";
import { systemUsage } from "./dashboard.mock";

const iconMap: Record<string, React.ElementType> = {
  "Total Users": Users,
  "Total Branches": GitBranch,
  "Storage Used": HardDrive,
  "Total Leads": Activity,
  "Total Students": GraduationCap,
  "API Calls (Monthly)": Zap,
};

const colorMap: Record<string, { bar: string; bg: string; text: string }> = {
  "Total Users": { bar: "bg-blue-500", bg: "bg-blue-100", text: "text-blue-600" },
  "Total Branches": { bar: "bg-purple-500", bg: "bg-purple-100", text: "text-purple-600" },
  "Storage Used": { bar: "bg-orange-500", bg: "bg-orange-100", text: "text-orange-600" },
  "Total Leads": { bar: "bg-cyan-500", bg: "bg-cyan-100", text: "text-cyan-600" },
  "Total Students": { bar: "bg-green-500", bg: "bg-green-100", text: "text-green-600" },
  "API Calls (Monthly)": { bar: "bg-pink-500", bg: "bg-pink-100", text: "text-pink-600" },
};

function UsageCard({ resource, used, total, unit }: {
  resource: string;
  used: number;
  total: number;
  unit: string;
}) {
  const percentage = Math.min((used / total) * 100, 100);
  const Icon = iconMap[resource] || Activity;
  const colors = colorMap[resource] || { bar: "bg-blue-500", bg: "bg-blue-100", text: "text-blue-600" };
  const isHigh = percentage > 80;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${colors.bg}`}>
            <Icon size={16} className={colors.text} />
          </div>
          <span className="text-sm font-medium text-gray-700">{resource}</span>
        </div>
        {isHigh && (
          <span className="px-2 py-0.5 text-[10px] font-semibold bg-red-100 text-red-600 rounded-full">
            HIGH
          </span>
        )}
      </div>
      <div className="flex items-end justify-between mb-2">
        <span className="text-xl font-bold text-gray-900">
          {used >= 1000000
            ? `${(used / 1000000).toFixed(1)}M`
            : used >= 1000
            ? `${(used / 1000).toFixed(1)}K`
            : used.toLocaleString()}
        </span>
        <span className="text-sm text-gray-500">
          / {total >= 1000000
            ? `${(total / 1000000).toFixed(1)}M`
            : total >= 1000
            ? `${(total / 1000).toFixed(1)}K`
            : total.toLocaleString()}{" "}
          {unit}
        </span>
      </div>
      <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isHigh ? "bg-red-500" : percentage > 60 ? "bg-yellow-500" : colors.bar
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-2">{percentage.toFixed(1)}% capacity used</p>
    </div>
  );
}

export function SystemUsage() {
  const totalUsed = systemUsage.reduce((sum, item) => sum + item.used, 0);
  const avgCapacity = systemUsage.reduce((sum, item) => sum + (item.used / item.total) * 100, 0) / systemUsage.length;

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <Activity size={16} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">Resources Tracked</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{systemUsage.length}</p>
          <p className="text-xs text-gray-500 mt-1">Platform-wide resource categories</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-2 rounded-lg ${avgCapacity > 70 ? "bg-red-100" : "bg-green-100"}`}>
              <Activity size={16} className={avgCapacity > 70 ? "text-red-600" : "text-green-600"} />
            </div>
            <span className="text-sm text-gray-500">Avg Capacity Usage</span>
          </div>
          <p className={`text-2xl font-bold ${avgCapacity > 70 ? "text-red-600" : "text-green-600"}`}>
            {avgCapacity.toFixed(1)}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Across all resources</p>
        </div>
      </div>

      {/* Usage Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {systemUsage.map((item) => (
          <UsageCard
            key={item.id}
            resource={item.resource}
            used={item.used}
            total={item.total}
            unit={item.unit}
          />
        ))}
      </div>

      {/* Capacity Overview Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Detailed Capacity View</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Resource</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Used</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Total</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Usage %</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {systemUsage.map((item) => {
                const pct = (item.used / item.total) * 100;
                return (
                  <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.resource}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">
                      {item.used >= 1000000
                        ? `${(item.used / 1000000).toFixed(1)}M`
                        : item.used >= 1000
                        ? `${(item.used / 1000).toFixed(1)}K`
                        : item.used.toLocaleString()}{" "}
                      {item.unit}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-700">
                      {item.total >= 1000000
                        ? `${(item.total / 1000000).toFixed(1)}M`
                        : item.total >= 1000
                        ? `${(item.total / 1000).toFixed(1)}K`
                        : item.total.toLocaleString()}{" "}
                      {item.unit}
                    </td>
                    <td className={`px-4 py-3 text-sm text-right font-medium ${
                      pct > 80 ? "text-red-600" : pct > 60 ? "text-yellow-600" : "text-green-600"
                    }`}>
                      {pct.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            pct > 80 ? "bg-red-500" : pct > 60 ? "bg-yellow-500" : "bg-green-500"
                          }`}
                          style={{ width: `${Math.min(pct, 100)}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
