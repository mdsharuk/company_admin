"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
  type CommonTableFilter,
} from "@/modules/@common/table/CommonTable";
import type { FollowUp } from "@/types/counselling.types";
import { Phone, Users, Mail, MessageCircle, CheckCircle, XCircle, Clock, Ban } from "lucide-react";

type FollowUpScheduleProps = {
  data: FollowUp[];
};

const typeConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  Call: { color: "text-blue-600", bg: "bg-blue-50", icon: Phone },
  Meeting: { color: "text-purple-600", bg: "bg-purple-50", icon: Users },
  Email: { color: "text-emerald-600", bg: "bg-emerald-50", icon: Mail },
  WhatsApp: { color: "text-green-600", bg: "bg-green-50", icon: MessageCircle },
};

const statusConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  Pending: { color: "text-amber-600", bg: "bg-amber-50", icon: Clock },
  Completed: { color: "text-emerald-600", bg: "bg-emerald-50", icon: CheckCircle },
  Missed: { color: "text-red-600", bg: "bg-red-50", icon: XCircle },
  Cancelled: { color: "text-gray-600", bg: "bg-gray-100", icon: Ban },
};

export function FollowUpSchedule({ data }: FollowUpScheduleProps) {
  const counsellors = [...new Set(data.map((f) => f.counsellor))];

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Pending", value: "Pending" },
        { label: "Completed", value: "Completed" },
        { label: "Missed", value: "Missed" },
        { label: "Cancelled", value: "Cancelled" },
      ],
    },
    {
      key: "type",
      label: "Type",
      options: [
        { label: "Call", value: "Call" },
        { label: "Meeting", value: "Meeting" },
        { label: "Email", value: "Email" },
        { label: "WhatsApp", value: "WhatsApp" },
      ],
    },
    {
      key: "counsellor",
      label: "Counsellor",
      options: counsellors.map((c) => ({ label: c, value: c })),
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "ID",
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        return (
          <span className="font-mono text-xs text-gray-500">{item.id}</span>
        );
      },
    },
    {
      key: "leadOrStudent",
      title: "Student / Lead",
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {item.leadOrStudent}
          </span>
        );
      },
    },
    {
      key: "type",
      title: "Type",
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        const config = typeConfig[item.type];
        const Icon = config.icon;
        return (
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${config.bg} ${config.color}`}
          >
            <Icon size={10} />
            {item.type}
          </span>
        );
      },
    },
    {
      key: "date",
      title: "Date",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        return <span className="text-sm text-gray-600">{item.date}</span>;
      },
    },
    {
      key: "time",
      title: "Time",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        return <span className="text-sm text-gray-600">{item.time}</span>;
      },
    },
    {
      key: "counsellor",
      title: "Counsellor",
      hideOnMobile: true,
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        return (
          <span className="text-sm text-gray-700">{item.counsellor}</span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        const config = statusConfig[item.status];
        const Icon = config.icon;
        return (
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.color}`}
          >
            <Icon size={10} />
            {item.status}
          </span>
        );
      },
    },
    {
      key: "notes",
      title: "Notes",
      hideOnTablet: true,
      render: (_value, record) => {
        const item = record as unknown as FollowUp;
        return (
          <span
            className="text-xs text-gray-500 truncate max-w-[180px] block"
            title={item.notes}
          >
            {item.notes}
          </span>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Follow-up Schedule / Appointment List"
      description="Scheduled follow-ups and appointments"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by student/lead name..."
      searchKey={(record, searchTerm) => {
        const item = record as unknown as FollowUp;
        return item.leadOrStudent.toLowerCase().includes(searchTerm);
      }}
      pageSize={10}
    />
  );
}
