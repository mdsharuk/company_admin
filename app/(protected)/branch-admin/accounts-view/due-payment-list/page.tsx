"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, Clock, AlertCircle, FileText } from "lucide-react";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

interface DuePayment {
  id: string;
  studentName: string;
  invoiceId: string;
  amount: number;
  currency: string;
  dueDate: string;
  daysOverdue: number;
  status: string;
}

const mockDuePayments: DuePayment[] = [
  { id: "DUE-001", studentName: "Ayesha Siddiqui", invoiceId: "INV-2026-005", amount: 180000, currency: "BDT", dueDate: "2026-03-01", daysOverdue: 122, status: "Overdue" },
  { id: "DUE-002", studentName: "Kamal Uddin", invoiceId: "INV-2026-008", amount: 150000, currency: "BDT", dueDate: "2026-03-15", daysOverdue: 108, status: "Overdue" },
  { id: "DUE-003", studentName: "James Wilson", invoiceId: "INV-2026-003", amount: 1200, currency: "GBP", dueDate: "2026-02-15", daysOverdue: 136, status: "Overdue" },
  { id: "DUE-004", studentName: "Nadia Rahman", invoiceId: "INV-2026-007", amount: 4500, currency: "USD", dueDate: "2026-03-10", daysOverdue: 113, status: "Overdue" },
  { id: "DUE-005", studentName: "Rafiq Hassan", invoiceId: "INV-2026-004", amount: 1700, currency: "USD", dueDate: "2026-02-20", daysOverdue: 131, status: "Overdue" },
  { id: "DUE-006", studentName: "Zara Begum", invoiceId: "INV-2026-011", amount: 2200, currency: "GBP", dueDate: "2026-08-05", daysOverdue: 0, status: "Upcoming" },
  { id: "DUE-007", studentName: "Omar Faruk", invoiceId: "INV-2026-012", amount: 95000, currency: "BDT", dueDate: "2026-08-02", daysOverdue: 0, status: "Due Today" },
  { id: "DUE-008", studentName: "Hannah Lee", invoiceId: "INV-2026-013", amount: 3200, currency: "USD", dueDate: "2026-08-15", daysOverdue: 0, status: "Upcoming" },
];

const statusColorMap: Record<string, string> = {
  Overdue: "red",
  "Due Today": "orange",
  Upcoming: "blue",
};

const currencySymbol: Record<string, string> = { USD: "Tk", BDT: "৳", GBP: "£" };

export default function DuePaymentListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockDuePayments.filter((d) => {
      const matchesSearch = !searchTerm ||
        d.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.invoiceId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || d.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("");
  };

  const totalDue = filteredData.reduce((sum, d) => sum + d.amount, 0);
  const overdueAmount = filteredData.filter((d) => d.status === "Overdue").reduce((sum, d) => sum + d.amount, 0);
  const upcomingCount = filteredData.filter((d) => d.status === "Upcoming").length;
  const avgDaysOverdue = Math.round(
    filteredData.filter((d) => d.daysOverdue > 0).reduce((sum, d) => sum + d.daysOverdue, 0) /
    (filteredData.filter((d) => d.daysOverdue > 0).length || 1)
  );

  const statCards = [
    { label: "Total Due", value: `Tk ${totalDue.toLocaleString()}`, change: "+8.3%", up: false, icon: DollarSign, color: "bg-blue-50 text-blue-600" },
    { label: "Overdue Amount", value: `Tk ${overdueAmount.toLocaleString()}`, change: "+12.1%", up: false, icon: AlertCircle, color: "bg-rose-50 text-rose-600" },
    { label: "Upcoming", value: String(upcomingCount), change: "+3.0%", up: true, icon: Clock, color: "bg-emerald-50 text-emerald-600" },
    { label: "Avg Days Overdue", value: String(avgDaysOverdue), change: "-5.2%", up: true, icon: FileText, color: "bg-amber-50 text-amber-600" },
  ];

  const columns: ColumnsType<DuePayment> = [
    {
      title: "Student",
      dataIndex: "studentName",
      width: 160,
      sorter: (a, b) => a.studentName.localeCompare(b.studentName),
      render: (name: string) => <span className="text-sm font-medium text-gray-900">{name}</span>,
    },
    {
      title: "Invoice #",
      dataIndex: "invoiceId",
      width: 130,
      render: (id: string) => <span className="text-xs font-mono text-gray-500">{id}</span>,
    },
    {
      title: "Due Amount",
      dataIndex: "amount",
      width: 140,
      sorter: (a, b) => a.amount - b.amount,
      render: (amount: number, record) => (
        <span className="text-sm text-gray-700">{currencySymbol[record.currency]}{amount.toLocaleString()}</span>
      ),
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      width: 120,
      sorter: (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
      render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span>,
    },
    {
      title: "Days Overdue",
      dataIndex: "daysOverdue",
      width: 120,
      sorter: (a, b) => a.daysOverdue - b.daysOverdue,
      render: (v: number) =>
        v > 0 ? (
          <span className="text-sm text-red-600 font-medium">{v} days</span>
        ) : (
          <span className="text-sm text-gray-400">—</span>
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 110,
      render: (status: string) => <Tag color={statusColorMap[status] || "default"}>{status}</Tag>,
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Due Payment List</h1>
          <p className="text-sm text-gray-500 mt-1">Outstanding payments for this branch (read-only)</p>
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
            <Input
              placeholder="Search by name, ID, invoice..."
              prefix={<SearchOutlined className="text-gray-400" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Status"
              value={statusFilter || undefined}
              onChange={(v) => setStatusFilter(v || "")}
              className="w-36"
              allowClear
              options={[
                { value: "Overdue", label: "Overdue" },
                { value: "Due Today", label: "Due Today" },
                { value: "Upcoming", label: "Upcoming" },
              ]}
            />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>
          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            scroll={{ x: 1100 }}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            }}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
