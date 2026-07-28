"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
  type CommonTableFilter,
} from "@/modules/@common/table/CommonTable";
import type { CallQueueItem } from "@/types/call-center.types";
import { Phone, PhoneOutgoing } from "lucide-react";

type CallQueueTableProps = {
  data: CallQueueItem[];
};

const priorityColorMap: Record<string, string> = {
  High: "bg-red-50 text-red-600 border border-red-200",
  Medium: "bg-orange-50 text-orange-600 border border-orange-200",
  Low: "bg-blue-50 text-blue-600 border border-blue-200",
};

const statusColorMap: Record<string, string> = {
  "No Answer": "bg-amber-50 text-amber-600 border border-amber-200",
  "Callback Requested": "bg-blue-50 text-blue-600 border border-blue-200",
  "New Lead": "bg-emerald-50 text-emerald-600 border border-emerald-200",
  Interested: "bg-purple-50 text-purple-600 border border-purple-200",
  "Follow-up Needed": "bg-indigo-50 text-indigo-600 border border-indigo-200",
  "Not Interested": "bg-red-50 text-red-600 border border-red-200",
};

export function CallQueueTable({ data }: CallQueueTableProps) {
  const agents = [...new Set(data.map((q) => q.assignedAgent))];

  const filters: CommonTableFilter[] = [
    {
      key: "priority",
      label: "Priority",
      options: [
        { label: "High", value: "High" },
        { label: "Medium", value: "Medium" },
        { label: "Low", value: "Low" },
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
      title: "Queue ID",
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
        return (
          <span className="font-mono text-xs text-gray-500">{item.id}</span>
        );
      },
    },
    {
      key: "leadName",
      title: "Lead Name",
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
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
        const item = record as unknown as CallQueueItem;
        return <span className="text-sm text-gray-600">{item.phone}</span>;
      },
    },
    {
      key: "priority",
      title: "Priority",
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
        return (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColorMap[item.priority]}`}
          >
            {item.priority}
          </span>
        );
      },
    },
    {
      key: "lastCallStatus",
      title: "Last Call Status",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[item.lastCallStatus] || "bg-gray-100 text-gray-600"}`}
          >
            {item.lastCallStatus}
          </span>
        );
      },
    },
    {
      key: "assignedAgent",
      title: "Assigned Agent",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
        return (
          <span className="text-sm text-gray-700">{item.assignedAgent}</span>
        );
      },
    },
    {
      key: "waitTime",
      title: "Wait Time",
      hideOnTablet: true,
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
        return <span className="text-sm text-gray-500">{item.waitTime}</span>;
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const item = record as unknown as CallQueueItem;
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={() => alert(`Calling ${item.leadName}...`)}
              className="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
            >
              <Phone size={12} />
              Call Now
            </button>
            <button
              onClick={() => alert(`Log call for ${item.leadName}`)}
              className="inline-flex items-center gap-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
            >
              <PhoneOutgoing size={12} />
              Log Call
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Call Queue"
      description="Today's pending calls and follow-ups"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by lead name or phone..."
      searchKey={(record, searchTerm) => {
        const item = record as unknown as CallQueueItem;
        return (
          item.leadName.toLowerCase().includes(searchTerm) ||
          item.phone.includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
