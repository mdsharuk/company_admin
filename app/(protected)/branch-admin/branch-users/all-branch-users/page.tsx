"use client";

import { useRouter } from "next/navigation";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockUsers } from "@/data/user-management.data";
import type { User } from "@/types/user-management.types";
import dayjs from "dayjs";

const statusColorMap: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  Inactive: "bg-gray-100 text-gray-500 border border-gray-200",
  Suspended: "bg-red-50 text-red-500 border border-red-200",
};

const roleColorMap: Record<string, string> = {
  "Branch Manager": "bg-purple-50 text-purple-600 border border-purple-200",
  "Branch Admin": "bg-blue-50 text-blue-600 border border-blue-200",
  "Senior Counsellor": "bg-blue-50 text-blue-600 border border-blue-200",
  "Counsellor": "bg-green-50 text-green-600 border border-green-200",
  "Junior Counsellor": "bg-gray-100 text-gray-600 border border-gray-200",
  "Marketing Executive": "bg-orange-50 text-orange-600 border border-orange-200",
  "Admin": "bg-red-50 text-red-600 border border-red-200",
  "Viewer": "bg-slate-50 text-slate-600 border border-slate-200",
};

// Filter to branch-scoped users (BR-001 for Dubai branch)
const branchUsers = mockUsers.filter((u) => u.branchId === "BR-001");

export default function AllBranchUsersPage() {
  const router = useRouter();

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
        { label: "Suspended", value: "Suspended" },
      ],
    },
    {
      key: "role",
      label: "Role",
      options: [...new Set(branchUsers.map((u) => u.role))].map((r) => ({ label: r, value: r })),
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      title: "Name",
      render: (_value, record) => {
        const user = record as unknown as User;
        return <span className="font-semibold text-gray-900 text-sm">{user.name}</span>;
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as User;
        return <span className="text-sm text-gray-500">{user.email}</span>;
      },
    },
    {
      key: "role",
      title: "Role",
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColorMap[user.role] || "bg-gray-100 text-gray-600 border border-gray-200"}`}>
            {user.role}
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[user.status] || "bg-gray-100 text-gray-500"}`}>
            {user.status}
          </span>
        );
      },
    },
    {
      key: "lastLogin",
      title: "Last Login",
      hideOnMobile: true,
      render: (_value, record) => {
        const user = record as unknown as User;
        return <span className="text-sm text-gray-500">{dayjs(user.lastLogin).format("MMM D, YYYY")}</span>;
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const user = record as unknown as User;
        return (
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push(`/branch-admin/branch-users/all-branch-users`)}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              View Profile
            </button>
            <span className="text-gray-200">|</span>
            <button className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
              Edit
            </button>
            {user.status === "Active" && (
              <>
                <span className="text-gray-200">|</span>
                <button className="text-xs font-medium text-red-500 hover:text-red-600 transition-colors cursor-pointer">
                  Deactivate
                </button>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <CommonTable
        title="All Branch Users"
        description="Users assigned to this branch"
        data={branchUsers as unknown as Record<string, unknown>[]}
        columns={columns}
        filters={filters}
        searchPlaceholder="Search users..."
        addButtonLabel="Add User"
        onAdd={() => router.push("/branch-admin/branch-users/add-user")}
        searchKey={(record, searchTerm) => {
          const user = record as unknown as User;
          return (
            user.name.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm) ||
            user.role.toLowerCase().includes(searchTerm)
          );
        }}
        pageSize={10}
      />
    </div>
  );
}
