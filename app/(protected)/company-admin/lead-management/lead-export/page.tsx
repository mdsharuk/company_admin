"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { Card, Button, Select, DatePicker, Space, message } from "antd";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import { mockLeads } from "@/data/lead-management.data";

export default function LeadExportPage() {
  const handleExport = (format: string) => {
    message.success(`Exporting ${mockLeads.length} leads as ${format}...`);
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Lead Export</h1>
        <p className="text-sm text-gray-500 mt-1">Export your lead data in various formats</p>
      </div>

      <Card className="!rounded-xl">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Export Filters</h3>
            <p className="text-sm text-gray-500 mb-4">Select filters to export specific lead data</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <Select className="w-full" placeholder="All Statuses" allowClear
                  options={[
                    { value: "New", label: "New" },
                    { value: "Contacted", label: "Contacted" },
                    { value: "Qualified", label: "Qualified" },
                    { value: "Converted", label: "Converted" },
                    { value: "Lost", label: "Lost" },
                  ]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                <Select className="w-full" placeholder="All Sources" allowClear
                  options={[
                    { value: "Website", label: "Website" },
                    { value: "Facebook", label: "Facebook" },
                    { value: "Referral", label: "Referral" },
                    { value: "Google Ads", label: "Google Ads" },
                  ]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
                <DatePicker.RangePicker className="w-full" />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Export Format</h3>
            <p className="text-sm text-gray-500 mb-4">Choose the format for your export file</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => handleExport("Excel")}
                className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
              >
                <div className="p-3 bg-green-50 rounded-xl">
                  <FileSpreadsheet size={24} className="text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Export as Excel</p>
                  <p className="text-xs text-gray-500">Download as .xlsx file</p>
                </div>
              </button>
              <button
                onClick={() => handleExport("CSV")}
                className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all text-left"
              >
                <div className="p-3 bg-blue-50 rounded-xl">
                  <FileText size={24} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Export as CSV</p>
                  <p className="text-xs text-gray-500">Download as .csv file</p>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-sm text-gray-600">
              <span className="font-medium">{mockLeads.length} leads</span> will be exported based on the selected filters.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
