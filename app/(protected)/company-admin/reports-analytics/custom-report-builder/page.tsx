"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CustomReportBuilderComponent from "@/modules/reports-analytics/_components/custom-report-builder";

export default function CustomReportBuilderPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CustomReportBuilderComponent />
    </div>
  );
}
