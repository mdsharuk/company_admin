"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import DuePaymentsTable from "@/modules/accounts-payments/_components/due-payments-table";

export default function AccountsPaymentsDuePaymentsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <DuePaymentsTable />
    </div>
  );
}
