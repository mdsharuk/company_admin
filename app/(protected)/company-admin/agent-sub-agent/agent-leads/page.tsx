"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AgentLeadsTable from "@/modules/agent-sub-agent/_components/agent-leads-table";

export default function AgentSubAgentLeadsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentLeadsTable />
    </div>
  );
}
