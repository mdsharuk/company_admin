"use client";

import { useState, useRef, useEffect } from "react";
import { Drawer, Select, Input, message } from "antd";
import { Plus, X } from "lucide-react";
import {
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

type CreateLeadsDrawerProps = {
  open: boolean;
  onClose: () => void;
};

type EnglishTest = {
  test: string;
  marks: string;
};

type FormData = {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  country: string;
  state: string;
  city: string;
  address: string;
  zipcode: string;
  funding: string;
  subject: string;
  leadSource: string;
  referralSource: string;
  preferenceCountries: string[];
  targetCourseLevel: string;
  coursePreference: string;
  specializations: string[];
  intakes: string[];
  objective: string;
  budget: string;
  englishTests: EnglishTest[];
  levelOfEducation: string;
  nameOfCourse: string;
  nameOfInstitute: string;
  primaryLanguage: string;
  gradingSystem: string;
  gradesAchieved: string;
  attendedFrom: string;
  attendedTo: string;
  hasGraduated: boolean;
  countryOfInstitution: string;
  cityTown: string;
  institutionState: string;
  institutionZipCode: string;
};

const tabs = [
  { key: "basic", label: "Basic Information" },
  { key: "study", label: "Study Preference" },
  { key: "english", label: "English Proficiency Test" },
  { key: "education", label: "Education Summary" },
];

const initialFormData: FormData = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  mobile: "",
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
  preferenceCountries: [],
  targetCourseLevel: "",
  coursePreference: "",
  specializations: [],
  intakes: [],
  objective: "",
  budget: "",
  englishTests: [{ test: "", marks: "" }],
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
};

export function CreateLeadsDrawer({ open, onClose }: CreateLeadsDrawerProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [activeTab, setActiveTab] = useState("basic");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = {
    basic: useRef<HTMLDivElement>(null),
    study: useRef<HTMLDivElement>(null),
    english: useRef<HTMLDivElement>(null),
    education: useRef<HTMLDivElement>(null),
  };

  const handleInputChange = (field: keyof FormData, value: string | boolean | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleEnglishTestChange = (index: number, field: keyof EnglishTest, value: string) => {
    const updated = [...formData.englishTests];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, englishTests: updated }));
  };

  const addEnglishTest = () => {
    setFormData((prev) => ({
      ...prev,
      englishTests: [...prev.englishTests, { test: "", marks: "" }],
    }));
  };

  const removeEnglishTest = (index: number) => {
    if (formData.englishTests.length > 1) {
      const updated = formData.englishTests.filter((_, i) => i !== index);
      setFormData((prev) => ({ ...prev, englishTests: updated }));
    }
  };

  const scrollToSection = (key: string) => {
    setActiveTab(key);
    const ref = sectionRefs[key as keyof typeof sectionRefs];
    if (ref?.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const element = ref.current;
      const containerTop = container.scrollTop;
      const elementTop = element.offsetTop - container.offsetTop;
      container.scrollTo({ top: elementTop, behavior: "smooth" });
    }
  };

  const handleCreate = () => {
    if (!formData.firstName.trim()) {
      message.error("First name is required");
      return;
    }
    if (!formData.email.trim()) {
      message.error("Email address is required");
      return;
    }
    if (!formData.mobile.trim()) {
      message.error("Mobile number is required");
      return;
    }
    message.success("Lead created successfully");
    onClose();
  };

  const handleClose = () => {
    setFormData(initialFormData);
    onClose();
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const sections = Object.entries(sectionRefs);
      for (const [key, ref] of sections) {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          if (rect.top <= containerRect.top + 100) {
            setActiveTab(key);
          }
        }
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Drawer
      title="Add Lead"
      placement="right"
      onClose={handleClose}
      open={open}
      width={900}
      closable={false}
      footer={
        <div className="flex justify-end gap-2">
          <button onClick={handleClose} style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Cancel</button>
          <button onClick={handleCreate} style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Apply</button>
        </div>
      }
    >
      <div className="flex gap-4">
        {/* Sidebar Navigation */}
        <div className="w-56 shrink-0 sticky top-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => scrollToSection(tab.key)}
                className={`w-full text-left px-2 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.key
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Scrollable Content - All Sections */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto max-h-[calc(100vh-200px)] space-y-4">
          {/* BASIC INFORMATION */}
          <div ref={sectionRefs.basic} className="space-y-3">
            <div className="bg-gray-100 px-4 py-2 rounded">
              <h4 className="text-sm font-semibold text-gray-900 uppercase">BASIC INFORMATION (PROFILE)</h4>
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
              <Input placeholder="Enter mobile" value={formData.mobile} onChange={(e) => handleInputChange("mobile", e.target.value)} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of birth</label>
              <Input type="date" value={formData.dateOfBirth} onChange={(e) => handleInputChange("dateOfBirth", e.target.value)} />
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

          {/* STUDY PREFERENCE */}
          <div ref={sectionRefs.study} className="space-y-3">
            <div className="bg-gray-100 px-4 py-2 rounded">
              <h4 className="text-sm font-semibold text-gray-900 uppercase">STUDY PREFERENCE</h4>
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
          </div>

          {/* ENGLISH PROFICIENCY TEST */}
          <div ref={sectionRefs.english} className="space-y-3">
            <div className="bg-gray-100 px-4 py-2 rounded">
              <h4 className="text-sm font-semibold text-gray-900 uppercase">ENGLISH PROFICIENCY TEST</h4>
            </div>

            {formData.englishTests.map((test, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Test {index + 1}</span>
                  {formData.englishTests.length > 1 && (
                    <button onClick={() => removeEnglishTest(index)} className="text-red-500 hover:text-red-700 cursor-pointer">
                      <X size={16} />
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">English proficiency test</label>
                  <Select placeholder="Select.." className="w-full" value={test.test || undefined} onChange={(v) => handleEnglishTestChange(index, "test", v)} options={englishTestOptions} allowClear />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Achieved marks</label>
                  <Select placeholder="select.." className="w-full" value={test.marks || undefined} onChange={(v) => handleEnglishTestChange(index, "marks", v)} options={achievedMarksOptions} allowClear />
                </div>
              </div>
            ))}

            <button onClick={addEnglishTest} className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
              <Plus size={16} /> Add test
            </button>
          </div>

          {/* EDUCATION SUMMARY */}
          <div ref={sectionRefs.education} className="space-y-3">
            <div className="bg-gray-100 px-4 py-2 rounded">
              <h4 className="text-sm font-semibold text-gray-900 uppercase">EDUCATION SUMMARY</h4>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Level of education</label>
                <Select placeholder="select.." className="w-full" value={formData.levelOfEducation || undefined} onChange={(v) => handleInputChange("levelOfEducation", v)} options={educationLevelOptions} allowClear />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name of Course</label>
                <Input placeholder="Name of Course" value={formData.nameOfCourse} onChange={(e) => handleInputChange("nameOfCourse", e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name of institute</label>
                <Input placeholder="Name of institute" value={formData.nameOfInstitute} onChange={(e) => handleInputChange("nameOfInstitute", e.target.value)} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary language of instruction</label>
                <Input placeholder="Primary language of instruction" value={formData.primaryLanguage} onChange={(e) => handleInputChange("primaryLanguage", e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Grading system</label>
                <Select placeholder="select.." className="w-full" value={formData.gradingSystem || undefined} onChange={(v) => handleInputChange("gradingSystem", v)} options={gradingSystemOptions} allowClear />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Grades achieved</label>
                <Input placeholder="Mark Achieved" value={formData.gradesAchieved} onChange={(e) => handleInputChange("gradesAchieved", e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Attended institution from</label>
                <Input type="date" value={formData.attendedFrom} onChange={(e) => handleInputChange("attendedFrom", e.target.value)} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Attended institution to</label>
                <Input type="date" value={formData.attendedTo} onChange={(e) => handleInputChange("attendedTo", e.target.value)} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700">I have graduated from this institution</label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">No</span>
                <button
                  onClick={() => handleInputChange("hasGraduated", !formData.hasGraduated)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${formData.hasGraduated ? "bg-blue-600" : "bg-gray-300"}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.hasGraduated ? "translate-x-6" : "translate-x-1"}`} />
                </button>
                <span className="text-sm text-gray-500">Yes</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country of Institution</label>
                <Select placeholder="select.." className="w-full" value={formData.countryOfInstitution || undefined} onChange={(v) => handleInputChange("countryOfInstitution", v)} options={countryOptions} allowClear showSearch />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City/Town</label>
                <Input placeholder="Institution Address" value={formData.cityTown} onChange={(e) => handleInputChange("cityTown", e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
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
      </div>
    </Drawer>
  );
}
