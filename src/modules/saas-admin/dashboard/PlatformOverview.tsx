"use client";

import React from "react";
import {
  Building2,
  TrendingUp,
  CreditCard,
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart2,
  Users,
  Globe,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { CommonTable } from "@/components/ui/CommonTable";
import type {
  CommonTableColumn,
  CommonTableFilter,
} from "@/components/ui/CommonTable";

// Summary Cards Data - SaaS Level
const summaryCards = [
  {
    title: "Total Companies",
    current: 45,
    total: 50,
    icon: Building2,
    barColor: "bg-blue-500",
    textColor: "text-gray-900",
    subtitle: "45 active, 5 trial",
  },
  {
    title: "Active Subscriptions",
    current: 38,
    total: 45,
    icon: CheckCircle,
    barColor: "bg-green-500",
    textColor: "text-gray-900",
    subtitle: "84.4% retention rate",
  },
  {
    title: "Trial Companies",
    current: 5,
    total: 10,
    icon: Clock,
    barColor: "bg-yellow-500",
    textColor: "text-gray-900",
    subtitle: "3 ending soon",
  },
  {
    title: "Monthly Revenue",
    current: 185000,
    total: 250000,
    icon: CreditCard,
    barColor: "bg-purple-500",
    textColor: "text-gray-900",
    subtitle: "74% of target",
    isCurrency: true,
  },
];

// Company Status Overview
const companyStatusOverview = [
  {
    label: "Active Companies",
    count: 38,
    percentage: 84.44,
    color: "bg-green-500",
  },
  {
    label: "Trial Companies",
    count: 5,
    percentage: 11.11,
    color: "bg-yellow-500",
  },
  {
    label: "Suspended Companies",
    count: 2,
    percentage: 4.44,
    color: "bg-red-500",
  },
];

// Subscription Plan Distribution
const planDistribution = [
  {
    label: "Enterprise",
    count: 8,
    percentage: 21.05,
    color: "bg-purple-500",
    revenue: 96000,
  },
  {
    label: "Business",
    count: 12,
    percentage: 31.58,
    color: "bg-blue-500",
    revenue: 54000,
  },
  {
    label: "Professional",
    count: 15,
    percentage: 39.47,
    color: "bg-cyan-500",
    revenue: 22500,
  },
  {
    label: "Starter",
    count: 3,
    percentage: 7.89,
    color: "bg-green-500",
    revenue: 3000,
  },
];

// Recent Company Activity
const recentActivity = [
  {
    id: 1,
    type: "company",
    message: "EduWorld Consultancy subscribed to Business Plan",
    time: "2 hours ago",
    icon: Building2,
    color: "text-blue-500",
  },
  {
    id: 2,
    type: "payment",
    message: "$12,000 subscription payment received from Study Abroad Plus",
    time: "4 hours ago",
    icon: CreditCard,
    color: "text-green-500",
  },
  {
    id: 3,
    type: "trial",
    message: "Global Education Hub started 14-day trial",
    time: "6 hours ago",
    icon: Clock,
    color: "text-yellow-500",
  },
  {
    id: 4,
    type: "upgrade",
    message: "Future Leaders Academy upgraded to Enterprise Plan",
    time: "1 day ago",
    icon: TrendingUp,
    color: "text-purple-500",
  },
  {
    id: 5,
    type: "suspended",
    message: "2 companies suspended for overdue payment",
    time: "2 days ago",
    icon: AlertTriangle,
    color: "text-red-500",
  },
];

// Recent Companies List
interface CompanyRecord {
  [key: string]: unknown;
  id: number;
  name: string;
  plan: string;
  status: string;
  users: number;
  branches: number;
}

const recentCompanies: CompanyRecord[] = [
  {
    id: 1,
    name: "EduWorld Consultancy",
    plan: "Business",
    status: "Active",
    users: 24,
    branches: 3,
  },
  {
    id: 2,
    name: "Study Abroad Plus",
    plan: "Professional",
    status: "Active",
    users: 18,
    branches: 2,
  },
  {
    id: 3,
    name: "Global Education Hub",
    plan: "Starter",
    status: "Trial",
    users: 4,
    branches: 1,
  },
  {
    id: 4,
    name: "Future Leaders Academy",
    plan: "Enterprise",
    status: "Active",
    users: 45,
    branches: 8,
  },
  {
    id: 5,
    name: "International Student Services",
    plan: "Professional",
    status: "Suspended",
    users: 15,
    branches: 2,
  },
  {
    id: 6,
    name: "Pacific Education Center",
    plan: "Business",
    status: "Active",
    users: 22,
    branches: 4,
  },
  {
    id: 7,
    name: "Bright Future Academy",
    plan: "Professional",
    status: "Active",
    users: 12,
    branches: 1,
  },
  {
    id: 8,
    name: "Global Study Partners",
    plan: "Enterprise",
    status: "Active",
    users: 52,
    branches: 10,
  },
  {
    id: 9,
    name: "Student Gateway Inc",
    plan: "Starter",
    status: "Trial",
    users: 3,
    branches: 1,
  },
  {
    id: 10,
    name: "Overseas Education Hub",
    plan: "Business",
    status: "Active",
    users: 28,
    branches: 5,
  },
  {
    id: 11,
    name: "Top Scholars International",
    plan: "Professional",
    status: "Active",
    users: 15,
    branches: 2,
  },
  {
    id: 12,
    name: "Prestige Study Group",
    plan: "Enterprise",
    status: "Active",
    users: 60,
    branches: 12,
  },
  {
    id: 13,
    name: "Campus Connect",
    plan: "Starter",
    status: "Active",
    users: 5,
    branches: 1,
  },
  {
    id: 14,
    name: "Meridian Education Services",
    plan: "Business",
    status: "Active",
    users: 20,
    branches: 3,
  },
  {
    id: 15,
    name: "Academic Pathways Global",
    plan: "Enterprise",
    status: "Active",
    users: 48,
    branches: 7,
  },
  {
    id: 16,
    name: "ScholarHub International",
    plan: "Professional",
    status: "Trial",
    users: 6,
    branches: 1,
  },
  {
    id: 17,
    name: "Edvisors Consulting",
    plan: "Business",
    status: "Active",
    users: 16,
    branches: 2,
  },
  {
    id: 18,
    name: "StudyNest Advisors",
    plan: "Starter",
    status: "Active",
    users: 5,
    branches: 1,
  },
  {
    id: 19,
    name: "GlobalEdu Connect",
    plan: "Enterprise",
    status: "Active",
    users: 50,
    branches: 9,
  },
  {
    id: 20,
    name: "ProStudy Consultancy",
    plan: "Professional",
    status: "Active",
    users: 14,
    branches: 2,
  },
  {
    id: 21,
    name: "Elite Education Group",
    plan: "Enterprise",
    status: "Active",
    users: 65,
    branches: 14,
  },
  {
    id: 22,
    name: "FutureReady Academy",
    plan: "Starter",
    status: "Trial",
    users: 4,
    branches: 1,
  },
];

const companyColumns: CommonTableColumn<CompanyRecord>[] = [
  {
    key: "name",
    title: "Company",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          {String(record.name).charAt(0)}
        </div>
        <span className="text-sm font-medium text-gray-900">
          {String(record.name)}
        </span>
      </div>
    ),
  },
  {
    key: "plan",
    title: "Plan",
    render: (_value, record) => (
      <span className="text-sm text-gray-700">
        {String(record.plan)} (Monthly)
      </span>
    ),
  },
  {
    key: "status",
    title: "Status",
    render: (_value, record) => (
      <span
        className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
          record.status === "Active"
            ? "bg-green-500 text-white"
            : record.status === "Trial"
              ? "bg-yellow-500 text-white"
              : "bg-gray-500 text-white"
        }`}
      >
        {String(record.status)}
      </span>
    ),
  },
  {
    key: "users",
    title: "Users",
    hideOnMobile: true,
    render: (_value, record) => (
      <span className="text-sm text-gray-700">{String(record.users)}</span>
    ),
  },
  {
    key: "branches",
    title: "Branches",
    hideOnTablet: true,
    render: (_value, record) => (
      <span className="text-sm text-gray-700">{String(record.branches)}</span>
    ),
  },
];

const companyFilters: CommonTableFilter[] = [
  {
    key: "plan",
    label: "Plan",
    options: [
      { label: "Enterprise", value: "Enterprise" },
      { label: "Business", value: "Business" },
      { label: "Professional", value: "Professional" },
      { label: "Starter", value: "Starter" },
    ],
  },
  {
    key: "status",
    label: "Status",
    options: [
      { label: "Active", value: "Active" },
      { label: "Trial", value: "Trial" },
      { label: "Suspended", value: "Suspended" },
    ],
  },
];

// Subscription Summary
const subscriptionSummary = [
  {
    title: "Monthly Recurring Revenue",
    amount: "$185,000",
    titleColor: "text-blue-600",
    change: "+12.5%",
    changeType: "positive" as const,
  },
  {
    title: "Annual Recurring Revenue",
    amount: "$2,220,000",
    titleColor: "text-green-600",
    change: "+18.2%",
    changeType: "positive" as const,
  },
  {
    title: "Due Subscription Payments",
    amount: "$42,500",
    titleColor: "text-red-500",
    change: "-5.3%",
    changeType: "negative" as const,
  },
];

// Key SaaS Metrics
const keyMetrics = [
  {
    label: "Total Users",
    value: "1,245",
    change: "+8.2%",
    changeType: "positive" as const,
  },
  {
    label: "Total Branches",
    value: "89",
    change: "+12",
    changeType: "positive" as const,
  },
  {
    label: "Storage Used",
    value: "2.4 TB",
    change: "+180 GB",
    changeType: "positive" as const,
  },
  {
    label: "Trial Conversion",
    value: "68%",
    change: "+5.2%",
    changeType: "positive" as const,
  },
  {
    label: "Churn Rate",
    value: "4.4%",
    change: "-1.2%",
    changeType: "positive" as const,
  },
  {
    label: "Avg Revenue/Company",
    value: "$4,868",
    change: "+$420",
    changeType: "positive" as const,
  },
];

function ProgressBar({
  percentage,
  color,
}: {
  percentage: number;
  color: string;
}) {
  return (
    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-300 ${color}`}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
}

function StatusRow({
  label,
  count,
  percentage,
  color,
}: {
  label: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-2 flex-1">
        <div className={`w-2 h-2 rounded-full ${color}`} />
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-gray-900 w-12 text-right">
          {count}
        </span>
        <span className="text-sm text-gray-500 w-14 text-right">
          {percentage.toFixed(1)}%
        </span>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
  changeType,
}: {
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
}) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <p className="text-xl font-bold text-gray-900">{value}</p>
        <span
          className={`flex items-center text-xs font-medium ${
            changeType === "positive" ? "text-green-600" : "text-red-600"
          }`}
        >
          {changeType === "positive" ? (
            <ArrowUpRight size={14} />
          ) : (
            <ArrowDownRight size={14} />
          )}
          {change}
        </span>
      </div>
    </div>
  );
}

export function PlatformOverview() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
            SaaS Platform Overview
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your platform.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Last updated: Just now</span>
          <button className="btn-action">
            View Reports
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div
                  className={`p-2 rounded-lg ${
                    card.barColor === "bg-blue-500"
                      ? "bg-blue-100"
                      : card.barColor === "bg-green-500"
                        ? "bg-green-100"
                        : card.barColor === "bg-yellow-500"
                          ? "bg-yellow-100"
                          : "bg-purple-100"
                  }`}
                >
                  <card.icon
                    size={18}
                    className={
                      card.barColor === "bg-blue-500"
                        ? "text-blue-600"
                        : card.barColor === "bg-green-500"
                          ? "text-green-600"
                          : card.barColor === "bg-yellow-500"
                            ? "text-yellow-600"
                            : "text-purple-600"
                    }
                  />
                </div>
                <h3 className="text-sm font-medium text-gray-700">
                  {card.title}
                </h3>
              </div>
            </div>
            <div className="flex items-end justify-between mb-2">
              <span className={`text-2xl font-bold ${card.textColor}`}>
                {card.isCurrency
                  ? `$${card.current.toLocaleString()}`
                  : card.current.toLocaleString()}
              </span>
              <span className="text-sm text-gray-500">
                of{" "}
                {card.isCurrency
                  ? `$${card.total.toLocaleString()}`
                  : card.total.toLocaleString()}
              </span>
            </div>
            <ProgressBar
              percentage={(card.current / card.total) * 100}
              color={card.barColor}
            />
            <p className="text-xs text-gray-500 mt-2">{card.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Key SaaS Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {keyMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Overview Sections */}
        <div className="lg:col-span-2 space-y-6">
          {/* Company Status Overview */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Building2 size={18} className="text-gray-500" />
                <h3 className="text-base font-semibold text-gray-900">
                  Company Status Overview
                </h3>
              </div>
              <button className="cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                View All <ChevronRight size={14} />
              </button>
            </div>
            <div className="space-y-1">
              {companyStatusOverview.map((item, index) => (
                <StatusRow key={index} {...item} />
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Total Companies</span>
                <span className="font-semibold text-gray-900">45</span>
              </div>
            </div>
          </div>

          {/* Subscription Plan Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart2 size={18} className="text-gray-500" />
                <h3 className="text-base font-semibold text-gray-900">
                  Subscription Plan Distribution
                </h3>
              </div>
              <button className="cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                Manage Plans <ChevronRight size={14} />
              </button>
            </div>
            <div className="space-y-3">
              {planDistribution.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">
                      {item.label}
                    </span>
                    <span className="text-sm text-gray-500">
                      {item.count} companies
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <ProgressBar
                        percentage={item.percentage}
                        color={item.color}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-16 text-right">
                      ${item.revenue.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Total Monthly Revenue</span>
                <span className="font-semibold text-gray-900">$175,500</span>
              </div>
            </div>
          </div>

          {/* Recent Companies */}
          <CommonTable
            title="Recent Companies"
            description="Manage and view all subscribed companies"
            data={recentCompanies}
            columns={companyColumns}
            filters={companyFilters}
            searchPlaceholder="Search companies..."
            addButtonLabel="Add Company"
            editable
            onAdd={() => {}}
            onTitleChange={(title) => console.log("Title changed:", title)}
            onDescriptionChange={(desc) =>
              console.log("Description changed:", desc)
            }
            onAddRow={(record) => console.log("Row added:", record)}
            onDeleteRow={(record) => console.log("Row deleted:", record)}
            onAddColumn={(col) => console.log("Column added:", col)}
            onDeleteColumn={(key) => console.log("Column deleted:", key)}
          />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Subscription Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard size={18} className="text-gray-500" />
              <h3 className="text-base font-semibold text-gray-900">
                Subscription Summary
              </h3>
            </div>
            <div className="space-y-4">
              {subscriptionSummary.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-medium ${stat.titleColor}`}>
                      {stat.title}
                    </p>
                    <p className="text-lg font-bold text-gray-900">
                      {stat.amount}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      stat.changeType === "positive"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-gray-500" />
                <h3 className="text-base font-semibold text-gray-900">
                  Recent Activity
                </h3>
              </div>
              <button className="cursor-pointer text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div
                    className={`p-2 rounded-lg bg-gray-100 ${activity.color}`}
                  >
                    <activity.icon size={14} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{activity.message}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Health */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl p-6 shadow-sm text-white">
            <h3 className="text-base font-semibold mb-4">Platform Health</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-blue-100 text-sm">Uptime</span>
                <span className="font-semibold">99.9%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100 text-sm">Avg Response Time</span>
                <span className="font-semibold">1.2s</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100 text-sm">Total Storage</span>
                <span className="font-semibold">2.4 TB / 5 TB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100 text-sm">Active Sessions</span>
                <span className="font-semibold">342</span>
              </div>
            </div>
          </div>

          {/* Upcoming Renewals */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={18} className="text-yellow-500" />
              <h3 className="text-base font-semibold text-gray-900">
                Upcoming Renewals
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Study Abroad Plus
                  </p>
                  <p className="text-xs text-gray-500">Professional Plan</p>
                </div>
                <span className="text-xs font-medium text-yellow-700 bg-yellow-100 px-2 py-1 rounded">
                  5 days
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Global Education Hub
                  </p>
                  <p className="text-xs text-gray-500">Trial Ending</p>
                </div>
                <span className="text-xs font-medium text-orange-700 bg-orange-100 px-2 py-1 rounded">
                  3 days
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    International Student Services
                  </p>
                  <p className="text-xs text-gray-500">Overdue Payment</p>
                </div>
                <span className="text-xs font-medium text-red-700 bg-red-100 px-2 py-1 rounded">
                  Overdue
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Summary Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-green-100">
              <CheckCircle size={16} className="text-green-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-500">
              Paid This Month
            </h4>
          </div>
          <p className="text-2xl font-bold text-gray-900">$142,500</p>
          <p className="text-xs text-green-600 mt-1">+12.5% vs last month</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-yellow-100">
              <Clock size={16} className="text-yellow-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-500">
              Pending Payments
            </h4>
          </div>
          <p className="text-2xl font-bold text-gray-900">$42,500</p>
          <p className="text-xs text-yellow-600 mt-1">3 invoices overdue</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <TrendingUp size={16} className="text-blue-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-500">Trial to Paid</h4>
          </div>
          <p className="text-2xl font-bold text-gray-900">68%</p>
          <p className="text-xs text-blue-600 mt-1">+5.2% this month</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-purple-100">
              <Globe size={16} className="text-purple-600" />
            </div>
            <h4 className="text-sm font-medium text-gray-500">New Signups</h4>
          </div>
          <p className="text-2xl font-bold text-gray-900">8</p>
          <p className="text-xs text-purple-600 mt-1">This month</p>
        </div>
      </div>
    </div>
  );
}
