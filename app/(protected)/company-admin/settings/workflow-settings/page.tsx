"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import WorkflowSettingsComponent from "@/modules/settings/_components/workflow-settings";

export default function WorkflowSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <WorkflowSettingsComponent />
    </div>
  );
}
