"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Button, Steps, Input, Select, Divider, message } from "antd";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useState } from "react";
import { mockLeads } from "@/data/lead-management.data";
import { countryOptions, programOptions } from "@/data/lead-management.data";

export default function LeadConversionPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedLead, setSelectedLead] = useState<string>("");
  const convertedLeads = mockLeads.filter((l) => l.status === "New" || l.status === "Qualified");

  const steps = [
    { title: "Select Lead", description: "Choose lead to convert" },
    { title: "Verify Details", description: "Review and confirm information" },
    { title: "Create Student", description: "Complete conversion" },
  ];

  const handleConvert = () => {
    message.success("Lead converted to student successfully!");
    setCurrentStep(0);
    setSelectedLead("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Conversion</h1>
        <p className="text-sm text-gray-500 mt-1">Convert a qualified lead into a student record</p>
      </div>

      <Card className="!rounded-xl">
        <Steps current={currentStep} items={steps} className="!mb-8" />

        {currentStep === 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Select a Lead to Convert</h3>
            <p className="text-sm text-gray-500">Choose a qualified lead that is ready to be converted into a student.</p>
            <Select
              className="w-full"
              placeholder="Select a lead"
              size="large"
              value={selectedLead || undefined}
              onChange={setSelectedLead}
              showSearch
              optionFilterProp="label"
              options={convertedLeads.map((l) => ({
                value: l.id,
                label: `${l.id} - ${l.name} (${l.email})`,
              }))}
            />
            {selectedLead && (
              <div className="bg-gray-50 rounded-xl p-4 mt-4">
                {(() => {
                  const lead = mockLeads.find((l) => l.id === selectedLead);
                  if (!lead) return null;
                  return (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div><p className="text-xs text-gray-400">Name</p><p className="text-sm font-medium">{lead.name}</p></div>
                      <div><p className="text-xs text-gray-400">Email</p><p className="text-sm font-medium">{lead.email}</p></div>
                      <div><p className="text-xs text-gray-400">Program</p><p className="text-sm font-medium">{lead.program}</p></div>
                      <div><p className="text-xs text-gray-400">Country</p><p className="text-sm font-medium">{lead.country}</p></div>
                    </div>
                  );
                })()}
              </div>
            )}
            <Button
              type="primary"
              className="!bg-blue-600 !border-blue-600"
              disabled={!selectedLead}
              onClick={() => setCurrentStep(1)}
            >
              Continue <ArrowRight size={14} className="ml-1" />
            </Button>
          </div>
        )}

        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Verify Student Details</h3>
            <p className="text-sm text-gray-500">Review and complete the student information before conversion.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                <Input defaultValue={mockLeads.find((l) => l.id === selectedLead)?.name} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <Input defaultValue={mockLeads.find((l) => l.id === selectedLead)?.email} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <Input defaultValue={mockLeads.find((l) => l.id === selectedLead)?.phone} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
                <Select className="w-full" defaultValue={mockLeads.find((l) => l.id === selectedLead)?.program} options={programOptions} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Country</label>
                <Select className="w-full" defaultValue={mockLeads.find((l) => l.id === selectedLead)?.country} options={countryOptions} showSearch />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Intake</label>
                <Select className="w-full" placeholder="Select intake" options={[
                  { value: "Fall 2026", label: "Fall 2026" },
                  { value: "Spring 2027", label: "Spring 2027" },
                  { value: "Fall 2027", label: "Fall 2027" },
                ]} />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <Button onClick={() => setCurrentStep(0)}>Back</Button>
              <Button type="primary" className="!bg-blue-600 !border-blue-600" onClick={() => setCurrentStep(2)}>
                Continue <ArrowRight size={14} className="ml-1" />
              </Button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
              <CheckCircle size={32} className="text-emerald-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Convert</h3>
            <p className="text-sm text-gray-500 mb-6">
              This will create a new student record from the lead data and update the lead status to &quot;Converted&quot;.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 max-w-md mx-auto mb-6 text-left">
              {(() => {
                const lead = mockLeads.find((l) => l.id === selectedLead);
                if (!lead) return null;
                return (
                  <div className="space-y-2">
                    <div className="flex justify-between"><span className="text-sm text-gray-500">Lead</span><span className="text-sm font-medium">{lead.id}</span></div>
                    <Divider className="!my-2" />
                    <div className="flex justify-between"><span className="text-sm text-gray-500">Name</span><span className="text-sm font-medium">{lead.name}</span></div>
                    <div className="flex justify-between"><span className="text-sm text-gray-500">Program</span><span className="text-sm font-medium">{lead.program}</span></div>
                    <div className="flex justify-between"><span className="text-sm text-gray-500">Country</span><span className="text-sm font-medium">{lead.country}</span></div>
                  </div>
                );
              })()}
            </div>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => setCurrentStep(1)}>Back</Button>
              <Button type="primary" className="!bg-emerald-600 !border-emerald-600" onClick={handleConvert}>
                <CheckCircle size={14} className="mr-1" /> Convert to Student
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
