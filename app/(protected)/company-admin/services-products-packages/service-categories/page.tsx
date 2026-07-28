"use client";

import React from "react";
import { ServiceCategories } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockServiceCategories } from "@/data/services-products-packages.data";

export default function ServiceCategoriesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ServiceCategories data={mockServiceCategories} />
    </div>
  );
}
