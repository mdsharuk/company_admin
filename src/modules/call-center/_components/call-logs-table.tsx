"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
  type CommonTableFilter,
} from "@/modules/@common/table/CommonTable";
import type { CallLog } from "@/types/call-center.types";
import { PhoneIncoming, PhoneOutgoing } from "lucide-react";

type CallLogsTableProps = {
  data: CallLog[];
};

const outcomeColorMap: Record<string, string> = {
  Interested: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  "Not Interested": "bg-red-50 text-red-600 border border-red-200",
  "No Answer": "bg-amber-50 text-amber-600 border border-amber-200",
  Callback: "bg-blue-50 text-blue-600 border border-blue-200",
  "Wrong Number": "bg-purple-50 text-purple-600 border border-purple-200",
  Voicemail: "bg-gray-50 text-gray-600 border border-gray-200",
  Busy: "bg-orange-50 text-orange-600 border border-orange-200",
};

export function CallLogsTable({ data }: CallLogsTableProps) {
  const agents = [...new Set(data.map((l) => l.agent))];
  const outcomes = [...new Set(data.map((l) => l.outcome))];

  const filters: CommonTableFilter[] = [
    {
      key: "agent",
      label: "Agent",
      options: agents.map((a) => ({ label: a, value: a })),
    },
    {
      key: "outcome",
      label: "Outcome",
      options: outcomes.map((o) => ({ label: o, value: o })),
    },
    {
      key: "callType",
      label: "Call Type",
      options: [
        { label: "Inbound", value: "Inbound" },
        { label: "Outbound", value: "Outbound" },
      ],
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "Log ID",
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return (
          <span className="font-mono text-xs text-gray-500">{log.id}</span>
        );
      },
    },
    {
      key: "leadName",
      title: "Lead",
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {log.leadName}
          </span>
        );
      },
    },
    {
      key: "agent",
      title: "Agent",
      hideOnMobile: true,
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return <span className="text-sm text-gray-700">{log.agent}</span>;
      },
    },
    {
      key: "callType",
      title: "Call Type",
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        const isInbound = log.callType === "Inbound";
        return (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${isInbound ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"}`}
          >
            {isInbound ? (
              <PhoneIncoming size={10} />
            ) : (
              <PhoneOutgoing size={10} />
            )}
            {log.callType}
          </span>
        );
      },
    },
    {
      key: "duration",
      title: "Duration",
      hideOnMobile: true,
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return <span className="text-sm text-gray-600">{log.duration}</span>;
      },
    },
    {
      key: "outcome",
      title: "Outcome",
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${outcomeColorMap[log.outcome] || "bg-gray-100 text-gray-600"}`}
          >
            {log.outcome}
          </span>
        );
      },
    },
    {
      key: "dateTime",
      title: "Date/Time",
      hideOnTablet: true,
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return <span className="text-xs text-gray-500">{log.dateTime}</span>;
      },
    },
    {
      key: "notes",
      title: "Notes",
      hideOnTablet: true,
      render: (_value, record) => {
        const log = record as unknown as CallLog;
        return log.notes ? (
          <span
            className="text-xs text-gray-500 truncate max-w-[150px] block"
            title={log.notes}
          >
            {log.notes}
          </span>
        ) : (
          <span className="text-xs text-gray-400 italic">-</span>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Call Logs"
      description="Complete history of all calls"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by lead name or agent..."
      searchKey={(record, searchTerm) => {
        const log = record as unknown as CallLog;
        return (
          log.leadName.toLowerCase().includes(searchTerm) ||
          log.agent.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
