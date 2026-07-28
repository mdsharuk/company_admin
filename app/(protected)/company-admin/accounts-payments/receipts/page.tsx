"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ReceiptsTable from "@/modules/accounts-payments/_components/receipts-table";

export default function AccountsPaymentsReceiptsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ReceiptsTable />
    </div>
  );
}
