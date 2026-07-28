"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ServiceChargesTable from "@/modules/accounts-payments/_components/service-charges-table";

export default function AccountsPaymentsServiceChargesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ServiceChargesTable />
    </div>
  );
}
