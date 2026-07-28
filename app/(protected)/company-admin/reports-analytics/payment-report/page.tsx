"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import PaymentReportComponent from "@/modules/reports-analytics/_components/payment-report";

export default function PaymentReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PaymentReportComponent />
    </div>
  );
}
