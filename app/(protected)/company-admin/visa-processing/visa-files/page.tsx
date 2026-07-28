"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { VisaDashboard } from "@/modules/visa-processing";
import { mockVisaFiles } from "@/data/visa-processing.data";

export default function VisaFilesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <VisaDashboard data={mockVisaFiles} />
    </div>
  );
}
