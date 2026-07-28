"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Branch } from "@/types/branch.types";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

type BranchListTableProps = {
  data: Branch[];
  onAdd?: () => void;
};

const statusColorMap: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  Inactive: "bg-gray-100 text-gray-500 border border-gray-200",
};

export function BranchListTable({ data, onAdd }: BranchListTableProps) {
  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      title: "Branch Name",
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <div>
            <p className="font-semibold text-gray-900 text-sm">{branch.name}</p>
            <p className="text-xs text-gray-400 mt-0.5">{branch.id}</p>
          </div>
        );
      },
    },
    {
      key: "location",
      title: "Location",
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <div>
            <p className="text-sm text-gray-700">{branch.city}, {branch.country}</p>
            <p className="text-xs text-gray-400 mt-0.5">{branch.address}</p>
          </div>
        );
      },
    },
    {
      key: "manager",
      title: "Manager",
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <span className="text-sm text-gray-700">{branch.manager}</span>
        );
      },
    },
    {
      key: "totalUsers",
      title: "Users",
      hideOnMobile: true,
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-full border border-blue-100">
            {branch.totalUsers}
          </span>
        );
      },
    },
    {
      key: "totalLeads",
      title: "Leads",
      hideOnMobile: true,
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 text-xs font-semibold text-violet-700 bg-violet-50 rounded-full border border-violet-100">
            {branch.totalLeads}
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[branch.status] || "bg-gray-100 text-gray-500"}`}>
            {branch.status}
          </span>
        );
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const branch = record as unknown as Branch;
        return (
          <div className="flex items-center gap-2">
            <Link
              href={`/company-admin/branch-management/branch-users?branch=${branch.id}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Users <ExternalLink size={10} />
            </Link>
            <span className="text-gray-200">|</span>
            <Link
              href={`/company-admin/branch-management/branch-performance?branch=${branch.id}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Performance <ExternalLink size={10} />
            </Link>
          </div>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Branch List"
      description="Manage all company branches and their details"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search branches..."
      addButtonLabel="Add Branch"
      onAdd={onAdd}
      searchKey={(record, searchTerm) => {
        const branch = record as unknown as Branch;
        return (
          branch.name.toLowerCase().includes(searchTerm) ||
          branch.location.toLowerCase().includes(searchTerm) ||
          branch.manager.toLowerCase().includes(searchTerm) ||
          branch.city.toLowerCase().includes(searchTerm) ||
          branch.country.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
