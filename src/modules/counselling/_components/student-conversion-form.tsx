"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, message } from "antd";
import { UserPlus, ArrowRight } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type StudentConversionFormProps = {
  leadData?: {
    name: string;
    email: string;
    phone: string;
  };
  onSubmit?: (data: Record<string, string>) => void;
};

const initialForm = {
  leadName: "Aisha Patel",
  email: "aisha@email.com",
  phone: "+1 555-0101",
  dateOfBirth: "",
  nationality: "",
  highestEducation: "",
  institution: "",
  gpa: "",
  graduationYear: "",
  englishTestType: "",
  englishScore: "",
  preferredCountry: "",
  preferredProgram: "",
  notes: "",
};

export function StudentConversionForm({
  leadData,
  onSubmit,
}: StudentConversionFormProps) {
  const [form, setForm] = useState(
    leadData
      ? { ...initialForm, leadName: leadData.name, email: leadData.email, phone: leadData.phone }
      : initialForm
  );

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.leadName || !form.highestEducation || !form.preferredCountry) {
      message.error("Please fill in all required fields");
      return;
    }
    message.success("Lead converted to student successfully!");
    onSubmit?.(form);
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-emerald-50">
            <UserPlus size={20} className="text-emerald-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Convert Lead to Student
            </h2>
            <p className="text-sm text-gray-500">
              Pull lead data forward and add academic/eligibility information
            </p>
          </div>
        </div>

        {/* Lead Info (readonly) */}
        <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <ArrowRight size={14} />
            Lead Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Lead Name
              </label>
              <Input value={form.leadName} disabled className="!bg-white" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Email
              </label>
              <Input value={form.email} disabled className="!bg-white" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Phone
              </label>
              <Input value={form.phone} disabled className="!bg-white" />
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Date of Birth
              </label>
              <Input
                type="date"
                value={form.dateOfBirth}
                onChange={(e) => handleChange("dateOfBirth", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Nationality
              </label>
              <Input
                value={form.nationality}
                onChange={(e) => handleChange("nationality", e.target.value)}
                placeholder="e.g. Indian"
              />
            </div>
          </div>
        </div>

        {/* Academic Information */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Academic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Highest Education *
              </label>
              <Select
                value={form.highestEducation || undefined}
                onChange={(val) => handleChange("highestEducation", val)}
                placeholder="Select education level"
                className="w-full"
                options={[
                  { label: "High School", value: "High School" },
                  { label: "Bachelor's Degree", value: "Bachelor's Degree" },
                  { label: "Master's Degree", value: "Master's Degree" },
                  { label: "PhD", value: "PhD" },
                  { label: "Diploma", value: "Diploma" },
                ]}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Institution
              </label>
              <Input
                value={form.institution}
                onChange={(e) => handleChange("institution", e.target.value)}
                placeholder="University/College name"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                GPA / Percentage
              </label>
              <Input
                value={form.gpa}
                onChange={(e) => handleChange("gpa", e.target.value)}
                placeholder="e.g. 3.5 or 85%"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Graduation Year
              </label>
              <Input
                value={form.graduationYear}
                onChange={(e) => handleChange("graduationYear", e.target.value)}
                placeholder="e.g. 2024"
              />
            </div>
          </div>
        </div>

        {/* English Test */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            English Proficiency
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Test Type
              </label>
              <Select
                value={form.englishTestType || undefined}
                onChange={(val) => handleChange("englishTestType", val)}
                placeholder="Select test"
                className="w-full"
                options={[
                  { label: "IELTS", value: "IELTS" },
                  { label: "TOEFL", value: "TOEFL" },
                  { label: "PTE", value: "PTE" },
                  { label: "Duolingo", value: "Duolingo" },
                  { label: "None", value: "None" },
                ]}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Score
              </label>
              <Input
                value={form.englishScore}
                onChange={(e) => handleChange("englishScore", e.target.value)}
                placeholder="e.g. 7.0 or 100"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            Study Preferences
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Preferred Country *
              </label>
              <Select
                value={form.preferredCountry || undefined}
                onChange={(val) => handleChange("preferredCountry", val)}
                placeholder="Select country"
                className="w-full"
                options={[
                  { label: "Canada", value: "Canada" },
                  { label: "Australia", value: "Australia" },
                  { label: "UK", value: "UK" },
                  { label: "USA", value: "USA" },
                  { label: "New Zealand", value: "New Zealand" },
                  { label: "Germany", value: "Germany" },
                ]}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Preferred Program
              </label>
              <Input
                value={form.preferredProgram}
                onChange={(e) => handleChange("preferredProgram", e.target.value)}
                placeholder="e.g. MBA, MSc CS"
              />
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-xs font-medium text-gray-600 mb-1">
            Additional Notes
          </label>
          <EditorTiny
            value={form.notes}
            onChange={(val) => handleChange("notes", val)}
            placeholder="Any additional notes about this conversion..."
            minHeight={150}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            type="primary"
            onClick={handleSubmit}
            className="!bg-[#0B3A5D] !border-[#0B3A5D]"
          >
            Convert to Student
          </Button>
          <Button>Cancel</Button>
        </div>
      </div>
    </Card>
  );
}
