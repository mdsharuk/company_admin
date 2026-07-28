"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { VisaFilesTable } from "@/modules/visa-processing";
import { mockVisaFiles } from "@/data/visa-processing.data";

export default function SubmittedVisaFilesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <VisaFilesTable data={mockVisaFiles} statusFilter="Submitted" />
    </div>
  );
}
