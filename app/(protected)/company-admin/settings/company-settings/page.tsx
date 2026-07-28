"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import CompanySettingsComponent from "@/modules/settings/_components/company-settings";

export default function CompanySettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CompanySettingsComponent />
    </div>
  );
}
