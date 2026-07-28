"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import PaymentActivityComponent from "@/modules/audit-logs/_components/payment-activity";

export default function PaymentActivityPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PaymentActivityComponent />
    </div>
  );
}
