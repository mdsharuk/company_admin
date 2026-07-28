"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ServiceSettingsComponent from "@/modules/settings/_components/service-settings";

export default function ServiceSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ServiceSettingsComponent />
    </div>
  );
}
