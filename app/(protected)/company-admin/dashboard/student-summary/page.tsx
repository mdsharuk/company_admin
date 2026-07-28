"use client";

import { StatCard, StatCardGrid, BarChart, ProgressBarVertical, Card, CardHeader, CardPadding, SimpleTable, StatusBadge } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { GraduationCap, UserPlus, FileText, CheckCircle } from "lucide-react";

const statCards = [
  { label: "Active Students", value: "624", change: "+9.1%", up: true, icon: GraduationCap, color: "bg-blue-50 text-blue-600" },
  { label: "New This Month", value: "48", change: "+15.2%", up: true, icon: UserPlus, color: "bg-emerald-50 text-emerald-600" },
  { label: "Application in Progress", value: "134", change: "+6.8%", up: true, icon: FileText, color: "bg-violet-50 text-violet-600" },
  { label: "Completed", value: "198", change: "+12.4%", up: true, icon: CheckCircle, color: "bg-amber-50 text-amber-600" },
];

const growthData = [
  { label: "Jan", values: [42] },
  { label: "Feb", values: [56] },
  { label: "Mar", values: [48] },
  { label: "Apr", values: [62] },
  { label: "May", values: [71] },
  { label: "Jun", values: [58] },
  { label: "Jul", values: [48] },
];

const docStatus = [
  { label: "Complete", count: 412, pct: 66, color: "bg-emerald-500" },
  { label: "Pending", count: 148, pct: 24, color: "bg-yellow-500" },
  { label: "Incomplete", count: 64, pct: 10, color: "bg-red-500" },
];

type StudentRecord = { id: string; name: string; course: string; docs: string; stage: string; updated: string; [key: string]: unknown };

const recentStudents: StudentRecord[] = [
  { id: "ST-0856", name: "Rahul Sharma", course: "MBA - University of Melbourne", docs: "Complete", stage: "Application Submitted", updated: "2026-07-23" },
  { id: "ST-0855", name: "Aisha Patel", course: "MS Computer Science - UofT", docs: "Pending", stage: "Document Review", updated: "2026-07-22" },
  { id: "ST-0854", name: "Mohammed Ali", course: "BBA - Kaplan Singapore", docs: "Complete", stage: "Offer Received", updated: "2026-07-22" },
  { id: "ST-0853", name: "Priya Gupta", course: "MSc Data Science - RMIT", docs: "Pending", stage: "Application Submitted", updated: "2026-07-21" },
  { id: "ST-0852", name: "Sara Johnson", course: "MA Education - UNSW", docs: "Complete", stage: "Visa Processing", updated: "2026-07-20" },
  { id: "ST-0851", name: "Arjun Reddy", course: "MTech - Monash University", docs: "Incomplete", stage: "Document Review", updated: "2026-07-20" },
  { id: "ST-0850", name: "Fatima Khan", course: "MPA - University of Sydney", docs: "Complete", stage: "Enrolled", updated: "2026-07-19" },
];

const docsColor: Record<string, string> = { Complete: "bg-emerald-100 text-emerald-700", Pending: "bg-yellow-100 text-yellow-700", Incomplete: "bg-red-100 text-red-700" };
const stageColor: Record<string, string> = {
  "Document Review": "bg-blue-100 text-blue-700", "Application Submitted": "bg-violet-100 text-violet-700",
  "Offer Received": "bg-emerald-100 text-emerald-700", "Visa Processing": "bg-orange-100 text-orange-700", Enrolled: "bg-green-100 text-green-700",
};

const columns = [
  { key: "id", title: "ID", render: (v: unknown) => <span className="font-mono text-xs text-gray-600">{String(v)}</span> },
  { key: "name", title: "Name", render: (v: unknown) => <span className="font-medium text-gray-900">{String(v)}</span> },
  { key: "course", title: "Course", render: (v: unknown) => <span className="text-xs">{String(v)}</span>, hideOnMobile: true },
  { key: "docs", title: "Documents", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={docsColor} /> },
  { key: "stage", title: "Stage", render: (v: unknown) => <StatusBadge value={String(v)} colorMap={stageColor} /> },
  { key: "updated", title: "Updated", hideOnMobile: true, render: (v: unknown) => <span className="text-xs text-gray-500">{String(v)}</span> },
];

export default function StudentSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Student Summary</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your student portfolio</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardPadding>
            <CardHeader title="Student Growth (2026)" />
            <BarChart data={growthData} colors={["bg-blue-500"]} height={160} />
          </CardPadding>
        </Card>
        <Card>
          <CardPadding>
            <CardHeader title="Document Status" />
            <ProgressBarVertical items={docStatus} />
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Recently Added / Updated Students" />
          <SimpleTable columns={columns} data={recentStudents} />
        </CardPadding>
      </Card>
    </div>
  );
}
