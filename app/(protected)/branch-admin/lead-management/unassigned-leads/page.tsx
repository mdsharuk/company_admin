"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, UserAddOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockLeads } from "@/data/lead-management.data";
import type { Lead } from "@/types/lead.types";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

const branchStaff = ["Mariam Saeed", "Hassan Ibrahim", "Aisha Malik", "Youssef Al-Mansoori", "Layla Ahmed"];
const unassignedLeads = mockLeads.filter((l) => l.branchId === "BR-001" && (!l.assignedTo || l.assignedTo === ""));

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

export default function UnassignedLeadsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [sourceFilter, setSourceFilter] = useState<string>("");
  const [assignModal, setAssignModal] = useState<{ open: boolean; lead: Lead | null }>({ open: false, lead: null });
  const [selectedAssignee, setSelectedAssignee] = useState("");

  const filteredData = useMemo(() => {
    return unassignedLeads.filter((lead) => {
      const matchesSearch = !searchTerm ||
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm);
      const matchesStatus = !statusFilter || lead.status === statusFilter;
      const matchesSource = !sourceFilter || lead.source === sourceFilter;
      return matchesSearch && matchesStatus && matchesSource;
    });
  }, [searchTerm, statusFilter, sourceFilter]);

  const uniqueSources = [...new Set(unassignedLeads.map((l) => l.source))];

  const handleAssign = () => {
    if (assignModal.lead && selectedAssignee) {
      console.log("Assigning", assignModal.lead.id, "to", selectedAssignee);
      setAssignModal({ open: false, lead: null });
      setSelectedAssignee("");
    }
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
    { title: "Source", dataIndex: "source", width: 110, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 120, render: (status: string) => <Tag color={leadStatusColorMap[status] || "default"}>{status}</Tag> },
    { title: "Created", dataIndex: "createdAt", width: 110, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Action", width: 100, render: (_: unknown, record: Lead) => (
        <button onClick={() => setAssignModal({ open: true, lead: record })} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
          <UserAddOutlined size={12} /> Assign
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Unassigned Leads</h1>
        <p className="text-sm text-gray-500 mt-1">Leads without an assigned counsellor — click Assign to allocate</p>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Unassigned Leads" description={`${unassignedLeads.length} leads awaiting assignment`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, email, phone..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={[
              { value: "New", label: "New" }, { value: "Contacted", label: "Contacted" }, { value: "Qualified", label: "Qualified" },
              { value: "Proposal", label: "Proposal" }, { value: "Converted", label: "Converted" }, { value: "Lost", label: "Lost" },
            ]} />
            <Select placeholder="Source" value={sourceFilter || undefined} onChange={(v) => setSourceFilter(v || "")} className="w-36" allowClear options={uniqueSources.map((s) => ({ value: s, label: s }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); setSourceFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Assign Lead" open={assignModal.open} onOk={handleAssign} onCancel={() => setAssignModal({ open: false, lead: null })} okButtonProps={{ disabled: !selectedAssignee }} okText="Assign">
        <div className="py-2">
          <p className="text-sm text-gray-600 mb-1">Lead: <strong>{assignModal.lead?.name}</strong> ({assignModal.lead?.id})</p>
          <p className="text-sm text-gray-600 mb-1">Phone: {assignModal.lead?.phone}</p>
          <p className="text-sm text-gray-600 mb-3">Source: {assignModal.lead?.source}</p>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">Assign To</label>
          <select value={selectedAssignee} onChange={(e) => setSelectedAssignee(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
            <option value="">Select counsellor</option>
            {branchStaff.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </Modal>
    </div>
  );
}
