"use client";

import React from "react";
import { Button, Select } from "antd";
import { Download, FileText, FileSpreadsheet } from "lucide-react";

type FilterBarProps = {
  dateFrom: string;
  dateTo: string;
  branch: string;
  user: string;
  onDateFromChange: (v: string) => void;
  onDateToChange: (v: string) => void;
  onBranchChange: (v: string) => void;
  onUserChange: (v: string) => void;
};

export function FilterBar({ dateFrom, dateTo, branch, user, onDateFromChange, onDateToChange, onBranchChange, onUserChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">From</span>
        <input type="date" value={dateFrom} onChange={(e) => onDateFromChange(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">To</span>
        <input type="date" value={dateTo} onChange={(e) => onDateToChange(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
      </div>
      <Select value={branch} onChange={onBranchChange} className="w-40" options={[{ label: "All Branches", value: "all" }, { label: "Main Branch", value: "main" }, { label: "Branch 2", value: "branch2" }]} />
      <Select value={user} onChange={onUserChange} className="w-40" options={[{ label: "All Users", value: "all" }, { label: "Sarah Khan", value: "sarah" }, { label: "Mike Johnson", value: "mike" }, { label: "Emily Brown", value: "emily" }]} />
    </div>
  );
}

export function ExportButtons({ onPdf, onExcel }: { onPdf: () => void; onExcel: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <Button icon={<FileText size={14} />} onClick={onPdf} className="border-gray-300">PDF</Button>
      <Button icon={<FileSpreadsheet size={14} />} onClick={onExcel} className="border-gray-300">Excel</Button>
      <Button icon={<Download size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={onExcel}>Export</Button>
    </div>
  );
}

export function ReportStatCard({ label, value, icon: Icon, color }: { label: string; value: string; icon: React.ElementType; color?: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${color || "bg-blue-50 text-blue-600"}`}>
          <Icon size={18} />
        </div>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}
