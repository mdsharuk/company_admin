"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { VisaChecklist } from "@/modules/visa-processing";
import { mockVisaFiles, mockVisaChecklist } from "@/data/visa-processing.data";

export default function VisaChecklistPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <VisaChecklist visaFiles={mockVisaFiles} checklist={mockVisaChecklist} />
    </div>
  );
}
