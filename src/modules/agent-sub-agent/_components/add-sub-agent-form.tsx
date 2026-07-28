"use client";

import React, { useState } from "react";
import { Button, message } from "antd";
import { mockAgents } from "@/data/agent-sub-agent.data";

type Props = { onSubmit: (values: Record<string, unknown>) => void; onCancel: () => void };

export default function AddSubAgentForm({ onSubmit, onCancel }: Props) {
  const [agentId, setAgentId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [commissionRate, setCommissionRate] = useState<number>(0);

  const handleSubmit = () => {
    if (!agentId || !name.trim()) { message.error("Please fill required fields"); return; }
    const parent = mockAgents.find((a) => a.id === agentId);
    onSubmit({ agentId, agentName: parent?.name || "", name, email, phone, commissionRate });
    message.success("Sub-agent added successfully");
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">Add New Sub-Agent</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Parent Agent *</label>
          <select value={agentId} onChange={(e) => setAgentId(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="">Select parent agent</option>
            {mockAgents.filter((a) => a.status === "Active").map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Agent Name *</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Commission Rate (%)</label>
          <input type="number" value={commissionRate || ""} onChange={(e) => setCommissionRate(Number(e.target.value))} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={handleSubmit}>Add Sub-Agent</Button>
      </div>
    </div>
  );
}
