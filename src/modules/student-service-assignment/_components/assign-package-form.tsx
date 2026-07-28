"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, message } from "antd";
import { Package } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import { mockStudents } from "@/data/student-management.data";
import { mockPackages } from "@/data/services-products-packages.data";

type AssignPackageFormProps = { onSubmit?: () => void };

export function AssignPackageForm({ onSubmit }: AssignPackageFormProps) {
  const activePackages = mockPackages.filter((p) => p.status === "Active");

  const [form, setForm] = useState({
    studentId: "",
    packageId: "",
    price: "",
    dueDate: "",
    notes: "",
  });

  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const handlePackageChange = (packageId: string) => {
    const pkg = activePackages.find((p) => p.id === packageId);
    setForm((p) => ({ ...p, packageId, price: pkg?.bundledPrice || "" }));
  };

  const selectedPackage = activePackages.find((p) => p.id === form.packageId);

  const handleSubmit = () => {
    if (!form.studentId || !form.packageId || !form.price || !form.dueDate) {
      message.error("Please fill all required fields");
      return;
    }
    message.success("Package assigned to student successfully!");
    onSubmit?.();
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-amber-50"><Package size={20} className="text-amber-600" /></div>
          <div><h2 className="text-lg font-semibold text-gray-900">Assign Package to Student</h2><p className="text-sm text-gray-500">Select a student and package to assign</p></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Student *</label>
            <Select
              value={form.studentId || undefined}
              onChange={(v) => handleChange("studentId", v)}
              placeholder="Select student"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={mockStudents.map((s) => ({ label: `${s.name} (${s.id})`, value: s.id }))}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Package *</label>
            <Select
              value={form.packageId || undefined}
              onChange={handlePackageChange}
              placeholder="Select package"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={activePackages.map((p) => ({ label: `${p.name} (${p.bundledPrice})`, value: p.id }))}
            />
          </div>

          {selectedPackage && (
            <div className="md:col-span-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs font-medium text-gray-500 mb-2">Included Services:</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedPackage.includedServices.map((svc) => (
                  <span key={svc} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">{svc}</span>
                ))}
              </div>
              {selectedPackage.includedProducts.length > 0 && (
                <>
                  <p className="text-xs font-medium text-gray-500 mb-2 mt-2">Included Products:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPackage.includedProducts.map((prd) => (
                      <span key={prd} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-50 text-purple-600 border border-purple-100">{prd}</span>
                    ))}
                  </div>
                </>
              )}
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                <span>Original: <span className="line-through">{selectedPackage.originalPrice}</span></span>
                <span>Bundled: <span className="font-medium text-gray-900">{selectedPackage.bundledPrice}</span></span>
                <span className="text-emerald-600 font-medium">{selectedPackage.discount} off</span>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Price *</label>
            <Input
              value={form.price}
              onChange={(e) => handleChange("price", e.target.value)}
              placeholder="$0.00"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Due Date *</label>
            <Input
              type="date"
              value={form.dueDate}
              onChange={(e) => handleChange("dueDate", e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
            <EditorTiny value={form.notes} onChange={(v) => handleChange("notes", v)} placeholder="Additional notes..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="primary" onClick={handleSubmit} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Assign Package</Button>
          <Button>Cancel</Button>
        </div>
      </div>
    </Card>
  );
}
