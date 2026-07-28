"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AccountsDashboard from "@/modules/accounts-payments/_components/accounts-dashboard";

export default function AccountsPaymentsDashboardPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AccountsDashboard />
    </div>
  );
}
