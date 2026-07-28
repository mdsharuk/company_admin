"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ProfitLossReport from "@/modules/accounts-payments/_components/profit-loss-report";

export default function AccountsPaymentsProfitLossReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ProfitLossReport />
    </div>
  );
}
