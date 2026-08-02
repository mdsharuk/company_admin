"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined, DownloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, FileText, Clock, TrendingUp } from "lucide-react";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

interface Receipt {
  id: string;
  invoiceId: string;
  studentName: string;
  amount: number;
  currency: string;
  paymentDate: string;
  paymentMethod: string;
  receivedBy: string;
  reference: string;
}

const mockReceipts: Receipt[] = [
  { id: "RCT-2026-001", invoiceId: "INV-2026-001", studentName: "Tanvir Ahmed", amount: 1500, currency: "USD", paymentDate: "2026-01-08", paymentMethod: "Bank", receivedBy: "Branch Manager", reference: "TXN-BT-88410" },
  { id: "RCT-2026-002", invoiceId: "INV-2026-002", studentName: "Fatima Khan", amount: 250000, currency: "BDT", paymentDate: "2026-01-12", paymentMethod: "Mobile", receivedBy: "Accounts Officer", reference: "NAGAD-33921" },
  { id: "RCT-2026-003", invoiceId: "INV-2026-004", studentName: "Rafiq Hassan", amount: 1500, currency: "USD", paymentDate: "2026-01-25", paymentMethod: "Card", receivedBy: "Accounts Officer", reference: "VISA-CC-55201" },
  { id: "RCT-2026-004", invoiceId: "INV-2026-006", studentName: "David Chen", amount: 950, currency: "GBP", paymentDate: "2026-02-07", paymentMethod: "Bank", receivedBy: "Branch Manager", reference: "HSBC-77142" },
  { id: "RCT-2026-005", invoiceId: "INV-2026-008", studentName: "Kamal Uddin", amount: 50000, currency: "BDT", paymentDate: "2026-02-18", paymentMethod: "Cash", receivedBy: "Branch Manager", reference: "CASH-88012" },
  { id: "RCT-2026-006", invoiceId: "INV-2026-009", studentName: "Sarah Johnson", amount: 1800, currency: "USD", paymentDate: "2026-02-22", paymentMethod: "Card", receivedBy: "Accounts Officer", reference: "MC-CARD-10993" },
  { id: "RCT-2026-007", invoiceId: "INV-2026-010", studentName: "Imran Malik", amount: 400, currency: "GBP", paymentDate: "2026-02-27", paymentMethod: "Bank", receivedBy: "Branch Manager", reference: "BARCLAYS-44210" },
  { id: "RCT-2026-008", invoiceId: "INV-2026-004", studentName: "Rafiq Hassan", amount: 700, currency: "USD", paymentDate: "2026-03-01", paymentMethod: "Mobile", receivedBy: "Accounts Officer", reference: "BKASH-99120" },
];

const methodColorMap: Record<string, string> = {
  Bank: "blue", Card: "purple", Cash: "green", Mobile: "cyan",
};

const currencySymbol: Record<string, string> = { USD: "Tk", BDT: "৳", GBP: "£" };

export default function ReceiptViewPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [methodFilter, setMethodFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockReceipts.filter((r) => {
      const matchesSearch = !searchTerm ||
        r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.reference.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMethod = !methodFilter || r.paymentMethod === methodFilter;
      return matchesSearch && matchesMethod;
    });
  }, [searchTerm, methodFilter]);

  const handleReset = () => {
    setSearchTerm("");
    setMethodFilter("");
  };

  const thisMonth = filteredData.filter((r) => dayjs(r.paymentDate).month() === dayjs().month() && dayjs(r.paymentDate).year() === dayjs().year());
  const totalReceived = filteredData.reduce((sum, r) => sum + r.amount, 0);
  const avgPayment = filteredData.length > 0 ? Math.round(totalReceived / filteredData.length) : 0;

  const statCards = [
    { label: "Total Receipts", value: String(filteredData.length), change: "+10.5%", up: true, icon: FileText, color: "bg-blue-50 text-blue-600" },
    { label: "This Month", value: String(thisMonth.length), change: "+25.0%", up: true, icon: Clock, color: "bg-emerald-50 text-emerald-600" },
    { label: "Total Received", value: `Tk ${totalReceived.toLocaleString()}`, change: "+14.2%", up: true, icon: DollarSign, color: "bg-amber-50 text-amber-600" },
    { label: "Average Payment", value: `Tk ${avgPayment.toLocaleString()}`, change: "+6.8%", up: true, icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
  ];

  const columns: ColumnsType<Receipt> = [
    { title: "Student", dataIndex: "studentName", width: 180, sorter: (a, b) => a.studentName.localeCompare(b.studentName), render: (name: string) => <span className="text-sm font-medium text-gray-900">{name}</span> },
    { title: "Amount", dataIndex: "amount", width: 130, sorter: (a, b) => a.amount - b.amount, render: (amount: number, record) => <span className="text-sm text-gray-700">{currencySymbol[record.currency]}{amount.toLocaleString()}</span> },
    { title: "Payment Date", dataIndex: "paymentDate", width: 130, sorter: (a, b) => new Date(a.paymentDate).getTime() - new Date(b.paymentDate).getTime(), render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    { title: "Method", dataIndex: "paymentMethod", width: 110, render: (m: string) => <Tag color={methodColorMap[m] || "default"}>{m}</Tag> },
    {
      title: "Actions", width: 120, fixed: "right",
      render: (_, record) => (
        <Button type="link" size="small" icon={<DownloadOutlined />}>
          Download
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Receipt View</h1>
          <p className="text-sm text-gray-500 mt-1">Payment receipts for this branch (read-only)</p>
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
            <Input placeholder="Search by name, receipt #, reference..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Payment Method" value={methodFilter || undefined} onChange={(v) => setMethodFilter(v || "")} className="w-40" allowClear options={[
              { value: "Bank", label: "Bank Transfer" }, { value: "Card", label: "Card" }, { value: "Cash", label: "Cash" }, { value: "Mobile", label: "Mobile Banking" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
