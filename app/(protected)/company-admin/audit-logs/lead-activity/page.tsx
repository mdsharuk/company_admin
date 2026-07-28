"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import LeadActivityComponent from "@/modules/audit-logs/_components/lead-activity";

export default function LeadActivityPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <LeadActivityComponent />
    </div>
  );
}
