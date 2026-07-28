"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import StatusSettingsComponent from "@/modules/settings/_components/status-settings";

export default function StatusSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <StatusSettingsComponent />
    </div>
  );
}
