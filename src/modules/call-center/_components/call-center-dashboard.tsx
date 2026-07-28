"use client";

import React from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { Phone, PhoneMissed, Clock, TrendingUp } from "lucide-react";

export function CallCenterDashboard() {
  return (
    <StatCardGrid>
      <StatCard
        label="Calls Today"
        value="155"
        change="+12.5%"
        up={true}
        icon={Phone}
        color="bg-blue-50 text-blue-600"
      />
      <StatCard
        label="Missed Calls"
        value="27"
        change="-5.2%"
        up={false}
        icon={PhoneMissed}
        color="bg-red-50 text-red-600"
      />
      <StatCard
        label="Callbacks Due"
        value="18"
        change="+3.1%"
        up={true}
        icon={Clock}
        color="bg-amber-50 text-amber-600"
      />
      <StatCard
        label="Agent Performance Avg"
        value="78%"
        change="+4.8%"
        up={true}
        icon={TrendingUp}
        color="bg-emerald-50 text-emerald-600"
      />
    </StatCardGrid>
  );
}
