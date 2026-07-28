"use client";

import React from "react";
import { PricingRules } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockPricingRules } from "@/data/services-products-packages.data";

export default function PricingRulesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PricingRules data={mockPricingRules} />
    </div>
  );
}
