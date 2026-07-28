"use client";

import React, { useState } from "react";
import { Button } from "antd";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type Props = { onSubmit: (values: Record<string, unknown>) => void; onCancel: () => void };

export default function CreateInvoiceForm({ onSubmit, onCancel }: Props) {
  const [studentId, setStudentId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [packageName, setPackageName] = useState("");
  const [amount, setAmount] = useState<number>(0);
  const [tax, setTax] = useState<number>(0);
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = () => {
    onSubmit({ studentId, serviceId, packageName, amount, tax, dueDate, notes, totalAmount: amount + tax });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">Create New Invoice</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Student *</label>
          <select value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="">Select student</option>
            <option value="STU001">Aisha Patel</option>
            <option value="STU002">James Wilson</option>
            <option value="STU003">Fatima Al-Hassan</option>
            <option value="STU004">Raj Kumar</option>
            <option value="STU005">Maria Garcia</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Service (optional)</label>
          <select value={serviceId} onChange={(e) => setServiceId(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="">Select service</option>
            <option value="SRV001">Visa Application Assistance</option>
            <option value="SRV002">University Application</option>
            <option value="SRV003">SOP Writing</option>
            <option value="SRV004">IELTS Preparation</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Package (optional)</label>
          <select value={packageName} onChange={(e) => setPackageName(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="">Select package</option>
            <option value="Canada Study Package">Canada Study Package</option>
            <option value="Australia Study Package">Australia Study Package</option>
            <option value="UK Premium Package">UK Premium Package</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($) *</label>
          <input type="number" value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tax ($)</label>
          <input type="number" value={tax || ""} onChange={(e) => setTax(Number(e.target.value))} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <EditorTiny value={notes} onChange={setNotes} placeholder="Additional notes..." minHeight={100} />
      </div>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={handleSubmit}>Create Invoice</Button>
      </div>
    </div>
  );
}
