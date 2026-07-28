"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Role } from "@/types/role-permission.types";
import { Shield, ShieldOff } from "lucide-react";

type RoleListTableProps = {
  data: Role[];
  onAdd?: () => void;
  onEdit?: (roleId: string) => void;
  onDelete?: (roleId: string) => void;
};

const typeColorMap: Record<string, string> = {
  Default: "bg-blue-50 text-blue-600 border border-blue-200",
  Custom: "bg-purple-50 text-purple-600 border border-purple-200",
};

export function RoleListTable({ data, onAdd, onEdit, onDelete }: RoleListTableProps) {
  const filters: CommonTableFilter[] = [
    {
      key: "type",
      label: "Type",
      options: [
        { label: "Default", value: "Default" },
        { label: "Custom", value: "Custom" },
      ],
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      title: "Role Name",
      render: (_value, record) => {
        const role = record as unknown as Role;
        return (
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${role.type === "Custom" ? "bg-purple-50" : "bg-blue-50"}`}>
              {role.type === "Custom" ? (
                <ShieldOff size={16} className="text-purple-600" />
              ) : (
                <Shield size={16} className="text-blue-600" />
              )}
            </div>
            <span className="font-semibold text-gray-900 text-sm">{role.name}</span>
          </div>
        );
      },
    },
    {
      key: "userCount",
      title: "Users",
      render: (_value, record) => {
        const role = record as unknown as Role;
        return (
          <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 text-xs font-semibold text-gray-700 bg-gray-100 rounded-full">
            {role.userCount}
          </span>
        );
      },
    },
    {
      key: "type",
      title: "Type",
      render: (_value, record) => {
        const role = record as unknown as Role;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeColorMap[role.type]}`}>
            {role.type}
          </span>
        );
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const role = record as unknown as Role;
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit?.(role.id)}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Edit
            </button>
            {role.type === "Custom" && (
              <>
                <span className="text-gray-200">|</span>
                <button
                  onClick={() => onDelete?.(role.id)}
                  className="text-xs font-medium text-red-500 hover:text-red-600 transition-colors"
                >
                  Delete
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
      title=""
      description=""
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search roles..."
      addButtonLabel="Add Custom Role"
      onAdd={onAdd}
      searchKey={(record, searchTerm) => {
        const role = record as unknown as Role;
        return (
          role.name.toLowerCase().includes(searchTerm) ||
          role.description.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
