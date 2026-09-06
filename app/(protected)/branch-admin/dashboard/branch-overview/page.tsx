"use client";

import Link from "next/link";
import { StatCard, StatCardGrid, BarChart, ActivityFeed, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, GraduationCap, FileText, Plane, DollarSign, AlertCircle, UserPlus, GraduationCap as GradCap, UsersRound } from "lucide-react";

const statCards = [
  { label: "Branch Leads", value: "248", change: "+18.2%", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
  { label: "Branch Students", value: "156", change: "+9.4%", up: true, icon: GraduationCap, color: "bg-emerald-50 text-emerald-600" },
  { label: "Branch Applications", value: "89", change: "+12.1%", up: true, icon: FileText, color: "bg-violet-50 text-violet-600" },
  { label: "Branch Visa Files", value: "42", change: "+5.3%", up: true, icon: Plane, color: "bg-cyan-50 text-cyan-600" },
  { label: "Branch Revenue", value: "$52,400", change: "+24.7%", up: true, icon: DollarSign, color: "bg-amber-50 text-amber-600" },
  { label: "Branch Due Payments", value: "$8,200", change: "-3.1%", up: false, icon: AlertCircle, color: "bg-rose-50 text-rose-600" },
];

const trendData = [
  { label: "Week 1", values: [32, 18] },
  { label: "Week 2", values: [28, 22] },
  { label: "Week 3", values: [35, 28] },
  { label: "Week 4", values: [42, 35] },
];

const recentActivity = [
  { id: 1, text: "New lead added — Rahul Sharma from Delhi, assigned to Hassan Ibrahim", time: "5 min ago" },
  { id: 2, text: "Application submitted — Priya Patel for University of Melbourne", time: "20 min ago" },
  { id: 3, text: "Document verified — Passport copy for Aisha Khan approved", time: "45 min ago" },
  { id: 4, text: "Payment received — $3,500 from Mohammed Ali", time: "1 hour ago" },
  { id: 5, text: "Visa approved — Sarah Johnson for Canada Study Permit", time: "2 hours ago" },
  { id: 6, text: "Follow-up completed — Counselling session with James Wilson", time: "3 hours ago" },
  { id: 7, text: "New student enrolled — Yasmin Ali for MBA program", time: "4 hours ago" },
];

const shortcuts = [
  { label: "Add Lead", icon: UserPlus, href: "/branch-admin/lead-management/add-lead", color: "bg-blue-600 hover:bg-blue-700" },
  { label: "Add Student", icon: GradCap, href: "/branch-admin/student-management/branch-students", color: "bg-emerald-600 hover:bg-emerald-700" },
  { label: "View Team", icon: UsersRound, href: "/branch-admin/dashboard/team-summary", color: "bg-violet-600 hover:bg-violet-700" },
];

export default function BranchOverviewPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here&apos;s what&apos;s happening with your branch today.</p>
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
            <CardHeader title="Branch Leads & Revenue Trend" description="Last 30 days performance" />
            <BarChart
              data={trendData}
              colors={["bg-blue-500", "bg-emerald-500"]}
              labels={["Leads", "Revenue ($K)"]}
            />
          </CardPadding>
        </Card>

        <Card>
          <CardPadding>
            <CardHeader title="Recent Activity" />
            <ActivityFeed items={recentActivity} />
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Quick Actions" />
          <div className="flex flex-wrap gap-3">
            {shortcuts.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-medium transition-colors cursor-pointer ${s.color}`}
              >
                <s.icon size={16} />
                {s.label}
              </Link>
            ))}
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
