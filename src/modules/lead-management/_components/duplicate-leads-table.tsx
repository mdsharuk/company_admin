"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import type { Lead } from "@/types/lead.types";
import { Button, message } from "antd";

type DuplicateLeadsTableProps = {
  data: Lead[];
  onMerge?: (keepId: string, discardId: string) => void;
  onKeepBoth?: (leadId: string) => void;
};

export function DuplicateLeadsTable({ data, onMerge, onKeepBoth }: DuplicateLeadsTableProps) {
  const router = useRouter();
  const duplicateGroups = data.filter((l) => l.isDuplicate);

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "Lead ID",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="font-mono text-xs text-gray-600">{lead.id}</span>;
      },
    },
    {
      key: "name",
      title: "Name",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="font-semibold text-gray-900 text-sm">{lead.name}</span>;
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-sm text-gray-500">{lead.email}</span>;
      },
    },
    {
      key: "phone",
      title: "Phone",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-sm text-gray-600">{lead.phone}</span>;
      },
    },
    {
      key: "source",
      title: "Source",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-sm text-gray-600">{lead.source}</span>;
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
            {lead.status}
          </span>
        );
      },
    },
    {
      key: "duplicateOfId",
      title: "Possible Match",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return lead.duplicateOfId ? (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            {lead.duplicateOfId}
          </span>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        );
      },
    },
    {
      key: "createdAt",
      title: "Created",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-xs text-gray-500">{new Date(lead.createdAt).toLocaleDateString()}</span>;
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return (
          <div className="flex items-center gap-2">
            <Button
              size="small"
              type="link"
              className="!text-blue-600 !font-medium"
              onClick={() => {
                if (lead.duplicateOfId) {
                  onMerge?.(lead.duplicateOfId, lead.id);
                  message.success("Leads merged successfully");
                }
              }}
            >
              Merge
            </Button>
            <span className="text-gray-200">|</span>
            <Button
              size="small"
              type="link"
              className="!text-emerald-600 !font-medium"
              onClick={() => {
                onKeepBoth?.(lead.id);
                message.success("Marked as separate leads");
              }}
            >
              Keep Both
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <CommonTable
      title=""
      description=""
      data={duplicateGroups as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search duplicate leads..."
      searchKey={(record, searchTerm) => {
        const lead = record as unknown as Lead;
        return (
          lead.name.toLowerCase().includes(searchTerm) ||
          lead.email.toLowerCase().includes(searchTerm) ||
          lead.phone.includes(searchTerm)
        );
      }}
      pageSize={10}
      onRowClick={(record) => {
        const lead = record as unknown as Lead;
        router.push(`/company-admin/lead-management/all-leads?view=${lead.id}`);
      }}
    />
  );
}
