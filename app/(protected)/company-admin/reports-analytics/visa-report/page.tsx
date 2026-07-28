"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import VisaReportComponent from "@/modules/reports-analytics/_components/visa-report";

export default function VisaReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <VisaReportComponent />
    </div>
  );
}
