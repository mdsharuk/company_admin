"use client";

import React, { useState } from "react";
import { DeactivatedUsersTable } from "@/modules/user-management/_components";
import { mockDeactivatedUsers } from "@/data/user-management.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { message } from "antd";
import type { DeactivatedUser } from "@/types/user-management.types";

export default function UserManagementDeactivatedUsersPage() {
  const [deactivatedUsers] = useState<DeactivatedUser[]>(mockDeactivatedUsers);

  const handleReactivate = (userId: string) => {
    message.success(`User ${userId} has been reactivated`);
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Deactivated Users</h1>
        <p className="text-sm text-gray-500 mt-1">View and reactivate disabled user accounts</p>
      </div>
      <DeactivatedUsersTable data={deactivatedUsers} onReactivate={handleReactivate} />
    </div>
  );
}
