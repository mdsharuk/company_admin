"use client";

import { StatCard, StatCardGrid, ProgressBar, ProgressRing, Card, CardHeader, CardPadding, SimpleTable, StatusBadge } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Plane, Clock, Send, CheckCircle, XCircle } from "lucide-react";

const statCards = [
  { label: "Total Visa Files", value: "386", change: "+11.2%", up: true, icon: Plane, color: "bg-blue-50 text-blue-600" },
  { label: "Pending", value: "64", change: "-2.1%", up: false, icon: Clock, color: "bg-yellow-50 text-yellow-600" },
  { label: "Submitted", value: "178", change: "+14.5%", up: true, icon: Send, color: "bg-violet-50 text-violet-600" },
  { label: "Approved", value: "112", change: "+19.8%", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
  { label: "Refused", value: "32", change: "+5.3%", up: true, icon: XCircle, color: "bg-red-50 text-red-600" },
];

const statusBreakdown = [
  { label: "Document Collection", count: 38, pct: 10, color: "bg-gray-400" },
  { label: "File Preparation", count: 26, pct: 7, color: "bg-yellow-400" },
  { label: "Submitted to Embassy", count: 178, pct: 46, color: "bg-blue-400" },
  { label: "Under Processing", count: 64, pct: 17, color: "bg-violet-400" },
  { label: "Approved", count: 68, pct: 18, color: "bg-emerald-400" },
  { label: "Refused", count: 12, pct: 3, color: "bg-red-400" },
];

type VisaRecord = { id: string; student: string; country: string; status: string; date: string; [key: string]: unknown };

const recentVisaFiles: VisaRecord[] = [
  { id: "VS-0386", student: "Rahul Sharma", country: "Australia", status: "Submitted", date: "2026-07-23" },
  { id: "VS-0385", student: "Aisha Patel", country: "Canada", status: "Under Processing", date: "2026-07-22" },
  { id: "VS-0384", student: "Mohammed Ali", country: "Canada", status: "Approved", date: "2026-07-22" },
  { id: "VS-0383", student: "Priya Gupta", country: "Australia", status: "Submitted", date: "2026-07-21" },
  { id: "VS-0382", student: "Sara Johnson", country: "UK", status: "Document Collection", date: "2026-07-20" },
  { id: "VS-0381", student: "Arjun Reddy", country: "Australia", status: "Refused", date: "2026-07-20" },
  { id: "VS-0380", student: "Fatima Khan", country: "New Zealand", status: "Approved", date: "2026-07-19" },
];

const statusColor: Record<string, string> = {
  "Document Collection": "bg-gray-100 text-gray-600", "File Preparation": "bg-yellow-100 text-yellow-700",
  Submitted: "bg-blue-100 text-blue-700", "Under Processing": "bg-violet-100 text-violet-700",
  Approved: "bg-emerald-100 text-emerald-700", Refused: "bg-red-100 text-red-700",
};

const columns = [
  { key: "id", title: "Visa ID", render: (v: unknown) => <span className="font-mono text-xs text-gray-600">{String(v)}</span> },
  { key: "student", title: "Student", render: (v: unknown) => <span className="font-medium text-gray-900">{String(v)}</span> },
  { key: "country", title: "Country" },
  { key: "status", title: "Status", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={statusColor} /> },
  { key: "date", title: "Submission Date", hideOnMobile: true, render: (v: unknown) => <span className="text-xs text-gray-500">{String(v)}</span> },
];

export default function VisaSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Visa Summary</h1>
        <p className="text-sm text-gray-500 mt-1">Monitor visa processing across all destinations</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardPadding>
            <CardHeader title="Visa Status Breakdown" />
            <ProgressBar items={statusBreakdown} />
          </CardPadding>
        </Card>
        <Card>
          <CardPadding>
            <CardHeader title="Approval Rate" />
            <div className="flex items-center justify-center py-4">
              <ProgressRing value={62} label="Approval Rate" />
            </div>
            <div className="space-y-2 text-xs mt-4">
              <div className="flex justify-between"><span className="text-gray-500">Total Processed</span><span className="font-medium text-gray-900">180</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Approved</span><span className="font-medium text-emerald-600">112</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Refused</span><span className="font-medium text-red-500">32</span></div>
            </div>
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Recent Visa Files" />
          <SimpleTable columns={columns} data={recentVisaFiles} />
        </CardPadding>
      </Card>
    </div>
  );
}
