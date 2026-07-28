"use client";

import { useParams } from "next/navigation";
import { Package, ToggleLeft, Lock } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function ServicesModuleControlSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  const modules = [
    { id: 1, name: "Services Module", enabled: true, description: "Manage student services" },
    { id: 2, name: "Product Module", enabled: true, description: "Manage products and inventory" },
    { id: 3, name: "Package Module", enabled: true, description: "Create and manage service packages" },
    { id: 4, name: "Package-wise Access", enabled: false, description: "Control access based on packages" },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Services Module Control</h1>
          <p className="text-sm text-gray-500 mt-1">Enable or disable service modules</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-blue-50">
                  <Package size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{module.name}</h3>
                  <p className="text-sm text-gray-500">{module.description}</p>
                </div>
              </div>
              <button
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  module.enabled ? "bg-green-600" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    module.enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                module.enabled ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
              }`}>
                {module.enabled ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
