"use client";

import React, { useState } from "react";
import {
  Building2,
  Users,
  GitBranch,
  CreditCard,
  Activity,
  BarChart3,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  ArrowLeft,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Shield,
  Database,
  HardDrive,
  FileText,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

const tabs = [
  { id: "profile", label: "Profile", icon: Building2 },
  { id: "subscription", label: "Subscription", icon: CreditCard },
  { id: "users", label: "Users", icon: Users },
  { id: "branches", label: "Branches", icon: GitBranch },
  { id: "usage", label: "Usage", icon: BarChart3 },
  { id: "activity", label: "Activity", icon: Activity },
];

const companyData = {
  name: "EduWorld Consultancy",
  email: "contact@eduworld.com",
  phone: "+92 300 1234567",
  website: "https://eduworld.com",
  country: "Pakistan",
  city: "Lahore",
  address: "123 Education Street, Gulberg III, Lahore",
  plan: "Enterprise",
  status: "Active",
  createdAt: "2024-01-15",
  logo: "",
  contactPerson: "Ahmed Khan",
  contactEmail: "ahmed@eduworld.com",
  contactPhone: "+92 300 9876543",
  maxUsers: 50,
  maxBranches: 10,
  usedUsers: 25,
  usedBranches: 5,
  storageUsed: "12.4 GB",
  storageLimit: "50 GB",
  totalLeads: 1250,
  totalStudents: 340,
  totalApplications: 280,
  revenue: 45000,
  lastLogin: "2026-07-19 14:30",
};

const users = [
  {
    id: 1,
    name: "Ahmed Khan",
    email: "ahmed@eduworld.com",
    role: "Company Admin",
    branch: "HQ",
    status: "Active",
    lastLogin: "2026-07-19",
  },
  {
    id: 2,
    name: "Sara Ali",
    email: "sara@eduworld.com",
    role: "Counsellor",
    branch: "Lahore",
    status: "Active",
    lastLogin: "2026-07-19",
  },
  {
    id: 3,
    name: "Usman Malik",
    email: "usman@eduworld.com",
    role: "Admission Officer",
    branch: "Karachi",
    status: "Active",
    lastLogin: "2026-07-18",
  },
  {
    id: 4,
    name: "Fatima Noor",
    email: "fatima@eduworld.com",
    role: "Visa Officer",
    branch: "Lahore",
    status: "Active",
    lastLogin: "2026-07-19",
  },
  {
    id: 5,
    name: "Hassan Raza",
    email: "hassan@eduworld.com",
    role: "Call Center Agent",
    branch: "HQ",
    status: "Inactive",
    lastLogin: "2026-07-10",
  },
];

const branches = [
  {
    id: 1,
    name: "Headquarters",
    code: "HQ",
    city: "Lahore",
    manager: "Ahmed Khan",
    users: 10,
    status: "Active",
  },
  {
    id: 2,
    name: "Karachi Branch",
    code: "KHI",
    city: "Karachi",
    manager: "Usman Malik",
    users: 8,
    status: "Active",
  },
  {
    id: 3,
    name: "Islamabad Branch",
    code: "ISB",
    city: "Islamabad",
    manager: "Ali Nawaz",
    users: 7,
    status: "Active",
  },
];

const activityLog = [
  {
    id: 1,
    user: "Ahmed Khan",
    action: "Updated company profile",
    module: "Settings",
    date: "2026-07-19 14:30",
    ip: "192.168.1.100",
  },
  {
    id: 2,
    user: "Sara Ali",
    action: "Converted lead #1234 to student",
    module: "Leads",
    date: "2026-07-19 13:15",
    ip: "192.168.1.101",
  },
  {
    id: 3,
    user: "Usman Malik",
    action: "Submitted application for John Doe",
    module: "Applications",
    date: "2026-07-19 11:00",
    ip: "10.0.0.50",
  },
  {
    id: 4,
    user: "Fatima Noor",
    action: "Updated visa status for Jane Smith",
    module: "Visa",
    date: "2026-07-19 10:30",
    ip: "192.168.1.102",
  },
  {
    id: 5,
    user: "System",
    action: "Monthly subscription renewed",
    module: "Billing",
    date: "2026-07-15 00:00",
    ip: "system",
  },
];

export function CompanyDetails({ companyId }: { companyId?: string }) {
  const [activeTab, setActiveTab] = useState("profile");

  const userColumns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      title: "User",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {String(record.name).charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{String(record.name)}</p>
            <p className="text-xs text-gray-500">{String(record.email)}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      title: "Role",
      render: (_, record) => (
        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-500 text-white">
          {String(record.role)}
        </span>
      ),
    },
    {
      key: "branch",
      title: "Branch",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-700">{String(record.branch)}</span>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (_, record) => (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            record.status === "Active"
              ? "bg-green-500 text-white"
              : "bg-gray-500 text-white"
          }`}
        >
          {String(record.status)}
        </span>
      ),
    },
    {
      key: "lastLogin",
      title: "Last Login",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-600">
          {String(record.lastLogin)}
        </span>
      ),
    },
  ];

  const branchColumns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      title: "Branch",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {String(record.name).charAt(0)}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{String(record.name)}</p>
            <p className="text-xs text-gray-500">{String(record.code)}</p>
          </div>
        </div>
      ),
    },
    {
      key: "city",
      title: "City",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-700">{String(record.city)}</span>
      ),
    },
    {
      key: "manager",
      title: "Manager",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-700">{String(record.manager)}</span>
      ),
    },
    {
      key: "users",
      title: "Users",
      render: (_, record) => (
        <span className="text-sm text-gray-700">{String(record.users)}</span>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (_, record) => (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            record.status === "Active"
              ? "bg-green-500 text-white"
              : "bg-gray-500 text-white"
          }`}
        >
          {String(record.status)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.history.back()}
            className="cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">
            {companyData.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
              {companyData.name}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-100 text-green-700">
                {companyData.status}
              </span>
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                {companyData.plan}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-action">
            <Edit size={16} /> Edit
          </button>
          <button className="cursor-pointer flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium transition-colors">
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoItem icon={Mail} label="Email" value={companyData.email} />
                <InfoItem
                  icon={Phone}
                  label="Phone"
                  value={companyData.phone}
                />
                <InfoItem
                  icon={Globe}
                  label="Website"
                  value={companyData.website}
                />
                <InfoItem
                  icon={MapPin}
                  label="Location"
                  value={`${companyData.city}, ${companyData.country}`}
                />
                <InfoItem
                  icon={Calendar}
                  label="Created"
                  value={companyData.createdAt}
                />
                <InfoItem
                  icon={Shield}
                  label="Primary Contact"
                  value={companyData.contactPerson}
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-700 mb-1">
                  Address
                </p>
                <p className="text-sm text-gray-600">{companyData.address}</p>
              </div>
            </div>
          )}

          {/* Subscription Tab */}
          {activeTab === "subscription" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  icon={CreditCard}
                  label="Current Plan"
                  value={companyData.plan}
                  color="purple"
                />
                <StatCard
                  icon={Users}
                  label="Users"
                  value={`${companyData.usedUsers}/${companyData.maxUsers}`}
                  color="blue"
                />
                <StatCard
                  icon={GitBranch}
                  label="Branches"
                  value={`${companyData.usedBranches}/${companyData.maxBranches}`}
                  color="green"
                />
                <StatCard
                  icon={TrendingUp}
                  label="Revenue"
                  value={`$${companyData.revenue.toLocaleString()}`}
                  color="yellow"
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Usage Limits
                </h3>
                <div className="space-y-4">
                  <UsageBar
                    label="Users"
                    used={companyData.usedUsers}
                    total={companyData.maxUsers}
                  />
                  <UsageBar
                    label="Branches"
                    used={companyData.usedBranches}
                    total={companyData.maxBranches}
                  />
                  <UsageBar label="Storage" used={12.4} total={50} unit="GB" />
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <CommonTable
              title="Company Users"
              data={users as unknown as Record<string, unknown>[]}
              columns={userColumns}
              searchPlaceholder="Search users..."
              editable
              onRowSave={() => {}}
              onAddRow={() => {}}
              onDeleteRow={() => {}}
              onTitleChange={() => {}}
              onDescriptionChange={() => {}}
            />
          )}

          {/* Branches Tab */}
          {activeTab === "branches" && (
            <CommonTable
              title="Company Branches"
              data={branches as unknown as Record<string, unknown>[]}
              columns={branchColumns}
              searchPlaceholder="Search branches..."
              editable
              onRowSave={() => {}}
              onAddRow={() => {}}
              onDeleteRow={() => {}}
              onTitleChange={() => {}}
              onDescriptionChange={() => {}}
            />
          )}

          {/* Usage Tab */}
          {activeTab === "usage" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  icon={Users}
                  label="Total Leads"
                  value={String(companyData.totalLeads)}
                  color="blue"
                />
                <StatCard
                  icon={CheckCircle}
                  label="Total Students"
                  value={String(companyData.totalStudents)}
                  color="green"
                />
                <StatCard
                  icon={FileText}
                  label="Applications"
                  value={String(companyData.totalApplications)}
                  color="purple"
                />
                <StatCard
                  icon={HardDrive}
                  label="Storage Used"
                  value={companyData.storageUsed}
                  color="yellow"
                />
              </div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Storage Usage
                </h3>
                <UsageBar label="Storage" used={12.4} total={50} unit="GB" />
              </div>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === "activity" && (
            <div className="space-y-4">
              {activityLog.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                    <Activity size={14} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">
                        {log.user}
                      </span>
                      <span className="text-xs text-gray-400">|</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-600">
                        {log.module}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{log.action}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span>{log.date}</span>
                      <span>IP: {log.ip}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 rounded-lg bg-gray-100">
        <Icon size={16} className="text-gray-500" />
      </div>
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
    yellow: "bg-yellow-100 text-yellow-600",
  };
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colorMap[color]}`}>
          <Icon size={18} />
        </div>
        <div>
          <p className="text-xs text-gray-500">{label}</p>
          <p className="text-lg font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
}

function UsageBar({
  label,
  used,
  total,
  unit = "",
}: {
  label: string;
  used: number;
  total: number;
  unit?: string;
}) {
  const percentage = Math.min((used / total) * 100, 100);
  const color =
    percentage > 80
      ? "bg-red-500"
      : percentage > 60
        ? "bg-yellow-500"
        : "bg-blue-500";
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm text-gray-500">
          {used}
          {unit} / {total}
          {unit}
        </span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
