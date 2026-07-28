"use client";

import React, { useState } from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { Button, Input, message } from "antd";
import { CheckCircle, XCircle } from "lucide-react";
import type { DocumentRecord } from "@/types/document-management.types";

type AllDocumentsTableProps = {
  data: DocumentRecord[];
  statusFilter?: string;
  onVerify?: (id: string) => void;
  onReject?: (id: string, reason: string) => void;
};

const statusColor: Record<string, string> = {
  Pending: "bg-amber-100 text-amber-700 border border-amber-200",
  Verified: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Rejected: "bg-red-100 text-red-700 border border-red-200",
};

export function AllDocumentsTable({ data, statusFilter, onVerify, onReject }: AllDocumentsTableProps) {
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const filteredData = statusFilter ? data.filter((d) => d.status === statusFilter) : data;

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [
      { label: "Pending", value: "Pending" },
      { label: "Verified", value: "Verified" },
      { label: "Rejected", value: "Rejected" },
    ]},
    { key: "relatedTo", label: "Related To", options: [
      { label: "Student", value: "Student" },
      { label: "Application", value: "Application" },
      { label: "Visa", value: "Visa" },
    ]},
    { key: "category", label: "Category", options: [
      { label: "Academic", value: "Academic" },
      { label: "Identity", value: "Identity" },
      { label: "Financial", value: "Financial" },
      { label: "Statement of Purpose", value: "Statement of Purpose" },
      { label: "Letter of Recommendation", value: "Letter of Recommendation" },
      { label: "English Score", value: "English Score" },
    ]},
  ];

  const handleReject = (id: string) => {
    if (!rejectReason.trim()) { message.error("Please enter a rejection reason"); return; }
    onReject?.(id, rejectReason);
    setRejectingId(null);
    setRejectReason("");
    message.success("Document rejected");
  };

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "id", title: "ID", render: (_v, r) => <span className="font-mono text-xs text-gray-500">{(r as unknown as DocumentRecord).id}</span> },
    { key: "fileName", title: "File Name", render: (_v, r) => <span className="font-semibold text-gray-900 text-sm">{(r as unknown as DocumentRecord).fileName}</span> },
    { key: "relatedTo", title: "Related To", render: (_v, r) => {
      const doc = r as unknown as DocumentRecord;
      return <span className="text-sm text-gray-900">{doc.relatedName} <span className="text-xs text-gray-500">({doc.relatedTo})</span></span>;
    }},
    { key: "category", title: "Category", hideOnMobile: true, render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as DocumentRecord).category}</span> },
    { key: "status", title: "Status", render: (_v, r) => {
      const status = (r as unknown as DocumentRecord).status;
      return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[status]}`}>{status}</span>;
    }},
    { key: "uploadedDate", title: "Uploaded Date", hideOnMobile: true, render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as DocumentRecord).uploadedDate}</span> },
  ];

  if (onVerify || onReject) {
    columns.push({
      key: "actions",
      title: "Actions",
      render: (_v, r) => {
        const doc = r as unknown as DocumentRecord;
        if (doc.status !== "Pending") return <span className="text-xs text-gray-400">—</span>;
        return (
          <div className="flex items-center gap-1">
            <Button size="small" type="primary" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" icon={<CheckCircle size={12} />} onClick={() => { onVerify?.(doc.id); message.success("Document verified"); }}>Verify</Button>
            <Button size="small" style={{ color: "#fff", backgroundColor: "#EF4444", borderColor: "#EF4444" }} icon={<XCircle size={12} />} onClick={() => setRejectingId(doc.id)}>Reject</Button>
          </div>
        );
      },
    });
  }

  return (
    <>
      <CommonTable
        title={statusFilter ? `${statusFilter} Documents` : "All Documents"}
        description="Manage and verify student documents"
        data={filteredData as unknown as Record<string, unknown>[]}
        columns={columns}
        filters={filters}
        searchPlaceholder="Search by file name or student..."
        searchKey={(r, s) => {
          const d = r as unknown as DocumentRecord;
          return d.fileName.toLowerCase().includes(s) || d.relatedName.toLowerCase().includes(s);
        }}
        pageSize={10}
      />
      {rejectingId && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Rejection Reason</h3>
            <Input.TextArea value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} rows={3} placeholder="Enter reason for rejection..." className="mb-4" />
            <div className="flex justify-end gap-2">
              <Button onClick={() => { setRejectingId(null); setRejectReason(""); }}>Cancel</Button>
              <Button danger onClick={() => handleReject(rejectingId)}>Reject</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
