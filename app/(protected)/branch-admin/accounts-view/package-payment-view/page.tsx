"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, EyeOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, FileText, CheckCircle, TrendingUp } from "lucide-react";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

interface PackagePayment {
  id: string;
  studentName: string;
  packageName: string;
  packageAmount: number;
  paidAmount: number;
  balance: number;
  status: string;
  date: string;
}

const mockPackagePayments: PackagePayment[] = [
  { id: "PKG-001", studentName: "Tanvir Ahmed", packageName: "Premium Visa Package", packageAmount: 5000, paidAmount: 5000, balance: 0, status: "Fully Paid", date: "2026-01-10" },
  { id: "PKG-002", studentName: "Fatima Khan", packageName: "University Admission Pro", packageAmount: 350000, paidAmount: 200000, balance: 150000, status: "Partially Paid", date: "2026-01-18" },
  { id: "PKG-003", studentName: "James Wilson", packageName: "UK Student Package", packageAmount: 4200, paidAmount: 4200, balance: 0, status: "Fully Paid", date: "2026-02-05" },
  { id: "PKG-004", studentName: "Rafiq Hassan", packageName: "USA F-1 Complete", packageAmount: 8500, paidAmount: 3500, balance: 5000, status: "Partially Paid", date: "2026-02-14" },
  { id: "PKG-005", studentName: "Ayesha Siddiqui", packageName: "Canada Express Package", packageAmount: 6000, paidAmount: 0, balance: 6000, status: "Partially Paid", date: "2026-02-20" },
  { id: "PKG-006", studentName: "David Chen", packageName: "Australia Student Visa", packageAmount: 5500, paidAmount: 4000, balance: 1500, status: "Partially Paid", date: "2026-03-01" },
  { id: "PKG-007", studentName: "Sarah Johnson", packageName: "UK Tier 4 Package", packageAmount: 3800, paidAmount: 3800, balance: 0, status: "Fully Paid", date: "2026-03-08" },
  { id: "PKG-008", studentName: "Imran Malik", packageName: "Europe Schengen Package", packageAmount: 4800, paidAmount: 1200, balance: 3600, status: "Partially Paid", date: "2026-03-15" },
];

const statusColorMap: Record<string, string> = {
  "Fully Paid": "green",
  "Partially Paid": "orange",
};

const currencySymbol = "Tk";

export default function PackagePaymentViewPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [packageFilter, setPackageFilter] = useState<string>("");
  const [detailsModal, setDetailsModal] = useState<PackagePayment | null>(null);

  const filteredData = useMemo(() => {
    return mockPackagePayments.filter((p) => {
      const matchesSearch = !searchTerm ||
        p.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.packageName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || p.status === statusFilter;
      const matchesPackage = !packageFilter || p.packageName === packageFilter;
      return matchesSearch && matchesStatus && matchesPackage;
    });
  }, [searchTerm, statusFilter, packageFilter]);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("");
    setPackageFilter("");
  };

  const totalPackages = filteredData.length;
  const fullyPaid = filteredData.filter((p) => p.status === "Fully Paid").length;
  const partiallyPaid = filteredData.filter((p) => p.status === "Partially Paid").length;
  const totalRevenue = filteredData.reduce((sum, p) => sum + p.paidAmount, 0);

  const statCards = [
    { label: "Total Packages", value: String(totalPackages), change: "+12.5%", up: true, icon: FileText, color: "bg-blue-50 text-blue-600" },
    { label: "Fully Paid", value: String(fullyPaid), change: "+20.0%", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Partially Paid", value: String(partiallyPaid), change: "+8.5%", up: true, icon: DollarSign, color: "bg-amber-50 text-amber-600" },
    { label: "Total Revenue", value: `Tk ${totalRevenue.toLocaleString()}`, change: "+15.3%", up: true, icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
  ];

  const uniquePackages = [...new Set(mockPackagePayments.map((p) => p.packageName))];

  const columns: ColumnsType<PackagePayment> = [
    { title: "Student", dataIndex: "studentName", width: 160, sorter: (a, b) => a.studentName.localeCompare(b.studentName), render: (name: string) => <span className="text-sm font-medium text-gray-900">{name}</span> },
    { title: "Package Name", dataIndex: "packageName", width: 200, responsive: ["md"], render: (v: string) => <span className="text-sm text-gray-700">{v}</span> },
    { title: "Amount", dataIndex: "packageAmount", width: 140, sorter: (a, b) => a.packageAmount - b.packageAmount, render: (v: number) => <span className="text-sm text-gray-700">{currencySymbol}{v.toLocaleString()}</span> },
    { title: "Payment Status", dataIndex: "status", width: 140, render: (status: string) => <Tag color={statusColorMap[status] || "default"}>{status}</Tag> },
    { title: "Date", dataIndex: "date", width: 130, sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(), render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Actions", width: 110, fixed: "right",
      render: (_, record) => (
        <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => setDetailsModal(record)}>View</Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Package Payment View</h1>
          <p className="text-sm text-gray-500 mt-1">Payments linked to service packages (read-only)</p>
        </div>
        <Tag color="warning" className="text-xs">View Only — Managed by Company Admin</Tag>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, ID, package..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={[
              { value: "Fully Paid", label: "Fully Paid" }, { value: "Partially Paid", label: "Partially Paid" },
            ]} />
            <Select placeholder="Package" value={packageFilter || undefined} onChange={(v) => setPackageFilter(v || "")} className="w-52" allowClear options={uniquePackages.map((p) => ({ value: p, label: p }))} />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title={<span className="flex items-center gap-2"><EyeOutlined /> Package Payment {detailsModal?.id}</span>} open={!!detailsModal} onCancel={() => setDetailsModal(null)} footer={[<Button key="close" onClick={() => setDetailsModal(null)}>Close</Button>]} width={550}>
        {detailsModal && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500">Student:</span> <span className="font-medium ml-2">{detailsModal.studentName}</span></div>
              <div><span className="text-gray-500">Package:</span> <span className="ml-2">{detailsModal.packageName}</span></div>
              <div><span className="text-gray-500">Total Amount:</span> <span className="font-semibold ml-2">{currencySymbol}{detailsModal.packageAmount.toLocaleString()}</span></div>
              <div><span className="text-gray-500">Status:</span> <Tag color={statusColorMap[detailsModal.status]} className="ml-2">{detailsModal.status}</Tag></div>
              <div><span className="text-gray-500">Paid:</span> <span className="text-emerald-600 font-semibold ml-2">{currencySymbol}{detailsModal.paidAmount.toLocaleString()}</span></div>
              <div><span className="text-gray-500">Balance:</span> <span className={detailsModal.balance > 0 ? "text-red-600 font-semibold ml-2" : "text-gray-400 ml-2"}>{currencySymbol}{detailsModal.balance.toLocaleString()}</span></div>
              <div><span className="text-gray-500">Date:</span> <span className="ml-2">{dayjs(detailsModal.date).format("MMM D, YYYY")}</span></div>
            </div>
            <div className="bg-gray-50 rounded p-3 mt-3">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">Payment Progress</span>
                <span className="font-medium">{Math.round((detailsModal.paidAmount / detailsModal.packageAmount) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: `${(detailsModal.paidAmount / detailsModal.packageAmount) * 100}%` }} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
