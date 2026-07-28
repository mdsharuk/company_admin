"use client";

import React from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import type { DeactivatedUser } from "@/types/user-management.types";
import dayjs from "dayjs";
import { UserX } from "lucide-react";

type DeactivatedUsersTableProps = {
  data: DeactivatedUser[];
  onReactivate?: (userId: string) => void;
};

const roleColorMap: Record<string, string> = {
  "Branch Manager": "bg-purple-50 text-purple-600 border border-purple-200",
  "Senior Counsellor": "bg-blue-50 text-blue-600 border border-blue-200",
  "Counsellor": "bg-green-50 text-green-600 border border-green-200",
  "Junior Counsellor": "bg-gray-100 text-gray-600 border border-gray-200",
  "Marketing Executive": "bg-orange-50 text-orange-600 border border-orange-200",
};

export function DeactivatedUsersTable({ data, onReactivate }: DeactivatedUsersTableProps) {
  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "userName",
      title: "User Name",
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              <UserX size={14} className="text-red-500" />
            </div>
            <span className="font-semibold text-gray-900 text-sm">{user.userName}</span>
          </div>
        );
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return <span className="text-sm text-gray-500">{user.email}</span>;
      },
    },
    {
      key: "role",
      title: "Role",
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColorMap[user.role] || "bg-gray-100 text-gray-600 border border-gray-200"}`}>
            {user.role}
          </span>
        );
      },
    },
    {
      key: "deactivatedDate",
      title: "Deactivated Date",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return (
          <span className="text-sm text-gray-600">
            {dayjs(user.deactivatedDate).format("MMM D, YYYY")}
          </span>
        );
      },
    },
    {
      key: "deactivatedBy",
      title: "Deactivated By",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return <span className="text-sm text-gray-600">{user.deactivatedBy}</span>;
      },
    },
    {
      key: "reason",
      title: "Reason",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return (
          <span className="text-sm text-gray-500 italic">
            {user.reason || "—"}
          </span>
        );
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const user = record as unknown as DeactivatedUser;
        return (
          <button
            onClick={() => onReactivate?.(user.userId)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
          >
            Reactivate
          </button>
        );
      },
    },
  ];

  return (
    <CommonTable
      title=""
      description=""
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search deactivated users..."
      pageSize={10}
      searchKey={(record, searchTerm) => {
        const user = record as unknown as DeactivatedUser;
        return (
          user.userName.toLowerCase().includes(searchTerm) ||
          user.email.toLowerCase().includes(searchTerm) ||
          user.role.toLowerCase().includes(searchTerm) ||
          (user.reason?.toLowerCase().includes(searchTerm) ?? false)
        );
      }}
    />
  );
}
