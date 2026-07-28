"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import MarketingReportComponent from "@/modules/reports-analytics/_components/marketing-report";

export default function MarketingReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <MarketingReportComponent />
    </div>
  );
}
