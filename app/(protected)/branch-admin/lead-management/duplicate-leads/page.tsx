"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Button, Modal, message } from "antd";
import { SearchOutlined, ReloadOutlined, MergeCellsOutlined, CheckOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import type { Lead } from "@/types/lead.types";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

const duplicateLeads = mockLeads.filter((l) => l.branchId === "BR-001" && l.isDuplicate);

const leadStatusColorMap: Record<string, string> = {
  New: "blue", Contacted: "gold", Qualified: "purple", Proposal: "geekblue",
  Negotiation: "orange", Converted: "green", Lost: "red",
};

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function DuplicateLeadsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [mergeModal, setMergeModal] = useState<{ open: boolean; lead: Lead | null }>({ open: false, lead: null });
  const [keepBothModal, setKeepBothModal] = useState<{ open: boolean; lead: Lead | null }>({ open: false, lead: null });
  const [selectedKeep, setSelectedKeep] = useState<string>("");

  const filteredData = useMemo(() => {
    return duplicateLeads.filter((lead) => {
      return !searchTerm ||
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm);
    });
  }, [searchTerm]);

  const handleMerge = (lead: Lead) => {
    console.log("Merging duplicate lead:", lead.id);
    message.success(`Lead ${lead.id} merged successfully`);
    setMergeModal({ open: false, lead: null });
  };

  const handleKeepBoth = (lead: Lead) => {
    console.log("Keeping both leads:", lead.id);
    message.success(`Both versions of lead ${lead.id} kept as separate records`);
    setKeepBothModal({ open: false, lead: null });
    setSelectedKeep("");
  };

  const columns: ColumnsType<Lead> = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Name", dataIndex: "name", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Phone", dataIndex: "phone", width: 150, render: (phone: string) => <span className="text-sm text-gray-600">{phone}</span> },
    { title: "Email", dataIndex: "email", width: 220, responsive: ["md"], render: (email: string) => <span className="text-sm text-gray-600">{email}</span> },
    { title: "Status", dataIndex: "status", width: 120, render: (status: string) => <Tag color={leadStatusColorMap[status] || "default"}>{status}</Tag> },
    { title: "Source", dataIndex: "source", width: 110, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Created", dataIndex: "createdAt", width: 110, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Actions", width: 180, render: (_: unknown, record: Lead) => (
        <div className="flex items-center gap-2">
          <button onClick={() => setMergeModal({ open: true, lead: record })} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
            <MergeCellsOutlined size={12} /> Merge
          </button>
          <button onClick={() => setKeepBothModal({ open: true, lead: record })} className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer">
            <CheckOutlined size={12} /> Keep Both
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Duplicate Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads flagged as duplicates — merge into one record or keep both as separate entries</p>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Duplicate Leads" description={`${duplicateLeads.length} potential duplicates found`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, email, phone..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => setSearchTerm("")}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Merge Duplicate Lead" open={mergeModal.open} onOk={() => mergeModal.lead && handleMerge(mergeModal.lead)} onCancel={() => setMergeModal({ open: false, lead: null })} okText="Merge" okButtonProps={{ danger: true }}>
        <div className="py-2">
          <p className="text-sm text-gray-600 mb-2">You are about to merge duplicate lead:</p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <p className="text-sm font-medium text-gray-900">{mergeModal.lead?.name}</p>
            <p className="text-xs text-gray-500">{mergeModal.lead?.id} | {mergeModal.lead?.email} | {mergeModal.lead?.phone}</p>
          </div>
          <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-2.5">This action will combine the lead records. The more recent data will take precedence for conflicting fields.</p>
        </div>
      </Modal>

      <Modal title="Keep Both Leads" open={keepBothModal.open} onOk={() => keepBothModal.lead && handleKeepBoth(keepBothModal.lead)} onCancel={() => { setKeepBothModal({ open: false, lead: null }); setSelectedKeep(""); }} okText="Keep Both">
        <div className="py-2">
          <p className="text-sm text-gray-600 mb-2">Keep both versions of this lead as separate records:</p>
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <p className="text-sm font-medium text-gray-900">{keepBothModal.lead?.name}</p>
            <p className="text-xs text-gray-500">{keepBothModal.lead?.id} | {keepBothModal.lead?.email} | {keepBothModal.lead?.phone}</p>
          </div>
          <p className="text-xs text-gray-500">Both records will remain in the system as separate leads.</p>
        </div>
      </Modal>
    </div>
  );
}
