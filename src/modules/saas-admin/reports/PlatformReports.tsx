"use client";

import React, { useState } from "react";
import {
  Download,
  Calendar,
  TrendingUp,
  DollarSign,
  Building2,
  Users,
  BarChart3,
  PieChart,
  Activity,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

const reportTypes = [
  { id: "revenue", label: "Revenue Report", icon: DollarSign },
  { id: "growth", label: "Company Growth", icon: TrendingUp },
  { id: "subscription", label: "Subscription Summary", icon: BarChart3 },
  { id: "usage", label: "Usage Report", icon: Activity },
];

const revenueData = [
  { month: "Jan", revenue: 85000, target: 80000 },
  { month: "Feb", revenue: 92000, target: 85000 },
  { month: "Mar", revenue: 98000, target: 90000 },
  { month: "Apr", revenue: 105000, target: 95000 },
  { month: "May", revenue: 112000, target: 100000 },
  { month: "Jun", revenue: 118000, target: 105000 },
  { month: "Jul", revenue: 125000, target: 110000 },
];

type TopCompanyRow = { name: string; revenue: number; growth: number; [key: string]: unknown };

const initialTopCompanies: TopCompanyRow[] = [
  { name: "EduWorld Consultancy", revenue: 125000, growth: 15 },
  { name: "Future Leaders Academy", revenue: 98000, growth: 12 },
  { name: "Study Abroad Plus", revenue: 76000, growth: 8 },
  { name: "Global Education Hub", revenue: 45000, growth: 22 },
  { name: "International Student Services", revenue: 32000, growth: -5 },
  { name: "Pacific Education Center", revenue: 68000, growth: 18 },
  { name: "Bright Future Academy", revenue: 54000, growth: 10 },
  { name: "Global Study Partners", revenue: 112000, growth: 14 },
  { name: "Overseas Education Hub", revenue: 41000, growth: 9 },
  { name: "Top Scholars International", revenue: 58000, growth: 11 },
  { name: "Prestige Study Group", revenue: 135000, growth: 20 },
  { name: "Campus Connect", revenue: 18000, growth: 25 },
  { name: "Meridian Education Services", revenue: 62000, growth: 16 },
  { name: "Academic Pathways Global", revenue: 89000, growth: 13 },
  { name: "ScholarHub International", revenue: 37000, growth: 7 },
  { name: "Edvisors Consulting", revenue: 48000, growth: 19 },
  { name: "StudyNest Advisors", revenue: 22000, growth: 30 },
  { name: "GlobalEdu Connect", revenue: 95000, growth: 17 },
  { name: "ProStudy Consultancy", revenue: 43000, growth: 6 },
  { name: "Elite Education Group", revenue: 142000, growth: 21 },
  { name: "FutureReady Academy", revenue: 15000, growth: 35 },
  { name: "Worldwide Study Solutions", revenue: 51000, growth: 12 },
];

export function PlatformReports() {
  const [selectedReport, setSelectedReport] = useState("revenue");
  const [dateRange, setDateRange] = useState("7d");
  const [topCompanies, setTopCompanies] = useState<TopCompanyRow[]>(initialTopCompanies);

  const getRowId = (item: Record<string, unknown>) => item.id ?? item._id ?? item.key;

  const topCompanyColumns: CommonTableColumn<TopCompanyRow>[] = [
    {
      key: "name",
      title: "Company",
      render: (value: unknown) => (
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {String(value).charAt(0)}
          </div>
          <span className="text-sm font-medium text-gray-900">{String(value)}</span>
        </div>
      ),
    },
    {
      key: "revenue",
      title: "Revenue",
      hideOnMobile: true,
      render: (value: unknown) => (
        <span className="text-sm font-semibold text-gray-900">${Number(value).toLocaleString()}</span>
      ),
    },
    {
      key: "growth",
      title: "Growth",
      hideOnMobile: true,
      render: (value: unknown) => (
        <span
          className={`text-sm font-medium ${
            Number(value) >= 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          {Number(value) >= 0 ? "+" : ""}{String(value)}%
        </span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: () => (
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          View Details
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Platform Reports</h1>
          <p className="text-sm text-gray-500 mt-1">View platform analytics and reports</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-2">
            <Calendar size={16} className="text-gray-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="text-sm outline-none bg-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
          <button className="btn-action">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Report Type Tabs */}
      <div className="flex flex-wrap gap-2">
        {reportTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedReport(type.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
              selectedReport === type.id
                ? "btn-action"
                : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <type.icon size={16} />
            {type.label}
          </button>
        ))}
      </div>

      {/* Report Content */}
      {selectedReport === "revenue" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
            <div className="h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 size={48} className="text-blue-500 mx-auto mb-2" />
                <p className="text-gray-500">Revenue Chart Placeholder</p>
                <p className="text-sm text-gray-400">Integrate with Chart.js or Recharts</p>
              </div>
            </div>
          </div>

          {/* Revenue Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Summary</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-600 font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-green-700">$125,000</p>
                <p className="text-sm text-green-600">+18% vs last month</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-600 font-medium">Average Revenue per Company</p>
                <p className="text-2xl font-bold text-blue-700">$1,276</p>
                <p className="text-sm text-blue-600">+5% vs last month</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-600 font-medium">Revenue Growth</p>
                <p className="text-2xl font-bold text-purple-700">+18%</p>
                <p className="text-sm text-purple-600">Month over month</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedReport === "growth" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Growth Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Company Growth</h3>
            <div className="h-80 bg-gradient-to-br from-green-50 to-teal-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp size={48} className="text-green-500 mx-auto mb-2" />
                <p className="text-gray-500">Growth Chart Placeholder</p>
                <p className="text-sm text-gray-400">Integrate with Chart.js or Recharts</p>
              </div>
            </div>
          </div>

          {/* Growth Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Growth Summary</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-600 font-medium">New Companies</p>
                <p className="text-2xl font-bold text-green-700">+45</p>
                <p className="text-sm text-green-600">This month</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-600 font-medium">Churn Rate</p>
                <p className="text-2xl font-bold text-blue-700">2.3%</p>
                <p className="text-sm text-blue-600">-0.5% vs last month</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-600 font-medium">Net Growth</p>
                <p className="text-2xl font-bold text-purple-700">+42</p>
                <p className="text-sm text-purple-600">Companies</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedReport === "subscription" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subscription Distribution */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Plan Distribution</h3>
            <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <PieChart size={48} className="text-purple-500 mx-auto mb-2" />
                <p className="text-gray-500">Pie Chart Placeholder</p>
                <p className="text-sm text-gray-400">Integrate with Chart.js or Recharts</p>
              </div>
            </div>
          </div>

          {/* Subscription Stats */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Statistics</h3>
            <div className="space-y-4">
              {[
                { plan: "Enterprise", count: 45, percentage: 35, color: "bg-purple-500" },
                { plan: "Professional", count: 38, percentage: 30, color: "bg-blue-500" },
                { plan: "Basic", count: 25, percentage: 20, color: "bg-green-500" },
                { plan: "Trial", count: 19, percentage: 15, color: "bg-yellow-500" },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.plan}</span>
                    <span className="text-sm text-gray-500">{item.count} companies</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedReport === "usage" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Usage Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Usage</h3>
            <div className="h-80 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Activity size={48} className="text-orange-500 mx-auto mb-2" />
                <p className="text-gray-500">Usage Chart Placeholder</p>
                <p className="text-sm text-gray-400">Integrate with Chart.js or Recharts</p>
              </div>
            </div>
          </div>

          {/* Usage Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Summary</h3>
            <div className="space-y-4">
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-orange-600 font-medium">Total Logins</p>
                <p className="text-2xl font-bold text-orange-700">12,450</p>
                <p className="text-sm text-orange-600">This month</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-600 font-medium">Active Users</p>
                <p className="text-2xl font-bold text-blue-700">1,890</p>
                <p className="text-sm text-blue-600">Daily active users</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-600 font-medium">API Calls</p>
                <p className="text-2xl font-bold text-green-700">1.2M</p>
                <p className="text-sm text-green-600">This month</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Companies Table */}
      <CommonTable
        title="Top Companies by Revenue"
        data={topCompanies}
        columns={topCompanyColumns}
        searchPlaceholder="Search companies..."
        addButtonLabel="Add Company"
        editable
        onRowSave={(record) => {
          setTopCompanies((prev) => prev.map((r) => (getRowId(r) === getRowId(record) ? record : r)));
        }}
        onAddRow={(record) => {
          setTopCompanies((prev) => [...prev, record]);
        }}
        onDeleteRow={(record) => {
          setTopCompanies((prev) => prev.filter((r) => getRowId(r) !== getRowId(record)));
        }}
        onTitleChange={() => {}}
        onDescriptionChange={() => {}}
      />
    </div>
  );
}
