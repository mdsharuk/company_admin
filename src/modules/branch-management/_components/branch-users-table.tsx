"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { BranchUser } from "@/types/branch.types";
import { mockBranches } from "@/data/branch.data";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

type BranchUsersTableProps = {
  data: BranchUser[];
  onAssignUser?: () => void;
};

const statusColorMap: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  Inactive: "bg-gray-100 text-gray-500 border border-gray-200",
  Suspended: "bg-red-50 text-red-500 border border-red-200",
};

const roleColorMap: Record<string, string> = {
  "Branch Manager": "bg-purple-50 text-purple-600 border border-purple-200",
  "Senior Counsellor": "bg-blue-50 text-blue-600 border border-blue-200",
  "Counsellor": "bg-green-50 text-green-600 border border-green-200",
  "Junior Counsellor": "bg-gray-100 text-gray-600 border border-gray-200",
  "Marketing Executive": "bg-orange-50 text-orange-600 border border-orange-200",
};

export function BranchUsersTable({ data, onAssignUser }: BranchUsersTableProps) {
  const branchOptions = mockBranches.map((b) => ({
    label: b.name,
    value: b.name,
  }));

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
        { label: "Suspended", value: "Suspended" },
      ],
    },
    {
      key: "branchName",
      label: "Branch",
      options: branchOptions,
    },
    {
      key: "role",
      label: "Role",
      options: [
        { label: "Branch Manager", value: "Branch Manager" },
        { label: "Senior Counsellor", value: "Senior Counsellor" },
        { label: "Counsellor", value: "Counsellor" },
        { label: "Junior Counsellor", value: "Junior Counsellor" },
        { label: "Marketing Executive", value: "Marketing Executive" },
      ],
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "userName",
      title: "User Name",
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        return <span className="font-semibold text-gray-900 text-sm">{user.userName}</span>;
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        return <span className="text-sm text-gray-500">{user.email}</span>;
      },
    },
    {
      key: "branchName",
      title: "Branch",
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-50 text-slate-600 border border-slate-200">
            {user.branchName}
          </span>
        );
      },
    },
    {
      key: "role",
      title: "Role",
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColorMap[user.role] || "bg-gray-100 text-gray-600 border border-gray-200"}`}>
            {user.role}
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[user.status] || "bg-gray-100 text-gray-500"}`}>
            {user.status}
          </span>
        );
      },
    },
    {
      key: "lastLogin",
      title: "Last Login",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        const date = dayjs(user.lastLogin);
        return <span className="text-sm text-gray-700">{date.format("MMM D, YYYY")}</span>;
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const user = record as unknown as BranchUser;
        return (
          <div className="flex items-center gap-2">
            <button className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
              Edit
            </button>
            {user.status === "Active" && (
              <>
                <span className="text-gray-200">|</span>
                <button className="text-xs font-medium text-red-500 hover:text-red-600 transition-colors cursor-pointer">
                  Deactivate
                </button>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Branch Users"
      description="View and manage users assigned to branches"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search users..."
      addButtonLabel="Assign User to Branch"
      onAdd={onAssignUser}
      searchKey={(record, searchTerm) => {
        const user = record as unknown as BranchUser;
        return (
          user.userName.toLowerCase().includes(searchTerm) ||
          user.email.toLowerCase().includes(searchTerm) ||
          user.role.toLowerCase().includes(searchTerm) ||
          user.branchName.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
