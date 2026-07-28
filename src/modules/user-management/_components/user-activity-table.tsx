"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { UserActivity } from "@/types/user-management.types";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import {
  UserPlus,
  RefreshCw,
  FileText,
  Upload,
  Phone,
  Calendar,
  CheckCircle,
  BarChart3,
  GraduationCap,
  Users,
  Send,
} from "lucide-react";

dayjs.extend(relativeTime);

type UserActivityTableProps = {
  data: UserActivity[];
};

const actionColorMap: Record<string, string> = {
  "Lead Added": "bg-blue-50 text-blue-600 border border-blue-200",
  "Status Changed": "bg-amber-50 text-amber-600 border border-amber-200",
  "Application Submitted": "bg-violet-50 text-violet-600 border border-violet-200",
  "Document Uploaded": "bg-green-50 text-green-600 border border-green-200",
  "Lead Assigned": "bg-cyan-50 text-cyan-600 border border-cyan-200",
  "Call Logged": "bg-orange-50 text-orange-600 border border-orange-200",
  "Campaign Created": "bg-pink-50 text-pink-600 border border-pink-200",
  "Visa Updated": "bg-emerald-50 text-emerald-600 border border-emerald-200",
  "Meeting Scheduled": "bg-indigo-50 text-indigo-600 border border-indigo-200",
  "Task Completed": "bg-teal-50 text-teal-600 border border-teal-200",
  "Report Generated": "bg-slate-50 text-slate-600 border border-slate-200",
  "Student Enrolled": "bg-purple-50 text-purple-600 border border-purple-200",
};

const actionIconMap: Record<string, React.ElementType> = {
  "Lead Added": UserPlus,
  "Status Changed": RefreshCw,
  "Application Submitted": FileText,
  "Document Uploaded": Upload,
  "Lead Assigned": Users,
  "Call Logged": Phone,
  "Campaign Created": Send,
  "Visa Updated": CheckCircle,
  "Meeting Scheduled": Calendar,
  "Task Completed": CheckCircle,
  "Report Generated": BarChart3,
  "Student Enrolled": GraduationCap,
};

const moduleColorMap: Record<string, string> = {
  "Lead Management": "bg-blue-50 text-blue-600",
  "Student Management": "bg-green-50 text-green-600",
  "Application / Admission": "bg-violet-50 text-violet-600",
  "Document Management": "bg-amber-50 text-amber-600",
  "Call Center": "bg-orange-50 text-orange-600",
  "Marketing": "bg-pink-50 text-pink-600",
  "Visa Processing": "bg-emerald-50 text-emerald-600",
  "Counselling": "bg-indigo-50 text-indigo-600",
  "Task / Follow-up": "bg-teal-50 text-teal-600",
  "Reports / Analytics": "bg-slate-50 text-slate-600",
};

export function UserActivityTable({ data }: UserActivityTableProps) {
  const moduleNames = [...new Set(data.map((a) => a.module))];
  const actionNames = [...new Set(data.map((a) => a.action))];

  const filters: CommonTableFilter[] = [
    {
      key: "module",
      label: "Module",
      options: moduleNames.map((m) => ({ label: m, value: m })),
    },
    {
      key: "action",
      label: "Action",
      options: actionNames.map((a) => ({ label: a, value: a })),
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "userName",
      title: "User",
      render: (_value, record) => {
        const activity = record as unknown as UserActivity;
        return <span className="font-semibold text-gray-900 text-sm">{activity.userName}</span>;
      },
    },
    {
      key: "action",
      title: "Action",
      render: (_value, record) => {
        const activity = record as unknown as UserActivity;
        const Icon = actionIconMap[activity.action] || RefreshCw;
        return (
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${actionColorMap[activity.action] || "bg-gray-50 text-gray-600"}`}>
              <Icon size={14} />
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${actionColorMap[activity.action] || "bg-gray-100 text-gray-600"}`}>
              {activity.action}
            </span>
          </div>
        );
      },
    },
    {
      key: "module",
      title: "Module",
      render: (_value, record) => {
        const activity = record as unknown as UserActivity;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${moduleColorMap[activity.module] || "bg-gray-100 text-gray-600"}`}>
            {activity.module}
          </span>
        );
      },
    },
    {
      key: "details",
      title: "Details",
      hideOnMobile: true,
      render: (_value, record) => {
        const activity = record as unknown as UserActivity;
        return <span className="text-sm text-gray-600">{activity.details}</span>;
      },
    },
    {
      key: "timestamp",
      title: "Date",
      hideOnMobile: true,
      render: (_value, record) => {
        const activity = record as unknown as UserActivity;
        return <span className="text-sm text-gray-700">{dayjs(activity.timestamp).format("MMM D, YYYY")}</span>;
      },
    },
  ];

  return (
    <CommonTable
      title=""
      description=""
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search activities..."
      pageSize={10}
      searchKey={(record, searchTerm) => {
        const activity = record as unknown as UserActivity;
        return (
          activity.userName.toLowerCase().includes(searchTerm) ||
          activity.action.toLowerCase().includes(searchTerm) ||
          activity.module.toLowerCase().includes(searchTerm) ||
          activity.details.toLowerCase().includes(searchTerm)
        );
      }}
    />
  );
}
