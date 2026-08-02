"use client";

import { StatCard, StatCardGrid, BarChart, SimpleTable, StatusBadge, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { GraduationCap, UserPlus, Clock, CheckCircle } from "lucide-react";
import type { SimpleTableColumn } from "@/modules/@common";

const statCards = [
  { label: "Active Branch Students", value: "156", change: "+9.4%", up: true, icon: GraduationCap, color: "bg-blue-50 text-blue-600" },
  { label: "New Students This Month", value: "24", change: "+14.2%", up: true, icon: UserPlus, color: "bg-emerald-50 text-emerald-600" },
  { label: "In Progress", value: "68", change: "+6.8%", up: true, icon: Clock, color: "bg-amber-50 text-amber-600" },
  { label: "Completed", value: "64", change: "+11.3%", up: true, icon: CheckCircle, color: "bg-violet-50 text-violet-600" },
];

const growthData = [
  { label: "Jan", values: [18] },
  { label: "Feb", values: [22] },
  { label: "Mar", values: [28] },
  { label: "Apr", values: [25] },
  { label: "May", values: [32] },
  { label: "Jun", values: [24] },
];

const recentStudents = [
  { id: "STU-101", name: "Rahul Sharma", program: "MBA", university: "University of Melbourne", progress: "Documents Pending", status: "In Progress", updated: "2024-06-02" },
  { id: "STU-102", name: "Priya Patel", program: "MS Computer Science", university: "University of Sydney", progress: "Application Submitted", status: "In Progress", updated: "2024-06-02" },
  { id: "STU-103", name: "Arjun Reddy", program: "BBA", university: "Monash University", progress: "Offer Letter Received", status: "In Progress", updated: "2024-06-01" },
  { id: "STU-104", name: "Sarah Johnson", program: "MSc Data Science", university: "University of Toronto", progress: "Visa Applied", status: "In Progress", updated: "2024-06-01" },
  { id: "STU-105", name: "Mohammed Ali", program: "MBBS", university: "University of Auckland", progress: "Completed", status: "Completed", updated: "2024-05-30" },
  { id: "STU-106", name: "Aisha Khan", program: "MA Education", university: "University of Leeds", progress: "Documents Verified", status: "In Progress", updated: "2024-05-30" },
  { id: "STU-107", name: "James Wilson", program: "MBA Finance", university: "University of Manchester", progress: "Application Draft", status: "New", updated: "2024-05-29" },
  { id: "STU-108", name: "Fatima Zahra", program: "MS Engineering", university: "University of Birmingham", progress: "Visa Approved", status: "Completed", updated: "2024-05-28" },
];

const statusColorMap: Record<string, string> = {
  "New": "bg-blue-100 text-blue-700",
  "In Progress": "bg-yellow-100 text-yellow-700",
  "Completed": "bg-green-100 text-green-700",
};

const progressColorMap: Record<string, string> = {
  "Documents Pending": "bg-orange-100 text-orange-700",
  "Application Submitted": "bg-blue-100 text-blue-700",
  "Application Draft": "bg-gray-100 text-gray-700",
  "Offer Letter Received": "bg-purple-100 text-purple-700",
  "Documents Verified": "bg-cyan-100 text-cyan-700",
  "Visa Applied": "bg-indigo-100 text-indigo-700",
  "Visa Approved": "bg-green-100 text-green-700",
  "Completed": "bg-green-100 text-green-700",
};

const columns: SimpleTableColumn<Record<string, unknown>>[] = [
  { key: "id", title: "Student ID" },
  { key: "name", title: "Name" },
  { key: "program", title: "Program", hideOnMobile: true },
  { key: "university", title: "University", hideOnTablet: true },
  { key: "progress", title: "Progress", render: (v) => <StatusBadge value={String(v)} colorMap={progressColorMap} /> },
  { key: "status", title: "Status", render: (v) => <StatusBadge value={String(v)} colorMap={statusColorMap} /> },
  { key: "updated", title: "Updated", hideOnTablet: true },
];

export default function StudentSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Student Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Overview of all students in this branch.</p>
        </div>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Student Growth" description="Monthly student enrollment trend" />
          <BarChart
            data={growthData}
            colors={["bg-blue-500"]}
            labels={["Students Enrolled"]}
            height={180}
          />
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <CardHeader title="Recently Added / Updated Students" description="With progress indicators" />
          <SimpleTable columns={columns} data={recentStudents} rowKey="id" />
        </CardPadding>
      </Card>
    </div>
  );
}
