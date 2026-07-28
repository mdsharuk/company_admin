"use client";

import React, { useState } from "react";
import { AllUsersTable } from "@/modules/user-management/_components";
import { mockUsers } from "@/data/user-management.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { useRouter } from "next/navigation";
import type { User } from "@/types/user-management.types";

export default function UserManagementAllUsersPage() {
  const router = useRouter();
  const [users] = useState<User[]>(mockUsers);

  const handleAdd = () => {
    router.push("/company-admin/user-management/add-new-user");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">All Users</h1>
        <p className="text-sm text-gray-500 mt-1">View and manage all users in the system</p>
      </div>
      <AllUsersTable data={users} onAdd={handleAdd} />
    </div>
  );
}
