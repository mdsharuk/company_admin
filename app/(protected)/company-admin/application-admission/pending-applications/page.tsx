"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllApplicationsTable } from "@/modules/application-admission";
import { mockApplications } from "@/data/application-admission.data";

export default function PendingApplicationsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllApplicationsTable data={mockApplications} statusFilter="Pending" />
    </div>
  );
}
