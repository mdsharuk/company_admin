"use client";

import React from "react";
import { TaxVatSettings } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockTaxSettings } from "@/data/services-products-packages.data";

export default function TaxVatSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <TaxVatSettings data={mockTaxSettings} />
    </div>
  );
}
