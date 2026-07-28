"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AdmissionDashboard } from "@/modules/application-admission";
import { mockApplications } from "@/data/application-admission.data";

export default function AllApplicationsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AdmissionDashboard data={mockApplications} />
    </div>
  );
}
