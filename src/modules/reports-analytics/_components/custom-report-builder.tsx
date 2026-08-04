"use client";

import React, { useState, useMemo } from "react";
import { Button, Select, Checkbox } from "antd";
import { Settings, Play, Download, FileText, FileSpreadsheet, Plus, X } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { ExportButtons } from "./report-layout";
import type { CustomDataSource, CustomField } from "@/types/reports-analytics.types";

const dataSourceOptions: { label: string; value: CustomDataSource }[] = [
  { label: "Leads", value: "leads" },
  { label: "Students", value: "students" },
  { label: "Payments", value: "payments" },
  { label: "Applications", value: "applications" },
  { label: "Visas", value: "visas" },
  { label: "Services", value: "services" },
  { label: "Packages", value: "packages" },
  { label: "Agents", value: "agents" },
];

const fieldMap: Record<CustomDataSource, CustomField[]> = {
  leads: [
    { key: "name", label: "Name", selected: true },
    { key: "source", label: "Source", selected: true },
    { key: "status", label: "Status", selected: true },
    { key: "assignedTo", label: "Assigned To", selected: false },
    { key: "createdAt", label: "Created Date", selected: false },
  ],
  students: [
    { key: "name", label: "Name", selected: true },
    { key: "email", label: "Email", selected: false },
    { key: "phone", label: "Phone", selected: false },
    { key: "country", label: "Country", selected: true },
    { key: "status", label: "Status", selected: true },
  ],
  payments: [
    { key: "student", label: "Student", selected: true },
    { key: "invoiceNo", label: "Invoice No", selected: true },
    { key: "amount", label: "Amount", selected: true },
    { key: "paid", label: "Paid", selected: false },
    { key: "due", label: "Due", selected: true },
    { key: "status", label: "Status", selected: true },
  ],
  applications: [
    { key: "student", label: "Student", selected: true },
    { key: "university", label: "University", selected: true },
    { key: "program", label: "Program", selected: true },
    { key: "status", label: "Status", selected: true },
    { key: "submittedDate", label: "Submitted Date", selected: false },
  ],
  visas: [
    { key: "student", label: "Student", selected: true },
    { key: "country", label: "Country", selected: true },
    { key: "visaType", label: "Visa Type", selected: true },
    { key: "status", label: "Status", selected: true },
    { key: "decisionDate", label: "Decision Date", selected: false },
  ],
  services: [
    { key: "serviceName", label: "Service Name", selected: true },
    { key: "category", label: "Category", selected: true },
    { key: "unitsSold", label: "Units Sold", selected: true },
    { key: "revenue", label: "Revenue", selected: true },
  ],
  packages: [
    { key: "packageName", label: "Package Name", selected: true },
    { key: "category", label: "Category", selected: true },
    { key: "unitsSold", label: "Units Sold", selected: true },
    { key: "revenue", label: "Revenue", selected: true },
  ],
  agents: [
    { key: "agent", label: "Agent", selected: true },
    { key: "leadsGenerated", label: "Leads Generated", selected: true },
    { key: "converted", label: "Converted", selected: true },
    { key: "commission", label: "Commission", selected: true },
    { key: "revenue", label: "Revenue", selected: true },
  ],
};

const filterOptions: Record<CustomDataSource, string[]> = {
  leads: ["Source", "Status", "Assigned To", "Date Range"],
  students: ["Country", "Status", "Date Range"],
  payments: ["Status", "Date Range", "Amount Range"],
  applications: ["University", "Program", "Status", "Date Range"],
  visas: ["Country", "Visa Type", "Status", "Date Range"],
  services: ["Category", "Date Range"],
  packages: ["Category", "Date Range"],
  agents: ["Agent", "Date Range"],
};

export default function CustomReportBuilderComponent() {
  const [dataSource, setDataSource] = useState<CustomDataSource>("leads");
  const [fields, setFields] = useState<CustomField[]>(fieldMap.leads);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [generated, setGenerated] = useState(false);

  const handleSourceChange = (val: CustomDataSource) => {
    setDataSource(val);
    setFields(fieldMap[val]);
    setActiveFilters([]);
    setGenerated(false);
  };

  const toggleField = (key: string) => {
    setFields((prev) => prev.map((f) => (f.key === key ? { ...f, selected: !f.selected } : f)));
  };

  const selectedFields = fields.filter((f) => f.selected);

  const placeholderData = useMemo(() => {
    if (!generated) return [];
    const count = 8;
    return Array.from({ length: count }, (_, i) => {
      const row: Record<string, unknown> = { id: String(i + 1) };
      selectedFields.forEach((f) => {
        row[f.key] = `${f.label} ${i + 1}`;
      });
      return row;
    });
  }, [generated, selectedFields]);

  const columns: CommonTableColumn<Record<string, unknown>>[] = selectedFields.map((f) => ({
    key: f.key,
    title: f.label,
    render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-900">{String(r[f.key] ?? "")}</span>,
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <Settings size={18} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Custom Report Builder</h2>
            <p className="text-sm text-gray-500">Pick a data source, choose fields and filters, then generate and export</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Data Source</label>
              <Select value={dataSource} onChange={handleSourceChange} className="w-full" options={dataSourceOptions} />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Fields to Display</label>
              <div className="border border-gray-200 rounded-lg p-3 space-y-2">
                {fields.map((f) => (
                  <label key={f.key} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox checked={f.selected} onChange={() => toggleField(f.key)} />
                    <span className="text-sm text-gray-700">{f.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Filters</label>
              <div className="border border-gray-200 rounded-lg p-3 space-y-2">
                {(filterOptions[dataSource] || []).map((f) => (
                  <label key={f} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={activeFilters.includes(f)}
                      onChange={(e) => {
                        if (e.target.checked) setActiveFilters((prev) => [...prev, f]);
                        else setActiveFilters((prev) => prev.filter((x) => x !== f));
                      }}
                    />
                    <span className="text-sm text-gray-700">{f}</span>
                  </label>
                ))}
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Active Filter Values</label>
                <div className="border border-gray-200 rounded-lg p-3 space-y-3">
                  {activeFilters.map((f) => (
                    <div key={f}>
                      <label className="text-xs text-gray-500 block mb-1">{f}</label>
                      <input type="text" placeholder={`Filter by ${f}`} className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Selected Fields ({selectedFields.length})</label>
              <div className="border border-gray-200 rounded-lg p-3">
                {selectedFields.length === 0 ? (
                  <p className="text-xs text-gray-400">No fields selected</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedFields.map((f) => (
                      <span key={f.key} className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                        {f.label}
                        <button type="button" onClick={() => toggleField(f.key)} className="hover:text-blue-900 cursor-pointer"><X size={10} /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Active Filters ({activeFilters.length})</label>
              <div className="border border-gray-200 rounded-lg p-3">
                {activeFilters.length === 0 ? (
                  <p className="text-xs text-gray-400">No filters applied</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {activeFilters.map((f) => (
                      <span key={f} className="inline-flex items-center gap-1 bg-yellow-50 text-yellow-700 text-xs px-2 py-1 rounded-full">
                        {f}
                        <button type="button" onClick={() => setActiveFilters((prev) => prev.filter((x) => x !== f))} className="hover:text-yellow-900 cursor-pointer"><X size={10} /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <Button
              type="primary"
              icon={<Play size={14} />}
              style={{ color: "#fff" }}
              className="!bg-[#0B3A5D] !border-[#0B3A5D] w-full"
              disabled={selectedFields.length === 0}
              onClick={() => setGenerated(true)}
            >
              Generate Report
            </Button>
          </div>
        </div>
      </div>

      {generated && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Generated Report: {dataSource.charAt(0).toUpperCase() + dataSource.slice(1)}</h3>
            <ExportButtons onPdf={() => {}} onExcel={() => {}} />
          </div>
          {columns.length > 0 && (
            <CommonTable title={`${dataSource.charAt(0).toUpperCase() + dataSource.slice(1)} Report`} description={`Custom report with ${selectedFields.length} fields`} columns={columns} data={placeholderData as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => Object.values(r).some((v) => String(v).toLowerCase().includes(term))} />
          )}
        </div>
      )}
    </div>
  );
}
