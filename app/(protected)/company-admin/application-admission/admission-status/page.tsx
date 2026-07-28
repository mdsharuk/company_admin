"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AdmissionStatusView } from "@/modules/application-admission";
import { mockApplications, mockAdmissionStatusEvents, mockAdmissionChecklist } from "@/data/application-admission.data";

export default function AdmissionStatusPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AdmissionStatusView applications={mockApplications} events={mockAdmissionStatusEvents} checklist={mockAdmissionChecklist} />
    </div>
  );
}
