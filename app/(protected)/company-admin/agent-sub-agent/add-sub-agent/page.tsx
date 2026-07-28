"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { message } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AddSubAgentForm from "@/modules/agent-sub-agent/_components/add-sub-agent-form";

export default function AgentSubAgentAddSubAgentPage() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddSubAgentForm onSubmit={() => { message.success("Sub-agent added"); router.push("/company-admin/agent-sub-agent/sub-agents"); }} onCancel={() => router.back()} />
    </div>
  );
}
