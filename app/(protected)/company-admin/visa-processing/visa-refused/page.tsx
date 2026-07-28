"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { VisaRefusedView } from "@/modules/visa-processing";
import { mockVisaFiles } from "@/data/visa-processing.data";

export default function VisaRefusedPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <VisaRefusedView data={mockVisaFiles} />
    </div>
  );
}
