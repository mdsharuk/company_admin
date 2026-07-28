"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Button, message } from "antd";
import { Package, CheckCircle } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type AddPackageFormProps = {
  services: Array<{ id: string; name: string; price: string }>;
  products: Array<{ id: string; name: string; price: string }>;
  onSubmit?: (data: Record<string, unknown>) => void;
};

export function AddPackageForm({ services, products, onSubmit }: AddPackageFormProps) {
  const [form, setForm] = useState({ name: "", description: "", bundledPrice: "" });
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));
  const toggleService = (id: string) => setSelectedServices((p) => p.includes(id) ? p.filter((s) => s !== id) : [...p, id]);
  const toggleProduct = (id: string) => setSelectedProducts((p) => p.includes(id) ? p.filter((s) => s !== id) : [...p, id]);

  const handleSubmit = () => {
    if (!form.name || selectedServices.length === 0) { message.error("Please fill required fields and select at least one service"); return; }
    message.success("Package created successfully!"); onSubmit?.({ ...form, services: selectedServices, products: selectedProducts });
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6"><div className="p-2 rounded-lg bg-amber-50"><Package size={20} className="text-amber-600" /></div><div><h2 className="text-lg font-semibold text-gray-900">Create New Package</h2><p className="text-sm text-gray-500">Name the package and select included services/products</p></div></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div><label className="block text-xs font-medium text-gray-600 mb-1">Package Name *</label><Input value={form.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="e.g. Canada Study Package" /></div>
          <div><label className="block text-xs font-medium text-gray-600 mb-1">Bundled Price *</label><Input value={form.bundledPrice} onChange={(e) => handleChange("bundledPrice", e.target.value)} placeholder="$0.00" /></div>
          <div className="md:col-span-2"><label className="block text-xs font-medium text-gray-600 mb-1">Description</label><EditorTiny value={form.description} onChange={(v) => handleChange("description", v)} placeholder="Package description" /></div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Select Services *</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {services.map((svc) => (
              <button key={svc.id} onClick={() => toggleService(svc.id)} className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all cursor-pointer ${selectedServices.includes(svc.id) ? "bg-emerald-50 border-emerald-200" : "bg-white border-gray-100 hover:border-gray-200"}`}>
                <CheckCircle size={16} className={selectedServices.includes(svc.id) ? "text-emerald-500" : "text-gray-300"} />
                <div className="flex-1"><p className="text-sm font-medium text-gray-900">{svc.name}</p><p className="text-xs text-gray-500">{svc.price}</p></div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Select Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {products.map((prd) => (
              <button key={prd.id} onClick={() => toggleProduct(prd.id)} className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all cursor-pointer ${selectedProducts.includes(prd.id) ? "bg-blue-50 border-blue-200" : "bg-white border-gray-100 hover:border-gray-200"}`}>
                <CheckCircle size={16} className={selectedProducts.includes(prd.id) ? "text-blue-500" : "text-gray-300"} />
                <div className="flex-1"><p className="text-sm font-medium text-gray-900">{prd.name}</p><p className="text-xs text-gray-500">{prd.price}</p></div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3"><Button type="primary" onClick={handleSubmit} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Create Package</Button><Button>Cancel</Button></div>
      </div>
    </Card>
  );
}
