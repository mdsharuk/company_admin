"use client";

import React, { useState, useMemo } from "react";
import { Input, Select } from "antd";
import { Search, Package } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockServicePackageActivity } from "@/data/audit-logs.data";

export default function ServicePackageActivityComponent() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const data = useMemo(() => mockServicePackageActivity, []);

  const filtered = useMemo(() => {
    return data.filter((r) => {
      const matchSearch = !search || r.servicePackage.toLowerCase().includes(search.toLowerCase()) || r.action.toLowerCase().includes(search.toLowerCase()) || r.performedBy.toLowerCase().includes(search.toLowerCase());
      const matchAction = actionFilter === "all" || r.action === actionFilter;
      return matchSearch && matchAction;
    });
  }, [data, search, actionFilter]);

  const actions = [...new Set(data.map((r) => r.action))];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "servicePackage", title: "Service/Package", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.servicePackage)}</span> },
    { key: "action", title: "Action", render: (_: unknown, r: Record<string, unknown>) => {
      const a = String(r.action);
      const c = a.includes("Deactivated") || a.includes("Deleted") ? "bg-red-100 text-red-700" : a.includes("Created") ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700";
      return <span className={`text-xs px-2 py-1 rounded-full ${c}`}>{a}</span>;
    }},
    { key: "performedBy", title: "Performed By", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.performedBy)}</span> },
    { key: "details", title: "Details", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-500 truncate max-w-[300px] block">{String(r.details)}</span> },
    { key: "dateTime", title: "Date/Time", render: (_: unknown, r: Record<string, unknown>) => {
      const d = new Date(String(r.dateTime));
      return <span className="text-sm text-gray-700">{d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} {d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>;
    }},
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600"><Package size={18} /></div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Service/Package Activity Log</h2>
            <p className="text-sm text-gray-500">{filtered.length} records</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Input prefix={<Search size={14} className="text-gray-400" />} placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" allowClear />
          <Select value={actionFilter} onChange={setActionFilter} className="w-40" options={[{ label: "All Actions", value: "all" }, ...actions.map((a) => ({ label: a, value: a }))]} />
        </div>
      </div>
      <CommonTable title="Service/Package Activity" description="Service/package, action, performed by, and date/time" columns={columns} data={filtered as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.servicePackage).toLowerCase().includes(term) || String(r.performedBy).toLowerCase().includes(term)} />
    </div>
  );
}
