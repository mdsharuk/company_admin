"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { message } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AddAgentForm from "@/modules/agent-sub-agent/_components/add-agent-form";

export default function AgentSubAgentAddAgentPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddAgentForm onSubmit={() => { message.success("Agent added"); router.push("/company-admin/agent-sub-agent/all-agents"); }} onCancel={() => router.back()} />
    </div>
  );
}
