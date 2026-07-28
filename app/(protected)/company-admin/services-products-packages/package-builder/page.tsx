"use client";

import React from "react";
import { PackageBuilder } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockServices, mockProducts } from "@/data/services-products-packages.data";

export default function PackageBuilderPage() {
  const services = mockServices.map((s: { id: string; name: string; price: string; category: string }) => ({ id: s.id, name: s.name, price: s.price, category: s.category }));
  const products = mockProducts.map((p: { id: string; name: string; price: string; category: string }) => ({ id: p.id, name: p.name, price: p.price, category: p.category }));
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <PackageBuilder services={services} products={products} />
    </div>
  );
}
