"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import BillingHistoryComponent from "@/modules/subscription/_components/billing-history";

export default function BillingHistoryPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <BillingHistoryComponent />
    </div>
  );
}
