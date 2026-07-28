"use client";

import React, { useState } from "react";
import { Card, Button, Table, message, Steps } from "antd";
import { FileSpreadsheet, CheckCircle, ArrowRight, Upload as UploadIcon, X } from "lucide-react";
import type { Lead } from "@/types/lead.types";
import MediaLibrary from "@/modules/@common/media-library";
import type { MediaItem } from "@/modules/@common/media-library";

type LeadImportProps = {
  onImport?: (leads: Partial<Lead>[]) => void;
};

const columnMappingOptions = [
  { value: "name", label: "Full Name" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "source", label: "Lead Source" },
  { value: "country", label: "Country" },
  { value: "program", label: "Program" },
  { value: "notes", label: "Notes" },
];

const sampleData: Partial<Lead>[] = [
  { name: "Imported Lead 1", email: "lead1@example.com", phone: "+1-555-0001", source: "Website", country: "USA", program: "MBA" },
  { name: "Imported Lead 2", email: "lead2@example.com", phone: "+1-555-0002", source: "Referral", country: "Canada", program: "Masters in IT" },
  { name: "Imported Lead 3", email: "lead3@example.com", phone: "+1-555-0003", source: "Facebook", country: "UK", program: "Masters in Finance" },
];

const previewColumns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Email", dataIndex: "email", key: "email" },
  { title: "Phone", dataIndex: "phone", key: "phone" },
  { title: "Source", dataIndex: "source", key: "source" },
  { title: "Country", dataIndex: "country", key: "country" },
];

export function LeadImport({ onImport }: LeadImportProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedFile, setSelectedFile] = useState<MediaItem | null>(null);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [previewData, setPreviewData] = useState<Partial<Lead>[]>([]);

  const handleFileSelect = (items: MediaItem[]) => {
    if (items.length > 0) {
      setSelectedFile(items[0]);
      setPreviewData(sampleData);
      setCurrentStep(1);
      message.success("File uploaded successfully");
    }
  };

  const handleMapping = () => {
    setCurrentStep(2);
  };

  const handleImport = () => {
    onImport?.(previewData);
    message.success(`Successfully imported ${previewData.length} leads`);
    setCurrentStep(0);
    setSelectedFile(null);
    setPreviewData([]);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  const steps = [
    { title: "Upload File", description: "Select Excel or CSV file" },
    { title: "Map Columns", description: "Match columns to fields" },
    { title: "Preview & Import", description: "Review and confirm" },
  ];

  return (
    <div className="space-y-6">
      <Steps current={currentStep} items={steps} className="!mb-6" />

      {currentStep === 0 && (
        <Card>
          <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
              <FileSpreadsheet size={32} className="text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Lead Data</h3>
            <p className="text-sm text-gray-500 mb-6">
              Upload an Excel (.xlsx) or CSV (.csv) file with your lead data.
              <br />
              Maximum 5000 rows per import.
            </p>

            {selectedFile ? (
              <div className="max-w-md mx-auto">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <FileSpreadsheet size={20} className="text-green-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
                    <p className="text-xs text-gray-400">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="max-w-md mx-auto border-2 border-dashed border-gray-300 rounded-xl p-10 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all"
                onClick={() => setMediaOpen(true)}
              >
                <UploadIcon size={28} className="mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-600 font-medium">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-400 mt-1">Supports .xlsx and .csv files</p>
              </div>
            )}
          </div>
        </Card>
      )}

      {currentStep === 1 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Columns</h3>
          <p className="text-sm text-gray-500 mb-6">
            Match your spreadsheet columns to the lead fields.
          </p>
          <div className="space-y-3">
            {columnMappingOptions.map((opt) => (
              <div key={opt.value} className="flex items-center gap-4">
                <span className="w-40 text-sm font-medium text-gray-700">{opt.label}</span>
                <ArrowRight size={16} className="text-gray-400" />
                <select className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white">
                  <option value="">-- Select column --</option>
                  <option value={opt.value}>{opt.label}</option>
                </select>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-6 justify-end">
            <Button onClick={() => setCurrentStep(0)}>Back</Button>
            <Button
              type="primary"
              size="large"
              className="!bg-[#0B3A5D] hover:!bg-[#0a3352]"
              onClick={handleMapping}
            >
              Continue
            </Button>
          </div>
        </Card>
      )}

      {currentStep === 2 && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Preview Data</h3>
          <p className="text-sm text-gray-500 mb-4">
            Review the data below before importing. {previewData.length} leads found.
          </p>
          <Table
            columns={previewColumns}
            dataSource={previewData.map((d, i) => ({ ...d, key: i }))}
            pagination={false}
            size="small"
            className="!mb-6"
          />
          <div className="flex items-center gap-3 justify-end">
            <Button onClick={() => setCurrentStep(1)}>Back</Button>
            <Button
              type="primary"
              size="large"
              className="!bg-[#0B3A5D] hover:!bg-[#0a3352]"
              onClick={handleImport}
            >
              <CheckCircle size={14} className="mr-1" />
              Import {previewData.length} Leads
            </Button>
          </div>
        </Card>
      )}

      <MediaLibrary
        open={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={handleFileSelect}
        multiple={false}
        accept={["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "text/csv", "application/vnd.ms-excel"]}
      />
    </div>
  );
}
