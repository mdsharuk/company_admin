"use client";

import { StatCard, StatCardGrid, BarChart, SimpleTable, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { UserCheck, CalendarCheck, Users, ListTodo } from "lucide-react";
import type { SimpleTableColumn } from "@/modules/@common";

const statCards = [
  { label: "Branch Staff Performance", value: "87%", change: "+4.2%", up: true, icon: UserCheck, color: "bg-blue-50 text-blue-600" },
  { label: "Today's Branch Follow-Ups", value: "12", change: "+3", up: true, icon: CalendarCheck, color: "bg-emerald-50 text-emerald-600" },
  { label: "Active Team Members", value: "8", change: "+1", up: true, icon: Users, color: "bg-violet-50 text-violet-600" },
  { label: "Tasks Pending", value: "15", change: "-2", up: false, icon: ListTodo, color: "bg-amber-50 text-amber-600" },
];

const performanceData = [
  { label: "Hassan", values: [32] },
  { label: "Aisha", values: [28] },
  { label: "Mariam", values: [25] },
  { label: "Youssef", values: [18] },
  { label: "Layla", values: [15] },
];

const staffPerformance = [
  { id: 1, name: "Hassan Ibrahim", role: "Counsellor", leadsHandled: 48, conversions: 12, followUpsCompleted: 32, rating: "4.8" },
  { id: 2, name: "Aisha Malik", role: "Counsellor", leadsHandled: 42, conversions: 10, followUpsCompleted: 28, rating: "4.6" },
  { id: 3, name: "Mariam Saeed", role: "Senior Counsellor", leadsHandled: 38, conversions: 14, followUpsCompleted: 35, rating: "4.9" },
  { id: 4, name: "Youssef Al-Mansoori", role: "Junior Counsellor", leadsHandled: 28, conversions: 6, followUpsCompleted: 22, rating: "4.2" },
  { id: 5, name: "Layla Ahmed", role: "Marketing Executive", leadsHandled: 22, conversions: 4, followUpsCompleted: 18, rating: "4.3" },
];

const todayFollowUps = [
  { id: 1, student: "Rahul Sharma", counsellor: "Hassan Ibrahim", time: "10:00 AM", type: "Follow-up Call", status: "Pending" },
  { id: 2, student: "Priya Patel", counsellor: "Aisha Malik", time: "11:30 AM", type: "Counselling Session", status: "Pending" },
  { id: 3, student: "Arjun Reddy", counsellor: "Mariam Saeed", time: "02:00 PM", type: "Document Review", status: "Completed" },
  { id: 4, student: "Sarah Johnson", counsellor: "Hassan Ibrahim", time: "03:30 PM", type: "Application Follow-up", status: "Pending" },
  { id: 5, student: "James Wilson", counsellor: "Youssef Al-Mansoori", time: "04:00 PM", type: "Visa Status Update", status: "Pending" },
];

const statusColorMap: Record<string, string> = {
  "Pending": "bg-yellow-100 text-yellow-700",
  "Completed": "bg-green-100 text-green-700",
};

const columns: SimpleTableColumn<Record<string, unknown>>[] = [
  { key: "name", title: "Staff Name" },
  { key: "role", title: "Role", hideOnMobile: true },
  { key: "leadsHandled", title: "Leads Handled", hideOnMobile: true },
  { key: "conversions", title: "Conversions" },
  { key: "followUpsCompleted", title: "Follow-ups", hideOnTablet: true },
  { key: "rating", title: "Rating", hideOnTablet: true },
];

const followUpColumns: SimpleTableColumn<Record<string, unknown>>[] = [
  { key: "student", title: "Student" },
  { key: "counsellor", title: "Counsellor", hideOnMobile: true },
  { key: "time", title: "Time" },
  { key: "type", title: "Type", hideOnMobile: true },
  { key: "status", title: "Status", render: (v) => <StatusBadge value={String(v)} colorMap={statusColorMap} /> },
];

function StatusBadge({ value, colorMap }: { value: string; colorMap: Record<string, string> }) {
  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${colorMap[value] || "bg-gray-100 text-gray-600"}`}>
      {value}
    </span>
  );
}

export default function TeamSummaryPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Team Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Branch staff performance and follow-up overview.</p>
        </div>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardPadding>
            <CardHeader title="Staff Performance Ranking" description="By leads handled" />
            <BarChart
              data={performanceData}
              colors={["bg-blue-500"]}
              labels={["Leads Handled"]}
              height={160}
            />
          </CardPadding>
        </Card>

        <Card>
          <CardPadding>
            <CardHeader title="Today's Follow-ups" description="Due across the team" />
            <div className="space-y-3">
              {todayFollowUps.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-2.5 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{item.student}</p>
                    <p className="text-xs text-gray-500">{item.counsellor} &middot; {item.time}</p>
                  </div>
                  <StatusBadge value={item.status} colorMap={statusColorMap} />
                </div>
              ))}
            </div>
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Staff Performance Table" description="Detailed performance metrics" />
          <SimpleTable columns={columns} data={staffPerformance} rowKey="id" />
        </CardPadding>
      </Card>
    </div>
  );
}
