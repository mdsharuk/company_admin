"use client";

import { StatCard, StatCardGrid, BarChart, SimpleTable, StatusBadge, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, AlertCircle } from "lucide-react";
import type { SimpleTableColumn } from "@/modules/@common";

const statCards = [
  { label: "Branch Revenue", value: "$52,400", change: "+24.7%", up: true, icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
  { label: "Branch Due Payments", value: "$8,200", change: "-3.1%", up: false, icon: AlertCircle, color: "bg-rose-50 text-rose-600" },
];

const revenueData = [
  { label: "Jan", values: [32] },
  { label: "Feb", values: [28] },
  { label: "Mar", values: [35] },
  { label: "Apr", values: [42] },
  { label: "May", values: [38] },
  { label: "Jun", values: [52] },
];

const recentTransactions = [
  { id: "TXN-501", student: "Rahul Sharma", amount: "$4,500", type: "Payment", date: "2024-06-02", status: "Completed" },
  { id: "TXN-502", student: "Priya Patel", amount: "$3,200", type: "Payment", date: "2024-06-02", status: "Completed" },
  { id: "TXN-503", student: "Arjun Reddy", amount: "$1,800", type: "Due", date: "2024-06-01", status: "Pending" },
  { id: "TXN-504", student: "Sarah Johnson", amount: "$5,500", type: "Payment", date: "2024-06-01", status: "Completed" },
  { id: "TXN-505", student: "Mohammed Ali", amount: "$2,400", type: "Due", date: "2024-05-31", status: "Overdue" },
  { id: "TXN-506", student: "Aisha Khan", amount: "$3,500", type: "Payment", date: "2024-05-30", status: "Completed" },
  { id: "TXN-507", student: "James Wilson", amount: "$4,000", type: "Payment", date: "2024-05-30", status: "Completed" },
  { id: "TXN-508", student: "Fatima Zahra", amount: "$2,000", type: "Due", date: "2024-05-29", status: "Pending" },
];

const statusColorMap: Record<string, string> = {
  "Completed": "bg-green-100 text-green-700",
  "Pending": "bg-yellow-100 text-yellow-700",
  "Overdue": "bg-red-100 text-red-700",
};

const typeColorMap: Record<string, string> = {
  "Payment": "bg-blue-100 text-blue-700",
  "Due": "bg-orange-100 text-orange-700",
};

const columns: SimpleTableColumn<Record<string, unknown>>[] = [
  { key: "id", title: "Transaction ID" },
  { key: "student", title: "Student" },
  { key: "amount", title: "Amount" },
  { key: "type", title: "Type", render: (v) => <StatusBadge value={String(v)} colorMap={typeColorMap} /> },
  { key: "date", title: "Date", hideOnMobile: true },
  { key: "status", title: "Status", render: (v) => <StatusBadge value={String(v)} colorMap={statusColorMap} /> },
];

export default function PaymentSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Payment Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Branch payment overview — view only.</p>
        </div>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Revenue Trend" description="Monthly revenue for this branch" />
          <BarChart
            data={revenueData}
            colors={["bg-emerald-500"]}
            labels={["Revenue ($K)"]}
            height={180}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <CardHeader title="Recent Branch Transactions" description="View-only transaction history" />
          <SimpleTable columns={columns} data={recentTransactions} rowKey="id" />
        </CardPadding>
      </Card>
    </div>
  );
}
