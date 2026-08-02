"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, EyeOutlined } from "@ant-design/icons";
import { Lock } from "lucide-react";
import { Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";

type Package = {
  id: string;
  name: string;
  includedServices: string[];
  price: string;
  status: "Active" | "Inactive";
  description: string;
};

const mockPackages: Package[] = [
  { id: "PKG-001", name: "Basic Counselling Package", includedServices: ["Student Counselling", "University Application"], price: "AED 1,200", status: "Active", description: "Essential counselling and application support" },
  { id: "PKG-002", name: "Standard Admission Package", includedServices: ["Student Counselling", "University Application", "Admission Processing", "SOP Writing"], price: "AED 2,800", status: "Active", description: "Complete admission support package" },
  { id: "PKG-003", name: "Premium Visa Package", includedServices: ["Student Counselling", "University Application", "Admission Processing", "Visa Processing", "Pre-Departure Support"], price: "AED 4,500", status: "Active", description: "Full service package including visa processing" },
  { id: "PKG-004", name: "Scholarship Package", includedServices: ["Scholarship Application", "SOP Writing", "Document Translation"], price: "AED 1,800", status: "Active", description: "Focused package for scholarship applications" },
  { id: "PKG-005", name: "Document Support Package", includedServices: ["Document Translation", "SOP Writing"], price: "AED 800", status: "Active", description: "Document preparation and translation services" },
  { id: "PKG-006", name: "Complete Study Abroad Package", includedServices: ["Student Counselling", "University Application", "Admission Processing", "Visa Processing", "SOP Writing", "Document Translation", "Scholarship Application", "Pre-Departure Support"], price: "AED 6,500", status: "Active", description: "All-inclusive study abroad solution" },
];

const statusColorMap: Record<string, string> = { Active: "green", Inactive: "default" };

export default function ViewPackagesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [detailsModal, setDetailsModal] = useState<{ open: boolean; pkg: Package | null }>({ open: false, pkg: null });

  const filteredData = useMemo(() => {
    return mockPackages.filter((p) => {
      const matchesSearch = !searchTerm ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const columns = [
    { title: "Package ID", dataIndex: "id", width: 100, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Package Name", dataIndex: "name", width: 250, render: (v: string) => <span className="text-sm font-medium text-gray-900">{v}</span> },
    { title: "Included Services", dataIndex: "includedServices", width: 300, render: (services: string[]) => (
      <div className="flex flex-wrap gap-1">
        {services.slice(0, 3).map((s, i) => <Tag key={i} className="text-[10px]">{s}</Tag>)}
        {services.length > 3 && <Tag className="text-[10px]">+{services.length - 3} more</Tag>}
      </div>
    )},
    { title: "Price", dataIndex: "price", width: 130, render: (v: string) => <span className="text-sm font-semibold text-gray-900">{v}</span> },
    { title: "Status", dataIndex: "status", width: 100, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "", width: 60, render: (_: unknown, record: Package) => (
      <button onClick={() => setDetailsModal({ open: true, pkg: record })} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer" title="View Details">
        <EyeOutlined size={14} className="text-gray-400" />
      </button>
    )},
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">View Packages</h1>
          <p className="text-sm text-gray-500 mt-1">Read-only view of company-wide packages</p>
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
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-32" allowClear options={[
              { value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Package Details" open={detailsModal.open} onCancel={() => setDetailsModal({ open: false, pkg: null })} footer={[
        <Button key="close" onClick={() => setDetailsModal({ open: false, pkg: null })}>Close</Button>,
      ]} width={600}>
        {detailsModal.pkg && (
          <div className="py-2 space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">Package Name</p>
              <p className="text-sm font-semibold text-gray-900">{detailsModal.pkg.name}</p>
              <p className="text-xs text-gray-500 mt-1">{detailsModal.pkg.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Price</p>
                <p className="text-lg font-bold text-gray-900">{detailsModal.pkg.price}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 mb-1">Status</p>
                <Tag color={statusColorMap[detailsModal.pkg.status]}>{detailsModal.pkg.status}</Tag>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-2">Included Services ({detailsModal.pkg.includedServices.length})</p>
              <div className="space-y-2">
                {detailsModal.pkg.includedServices.map((service, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-semibold text-blue-600">{idx + 1}</div>
                    <span className="text-sm text-gray-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
