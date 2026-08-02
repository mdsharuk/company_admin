"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, DatePicker } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, UserPlus, Flame, CheckCircle, XCircle } from "lucide-react";
import { mockLeads } from "@/data/lead-management.data";
import type { Lead } from "@/types/lead.types";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

const branchLeads = mockLeads.filter((l) => l.branchId === "BR-001");

const statCards = [
  { label: "Total Branch Leads", value: String(branchLeads.length), change: "+18.2%", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
  { label: "New Leads", value: String(branchLeads.filter((l) => l.status === "New").length), change: "+22.5%", up: true, icon: UserPlus, color: "bg-emerald-50 text-emerald-600" },
  { label: "Hot Leads", value: String(branchLeads.filter((l) => l.priority === "Hot").length), change: "+8.1%", up: true, icon: Flame, color: "bg-amber-50 text-amber-600" },
  { label: "Converted", value: String(branchLeads.filter((l) => l.status === "Converted").length), change: "+15.3%", up: true, icon: CheckCircle, color: "bg-violet-50 text-violet-600" },
  { label: "Lost", value: String(branchLeads.filter((l) => l.status === "Lost").length), change: "-5.2%", up: false, icon: XCircle, color: "bg-rose-50 text-rose-600" },
];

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

export default function BranchLeadsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [sourceFilter, setSourceFilter] = useState<string>("");
  const [assignedFilter, setAssignedFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return branchLeads.filter((lead) => {
      const matchesSearch = !searchTerm ||
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm) ||
        lead.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || lead.status === statusFilter;
      const matchesSource = !sourceFilter || lead.source === sourceFilter;
      const matchesAssigned = !assignedFilter || lead.assignedTo === assignedFilter;
      return matchesSearch && matchesStatus && matchesSource && matchesAssigned;
    });
  }, [searchTerm, statusFilter, sourceFilter, assignedFilter]);

  const uniqueAssigned = [...new Set(branchLeads.map((l) => l.assignedTo).filter(Boolean))];
  const uniqueSources = [...new Set(branchLeads.map((l) => l.source))];

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("");
    setSourceFilter("");
    setAssignedFilter("");
  };

  const columns: ColumnsType<Lead> = [
    { title: "ID", dataIndex: "id", width: 90, fixed: "left", sorter: (a, b) => a.id.localeCompare(b.id), render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Name", dataIndex: "name", width: 200, fixed: "left", sorter: (a, b) => a.name.localeCompare(b.name), render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Phone", dataIndex: "phone", width: 150, ellipsis: true, render: (phone: string) => <span className="text-sm text-gray-600 whitespace-nowrap">{phone}</span> },
    { title: "Email", dataIndex: "email", width: 220, ellipsis: true, responsive: ["md"], render: (email: string) => <span className="text-sm text-gray-600">{email}</span> },
    { title: "Source", dataIndex: "source", width: 110, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 120, render: (status: string) => <Tag color={leadStatusColorMap[status] || "default"}>{status}</Tag> },
    { title: "Assigned To", dataIndex: "assignedTo", width: 140, responsive: ["md"], render: (v: string) => <span className="text-sm text-gray-600">{v || <span className="text-gray-400 italic">Unassigned</span>}</span> },
    { title: "Created", dataIndex: "createdAt", width: 110, responsive: ["lg"], sorter: (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(), render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Leads</h1>
          <p className="text-sm text-gray-500 mt-1">All leads belonging to this branch</p>
        </div>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Branch Leads" description="Branch-scoped leads with filters" />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, email, phone, ID..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={[
              { value: "New", label: "New" }, { value: "Contacted", label: "Contacted" }, { value: "Qualified", label: "Qualified" },
              { value: "Proposal", label: "Proposal" }, { value: "Negotiation", label: "Negotiation" }, { value: "Converted", label: "Converted" }, { value: "Lost", label: "Lost" },
            ]} />
            <Select placeholder="Source" value={sourceFilter || undefined} onChange={(v) => setSourceFilter(v || "")} className="w-36" allowClear options={uniqueSources.map((s) => ({ value: s, label: s }))} />
            <Select placeholder="Assigned To" value={assignedFilter || undefined} onChange={(v) => setAssignedFilter(v || "")} className="w-44" allowClear options={uniqueAssigned.map((a) => ({ value: a, label: a }))} />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1200 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20", "50"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
