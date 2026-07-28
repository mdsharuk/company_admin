"use client";

import React, { useState } from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { User } from "@/types/user-management.types";
import { Select, Checkbox, message } from "antd";

type RoleAssignmentTableProps = {
  data: User[];
};

const roleColorMap: Record<string, string> = {
  "Branch Manager": "bg-purple-50 text-purple-600 border border-purple-200",
  "Senior Counsellor": "bg-blue-50 text-blue-600 border border-blue-200",
  "Counsellor": "bg-green-50 text-green-600 border border-green-200",
  "Junior Counsellor": "bg-gray-100 text-gray-600 border border-gray-200",
  "Marketing Executive": "bg-orange-50 text-orange-600 border border-orange-200",
  "Admin": "bg-red-50 text-red-600 border border-red-200",
  "Viewer": "bg-slate-50 text-slate-600 border border-slate-200",
};

const roleOptions = [
  { label: "Branch Manager", value: "Branch Manager" },
  { label: "Senior Counsellor", value: "Senior Counsellor" },
  { label: "Counsellor", value: "Counsellor" },
  { label: "Junior Counsellor", value: "Junior Counsellor" },
  { label: "Marketing Executive", value: "Marketing Executive" },
  { label: "Admin", value: "Admin" },
  { label: "Viewer", value: "Viewer" },
];

export function RoleAssignmentTable({ data }: RoleAssignmentTableProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [bulkRole, setBulkRole] = useState<string>("");

  const roleNames = [...new Set(data.map((u) => u.role))];

  const filters: CommonTableFilter[] = [
    {
      key: "role",
      label: "Current Role",
      options: roleNames.map((r) => ({ label: r, value: r })),
    },
  ];

  const handleRoleChange = (userId: string, newRole: string) => {
    // TODO: API call to update role
    message.success(`Role updated to ${newRole}`);
  };

  const handleBulkAssign = () => {
    if (!bulkRole) {
      message.warning("Please select a role");
      return;
    }
    // TODO: API call to bulk assign
    message.success(`Role ${bulkRole} assigned to ${selectedUsers.length} users`);
    setSelectedUsers([]);
    setBulkRole("");
  };

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "select",
      title: "",
      widthClassName: "w-12",
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <Checkbox
            checked={selectedUsers.includes(user.id)}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedUsers((prev) => [...prev, user.id]);
              } else {
                setSelectedUsers((prev) => prev.filter((id) => id !== user.id));
              }
            }}
          />
        );
      },
    },
    {
      key: "name",
      title: "User Name",
      render: (_value, record) => {
        const user = record as unknown as User;
        return <span className="font-semibold text-gray-900 text-sm">{user.name}</span>;
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as User;
        return <span className="text-sm text-gray-500">{user.email}</span>;
      },
    },
    {
      key: "currentRole",
      title: "Current Role",
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColorMap[user.role] || "bg-gray-100 text-gray-600 border border-gray-200"}`}>
            {user.role}
          </span>
        );
      },
    },
    {
      key: "branch",
      title: "Branch",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <span className="text-sm text-gray-500">{user.branch}</span>
        );
      },
    },
    {
      key: "newRole",
      title: "New Role",
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <Select
            defaultValue={user.role}
            onChange={(value) => handleRoleChange(user.id, value)}
            options={roleOptions}
            className="!min-w-[160px]"
            size="small"
          />
        );
      },
    },
  ];

  return (
    <div>
      {/* Bulk Action Bar */}
      {selectedUsers.length > 0 && (
        <div className="flex items-center gap-4 p-4 mb-4 bg-blue-50 border border-blue-200 rounded-xl">
          <span className="text-sm font-medium text-blue-700">
            {selectedUsers.length} user(s) selected
          </span>
          <Select
            value={bulkRole || undefined}
            onChange={setBulkRole}
            placeholder="Select role"
            className="!min-w-[180px]"
            options={roleOptions}
          />
          <button
            onClick={handleBulkAssign}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors"
            style={{ color: "#fff", backgroundColor: "#0B3A5D" }}
          >
            Assign Role
          </button>
          <button
            onClick={() => setSelectedUsers([])}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear Selection
          </button>
        </div>
      )}

      <CommonTable
        title=""
        description=""
        data={data as unknown as Record<string, unknown>[]}
        columns={columns}
        filters={filters}
        searchPlaceholder="Search users..."
        pageSize={10}
        searchKey={(record, searchTerm) => {
          const user = record as unknown as User;
          return (
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm)
          );
        }}
      />
    </div>
  );
}
