"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AgentCommissionTable from "@/modules/agent-sub-agent/_components/agent-commission-table";

export default function AgentSubAgentCommissionPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentCommissionTable />
    </div>
  );
}
