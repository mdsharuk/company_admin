"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/modules/@common/breadcrumb";
import SubAgentsTable from "@/modules/agent-sub-agent/_components/sub-agents-table";

export default function AgentSubAgentSubAgentsPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <SubAgentsTable onAdd={() => router.push("/company-admin/agent-sub-agent/add-sub-agent")} />
    </div>
  );
}
