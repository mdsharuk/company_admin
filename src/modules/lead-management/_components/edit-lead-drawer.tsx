"use client";

import { useState, useEffect } from "react";
import { Select, Input, DatePicker, Button, message } from "antd";
import dayjs from "dayjs";
import type { Lead } from "@/types/lead.types";
import {
  counsellorOptions,
  countryOptions,
  programOptions,
  sourceOptions,
  genderOptions,
  maritalStatusOptions,
  fundingOptions,
  courseLevelOptions,
  intakeOptions,
  objectiveOptions,
  englishTestOptions,
  achievedMarksOptions,
  educationLevelOptions,
  gradingSystemOptions,
} from "@/data/lead-management.data";
import { X } from "lucide-react";

type EditLeadDrawerProps = {
  open: boolean;
  onClose: () => void;
  lead: Lead | null;
};

export function EditLeadDrawer({ open, onClose, lead }: EditLeadDrawerProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    maritalStatus: "",
    country: "",
    state: "",
    city: "",
    address: "",
    zipcode: "",
    funding: "",
    subject: "",
    leadSource: "",
    referralSource: "",
    preferenceCountries: [] as string[],
    targetCourseLevel: "",
    coursePreference: "",
    specializations: [] as string[],
    intakes: [] as string[],
    objective: "",
    budget: "",
    englishTests: [] as { test: string; marks: string }[],
    levelOfEducation: "",
    nameOfCourse: "",
    nameOfInstitute: "",
    primaryLanguage: "",
    gradingSystem: "",
    gradesAchieved: "",
    attendedFrom: "",
    attendedTo: "",
    hasGraduated: false,
    countryOfInstitution: "",
    cityTown: "",
    institutionState: "",
    institutionZipCode: "",
    assignedToId: "",
  });

  useEffect(() => {
    if (lead && open) {
      setFormData({
        firstName: lead.firstName || "",
        middleName: lead.middleName || "",
        lastName: lead.lastName || "",
        email: lead.email || "",
        phone: lead.phone || "",
        dateOfBirth: lead.dateOfBirth || "",
        gender: lead.gender || "",
        maritalStatus: lead.maritalStatus || "",
        country: lead.country || "",
        state: lead.state || "",
        city: lead.city || "",
        address: lead.address || "",
        zipcode: lead.zipcode || "",
        funding: lead.funding || "",
        subject: lead.subject || "",
        leadSource: lead.leadSource || lead.source || "",
        referralSource: lead.referralSource || "",
        preferenceCountries: lead.preferenceCountries || [],
        targetCourseLevel: lead.targetCourseLevel || "",
        coursePreference: lead.coursePreference || "",
        specializations: lead.specializations || [],
        intakes: lead.intakes || [],
        objective: lead.objective || "",
        budget: lead.budget || "",
        englishTests: lead.englishTests?.length ? lead.englishTests : [],
        levelOfEducation: lead.levelOfEducation || "",
        nameOfCourse: lead.nameOfCourse || "",
        nameOfInstitute: lead.nameOfInstitute || "",
        primaryLanguage: lead.primaryLanguage || "",
        gradingSystem: lead.gradingSystem || "",
        gradesAchieved: lead.gradesAchieved || "",
        attendedFrom: lead.attendedFrom || "",
        attendedTo: lead.attendedTo || "",
        hasGraduated: lead.hasGraduated || false,
        countryOfInstitution: lead.countryOfInstitution || "",
        cityTown: lead.cityTown || "",
        institutionState: lead.institutionState || "",
        institutionZipCode: lead.institutionZipCode || "",
        assignedToId: lead.assignedToId || "",
      });
    }
  }, [lead, open]);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    if (!formData.firstName.trim()) {
      message.error("First name is required");
      return;
    }
    message.success("Lead updated successfully");
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const tabs = [
    { key: "basic", label: "Basic Information" },
    { key: "study", label: "Study Preference" },
    { key: "english", label: "English Proficiency Test" },
    { key: "education", label: "Education Summary" },
  ];

  const handleTabClick = (key: string) => {
    const el = document.getElementById(`section-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/30 z-40" onClick={handleClose} />
      )}

      <div
        className={`fixed top-0 right-0 h-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ width: "min(900px, 90vw)" }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
            <h2 className="text-lg font-semibold text-gray-900">Edit Lead</h2>
            <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar Tabs */}
            <div className="w-52 shrink-0 border-r border-gray-200 p-4 bg-gray-50/50">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => handleTabClick(tab.key)}
                    className="w-full text-left px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded transition-colors cursor-pointer"
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Form Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Basic Information */}
              <div id="section-basic" className="space-y-4">
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase">BASIC INFORMATION (PROFILE)</h3>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First name <span className="text-red-500">*</span></label>
                  <Input placeholder="Enter first name" value={formData.firstName} onChange={(e) => handleInputChange("firstName", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Middle name</label>
                  <Input placeholder="Enter middle name" value={formData.middleName} onChange={(e) => handleInputChange("middleName", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <Input placeholder="Enter last name" value={formData.lastName} onChange={(e) => handleInputChange("lastName", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email address <span className="text-red-500">*</span></label>
                  <Input type="email" placeholder="Enter your email" value={formData.email} onChange={(e) => handleInputChange("email", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile number <span className="text-red-500">*</span></label>
                  <Input placeholder="Enter mobile" value={formData.phone} onChange={(e) => handleInputChange("phone", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date of birth</label>
                  <DatePicker className="w-full" placeholder="mm/dd/yyyy" value={formData.dateOfBirth ? dayjs(formData.dateOfBirth) : null} onChange={(date) => handleInputChange("dateOfBirth", date ? date.format("YYYY-MM-DD") : "")} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <Select placeholder="select.." className="w-full" value={formData.gender || undefined} onChange={(v) => handleInputChange("gender", v)} options={genderOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                  <Select placeholder="select.." className="w-full" value={formData.maritalStatus || undefined} onChange={(v) => handleInputChange("maritalStatus", v)} options={maritalStatusOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <Select placeholder="select.." className="w-full" value={formData.country || undefined} onChange={(v) => handleInputChange("country", v)} options={countryOptions} allowClear showSearch />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <Input placeholder="Enter state" value={formData.state} onChange={(e) => handleInputChange("state", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <Input placeholder="Enter city" value={formData.city} onChange={(e) => handleInputChange("city", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <Input placeholder="Enter address" value={formData.address} onChange={(e) => handleInputChange("address", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Zipcode</label>
                  <Input placeholder="Enter zipcode" value={formData.zipcode} onChange={(e) => handleInputChange("zipcode", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Funding</label>
                  <Select placeholder="select.." className="w-full" value={formData.funding || undefined} onChange={(v) => handleInputChange("funding", v)} options={fundingOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <Input placeholder="Enter subject" value={formData.subject} onChange={(e) => handleInputChange("subject", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lead Source</label>
                  <Select placeholder="select.." className="w-full" value={formData.leadSource || undefined} onChange={(v) => handleInputChange("leadSource", v)} options={sourceOptions} allowClear showSearch />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Referral Source</label>
                  <Input placeholder="Enter referral" value={formData.referralSource} onChange={(e) => handleInputChange("referralSource", e.target.value)} />
                </div>
              </div>

              {/* Study Preference */}
              <div id="section-study" className="space-y-4">
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase">STUDY PREFERENCE</h3>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preference Countries (upto 3)</label>
                  <Select mode="multiple" placeholder="select.." className="w-full" value={formData.preferenceCountries} onChange={(v) => handleInputChange("preferenceCountries", v)} options={countryOptions} maxTagCount={3} showSearch />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target course level</label>
                  <Select placeholder="select.." className="w-full" value={formData.targetCourseLevel || undefined} onChange={(v) => handleInputChange("targetCourseLevel", v)} options={courseLevelOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course preference</label>
                  <Select placeholder="select.." className="w-full" value={formData.coursePreference || undefined} onChange={(v) => handleInputChange("coursePreference", v)} options={programOptions} allowClear showSearch />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Specialization (upto 3)</label>
                  <Select mode="multiple" placeholder="select.." className="w-full" value={formData.specializations} onChange={(v) => handleInputChange("specializations", v)} options={programOptions} maxTagCount={3} showSearch />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Intake (upto 2)</label>
                  <Select mode="multiple" placeholder="select.." className="w-full" value={formData.intakes} onChange={(v) => handleInputChange("intakes", v)} options={intakeOptions} maxTagCount={2} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Objective</label>
                  <Select placeholder="select.." className="w-full" value={formData.objective || undefined} onChange={(v) => handleInputChange("objective", v)} options={objectiveOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Budget (k)</label>
                  <Input placeholder="Enter budget" value={formData.budget} onChange={(e) => handleInputChange("budget", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Counsellor</label>
                  <Select placeholder="select.." className="w-full" value={formData.assignedToId || undefined} onChange={(v) => handleInputChange("assignedToId", v)} options={counsellorOptions} showSearch allowClear />
                </div>
              </div>

              {/* English Proficiency Test */}
              <div id="section-english" className="space-y-4">
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase">ENGLISH PROFICIENCY TEST</h3>
                </div>
                {formData.englishTests.length > 0 ? (
                  formData.englishTests.map((test, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">English proficiency test</label>
                          <Select placeholder="Select.." className="w-full" value={test.test || undefined} onChange={() => {}} options={englishTestOptions} allowClear />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Achieved marks</label>
                          <Select placeholder="select.." className="w-full" value={test.marks || undefined} onChange={() => {}} options={achievedMarksOptions} allowClear />
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No English proficiency tests recorded</p>
                )}
              </div>

              {/* Education Summary */}
              <div id="section-education" className="space-y-4">
                <div className="bg-gray-100 px-4 py-2 rounded">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase">EDUCATION SUMMARY</h3>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Level of education</label>
                  <Select placeholder="select.." className="w-full" value={formData.levelOfEducation || undefined} onChange={(v) => handleInputChange("levelOfEducation", v)} options={educationLevelOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name of Course</label>
                  <Input placeholder="Name of Course" value={formData.nameOfCourse} onChange={(e) => handleInputChange("nameOfCourse", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name of institute</label>
                  <Input placeholder="Name of institute" value={formData.nameOfInstitute} onChange={(e) => handleInputChange("nameOfInstitute", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary language of instruction</label>
                  <Input placeholder="Primary language of instruction" value={formData.primaryLanguage} onChange={(e) => handleInputChange("primaryLanguage", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grading system</label>
                  <Select placeholder="select.." className="w-full" value={formData.gradingSystem || undefined} onChange={(v) => handleInputChange("gradingSystem", v)} options={gradingSystemOptions} allowClear />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grades achieved</label>
                  <Input placeholder="Mark Achieved" value={formData.gradesAchieved} onChange={(e) => handleInputChange("gradesAchieved", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Attended institution from</label>
                  <DatePicker className="w-full" placeholder="Select date" value={formData.attendedFrom ? dayjs(formData.attendedFrom) : null} onChange={(date) => handleInputChange("attendedFrom", date ? date.format("YYYY-MM-DD") : "")} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Attended institution to</label>
                  <DatePicker className="w-full" placeholder="Select date" value={formData.attendedTo ? dayjs(formData.attendedTo) : null} onChange={(date) => handleInputChange("attendedTo", date ? date.format("YYYY-MM-DD") : "")} />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium text-gray-700">I have graduated from this institution</label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">No</span>
                      <button type="button" onClick={() => handleInputChange("hasGraduated", !formData.hasGraduated)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${formData.hasGraduated ? "bg-blue-600" : "bg-gray-300"}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.hasGraduated ? "translate-x-6" : "translate-x-1"}`} />
                      </button>
                      <span className="text-sm text-gray-500">Yes</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country of Institution</label>
                  <Select placeholder="select.." className="w-full" value={formData.countryOfInstitution || undefined} onChange={(v) => handleInputChange("countryOfInstitution", v)} options={countryOptions} allowClear showSearch />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City/Town</label>
                  <Input placeholder="Institution Address" value={formData.cityTown} onChange={(e) => handleInputChange("cityTown", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <Input placeholder="Institution Address" value={formData.institutionState} onChange={(e) => handleInputChange("institutionState", e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Postal/Zip Code</label>
                  <Input placeholder="Institution Address" value={formData.institutionZipCode} onChange={(e) => handleInputChange("institutionZipCode", e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
            <button
              onClick={handleClose}
              style={{ color: '#374151', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db' }}
              className="px-5 py-2 text-sm font-medium rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }}
              className="px-5 py-2 text-sm font-medium rounded-md cursor-pointer"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
