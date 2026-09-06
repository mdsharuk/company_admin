"use client";

import Link from "next/link";
import { StatCard, StatCardGrid, BarChart, ActivityFeed, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, GraduationCap, FileText, DollarSign, Building2, UserCheck, UserPlus, ClipboardCheck } from "lucide-react";

const statCards = [
  { label: "Total Leads", value: "1,284", change: "+12.5%", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
  { label: "Total Students", value: "856", change: "+8.2%", up: true, icon: GraduationCap, color: "bg-emerald-50 text-emerald-600" },
  { label: "Total Applications", value: "634", change: "+15.3%", up: true, icon: FileText, color: "bg-violet-50 text-violet-600" },
  { label: "Total Revenue", value: "$248,500", change: "+22.1%", up: true, icon: DollarSign, color: "bg-amber-50 text-amber-600" },
  { label: "Active Branches", value: "12", change: "+2", up: true, icon: Building2, color: "bg-cyan-50 text-cyan-600" },
  { label: "Active Staff", value: "48", change: "+5", up: true, icon: UserCheck, color: "bg-rose-50 text-rose-600" },
];

const trendData = [
  { label: "Mon", values: [24, 32] },
  { label: "Tue", values: [18, 41] },
  { label: "Wed", values: [32, 28] },
  { label: "Thu", values: [28, 56] },
  { label: "Fri", values: [35, 43] },
  { label: "Sat", values: [12, 18] },
  { label: "Sun", values: [8, 9] },
];

const recentActivity = [
  { id: 1, text: "New lead added — Rahul Sharma from Delhi", time: "2 min ago" },
  { id: 2, text: "Application submitted — Priya Patel for University of Melbourne", time: "15 min ago" },
  { id: 3, text: "Payment received — $4,500 from Aisha Khan", time: "1 hour ago" },
  { id: 4, text: "Visa approved — Mohammed Ali for Canada Study Permit", time: "2 hours ago" },
  { id: 5, text: "New student enrolled — Sarah Johnson", time: "3 hours ago" },
  { id: 6, text: "Lead converted — James Wilson moved to Application stage", time: "5 hours ago" },
];

const shortcuts = [
  { label: "Add Lead", icon: UserPlus, href: "/company-admin/lead-management", color: "bg-blue-600 hover:bg-blue-700" },
  { label: "Add Student", icon: GraduationCap, href: "/company-admin/student-management", color: "bg-emerald-600 hover:bg-emerald-700" },
  { label: "Add Application", icon: ClipboardCheck, href: "/company-admin/application-admission", color: "bg-violet-600 hover:bg-violet-700" },
];

export default function CompanyOverviewPage() {
  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Company Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here&apos;s what&apos;s happening with your business today.</p>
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
            <CardHeader title="Leads & Revenue Trend" description="Last 7 days" />
            <BarChart
              data={trendData}
              colors={["bg-blue-500", "bg-emerald-500"]}
              labels={["Leads", "Revenue"]}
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
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-medium transition-colors ${s.color}`}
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
