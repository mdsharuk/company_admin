"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AgentReportComponent from "@/modules/reports-analytics/_components/agent-report";

export default function AgentReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentReportComponent />
    </div>
  );
}
