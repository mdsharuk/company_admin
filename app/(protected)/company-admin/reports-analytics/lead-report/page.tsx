"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import LeadReportComponent from "@/modules/reports-analytics/_components/lead-report";

export default function LeadReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <LeadReportComponent />
    </div>
  );
}
