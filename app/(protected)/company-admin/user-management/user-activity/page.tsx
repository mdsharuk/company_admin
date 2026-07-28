"use client";

import React, { useState } from "react";
import { UserActivityTable } from "@/modules/user-management/_components";
import { mockUserActivities } from "@/data/user-management.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import type { UserActivity } from "@/types/user-management.types";

export default function UserManagementUserActivityPage() {
  const [activities] = useState<UserActivity[]>(mockUserActivities);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">User Activity</h1>
        <p className="text-sm text-gray-500 mt-1">Track all user actions across the system</p>
      </div>
      <UserActivityTable data={activities} />
    </div>
  );
}
