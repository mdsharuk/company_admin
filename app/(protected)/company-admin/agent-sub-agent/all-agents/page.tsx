"use client";

import React, { useState } from "react";
import { Modal } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AllAgentsTable from "@/modules/agent-sub-agent/_components/all-agents-table";
import type { Agent } from "@/types/agent-sub-agent.types";

export default function AgentSubAgentAllAgentsPage() {
  const [viewingAgent, setViewingAgent] = useState<Agent | null>(null);

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllAgentsTable onView={(a) => setViewingAgent(a)} />
      <Modal open={!!viewingAgent} onCancel={() => setViewingAgent(null)} footer={null} width={600}>
        {viewingAgent && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Agent Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500 block">Name</span><span className="font-medium">{viewingAgent.name}</span></div>
              <div><span className="text-gray-500 block">Company</span><span className="font-medium">{viewingAgent.company}</span></div>
              <div><span className="text-gray-500 block">Email</span><span className="font-medium">{viewingAgent.email}</span></div>
              <div><span className="text-gray-500 block">Phone</span><span className="font-medium">{viewingAgent.phone}</span></div>
              <div><span className="text-gray-500 block">Region</span><span className="font-medium">{viewingAgent.assignedRegion}</span></div>
              <div><span className="text-gray-500 block">Commission Rate</span><span className="font-medium">{viewingAgent.commissionRate}%</span></div>
              <div><span className="text-gray-500 block">Total Leads</span><span className="font-medium">{viewingAgent.totalLeads}</span></div>
              <div><span className="text-gray-500 block">Total Students</span><span className="font-medium">{viewingAgent.totalStudents}</span></div>
              <div><span className="text-gray-500 block">Commission Earned</span><span className="font-medium text-emerald-600">${viewingAgent.commissionEarned.toLocaleString()}</span></div>
              <div><span className="text-gray-500 block">Status</span><span className="font-medium">{viewingAgent.status}</span></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
