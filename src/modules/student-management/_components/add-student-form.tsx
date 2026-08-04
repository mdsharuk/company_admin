"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, message } from "antd";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type AddStudentFormProps = {
  onSubmit?: (data: Record<string, string>) => void;
};

const initialForm = {
  // Personal
  firstName: "", lastName: "", email: "", phone: "", dateOfBirth: "", gender: "", nationality: "",
  // Address
  address: "", city: "", state: "", postalCode: "", country: "",
  // Passport
  passportNumber: "", passportExpiry: "", passportCountry: "",
  // Academic
  highestEducation: "", institution: "", gpa: "", graduationYear: "", fieldOfStudy: "",
  // English
  englishTestType: "", englishOverall: "", englishReading: "", englishWriting: "", englishListening: "", englishSpeaking: "",
  // Preferences
  preferredCountry: "", preferredCourse: "", preferredUniversity: "", preferredIntake: "", budget: "",
  // Notes
  notes: "",
};

export function AddStudentForm({ onSubmit }: AddStudentFormProps) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName || !form.email) {
      message.error("Please fill in all required fields");
      return;
    }
    message.success("Student added successfully!");
    onSubmit?.(form);
  };

  return (
    <Card className="!rounded-xl">
      <div className="p-6 space-y-6">
          {/* Personal Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First name <span className="text-red-500">*</span></label>
                <Input value={form.firstName} onChange={(e) => handleChange("firstName", e.target.value)} placeholder="First name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last name <span className="text-red-500">*</span></label>
                <Input value={form.lastName} onChange={(e) => handleChange("lastName", e.target.value)} placeholder="Last name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date of birth</label>
                <Input type="date" value={form.dateOfBirth} onChange={(e) => handleChange("dateOfBirth", e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                <Select
                  value={form.gender || undefined}
                  onChange={(val) => handleChange("gender", val)}
                  placeholder="Select gender"
                  className="w-full"
                  options={[
                    { label: "Male", value: "Male" },
                    { label: "Female", value: "Female" },
                    { label: "Other", value: "Other" },
                  ]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
                <Input value={form.nationality} onChange={(e) => handleChange("nationality", e.target.value)} placeholder="e.g. Indian" />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email address <span className="text-red-500">*</span></label>
                <Input value={form.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile number</label>
                <Input value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="+1 555-0100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <Input value={form.address} onChange={(e) => handleChange("address", e.target.value)} placeholder="Street address" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <Input value={form.city} onChange={(e) => handleChange("city", e.target.value)} placeholder="City" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State/Province</label>
                <Input value={form.state} onChange={(e) => handleChange("state", e.target.value)} placeholder="State" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Postal code</label>
                <Input value={form.postalCode} onChange={(e) => handleChange("postalCode", e.target.value)} placeholder="Postal code" />
              </div>
            </div>
          </div>

          {/* Academic Records */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">Academic Records</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Level of education <span className="text-red-500">*</span></label>
                <Select
                  value={form.highestEducation || undefined}
                  onChange={(val) => handleChange("highestEducation", val)}
                  placeholder="Select level"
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
                <Input value={form.institution} onChange={(e) => handleChange("institution", e.target.value)} placeholder="University/College name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Field of study</label>
                <Input value={form.fieldOfStudy} onChange={(e) => handleChange("fieldOfStudy", e.target.value)} placeholder="e.g. Computer Science" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GPA / Percentage</label>
                <Input value={form.gpa} onChange={(e) => handleChange("gpa", e.target.value)} placeholder="e.g. 3.5 or 85%" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Graduation year</label>
                <Input value={form.graduationYear} onChange={(e) => handleChange("graduationYear", e.target.value)} placeholder="e.g. 2024" />
              </div>
            </div>
          </div>

          {/* English Test */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">English Proficiency Test</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Test Type</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Overall score</label>
                <Input value={form.englishOverall} onChange={(e) => handleChange("englishOverall", e.target.value)} placeholder="e.g. 7.0 or 100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reading</label>
                <Input value={form.englishReading} onChange={(e) => handleChange("englishReading", e.target.value)} placeholder="Score" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Writing</label>
                <Input value={form.englishWriting} onChange={(e) => handleChange("englishWriting", e.target.value)} placeholder="Score" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Listening</label>
                <Input value={form.englishListening} onChange={(e) => handleChange("englishListening", e.target.value)} placeholder="Score" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Speaking</label>
                <Input value={form.englishSpeaking} onChange={(e) => handleChange("englishSpeaking", e.target.value)} placeholder="Score" />
              </div>
            </div>
          </div>

          {/* Passport Details */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">Passport Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Passport number</label>
                <Input value={form.passportNumber} onChange={(e) => handleChange("passportNumber", e.target.value)} placeholder="Passport number" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry date</label>
                <Input type="date" value={form.passportExpiry} onChange={(e) => handleChange("passportExpiry", e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Issuing country</label>
                <Input value={form.passportCountry} onChange={(e) => handleChange("passportCountry", e.target.value)} placeholder="Country" />
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">Study Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred country</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred course</label>
                <Input value={form.preferredCourse} onChange={(e) => handleChange("preferredCourse", e.target.value)} placeholder="e.g. MBA" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred university</label>
                <Input value={form.preferredUniversity} onChange={(e) => handleChange("preferredUniversity", e.target.value)} placeholder="University name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred intake</label>
                <Select
                  value={form.preferredIntake || undefined}
                  onChange={(val) => handleChange("preferredIntake", val)}
                  placeholder="Select intake"
                  className="w-full"
                  options={[
                    { label: "Fall 2026", value: "Fall 2026" },
                    { label: "Spring 2027", value: "Spring 2027" },
                    { label: "Summer 2027", value: "Summer 2027" },
                    { label: "Fall 2027", value: "Fall 2027" },
                  ]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Budget (USD)</label>
                <Input value={form.budget} onChange={(e) => handleChange("budget", e.target.value)} placeholder="e.g. 30000" />
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">Additional Notes</h3>
            <EditorTiny
              value={form.notes}
              onChange={(val) => handleChange("notes", val)}
              placeholder="Any additional notes about this student..."
              minHeight={120}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2 justify-end">
            <Button size="large">Cancel</Button>
            <Button type="primary" size="large" onClick={handleSubmit} className="!bg-[#0B3A5D] !border-[#0B3A5D]">
              Add Student
            </Button>
          </div>
        </div>
    </Card>
  );
}
