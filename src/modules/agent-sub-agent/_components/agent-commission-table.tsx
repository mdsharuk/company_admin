"use client";

import React, { useState } from "react";
import { Button, Tag, message } from "antd";
import { CheckCircle, XCircle, DollarSign } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockAgentCommissions } from "@/data/agent-sub-agent.data";
import type { AgentCommission } from "@/types/agent-sub-agent.types";

const statusColors: Record<string, string> = {
  Pending: "bg-orange-100 text-orange-700",
  Approved: "bg-green-100 text-green-700",
  Paid: "bg-blue-100 text-blue-700",
  Rejected: "bg-red-100 text-red-700",
};

type Props = { onApprove?: (c: AgentCommission) => void; onReject?: (c: AgentCommission) => void; onMarkPaid?: (c: AgentCommission) => void };

export default function AgentCommissionTable({ onApprove, onReject, onMarkPaid }: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filtered = mockAgentCommissions.filter((c) => {
    const matchSearch = !search || c.agentName.toLowerCase().includes(search.toLowerCase()) || c.studentName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "agentName", title: "Agent" },
    { key: "studentName", title: "Student" },
    { key: "invoiceNumber", title: "Invoice #" },
    { key: "commissionAmount", title: "Commission ($)", render: (_v, r) => { const c = r as unknown as AgentCommission; return `$${c.commissionAmount.toFixed(2)}`; } },
    { key: "status", title: "Status", render: (_v, r) => { const c = r as unknown as AgentCommission; return <Tag className={`${statusColors[c.status] || ""} border-0 rounded-full text-xs`}>{c.status}</Tag>; } },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const c = r as unknown as AgentCommission;
        return (
          <div className="flex items-center gap-1">
            {c.status === "Pending" && (
              <>
                <Button size="small" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" icon={<CheckCircle size={12} />} onClick={() => { onApprove?.(c); message.success("Commission approved"); }}>Approve</Button>
                <Button size="small" style={{ color: "#fff", backgroundColor: "#EF4444", borderColor: "#EF4444" }} icon={<XCircle size={12} />} onClick={() => { onReject?.(c); message.success("Commission rejected"); }}>Reject</Button>
              </>
            )}
            {c.status === "Approved" && (
              <Button size="small" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" icon={<DollarSign size={12} />} onClick={() => { onMarkPaid?.(c); message.success("Commission marked as paid"); }}>Mark Paid</Button>
            )}
            {(c.status === "Paid" || c.status === "Rejected") && <span className="text-xs text-gray-400">—</span>}
          </div>
        );
      },
    },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Pending", value: "Pending" }, { label: "Approved", value: "Approved" }, { label: "Paid", value: "Paid" }, { label: "Rejected", value: "Rejected" }] },
  ];

  return (
    <CommonTable
      title="Agent Commissions"
      description="Track and manage agent commissions"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by agent or student..."
      searchKey={(r: Record<string, unknown>, term: string) => { const c = r as unknown as AgentCommission; return c.agentName.toLowerCase().includes(term.toLowerCase()) || c.studentName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
