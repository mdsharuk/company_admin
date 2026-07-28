"use client";

import React from "react";
import { DiscountSettings } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockDiscountSettings } from "@/data/services-products-packages.data";

export default function DiscountSettingsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <DiscountSettings data={mockDiscountSettings} />
    </div>
  );
}
