"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Users, Plus } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

type UserRecord = {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  [key: string]: unknown;
};

const initialUsers: UserRecord[] = [
  { id: 1, name: "Admin User", email: "admin@studyabroad-saas-admin.com", role: "SaaS Admin", status: "Active", createdAt: "2024-01-15" },
  { id: 2, name: "Support User", email: "support@studyabroad-saas-admin.com", role: "Support", status: "Active", createdAt: "2024-02-20" },
  { id: 3, name: "Technical User", email: "tech@studyabroad-saas-admin.com", role: "Technical", status: "Active", createdAt: "2024-03-10" },
  { id: 4, name: "Manager User", email: "manager@studyabroad-saas-admin.com", role: "Manager", status: "Inactive", createdAt: "2024-01-05" },
  { id: 5, name: "John Smith", email: "john.smith@company.com", role: "SaaS Admin", status: "Active", createdAt: "2024-04-12" },
  { id: 6, name: "Sarah Johnson", email: "sarah.j@company.com", role: "Support", status: "Active", createdAt: "2024-05-18" },
  { id: 7, name: "Mike Williams", email: "mike.w@company.com", role: "Technical", status: "Active", createdAt: "2024-02-28" },
  { id: 8, name: "Emily Brown", email: "emily.b@company.com", role: "Manager", status: "Active", createdAt: "2024-01-20" },
  { id: 9, name: "David Wilson", email: "david.w@company.com", role: "Support", status: "Inactive", createdAt: "2024-03-15" },
  { id: 10, name: "Lisa Anderson", email: "lisa.a@company.com", role: "Technical", status: "Active", createdAt: "2024-01-10" },
  { id: 11, name: "James Taylor", email: "james.t@company.com", role: "Manager", status: "Active", createdAt: "2024-06-05" },
  { id: 12, name: "Jennifer Martinez", email: "jennifer.m@company.com", role: "SaaS Admin", status: "Active", createdAt: "2024-02-15" },
  { id: 13, name: "Robert Garcia", email: "robert.g@company.com", role: "Support", status: "Active", createdAt: "2024-04-22" },
  { id: 14, name: "Maria Rodriguez", email: "maria.r@company.com", role: "Technical", status: "Inactive", createdAt: "2024-03-08" },
  { id: 15, name: "Christopher Lee", email: "chris.l@company.com", role: "Manager", status: "Active", createdAt: "2024-05-30" },
  { id: 16, name: "Amanda White", email: "amanda.w@company.com", role: "Support", status: "Active", createdAt: "2024-01-25" },
  { id: 17, name: "Daniel Harris", email: "daniel.h@company.com", role: "Technical", status: "Active", createdAt: "2024-02-10" },
  { id: 18, name: "Michelle Clark", email: "michelle.c@company.com", role: "SaaS Admin", status: "Active", createdAt: "2024-04-18" },
  { id: 19, name: "Kevin Lewis", email: "kevin.l@company.com", role: "Manager", status: "Inactive", createdAt: "2024-03-22" },
  { id: 20, name: "Laura Walker", email: "laura.w@company.com", role: "Support", status: "Active", createdAt: "2024-05-05" },
  { id: 21, name: "Brian Hall", email: "brian.h@company.com", role: "Technical", status: "Active", createdAt: "2024-01-12" },
  { id: 22, name: "Susan Allen", email: "susan.a@company.com", role: "Manager", status: "Active", createdAt: "2024-06-15" },
  { id: 23, name: "Jason Young", email: "jason.y@company.com", role: "Support", status: "Active", createdAt: "2024-02-28" },
  { id: 24, name: "Karen King", email: "karen.k@company.com", role: "Technical", status: "Active", createdAt: "2024-04-10" },
];

export default function UserManagementSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  const [users] = useState<UserRecord[]>(initialUsers);

  const columns: CommonTableColumn<UserRecord>[] = [
    {
      key: "name",
      title: "User",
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
      key: "role",
      title: "Role",
      render: (_, record) => (
        <span className="text-sm text-gray-700">{record.role}</span>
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
              : "bg-red-500 text-white"
          }`}
        >
          {record.status}
        </span>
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
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">User Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage admin users and their roles</p>
        </div>
        <button className="btn-action">
          <Plus size={18} />
          Add User
        </button>
      </div>

      <CommonTable
        title="All Users"
        description="Manage all users in the system"
        data={users}
        columns={columns}
        searchPlaceholder="Search users..."
        filters={[
          {
            key: "status",
            label: "Status",
            options: [
              { label: "Active", value: "Active" },
              { label: "Inactive", value: "Inactive" },
            ],
          },
          {
            key: "role",
            label: "Role",
            options: [
              { label: "SaaS Admin", value: "SaaS Admin" },
              { label: "Support", value: "Support" },
              { label: "Technical", value: "Technical" },
              { label: "Manager", value: "Manager" },
            ],
          },
        ]}
        searchKey={(record, searchTerm) =>
          `${record.name} ${record.email} ${record.role}`
            .toLowerCase()
            .includes(searchTerm)
        }
      />
    </div>
  );
}
