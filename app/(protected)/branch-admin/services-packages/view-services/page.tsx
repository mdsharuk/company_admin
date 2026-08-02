"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Lock } from "lucide-react";

type Service = {
  id: string;
  name: string;
  category: string;
  price: string;
  status: "Active" | "Inactive";
  description: string;
};

const mockServices: Service[] = [
  { id: "SRV-001", name: "Student Counselling", category: "Counselling", price: "AED 500", status: "Active", description: "One-on-one counselling sessions with experienced education consultants" },
  { id: "SRV-002", name: "University Application", category: "Application", price: "AED 800", status: "Active", description: "Complete university application processing and submission" },
  { id: "SRV-003", name: "Admission Processing", category: "Application", price: "AED 1,200", status: "Active", description: "End-to-end admission processing including document verification" },
  { id: "SRV-004", name: "Visa Processing", category: "Visa", price: "AED 1,500", status: "Active", description: "Complete visa application processing and follow-up" },
  { id: "SRV-005", name: "SOP Writing", category: "Documentation", price: "AED 600", status: "Active", description: "Professional Statement of Purpose writing assistance" },
  { id: "SRV-006", name: "Document Translation", category: "Documentation", price: "AED 300", status: "Active", description: "Certified document translation services" },
  { id: "SRV-007", name: "Scholarship Application", category: "Application", price: "AED 900", status: "Active", description: "Scholarship search and application assistance" },
  { id: "SRV-008", name: "Pre-Departure Support", category: "Support", price: "AED 400", status: "Active", description: "Pre-departure orientation and travel assistance" },
  { id: "SRV-009", name: "Accommodation Assistance", category: "Support", price: "AED 250", status: "Inactive", description: "Help with finding student accommodation" },
  { id: "SRV-010", name: "Insurance Guidance", category: "Support", price: "AED 150", status: "Active", description: "Student health insurance guidance and setup" },
];

const statusColorMap: Record<string, string> = { Active: "green", Inactive: "default" };
const categoryColorMap: Record<string, string> = { Counselling: "blue", Application: "purple", Visa: "orange", Documentation: "cyan", Support: "green" };

export default function ViewServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockServices.filter((s) => {
      const matchesSearch = !searchTerm ||
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !categoryFilter || s.category === categoryFilter;
      const matchesStatus = !statusFilter || s.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchTerm, categoryFilter, statusFilter]);

  const uniqueCategories = [...new Set(mockServices.map((s) => s.category))];

  const columns = [
    { title: "Service ID", dataIndex: "id", width: 100, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Service Name", dataIndex: "name", width: 220, render: (v: string) => <span className="text-sm font-medium text-gray-900">{v}</span> },
    { title: "Category", dataIndex: "category", width: 140, render: (v: string) => <Tag color={categoryColorMap[v] || "default"}>{v}</Tag> },
    { title: "Description", dataIndex: "description", width: 350, responsive: ["lg" as const], ellipsis: true, render: (v: string) => <span className="text-sm text-gray-500">{v}</span> },
    { title: "Price", dataIndex: "price", width: 120, render: (v: string) => <span className="text-sm font-semibold text-gray-900">{v}</span> },
    { title: "Status", dataIndex: "status", width: 100, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">View Services</h1>
          <p className="text-sm text-gray-500 mt-1">Read-only view of company-wide services</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 rounded-lg">
          <Lock size={14} className="text-amber-600" />
          <span className="text-xs font-medium text-amber-700">View Only — Managed by Company Admin</span>
        </div>
      </div>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, ID..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Category" value={categoryFilter || undefined} onChange={(v) => setCategoryFilter(v || "")} className="w-40" allowClear options={uniqueCategories.map((c) => ({ value: c, label: c }))} />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-32" allowClear options={[
              { value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setCategoryFilter(""); setStatusFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
