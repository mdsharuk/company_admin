"use client";

import React, { useState } from "react";
import {
  Plus,
  Users,
  GitBranch,
  Calendar,
  Eye,
  Edit,
  MoreVertical,
  LogIn,
} from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CompanyStatus } from "./CompanyStatus";

type CompanyRecord = {
  id: number;
  name: string;
  email: string;
  plan: string;
  status: string;
  users: number;
  branches: number;
  createdAt: string;
  country: string;
  [key: string]: unknown;
};

const companies: CompanyRecord[] = [
  {
    id: 1,
    name: "EduWorld Consultancy",
    email: "contact@eduworld.com",
    plan: "Enterprise",
    status: "Active",
    users: 25,
    branches: 5,
    createdAt: "2024-01-15",
    country: "Pakistan",
  },
  {
    id: 2,
    name: "Study Abroad Plus",
    email: "info@studyabroadplus.com",
    plan: "Professional",
    status: "Active",
    users: 15,
    branches: 3,
    createdAt: "2024-02-20",
    country: "India",
  },
  {
    id: 3,
    name: "Global Education Hub",
    email: "support@globaleduhub.com",
    plan: "Basic",
    status: "Trial",
    users: 5,
    branches: 1,
    createdAt: "2024-03-10",
    country: "UAE",
  },
  {
    id: 4,
    name: "Future Leaders Academy",
    email: "hello@futureleaders.edu",
    plan: "Enterprise",
    status: "Active",
    users: 30,
    branches: 8,
    createdAt: "2024-01-05",
    country: "Saudi Arabia",
  },
  {
    id: 5,
    name: "International Student Services",
    email: "info@intlstudents.com",
    plan: "Professional",
    status: "Expired",
    users: 12,
    branches: 2,
    createdAt: "2024-04-12",
    country: "UK",
  },
  {
    id: 6,
    name: "Dream Study Consultancy",
    email: "contact@dreamstudy.com",
    plan: "Basic",
    status: "Active",
    users: 8,
    branches: 1,
    createdAt: "2024-05-18",
    country: "Bangladesh",
  },
  {
    id: 7,
    name: "Scholarship Hub",
    email: "info@scholarshiphub.com",
    plan: "Professional",
    status: "Suspended",
    users: 10,
    branches: 2,
    createdAt: "2024-02-28",
    country: "Nepal",
  },
  {
    id: 8,
    name: "Pacific Education Center",
    email: "admin@pacificedu.com",
    plan: "Enterprise",
    status: "Active",
    users: 42,
    branches: 7,
    createdAt: "2024-01-20",
    country: "Australia",
  },
  {
    id: 9,
    name: "Bright Future Academy",
    email: "info@brightfuture.com",
    plan: "Professional",
    status: "Active",
    users: 18,
    branches: 3,
    createdAt: "2024-03-15",
    country: "Canada",
  },
  {
    id: 10,
    name: "Global Study Partners",
    email: "contact@globalstudy.com",
    plan: "Enterprise",
    status: "Active",
    users: 55,
    branches: 12,
    createdAt: "2024-01-10",
    country: "USA",
  },
  {
    id: 11,
    name: "Overseas Education Hub",
    email: "support@overseasedu.com",
    plan: "Basic",
    status: "Active",
    users: 6,
    branches: 1,
    createdAt: "2024-06-05",
    country: "Sri Lanka",
  },
  {
    id: 12,
    name: "Top Scholars International",
    email: "admin@topscholars.com",
    plan: "Professional",
    status: "Active",
    users: 22,
    branches: 4,
    createdAt: "2024-02-12",
    country: "Malaysia",
  },
  {
    id: 13,
    name: "Prestige Study Group",
    email: "info@prestigestudy.com",
    plan: "Enterprise",
    status: "Active",
    users: 65,
    branches: 15,
    createdAt: "2024-01-25",
    country: "Singapore",
  },
  {
    id: 14,
    name: "Campus Connect",
    email: "hello@campusconnect.com",
    plan: "Basic",
    status: "Trial",
    users: 3,
    branches: 1,
    createdAt: "2024-07-01",
    country: "Nigeria",
  },
  {
    id: 15,
    name: "Meridian Education Services",
    email: "contact@meridianedu.com",
    plan: "Professional",
    status: "Active",
    users: 20,
    branches: 3,
    createdAt: "2024-03-22",
    country: "Kenya",
  },
  {
    id: 16,
    name: "Academic Pathways Global",
    email: "admin@academicpathways.com",
    plan: "Enterprise",
    status: "Active",
    users: 48,
    branches: 9,
    createdAt: "2024-01-30",
    country: "Germany",
  },
  {
    id: 17,
    name: "ScholarHub International",
    email: "info@scholarhub.com",
    plan: "Basic",
    status: "Expired",
    users: 4,
    branches: 1,
    createdAt: "2024-04-18",
    country: "France",
  },
  {
    id: 18,
    name: "Edvisors Consulting",
    email: "support@edvisors.com",
    plan: "Professional",
    status: "Active",
    users: 16,
    branches: 2,
    createdAt: "2024-05-10",
    country: "Japan",
  },
  {
    id: 19,
    name: "StudyNest Advisors",
    email: "hello@studynest.com",
    plan: "Basic",
    status: "Active",
    users: 7,
    branches: 1,
    createdAt: "2024-06-15",
    country: "South Korea",
  },
  {
    id: 20,
    name: "GlobalEdu Connect",
    email: "admin@ globaleduconnect.com",
    plan: "Enterprise",
    status: "Active",
    users: 50,
    branches: 10,
    createdAt: "2024-02-05",
    country: "China",
  },
  {
    id: 21,
    name: "ProStudy Consultancy",
    email: "info@prostudy.com",
    plan: "Professional",
    status: "Suspended",
    users: 14,
    branches: 2,
    createdAt: "2024-03-28",
    country: "Thailand",
  },
  {
    id: 22,
    name: "Elite Education Group",
    email: "contact@eliteedu.com",
    plan: "Enterprise",
    status: "Active",
    users: 70,
    branches: 16,
    createdAt: "2024-01-08",
    country: "New Zealand",
  },
  {
    id: 23,
    name: "FutureReady Academy",
    email: "support@futureready.com",
    plan: "Basic",
    status: "Trial",
    users: 2,
    branches: 1,
    createdAt: "2024-07-10",
    country: "Philippines",
  },
  {
    id: 24,
    name: "Worldwide Study Solutions",
    email: "admin@worldwidestudy.com",
    plan: "Professional",
    status: "Active",
    users: 19,
    branches: 3,
    createdAt: "2024-04-25",
    country: "Indonesia",
  },
];

export function CompanyList() {
  const [companyData] = useState<CompanyRecord[]>(companies);
  const [statusModal, setStatusModal] = useState<{
    open: boolean;
    company: CompanyRecord | null;
  }>({
    open: false,
    company: null,
  });

  const handleStatusChange = (action: string, reason: string) => {
    if (!statusModal.company) return;
    console.log(
      `Status change: ${action} for ${statusModal.company.name}, reason: ${reason}`,
    );
  };

  const columns: CommonTableColumn<CompanyRecord>[] = [
    {
      key: "name",
      title: "Company",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {String(record.name).charAt(0)}
          </div>
          <span className="text-sm font-medium text-gray-900">
            {record.name}
          </span>
        </div>
      ),
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-600">{record.email}</span>
      ),
    },
    {
      key: "plan",
      title: "Plan",
      render: (_, record) => (
        <span className="text-sm text-gray-700">{record.plan} (Monthly)</span>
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
              : record.status === "Trial"
                ? "bg-yellow-500 text-white"
                : record.status === "Suspended"
                  ? "bg-orange-500 text-white"
                  : "bg-red-500 text-white"
          }`}
        >
          {record.status}
        </span>
      ),
    },
    {
      key: "users",
      title: "Users",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-700">{record.users}</span>
      ),
    },
    {
      key: "branches",
      title: "Branches",
      hideOnTablet: true,
      render: (_, record) => (
        <span className="text-sm text-gray-700">{record.branches}</span>
      ),
    },
    {
      key: "createdAt",
      title: "Created",
      hideOnMobile: true,
      render: (_, record) => (
        <span className="text-sm text-gray-600">{record.createdAt}</span>
      ),
    },
    {
      key: "country",
      title: "Country",
      hideOnTablet: true,
      render: (_, record) => (
        <span className="text-sm text-gray-600">{record.country}</span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: (_, record) => (
        <div className="flex items-center gap-1">
          <button
            title="View Details"
            onClick={() =>
              (window.location.href = `/saas-admin/companies/${record.id}`)
            }
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
          >
            <Eye size={16} />
          </button>
          <button
            title="Edit Company"
            onClick={() =>
              (window.location.href = `/saas-admin/companies/${record.id}/edit`)
            }
            className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
          >
            <Edit size={16} />
          </button>
          <button
            title="Login as Company"
            onClick={() => {
              if (window.confirm(`Login as ${record.name}? You will be redirected to their dashboard.`)) {
                window.location.href = `/company-management/login/${record.id}`;
              }
            }}
            className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors cursor-pointer"
          >
            <LogIn size={16} />
          </button>
          <button
            title="Change Status"
            onClick={() => setStatusModal({ open: true, company: record })}
            className="p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
          >
            <MoreVertical size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
            Company Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage all registered companies on the platform.
          </p>
        </div>
        <a href="/saas-admin/companies/new" className="btn-action">
          <Plus size={18} />
          Add Company
        </a>
      </div>

      <CommonTable
        title="All Companies"
        description="Manage all companies in the system"
        data={companyData}
        columns={columns}
        searchPlaceholder="Search companies..."
        filters={[
          {
            key: "status",
            label: "Status",
            options: [
              { label: "Active", value: "Active" },
              { label: "Trial", value: "Trial" },
              { label: "Expired", value: "Expired" },
              { label: "Suspended", value: "Suspended" },
            ],
          },
          {
            key: "plan",
            label: "Plan",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
            ],
          },
        ]}
        searchKey={(record, searchTerm) =>
          `${record.name} ${record.email} ${record.country}`
            .toLowerCase()
            .includes(searchTerm)
        }
      />

      <CompanyStatus
        open={statusModal.open}
        onClose={() => setStatusModal({ open: false, company: null })}
        companyName={statusModal.company?.name || ""}
        currentStatus={statusModal.company?.status || "Active"}
        onConfirm={handleStatusChange}
      />
    </div>
  );
}
