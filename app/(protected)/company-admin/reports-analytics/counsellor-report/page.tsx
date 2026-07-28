"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CounsellorReportComponent from "@/modules/reports-analytics/_components/counsellor-report";

export default function CounsellorReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CounsellorReportComponent />
    </div>
  );
}
