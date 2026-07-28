"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Button, message } from "antd";
import { Package, GripVertical, CheckCircle, X } from "lucide-react";

type PackageBuilderProps = {
  services: Array<{ id: string; name: string; price: string; category: string }>;
  products: Array<{ id: string; name: string; price: string; category: string }>;
};

export function PackageBuilder({ services, products }: PackageBuilderProps) {
  const [packageName, setPackageName] = useState("");
  const [selectedItems, setSelectedItems] = useState<Array<{ id: string; name: string; price: string; type: string }>>([]);
  const [bundlePrice, setBundlePrice] = useState("");

  const addItem = (item: { id: string; name: string; price: string }, type: string) => {
    if (selectedItems.find((i) => i.id === item.id)) return;
    setSelectedItems((p) => [...p, { ...item, type }]);
  };
  const removeItem = (id: string) => setSelectedItems((p) => p.filter((i) => i.id !== id));
  const originalTotal = selectedItems.reduce((sum, item) => sum + parseFloat(item.price.replace("$", "")), 0);
  const discount = bundlePrice ? ((1 - parseFloat(bundlePrice.replace("$", "")) / originalTotal) * 100).toFixed(0) : "0";

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6"><div className="p-2 rounded-lg bg-amber-50"><Package size={20} className="text-amber-600" /></div><div><h2 className="text-lg font-semibold text-gray-900">Package Builder</h2><p className="text-sm text-gray-500">Visually build packages by selecting services and products</p></div></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Available Items */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Available Services</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {services.map((svc) => (
                  <button key={svc.id} onClick={() => addItem(svc, "service")} disabled={selectedItems.find((i) => i.id === svc.id) !== undefined} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-white hover:border-gray-200 text-left transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                    <div className="flex-1"><p className="text-sm font-medium text-gray-900">{svc.name}</p><p className="text-xs text-gray-500">{svc.category} · {svc.price}</p></div>
                    <CheckCircle size={16} className="text-gray-300" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Available Products</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {products.map((prd) => (
                  <button key={prd.id} onClick={() => addItem(prd, "product")} disabled={selectedItems.find((i) => i.id === prd.id) !== undefined} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-white hover:border-gray-200 text-left transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                    <div className="flex-1"><p className="text-sm font-medium text-gray-900">{prd.name}</p><p className="text-xs text-gray-500">{prd.category} · {prd.price}</p></div>
                    <CheckCircle size={16} className="text-gray-300" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Package Summary */}
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 sticky top-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Package Summary</h3>
              <input value={packageName} onChange={(e) => setPackageName(e.target.value)} placeholder="Package name" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                {selectedItems.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-4">Click items to add them</p>
                ) : selectedItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-100">
                    <GripVertical size={12} className="text-gray-300" />
                    <div className="flex-1 min-w-0"><p className="text-xs font-medium text-gray-900 truncate">{item.name}</p><p className="text-[10px] text-gray-500">{item.type} · {item.price}</p></div>
                    <button onClick={() => removeItem(item.id)} className="p-1 text-gray-300 hover:text-red-500 cursor-pointer"><X size={12} /></button>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2">
                <div className="flex justify-between text-xs"><span className="text-gray-500">Original Total</span><span className="text-gray-900">${originalTotal.toFixed(2)}</span></div>
                <div><label className="block text-xs text-gray-500 mb-1">Bundle Price</label><input value={bundlePrice} onChange={(e) => setBundlePrice(e.target.value)} placeholder="$0.00" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                {bundlePrice && <div className="flex justify-between text-xs"><span className="text-gray-500">Discount</span><span className="text-emerald-600 font-medium">{discount}% off</span></div>}
              </div>
              <Button type="primary" style={{ color: "#fff", marginTop: "20px" }} className="w-full !bg-[#0B3A5D] !border-[#0B3A5D]" disabled={!packageName || selectedItems.length === 0 || !bundlePrice}>Save Package</Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
