"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Select, Input, Button, message } from "antd";
import { Calendar, Clock } from "lucide-react";
import type { VisaFile } from "@/types/visa-processing.types";

type AppointmentSchedulingProps = { data: VisaFile[] };

export function AppointmentScheduling({ data }: AppointmentSchedulingProps) {
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState({
    biometricDate: "",
    biometricTime: "",
    medicalDate: "",
    medicalTime: "",
  });

  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const selected = data.find((v) => v.id === selectedId);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const file = data.find((v) => v.id === id);
    if (file) {
      setForm({
        biometricDate: file.biometricDate || "",
        biometricTime: file.biometricTime || "",
        medicalDate: file.medicalDate || "",
        medicalTime: file.medicalTime || "",
      });
    }
  };

  const handleSubmit = () => {
    if (!selectedId) { message.error("Please select a visa file"); return; }
    message.success("Appointments updated successfully!");
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-cyan-50"><Calendar size={20} className="text-cyan-600" /></div>
          <div><h2 className="text-lg font-semibold text-gray-900">Biometric & Medical Appointments</h2><p className="text-sm text-gray-500">Schedule biometric and medical examination appointments</p></div>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-medium text-gray-600 mb-1">Select Visa File *</label>
          <Select
            value={selectedId || undefined}
            onChange={handleSelect}
            placeholder="Select visa file"
            className="w-full md:w-96"
            showSearch
            optionFilterProp="label"
            options={data.map((v) => ({ label: `${v.id} — ${v.studentName} (${v.country})`, value: v.id }))}
          />
        </div>

        {selected && (
          <div className="space-y-6">
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
              <div><span className="text-gray-500">Student:</span> <span className="font-medium text-gray-900">{selected.studentName}</span></div>
              <div><span className="text-gray-500">Country:</span> <span className="font-medium text-gray-900">{selected.country}</span></div>
              <div><span className="text-gray-500">Visa Type:</span> <span className="font-medium text-gray-900">{selected.visaType}</span></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Biometric */}
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-lg bg-blue-100"><Calendar size={14} className="text-blue-600" /></div>
                  <h3 className="text-sm font-semibold text-blue-800">Biometric Appointment</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-blue-600 mb-1">Date</label>
                    <Input type="date" value={form.biometricDate} onChange={(e) => handleChange("biometricDate", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs text-blue-600 mb-1">Time</label>
                    <Input type="time" value={form.biometricTime} onChange={(e) => handleChange("biometricTime", e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Medical */}
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 rounded-lg bg-emerald-100"><Clock size={14} className="text-emerald-600" /></div>
                  <h3 className="text-sm font-semibold text-emerald-800">Medical Examination</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-emerald-600 mb-1">Date</label>
                    <Input type="date" value={form.medicalDate} onChange={(e) => handleChange("medicalDate", e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs text-emerald-600 mb-1">Time</label>
                    <Input type="time" value={form.medicalTime} onChange={(e) => handleChange("medicalTime", e.target.value)} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button type="primary" onClick={handleSubmit} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Appointments</Button>
              <Button>Cancel</Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
