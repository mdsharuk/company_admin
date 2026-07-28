"use client";

import React from "react";
import { Tag, message } from "antd";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn, CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockAgentCommissions } from "@/data/accounts-payments.data";
import type { AgentCommission } from "@/types/accounts-payments.types";

type AgentCommissionsTableProps = {
  onApprove?: (commission: AgentCommission) => void;
  onPay?: (commission: AgentCommission) => void;
};

const statusColors: Record<string, string> = {
  Pending: "orange",
  Approved: "green",
  Paid: "blue",
  Rejected: "red",
};

export default function AgentCommissionsTable({
  onApprove,
  onPay,
}: AgentCommissionsTableProps) {
  const handleApprove = (commission: AgentCommission) => {
    onApprove?.(commission);
    message.success(`Commission for ${commission.studentName} approved!`);
  };

  const handlePay = (commission: AgentCommission) => {
    onPay?.(commission);
    message.success(`Commission for ${commission.studentName} marked as paid!`);
  };

  const columns: CommonTableColumn<AgentCommission>[] = [
    {
      key: "agentName",
      title: "Agent",
      widthClassName: "w-[180px]",
    },
    {
      key: "studentName",
      title: "Student",
      widthClassName: "w-[160px]",
    },
    {
      key: "invoiceNumber",
      title: "Invoice #",
      widthClassName: "w-[140px]",
    },
    {
      key: "invoiceAmount",
      title: "Invoice Amount ($)",
      render: (value) => `$${Number(value).toLocaleString()}`,
      widthClassName: "w-[140px]",
    },
    {
      key: "commissionRate",
      title: "Rate (%)",
      render: (value) => `${value}%`,
      widthClassName: "w-[100px]",
    },
    {
      key: "commissionAmount",
      title: "Commission ($)",
      render: (value) => `$${Number(value).toLocaleString()}`,
      widthClassName: "w-[130px]",
    },
    {
      key: "status",
      title: "Status",
      render: (value) => {
        const status = String(value) as string;
        return <Tag color={statusColors[status] || "default"}>{status}</Tag>;
      },
      widthClassName: "w-[120px]",
    },
    {
      key: "id",
      title: "Actions",
      render: (_value, record) => (
        <div className="flex items-center gap-2">
          {record.status === "Pending" && (
            <button
              onClick={() => handleApprove(record)}
              style={{ backgroundColor: "#0B3A5D", color: "#fff" }}
              className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
            >
              Approve
            </button>
          )}
          {record.status === "Approved" && (
            <button
              onClick={() => handlePay(record)}
              style={{ backgroundColor: "#0B3A5D", color: "#fff" }}
              className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
            >
              Pay
            </button>
          )}
          {record.status !== "Pending" && record.status !== "Approved" && (
            <span className="text-xs text-gray-400">—</span>
          )}
        </div>
      ),
      widthClassName: "w-[120px]",
    },
  ];

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Pending", value: "Pending" },
        { label: "Approved", value: "Approved" },
        { label: "Paid", value: "Paid" },
        { label: "Rejected", value: "Rejected" },
      ],
    },
  ];

  return (
    <CommonTable
      title="Agent Commissions"
      description="Track and manage agent commissions for student referrals"
      data={mockAgentCommissions}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by agent or student name..."
      searchKey={(record: Record<string, unknown>, searchTerm: string) => {
        const term = searchTerm.toLowerCase();
        const agentName = String(record.agentName || "").toLowerCase();
        const studentName = String(record.studentName || "").toLowerCase();
        return agentName.includes(term) || studentName.includes(term);
      }}
      emptyText="No commissions found."
      pageSize={10}
    />
  );
}
