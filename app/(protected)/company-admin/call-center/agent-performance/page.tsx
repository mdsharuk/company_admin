"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { AgentPerformanceTable } from "@/modules/call-center";
import { mockAgentPerformance } from "@/data/call-center.data";

export default function CallCenterAgentPerformancePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentPerformanceTable data={mockAgentPerformance} />
    </div>
  );
}
