"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, Upload, message } from "antd";
import { FileText, Upload as UploadIcon, Plus, Trash2 } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import { mockStudents } from "@/data/student-management.data";

type NewApplicationFormProps = { onSubmit?: () => void };

const universities = [
  "University of Toronto", "UBC Sauder", "University of Melbourne", "University of Sydney",
  "University of Edinburgh", "University of Auckland", "University of Manchester",
  "University of Auckland", "Monash University", "University of Leeds",
];

const courses = [
  "MBA", "MSc IT", "MEng", "MSc Nursing", "MSc Computer Science",
  "MSc Data Science", "MA Business", "MSc Finance", "MSc Engineering",
];

const intakes = ["Fall 2026", "Spring 2027", "Summer 2027", "Fall 2027"];

export function NewApplicationForm({ onSubmit }: NewApplicationFormProps) {
  const [form, setForm] = useState({
    studentId: "",
    university: "",
    course: "",
    intake: "",
    notes: "",
  });
  const [documents, setDocuments] = useState<Array<{ name: string; type: string }>>([]);

  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const addDocument = () => {
    setDocuments((p) => [...p, { name: "", type: "" }]);
  };
  const removeDocument = (index: number) => {
    setDocuments((p) => p.filter((_, i) => i !== index));
  };
  const updateDocument = (index: number, field: string, value: string) => {
    setDocuments((p) => p.map((d, i) => i === index ? { ...d, [field]: value } : d));
  };

  const handleSubmit = () => {
    if (!form.studentId || !form.university || !form.course || !form.intake) {
      message.error("Please fill all required fields");
      return;
    }
    message.success("Application created successfully!");
    onSubmit?.();
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-50"><FileText size={20} className="text-blue-600" /></div>
          <div><h2 className="text-lg font-semibold text-gray-900">New Application</h2><p className="text-sm text-gray-500">Create a new university application for a student</p></div>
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
            <label className="block text-xs font-medium text-gray-600 mb-1">University *</label>
            <Select
              value={form.university || undefined}
              onChange={(v) => handleChange("university", v)}
              placeholder="Select university"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={universities.map((u) => ({ label: u, value: u }))}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Course *</label>
            <Select
              value={form.course || undefined}
              onChange={(v) => handleChange("course", v)}
              placeholder="Select course"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={courses.map((c) => ({ label: c, value: c }))}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Intake *</label>
            <Select
              value={form.intake || undefined}
              onChange={(v) => handleChange("intake", v)}
              placeholder="Select intake"
              className="w-full"
              options={intakes.map((i) => ({ label: i, value: i }))}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
            <EditorTiny value={form.notes} onChange={(v) => handleChange("notes", v)} placeholder="Additional notes about this application..." />
          </div>
        </div>

        {/* Documents Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-700">Attach Documents</h3>
            <button onClick={addDocument} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"><Plus size={14} />Add Document</button>
          </div>
          {documents.length === 0 ? (
            <p className="text-xs text-gray-400">No documents attached. Click &quot;Add Document&quot; to attach files.</p>
          ) : (
            <div className="space-y-2">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <UploadIcon size={14} className="text-gray-400 shrink-0" />
                  <input
                    value={doc.name}
                    onChange={(e) => updateDocument(index, "name", e.target.value)}
                    placeholder="Document name (e.g. Transcript.pdf)"
                    className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  />
                  <select
                    value={doc.type}
                    onChange={(e) => updateDocument(index, "type", e.target.value)}
                    className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white"
                  >
                    <option value="">Type</option>
                    <option value="Academic">Academic</option>
                    <option value="Statement of Purpose">SOP</option>
                    <option value="Letter of Recommendation">LOR</option>
                    <option value="English Score">English Score</option>
                    <option value="Identity">Identity</option>
                    <option value="Financial">Financial</option>
                    <option value="Other">Other</option>
                  </select>
                  <button onClick={() => removeDocument(index)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md cursor-pointer"><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Button type="primary" onClick={handleSubmit} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Create Application</Button>
          <Button>Cancel</Button>
        </div>
      </div>
    </Card>
  );
}
