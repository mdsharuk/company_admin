"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Package, DollarSign, CheckCircle, Clock } from "lucide-react";
import dayjs from "dayjs";

type PackageAssignment = {
  id: string;
  studentName: string;
  studentId: string;
  packageName: string;
  assignedDate: string;
  price: string;
  paymentStatus: "Paid" | "Pending" | "Partial";
  assignedBy: string;
};

const mockAssignments: PackageAssignment[] = [
  { id: "PA-001", studentName: "Mariam Saeed", studentId: "STU-001", packageName: "Premium Visa Package", assignedDate: "2026-08-01T10:00:00", price: "AED 4,500", paymentStatus: "Paid", assignedBy: "Ali Khan" },
  { id: "PA-002", studentName: "Yasmin Nasser", studentId: "STU-002", packageName: "Standard Admission Package", assignedDate: "2026-07-28T14:30:00", price: "AED 2,800", paymentStatus: "Partial", assignedBy: "Sara Malik" },
  { id: "PA-003", studentName: "Omar Khalil", studentId: "STU-003", packageName: "Basic Counselling Package", assignedDate: "2026-07-25T09:15:00", price: "AED 1,200", paymentStatus: "Paid", assignedBy: "Hassan Ibrahim" },
  { id: "PA-004", studentName: "Khalid Mansour", studentId: "STU-004", packageName: "Complete Study Abroad Package", assignedDate: "2026-07-20T11:00:00", price: "AED 6,500", paymentStatus: "Pending", assignedBy: "Ali Khan" },
  { id: "PA-005", studentName: "Sara Al-Farsi", studentId: "STU-005", packageName: "Scholarship Package", assignedDate: "2026-07-18T16:00:00", price: "AED 1,800", paymentStatus: "Paid", assignedBy: "Sara Malik" },
  { id: "PA-006", studentName: "Tariq Osman", studentId: "STU-008", packageName: "Document Support Package", assignedDate: "2026-07-15T10:30:00", price: "AED 800", paymentStatus: "Paid", assignedBy: "Sara Malik" },
  { id: "PA-007", studentName: "Nadia Farouk", studentId: "STU-009", packageName: "Standard Admission Package", assignedDate: "2026-07-12T14:00:00", price: "AED 2,800", paymentStatus: "Pending", assignedBy: "Hassan Ibrahim" },
];

const paymentStatusColorMap: Record<string, string> = { Paid: "green", Pending: "orange", Partial: "gold" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniquePackages = [...new Set(mockAssignments.map((a) => a.packageName))];
const uniquePaymentStatuses = [...new Set(mockAssignments.map((a) => a.paymentStatus))];

export default function BranchPackageHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [packageFilter, setPackageFilter] = useState<string>("");
  const [paymentFilter, setPaymentFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockAssignments.filter((a) => {
      const matchesSearch = !searchTerm ||
        a.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.packageName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPackage = !packageFilter || a.packageName === packageFilter;
      const matchesPayment = !paymentFilter || a.paymentStatus === paymentFilter;
      return matchesSearch && matchesPackage && matchesPayment;
    });
  }, [searchTerm, packageFilter, paymentFilter]);

  const totalAssigned = mockAssignments.length;
  const totalPaid = mockAssignments.filter((a) => a.paymentStatus === "Paid").length;
  const totalPending = mockAssignments.filter((a) => a.paymentStatus === "Pending").length;

  const statCards = [
    { label: "Total Assigned", value: String(totalAssigned), change: "+3", up: true, icon: Package, color: "bg-blue-50 text-blue-600" },
    { label: "Paid", value: String(totalPaid), change: "+2", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Pending", value: String(totalPending), change: "+1", up: false, icon: Clock, color: "bg-amber-50 text-amber-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Student", dataIndex: "studentName", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>
    )},
    { title: "Package Name", dataIndex: "packageName", width: 250, render: (v: string) => <span className="text-sm font-medium text-gray-900">{v}</span> },
    { title: "Assigned Date", dataIndex: "assignedDate", width: 130, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    { title: "Price", dataIndex: "price", width: 120, render: (v: string) => <span className="text-sm font-semibold text-gray-900">{v}</span> },
    { title: "Payment Status", dataIndex: "paymentStatus", width: 130, render: (v: string) => <Tag color={paymentStatusColorMap[v]}>{v}</Tag> },
    { title: "Assigned By", dataIndex: "assignedBy", width: 130, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Package History</h1>
        <p className="text-sm text-gray-500 mt-1">Track package assignments and payments across this branch</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by student, package..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Package" value={packageFilter || undefined} onChange={(v) => setPackageFilter(v || "")} className="w-52" allowClear options={uniquePackages.map((p) => ({ value: p, label: p }))} />
            <Select placeholder="Payment Status" value={paymentFilter || undefined} onChange={(v) => setPaymentFilter(v || "")} className="w-40" allowClear options={uniquePaymentStatuses.map((p) => ({ value: p, label: p }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setPackageFilter(""); setPaymentFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1200 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
