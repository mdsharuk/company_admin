"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import UserActivityComponent from "@/modules/audit-logs/_components/user-activity";

export default function UserActivityPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <UserActivityComponent />
    </div>
  );
}
