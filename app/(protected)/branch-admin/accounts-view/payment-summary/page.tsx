"use client";

import { Table, Tag } from "antd";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import { BarChart } from "@/modules/@common/bar-chart";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, Clock, CreditCard } from "lucide-react";
import type { ColumnsType } from "antd/es/table";

interface PaymentRecord {
  key: number;
  student: string;
  amount: number;
  type: string;
  date: string;
  status: string;
}

const statCards = [
  { label: "Branch Revenue", value: "Tk 185,400", change: "+14.2%", up: true, icon: DollarSign, color: "bg-blue-50 text-blue-600" },
  { label: "Branch Due", value: "Tk 42,600", change: "-5.3%", up: false, icon: Clock, color: "bg-amber-50 text-amber-600" },
  { label: "Branch Paid", value: "Tk 142,800", change: "+18.5%", up: true, icon: CreditCard, color: "bg-emerald-50 text-emerald-600" },
];

const revenueData = [
  { label: "Jan", values: [28500, 24200] },
  { label: "Feb", values: [32100, 27500] },
  { label: "Mar", values: [26800, 21300] },
  { label: "Apr", values: [35200, 29800] },
  { label: "May", values: [30400, 22000] },
  { label: "Jun", values: [32400, 18000] },
];

const paymentRecords: PaymentRecord[] = [
  { key: 1, student: "Rahul Sharma", amount: 4500, type: "Tuition", date: "2026-07-23", status: "Paid" },
  { key: 2, student: "Aisha Patel", amount: 3200, type: "Visa", date: "2026-07-22", status: "Paid" },
  { key: 3, student: "Mohammed Ali", amount: 1800, type: "Consultation", date: "2026-07-21", status: "Pending" },
  { key: 4, student: "Priya Gupta", amount: 5100, type: "Tuition", date: "2026-07-20", status: "Paid" },
  { key: 5, student: "Sara Johnson", amount: 2800, type: "Visa", date: "2026-07-19", status: "Overdue" },
  { key: 6, student: "David Kim", amount: 3500, type: "Tuition", date: "2026-07-18", status: "Paid" },
  { key: 7, student: "Fatima Hassan", amount: 2200, type: "Consultation", date: "2026-07-17", status: "Pending" },
  { key: 8, student: "Carlos Rivera", amount: 4100, type: "Tuition", date: "2026-07-16", status: "Paid" },
];

const statusColorMap: Record<string, string> = {
  Paid: "bg-emerald-100 text-emerald-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Overdue: "bg-red-100 text-red-700",
};

const columns: ColumnsType<PaymentRecord> = [
  {
    title: "Student",
    dataIndex: "student",
    render: (value: string) => <span className="font-medium text-gray-900">{value}</span>,
  },
  {
    title: "Amount",
    dataIndex: "amount",
    render: (value: number) => <span className="font-medium text-gray-900">Tk {value.toLocaleString()}</span>,
  },
  {
    title: "Type",
    dataIndex: "type",
    render: (value: string) => <span className="text-sm text-gray-700">{value}</span>,
  },
  {
    title: "Date",
    dataIndex: "date",
    render: (value: string) => <span className="text-sm text-gray-500">{value}</span>,
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (value: string) => (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[value] || "bg-gray-100 text-gray-700"}`}>
        {value}
      </span>
    ),
  },
];

export default function PaymentSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Payment Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Financial overview for this branch (read-only)</p>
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
          <h3 className="text-sm font-medium text-gray-900 mb-1">Revenue Trend</h3>
          <p className="text-xs text-gray-500 mb-4">Monthly revenue vs received for 2026</p>
          <BarChart
            data={revenueData}
            colors={["bg-blue-500", "bg-emerald-500"]}
            labels={["Revenue", "Received"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <h3 className="text-sm font-medium text-gray-900 mb-1">Payment Records</h3>
          <p className="text-xs text-gray-500 mb-4">All payment transactions for this branch</p>
          <Table
            columns={columns}
            dataSource={paymentRecords}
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
