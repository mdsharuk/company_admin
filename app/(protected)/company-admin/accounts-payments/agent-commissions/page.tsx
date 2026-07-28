"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AgentCommissionsTable from "@/modules/accounts-payments/_components/agent-commissions-table";

export default function AccountsPaymentsAgentCommissionsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AgentCommissionsTable />
    </div>
  );
}
