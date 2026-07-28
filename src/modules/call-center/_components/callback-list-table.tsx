"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
  type CommonTableFilter,
} from "@/modules/@common/table/CommonTable";
import type { CallbackItem } from "@/types/call-center.types";
import { CheckCircle, XCircle, Clock } from "lucide-react";

type CallbackListTableProps = {
  data: CallbackItem[];
};

const statusColorMap: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-600 border border-amber-200",
  Completed: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  Missed: "bg-red-50 text-red-600 border border-red-200",
};

const statusIconMap: Record<string, React.ElementType> = {
  Pending: Clock,
  Completed: CheckCircle,
  Missed: XCircle,
};

export function CallbackListTable({ data }: CallbackListTableProps) {
  const agents = [...new Set(data.map((c) => c.assignedAgent))];

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Pending", value: "Pending" },
        { label: "Completed", value: "Completed" },
        { label: "Missed", value: "Missed" },
      ],
    },
    {
      key: "assignedAgent",
      label: "Agent",
      options: agents.map((a) => ({ label: a, value: a })),
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "ID",
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        return (
          <span className="font-mono text-xs text-gray-500">{item.id}</span>
        );
      },
    },
    {
      key: "leadName",
      title: "Lead Name",
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {item.leadName}
          </span>
        );
      },
    },
    {
      key: "phone",
      title: "Phone",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        return <span className="text-sm text-gray-600">{item.phone}</span>;
      },
    },
    {
      key: "requestedTime",
      title: "Requested Time",
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        return (
          <span className="text-sm text-gray-700">{item.requestedTime}</span>
        );
      },
    },
    {
      key: "assignedAgent",
      title: "Assigned Agent",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        return (
          <span className="text-sm text-gray-700">{item.assignedAgent}</span>
        );
      },
    },
    {
      key: "reason",
      title: "Reason",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        return (
          <span
            className="text-xs text-gray-500 truncate max-w-[200px] block"
            title={item.reason}
          >
            {item.reason}
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        const Icon = statusIconMap[item.status];
        return (
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[item.status]}`}
          >
            <Icon size={10} />
            {item.status}
          </span>
        );
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const item = record as unknown as CallbackItem;
        if (item.status === "Pending") {
          return (
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert(`Calling ${item.leadName}...`)}
                className="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
              >
                Call Now
              </button>
              <button
                onClick={() => alert(`Marking ${item.leadName} as completed`)}
                className="inline-flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
              >
                Complete
              </button>
            </div>
          );
        }
        return <span className="text-xs text-gray-400">-</span>;
      },
    },
  ];

  return (
    <CommonTable
      title="Callback List"
      description="Leads that have requested a callback"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by lead name..."
      searchKey={(record, searchTerm) => {
        const item = record as unknown as CallbackItem;
        return (
          item.leadName.toLowerCase().includes(searchTerm) ||
          item.phone.includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
