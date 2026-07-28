"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import DueReport from "@/modules/accounts-payments/_components/due-report";

export default function AccountsPaymentsDueReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <DueReport />
    </div>
  );
}
