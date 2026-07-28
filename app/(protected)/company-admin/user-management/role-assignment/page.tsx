"use client";

import React, { useState } from "react";
import { RoleAssignmentTable } from "@/modules/user-management/_components";
import { mockUsers } from "@/data/user-management.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import type { User } from "@/types/user-management.types";

export default function UserManagementRoleAssignmentPage() {
  const [users] = useState<User[]>(mockUsers);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Role Assignment</h1>
        <p className="text-sm text-gray-500 mt-1">Change user roles individually or in bulk</p>
      </div>
      <RoleAssignmentTable data={users} />
    </div>
  );
}
