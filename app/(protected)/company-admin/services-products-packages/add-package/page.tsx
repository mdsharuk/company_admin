"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { AddPackageForm } from "@/modules/services-products-packages";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { mockServices, mockProducts } from "@/data/services-products-packages.data";

export default function AddPackagePage() {
  const router = useRouter();
  const services = mockServices.map((s: { id: string; name: string; price: string }) => ({ id: s.id, name: s.name, price: s.price }));
  const products = mockProducts.map((p: { id: string; name: string; price: string }) => ({ id: p.id, name: p.name, price: p.price }));
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddPackageForm services={services} products={products} onSubmit={() => router.push("/company-admin/services-products-packages/all-packages")} />
    </div>
  );
}
