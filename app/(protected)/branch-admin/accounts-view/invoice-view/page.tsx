"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, EyeOutlined, DownloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, FileText, Clock, AlertCircle } from "lucide-react";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

interface InvoiceItem {
  description: string;
  amount: number;
}

interface Invoice {
  id: string;
  studentName: string;
  amount: number;
  date: string;
  dueDate: string;
  status: string;
  items: InvoiceItem[];
}

const mockInvoices: Invoice[] = [
  { id: "INV-2026-001", studentName: "Tanvir Ahmed", amount: 1500, date: "2026-01-05", dueDate: "2026-02-05", status: "Paid", items: [{ description: "Visa Processing Fee", amount: 800 }, { description: "Documentation Service", amount: 400 }, { description: "Consultation Fee", amount: 300 }] },
  { id: "INV-2026-002", studentName: "Fatima Khan", amount: 250000, date: "2026-01-10", dueDate: "2026-02-10", status: "Paid", items: [{ description: "University Admission Package", amount: 150000 }, { description: "IELTS Preparation", amount: 60000 }, { description: "Document Attestation", amount: 40000 }] },
  { id: "INV-2026-003", studentName: "James Wilson", amount: 1200, date: "2026-01-15", dueDate: "2026-02-15", status: "Pending", items: [{ description: "Student Visa Application", amount: 700 }, { description: "Accommodation Assistance", amount: 500 }] },
  { id: "INV-2026-004", studentName: "Rafiq Hassan", amount: 3200, date: "2026-01-20", dueDate: "2026-02-20", status: "Partial", items: [{ description: "Full Admission Package", amount: 2000 }, { description: "Scholarship Application", amount: 700 }, { description: "Flight Booking Assistance", amount: 500 }] },
  { id: "INV-2026-005", studentName: "Ayesha Siddiqui", amount: 180000, date: "2026-02-01", dueDate: "2026-03-01", status: "Overdue", items: [{ description: "Canada Visa Processing", amount: 100000 }, { description: "Biometrics & Medical", amount: 40000 }, { description: "Translation Services", amount: 40000 }] },
  { id: "INV-2026-006", studentName: "David Chen", amount: 950, date: "2026-02-05", dueDate: "2026-03-05", status: "Paid", items: [{ description: "Consultation Fee", amount: 300 }, { description: "Visa Extension Service", amount: 650 }] },
  { id: "INV-2026-007", studentName: "Nadia Rahman", amount: 4500, date: "2026-02-10", dueDate: "2026-03-10", status: "Pending", items: [{ description: "USA F-1 Visa Package", amount: 2500 }, { description: "SEVIS Fee", amount: 500 }, { description: "Mock Interview", amount: 800 }, { description: "Document Review", amount: 700 }] },
  { id: "INV-2026-008", studentName: "Kamal Uddin", amount: 200000, date: "2026-02-15", dueDate: "2026-03-15", status: "Overdue", items: [{ description: "Australia Student Visa", amount: 120000 }, { description: "OSHC Arrangement", amount: 50000 }, { description: "Financial Statement Prep", amount: 30000 }] },
  { id: "INV-2026-009", studentName: "Sarah Johnson", amount: 1800, date: "2026-02-20", dueDate: "2026-03-20", status: "Paid", items: [{ description: "UK Tier 4 Visa", amount: 1000 }, { description: "CAS Verification", amount: 500 }, { description: "Priority Processing", amount: 300 }] },
  { id: "INV-2026-010", studentName: "Imran Malik", amount: 750, date: "2026-02-25", dueDate: "2026-03-25", status: "Partial", items: [{ description: "Initial Consultation", amount: 200 }, { description: "University Shortlisting", amount: 350 }, { description: "Application Submission", amount: 200 }] },
];

const statusColorMap: Record<string, string> = {
  Paid: "green", Pending: "gold", Overdue: "red", Partial: "orange",
};

export default function InvoiceViewPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [detailsModal, setDetailsModal] = useState<Invoice | null>(null);

  const filteredData = useMemo(() => {
    return mockInvoices.filter((inv) => {
      const matchesSearch = !searchTerm ||
        inv.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const handleReset = () => {
    setSearchTerm("");
    setStatusFilter("");
  };

  const totalInvoiced = filteredData.reduce((sum, inv) => sum + inv.amount, 0);
  const totalPaid = filteredData.filter((inv) => inv.status === "Paid").reduce((sum, inv) => sum + inv.amount, 0);
  const totalPending = filteredData.filter((inv) => inv.status === "Pending").reduce((sum, inv) => sum + inv.amount, 0);
  const totalOverdue = filteredData.filter((inv) => inv.status === "Overdue").reduce((sum, inv) => sum + inv.amount, 0);

  const statCards = [
    { label: "Total Invoiced", value: `Tk ${totalInvoiced.toLocaleString()}`, change: "+12.5%", up: true, icon: DollarSign, color: "bg-blue-50 text-blue-600" },
    { label: "Paid", value: `Tk ${totalPaid.toLocaleString()}`, change: "+18.2%", up: true, icon: FileText, color: "bg-emerald-50 text-emerald-600" },
    { label: "Pending", value: `Tk ${totalPending.toLocaleString()}`, change: "+5.1%", up: true, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Overdue", value: `Tk ${totalOverdue.toLocaleString()}`, change: "-3.4%", up: false, icon: AlertCircle, color: "bg-rose-50 text-rose-600" },
  ];

  const columns: ColumnsType<Invoice> = [
    { title: "Invoice #", dataIndex: "id", width: 150, sorter: (a, b) => a.id.localeCompare(b.id), render: (id: string) => <span className="text-xs font-mono text-gray-700">{id}</span> },
    { title: "Student", dataIndex: "studentName", width: 180, sorter: (a, b) => a.studentName.localeCompare(b.studentName), render: (name: string) => <span className="text-sm font-medium text-gray-900">{name}</span> },
    { title: "Amount", dataIndex: "amount", width: 140, sorter: (a, b) => a.amount - b.amount, render: (amount: number) => <span className="text-sm text-gray-700">Tk {amount.toLocaleString()}</span> },
    { title: "Status", dataIndex: "status", width: 110, render: (status: string) => <Tag color={statusColorMap[status] || "default"}>{status}</Tag> },
    { title: "Due Date", dataIndex: "dueDate", width: 130, sorter: (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(), render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
  ];

  const detailColumns = [
    { title: "Description", dataIndex: "description", render: (d: string) => <span className="text-sm text-gray-700">{d}</span> },
    { title: "Amount", dataIndex: "amount", width: 120, render: (a: number) => <span className="text-sm text-gray-700">Tk {a.toLocaleString()}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Invoice View</h1>
          <p className="text-sm text-gray-500 mt-1">View invoices for this branch (read-only)</p>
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
            <Input placeholder="Search by name or invoice #..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-36" allowClear options={[
              { value: "Paid", label: "Paid" }, { value: "Pending", label: "Pending" }, { value: "Overdue", label: "Overdue" }, { value: "Partial", label: "Partial" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} onRow={(record) => ({ onClick: () => setDetailsModal(record), style: { cursor: "pointer" } })} />
        </CardPadding>
      </Card>

      <Modal title={<span className="flex items-center gap-2"><EyeOutlined /> Invoice PDF Preview — {detailsModal?.id}</span>} open={!!detailsModal} onCancel={() => setDetailsModal(null)} footer={[<Button key="close" onClick={() => setDetailsModal(null)}>Close</Button>, <Button key="download" type="primary" icon={<DownloadOutlined />}>Download PDF</Button>]} width={640}>
        {detailsModal && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Invoice {detailsModal.id}</h3>
                  <p className="text-xs text-gray-500 mt-1">Date: {dayjs(detailsModal.date).format("MMM D, YYYY")}</p>
                </div>
                <Tag color={statusColorMap[detailsModal.status]} className="text-xs">{detailsModal.status}</Tag>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm mb-5">
                <div><span className="text-gray-500">Student:</span> <span className="font-medium ml-2">{detailsModal.studentName}</span></div>
                <div><span className="text-gray-500">Due Date:</span> <span className="ml-2">{dayjs(detailsModal.dueDate).format("MMM D, YYYY")}</span></div>
              </div>

              <h4 className="text-sm font-medium text-gray-900 mb-2">Line Items</h4>
              <Table columns={detailColumns} dataSource={detailsModal.items.map((item, i) => ({ ...item, key: i }))} pagination={false} size="small" className="mb-4" />

              <div className="flex justify-end border-t border-gray-200 pt-3">
                <span className="text-sm text-gray-500">Total:</span>
                <span className="text-base font-semibold text-gray-900 ml-2">Tk {detailsModal.amount.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
