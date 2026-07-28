"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import RevenueReport from "@/modules/accounts-payments/_components/revenue-report";

export default function AccountsPaymentsRevenueReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <RevenueReport />
    </div>
  );
}
