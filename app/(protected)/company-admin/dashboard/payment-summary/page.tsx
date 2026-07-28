"use client";

import { StatCard, StatCardGrid, BarChart, Card, CardHeader, CardPadding, SimpleTable, StatusBadge } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DollarSign, ArrowDownRight, CreditCard, TrendingDown } from "lucide-react";

const statCards = [
  { label: "Total Revenue", value: "$248,500", change: "+22.1%", up: true, icon: DollarSign, color: "bg-emerald-50 text-emerald-600" },
  { label: "Total Due", value: "$42,300", change: "-8.4%", up: false, icon: ArrowDownRight, color: "bg-red-50 text-red-600" },
  { label: "Total Paid", value: "$206,200", change: "+18.6%", up: true, icon: CreditCard, color: "bg-blue-50 text-blue-600" },
  { label: "Total Expense", value: "$38,400", change: "+5.2%", up: true, icon: TrendingDown, color: "bg-amber-50 text-amber-600" },
];

const revenueData = [
  { label: "Jan", values: [182, 31] },
  { label: "Feb", values: [224, 34] },
  { label: "Mar", values: [198, 29] },
  { label: "Apr", values: [286, 42] },
  { label: "May", values: [321, 51] },
  { label: "Jun", values: [268, 38] },
  { label: "Jul", values: [213, 32] },
];

type TxnRecord = { id: string; entity: string; type: string; amount: string; method: string; status: string; date: string; [key: string]: unknown };

const recentTransactions: TxnRecord[] = [
  { id: "TXN-2284", entity: "Rahul Sharma", type: "Payment", amount: "$4,500", method: "Bank Transfer", status: "Completed", date: "2026-07-23" },
  { id: "TXN-2283", entity: "Aisha Patel", type: "Payment", amount: "$3,200", method: "Credit Card", status: "Completed", date: "2026-07-22" },
  { id: "TXN-2282", entity: "Company Expense", type: "Expense", amount: "$1,200", method: "Company Card", status: "Completed", date: "2026-07-22" },
  { id: "TXN-2281", entity: "Mohammed Ali", type: "Refund", amount: "$800", method: "Bank Transfer", status: "Pending", date: "2026-07-21" },
  { id: "TXN-2280", entity: "Priya Gupta", type: "Payment", amount: "$5,100", method: "Bank Transfer", status: "Completed", date: "2026-07-20" },
  { id: "TXN-2279", entity: "Office Rent", type: "Expense", amount: "$3,500", method: "Auto Debit", status: "Completed", date: "2026-07-20" },
  { id: "TXN-2278", entity: "Sara Johnson", type: "Payment", amount: "$2,800", method: "Credit Card", status: "Completed", date: "2026-07-19" },
];

const typeColor: Record<string, string> = { Payment: "bg-emerald-100 text-emerald-700", Refund: "bg-yellow-100 text-yellow-700", Expense: "bg-red-100 text-red-700" };
const txnStatusColor: Record<string, string> = { Completed: "bg-emerald-100 text-emerald-700", Pending: "bg-yellow-100 text-yellow-700", Failed: "bg-red-100 text-red-700" };

const columns = [
  { key: "id", title: "TXN ID", render: (v: unknown) => <span className="font-mono text-xs text-gray-600">{String(v)}</span> },
  { key: "entity", title: "Student / Company", render: (v: unknown) => <span className="font-medium text-gray-900">{String(v)}</span> },
  { key: "type", title: "Type", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={typeColor} /> },
  { key: "amount", title: "Amount", render: (v: unknown) => <span className="font-medium text-gray-900">{String(v)}</span> },
  { key: "method", title: "Method", hideOnMobile: true, render: (v: unknown) => <span className="text-xs">{String(v)}</span> },
  { key: "status", title: "Status", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={txnStatusColor} /> },
  { key: "date", title: "Date", hideOnMobile: true, render: (v: unknown) => <span className="text-xs text-gray-500">{String(v)}</span> },
];

export default function PaymentSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Payment Summary</h1>
        <p className="text-sm text-gray-500 mt-1">Financial overview of your company</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Revenue vs Expense Trend" description="Monthly comparison for 2026 (in hundreds)" />
          <BarChart
            data={revenueData}
            colors={["bg-emerald-500", "bg-red-400"]}
            labels={["Revenue", "Expense"]}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <CardHeader title="Recent Transactions" />
          <SimpleTable columns={columns} data={recentTransactions} />
        </CardPadding>
      </Card>
    </div>
  );
}
