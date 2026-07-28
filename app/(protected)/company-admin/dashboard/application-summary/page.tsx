"use client";

import { StatCard, StatCardGrid, ProgressBar, ProgressRing, Card, CardHeader, CardPadding, SimpleTable, StatusBadge } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { FileText, Clock, Send, CheckCircle, XCircle } from "lucide-react";

const statCards = [
  { label: "Total Applications", value: "634", change: "+15.3%", up: true, icon: FileText, color: "bg-blue-50 text-blue-600" },
  { label: "Pending", value: "86", change: "-4.2%", up: false, icon: Clock, color: "bg-yellow-50 text-yellow-600" },
  { label: "Submitted", value: "312", change: "+18.7%", up: true, icon: Send, color: "bg-violet-50 text-violet-600" },
  { label: "Offers Received", value: "148", change: "+22.1%", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
  { label: "Rejected", value: "88", change: "+3.5%", up: true, icon: XCircle, color: "bg-red-50 text-red-600" },
];

const statusBreakdown = [
  { label: "Draft", count: 42, pct: 7, color: "bg-gray-400" },
  { label: "Document Review", count: 86, pct: 14, color: "bg-yellow-400" },
  { label: "Submitted to University", count: 224, pct: 35, color: "bg-blue-400" },
  { label: "Under Review", count: 88, pct: 14, color: "bg-violet-400" },
  { label: "Offer Received", count: 148, pct: 23, color: "bg-emerald-400" },
  { label: "Rejected", count: 46, pct: 7, color: "bg-red-400" },
];

type AppRecord = { id: string; student: string; university: string; course: string; status: string; date: string; [key: string]: unknown };

const recentApplications: AppRecord[] = [
  { id: "APP-0634", student: "Rahul Sharma", university: "University of Melbourne", course: "MBA", status: "Submitted", date: "2026-07-23" },
  { id: "APP-0633", student: "Aisha Patel", university: "University of Toronto", course: "MS CS", status: "Under Review", date: "2026-07-22" },
  { id: "APP-0632", student: "Mohammed Ali", university: "Kaplan Singapore", course: "BBA", status: "Offer Received", date: "2026-07-22" },
  { id: "APP-0631", student: "Priya Gupta", university: "RMIT University", course: "MSc Data Science", status: "Submitted", date: "2026-07-21" },
  { id: "APP-0630", student: "Sara Johnson", university: "UNSW Sydney", course: "MA Education", status: "Document Review", date: "2026-07-20" },
  { id: "APP-0629", student: "Arjun Reddy", university: "Monash University", course: "MTech", status: "Rejected", date: "2026-07-20" },
  { id: "APP-0628", student: "Fatima Khan", university: "University of Sydney", course: "MPA", status: "Offer Received", date: "2026-07-19" },
];

const statusColor: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-600", "Document Review": "bg-yellow-100 text-yellow-700",
  Submitted: "bg-blue-100 text-blue-700", "Under Review": "bg-violet-100 text-violet-700",
  "Offer Received": "bg-emerald-100 text-emerald-700", Rejected: "bg-red-100 text-red-700",
};

const columns = [
  { key: "id", title: "App ID", render: (v: unknown) => <span className="font-mono text-xs text-gray-600">{String(v)}</span> },
  { key: "student", title: "Student", render: (v: unknown) => <span className="font-medium text-gray-900">{String(v)}</span> },
  { key: "university", title: "University", render: (v: unknown) => <span className="text-xs">{String(v)}</span>, hideOnMobile: true },
  { key: "course", title: "Course" },
  { key: "status", title: "Status", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={statusColor} /> },
  { key: "date", title: "Submitted", hideOnMobile: true, render: (v: unknown) => <span className="text-xs text-gray-500">{String(v)}</span> },
];

export default function ApplicationSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Application Summary</h1>
        <p className="text-sm text-gray-500 mt-1">Track all student applications across universities</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardPadding>
            <CardHeader title="Applications by Stage" />
            <ProgressBar items={statusBreakdown} />
          </CardPadding>
        </Card>
        <Card>
          <CardPadding>
            <CardHeader title="Acceptance Rate" />
            <div className="flex items-center justify-center py-4">
              <ProgressRing value={47} label="Offer Rate" />
            </div>
            <div className="space-y-2 text-xs mt-4">
              <div className="flex justify-between"><span className="text-gray-500">Total Submitted</span><span className="font-medium text-gray-900">312</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Offers Received</span><span className="font-medium text-emerald-600">148</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Rejected</span><span className="font-medium text-red-500">88</span></div>
            </div>
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Recent Applications" />
          <SimpleTable columns={columns} data={recentApplications} />
        </CardPadding>
      </Card>
    </div>
  );
}
