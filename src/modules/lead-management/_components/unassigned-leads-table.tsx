"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Lead } from "@/types/lead.types";
import { Select, Button, message } from "antd";
import { counsellorOptions } from "@/data/lead-management.data";

type UnassignedLeadsTableProps = {
  data: Lead[];
  onAssign?: (leadId: string, counsellorId: string, counsellorName: string) => void;
};

const sourceColorMap: Record<string, string> = {
  Website: "bg-blue-50 text-blue-600",
  Facebook: "bg-blue-50 text-blue-500",
  Instagram: "bg-pink-50 text-pink-600",
  "Google Ads": "bg-green-50 text-green-600",
  Referral: "bg-violet-50 text-violet-600",
  "Walk-in": "bg-amber-50 text-amber-600",
  Agent: "bg-cyan-50 text-cyan-600",
  Other: "bg-gray-50 text-gray-600",
};

export function UnassignedLeadsTable({ data, onAssign }: UnassignedLeadsTableProps) {
  const router = useRouter();
  const [assigningLeadId, setAssigningLeadId] = useState<string | null>(null);
  const [selectedCounsellor, setSelectedCounsellor] = useState<string>("");

  const sources = [...new Set(data.map((l) => l.source))];

  const filters: CommonTableFilter[] = [
    {
      key: "source",
      label: "Source",
      options: sources.map((s) => ({ label: s, value: s })),
    },
  ];

  const handleAssign = (leadId: string) => {
    if (!selectedCounsellor) {
      message.warning("Please select a counsellor");
      return;
    }
    const counsellor = counsellorOptions.find((c) => c.value === selectedCounsellor);
    onAssign?.(leadId, selectedCounsellor, counsellor?.label || "");
    setAssigningLeadId(null);
    setSelectedCounsellor("");
    message.success("Lead assigned successfully");
  };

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
      hideOnMobile: true,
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
        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${sourceColorMap[lead.source] || "bg-gray-100 text-gray-600"}`}>
            {lead.source}
          </span>
        );
      },
    },
    {
      key: "country",
      title: "Country",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-sm text-gray-600">{lead.country}</span>;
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
      title: "Action",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        if (assigningLeadId === lead.id) {
          return (
            <div className="flex items-center gap-1">
              <Select
                className="!w-32"
                size="small"
                placeholder="Select"
                value={selectedCounsellor || undefined}
                onChange={setSelectedCounsellor}
                options={counsellorOptions}
                showSearch
              />
              <Button size="small" type="primary" className="!bg-blue-600 !border-blue-600" onClick={() => handleAssign(lead.id)}>
                Assign
              </Button>
              <Button size="small" onClick={() => { setAssigningLeadId(null); setSelectedCounsellor(""); }}>
                Cancel
              </Button>
            </div>
          );
        }
        return (
          <Button size="small" type="link" className="!text-blue-600 !font-medium" onClick={() => setAssigningLeadId(lead.id)}>
            Assign
          </Button>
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
      searchPlaceholder="Search unassigned leads..."
      searchKey={(record, searchTerm) => {
        const lead = record as unknown as Lead;
        return (
          lead.name.toLowerCase().includes(searchTerm) ||
          lead.email.toLowerCase().includes(searchTerm) ||
          lead.phone.includes(searchTerm)
        );
      }}
      onRowClick={(record) => {
        const lead = record as unknown as Lead;
        router.push(`/company-admin/lead-management/all-leads?view=${lead.id}`);
      }}
      pageSize={10}
    />
  );
}
