"use client";

import React from "react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { Users, GraduationCap, CalendarClock, TrendingUp } from "lucide-react";

export function CounsellorDashboard() {
  return (
    <StatCardGrid>
      <StatCard
        label="My Leads"
        value="84"
        change="+8.3%"
        up={true}
        icon={Users}
        color="bg-blue-50 text-blue-600"
      />
      <StatCard
        label="My Students"
        value="32"
        change="+15.2%"
        up={true}
        icon={GraduationCap}
        color="bg-emerald-50 text-emerald-600"
      />
      <StatCard
        label="Today's Follow-ups"
        value="12"
        change="-2.1%"
        up={false}
        icon={CalendarClock}
        color="bg-amber-50 text-amber-600"
      />
      <StatCard
        label="Conversions This Month"
        value="18"
        change="+22.5%"
        up={true}
        icon={TrendingUp}
        color="bg-violet-50 text-violet-600"
      />
    </StatCardGrid>
  );
}
