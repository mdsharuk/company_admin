"use client";

import React from "react";
import { ProductCategories } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockProductCategories } from "@/data/services-products-packages.data";

export default function ProductCategoriesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ProductCategories data={mockProductCategories} />
    </div>
  );
}
