"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AdmissionReportComponent from "@/modules/reports-analytics/_components/admission-report";

export default function AdmissionReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AdmissionReportComponent />
    </div>
  );
}
