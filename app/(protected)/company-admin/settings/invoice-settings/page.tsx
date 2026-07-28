"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import InvoiceSettingsComponent from "@/modules/settings/_components/invoice-settings";

export default function InvoiceSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <InvoiceSettingsComponent />
    </div>
  );
}
