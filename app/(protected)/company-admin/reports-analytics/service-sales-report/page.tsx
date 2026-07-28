"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ServiceSalesReportComponent from "@/modules/reports-analytics/_components/service-sales-report";

export default function ServiceSalesReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ServiceSalesReportComponent />
    </div>
  );
}
