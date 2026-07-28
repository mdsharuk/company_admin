"use client";

import React from "react";
import { Button } from "antd";
import { Users, Building2, HardDrive, GraduationCap } from "lucide-react";
import { mockUsageLimit } from "@/data/subscription.data";

function UsageBar({ label, icon: Icon, used, limit, unit }: { label: string; icon: React.ElementType; used: number; limit: number; unit?: string }) {
  const pct = Math.min((used / limit) * 100, 100);
  const isHigh = pct >= 80;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg ${isHigh ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"}`}>
            <Icon size={18} />
          </div>
          <span className="text-sm font-medium text-gray-900">{label}</span>
        </div>
        <span className="text-sm text-gray-500">{unit ? `${used} / ${limit} ${unit}` : `${used} / ${limit}`}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full transition-all ${isHigh ? "bg-red-500" : "bg-[#0B3A5D]"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs text-gray-400">{Math.round(pct)}% used</span>
        {isHigh && <span className="text-xs text-red-500 font-medium">Near limit</span>}
      </div>
    </div>
  );
}

export default function UsageLimitComponent() {
  const usage = mockUsageLimit;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Usage Limits</h2>
          <p className="text-sm text-gray-500">Monitor your resource usage against plan limits</p>
        </div>
        <Button style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Upgrade Plan</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <UsageBar label="Users" icon={Users} used={usage.users.used} limit={usage.users.limit} />
        <UsageBar label="Branches" icon={Building2} used={usage.branches.used} limit={usage.branches.limit} />
        <UsageBar label="Storage" icon={HardDrive} used={usage.storage.used} limit={usage.storage.limit} unit={usage.storage.unit} />
        <UsageBar label="Leads / Students" icon={GraduationCap} used={usage.leadsStudents.used} limit={usage.leadsStudents.limit} />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Plan Limits</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{usage.users.limit}</p>
            <p className="text-xs text-gray-500">Max Users</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{usage.branches.limit}</p>
            <p className="text-xs text-gray-500">Max Branches</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{usage.storage.limit} {usage.storage.unit}</p>
            <p className="text-xs text-gray-500">Storage</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{usage.leadsStudents.limit}</p>
            <p className="text-xs text-gray-500">Leads/Students</p>
          </div>
        </div>
      </div>
    </div>
  );
}
