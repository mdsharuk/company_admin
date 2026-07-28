"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import PackageSalesReportComponent from "@/modules/reports-analytics/_components/package-sales-report";

export default function PackageSalesReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PackageSalesReportComponent />
    </div>
  );
}
