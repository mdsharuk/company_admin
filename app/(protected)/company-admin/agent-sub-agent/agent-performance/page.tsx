"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AgentPerformanceDashboard from "@/modules/agent-sub-agent/_components/agent-performance-dashboard";

export default function AgentSubAgentPerformancePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentPerformanceDashboard />
    </div>
  );
}
