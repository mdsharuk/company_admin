"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AgentStudentsTable from "@/modules/agent-sub-agent/_components/agent-students-table";

export default function AgentSubAgentStudentsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentStudentsTable />
    </div>
  );
}
