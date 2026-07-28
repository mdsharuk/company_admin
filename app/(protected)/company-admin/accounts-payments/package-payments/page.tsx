"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import PackagePaymentsTable from "@/modules/accounts-payments/_components/package-payments-table";

export default function AccountsPaymentsPackagePaymentsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PackagePaymentsTable />
    </div>
  );
}
