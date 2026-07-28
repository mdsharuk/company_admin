"use client";

import React, { useState, useMemo } from "react";
import { Input, Select } from "antd";
import { Search, User } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockUserActivity } from "@/data/audit-logs.data";

export default function UserActivityComponent() {
  const [search, setSearch] = useState("");
  const [userFilter, setUserFilter] = useState("all");

  const data = useMemo(() => mockUserActivity, []);

  const filtered = useMemo(() => {
    return data.filter((r) => {
      const matchSearch = !search || r.user.toLowerCase().includes(search.toLowerCase()) || r.action.toLowerCase().includes(search.toLowerCase()) || r.module.toLowerCase().includes(search.toLowerCase());
      const matchUser = userFilter === "all" || r.user === userFilter;
      return matchSearch && matchUser;
    });
  }, [data, search, userFilter]);

  const users = [...new Set(data.map((r) => r.user))];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "user", title: "User", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.user)}</span> },
    { key: "action", title: "Action", render: (_: unknown, r: Record<string, unknown>) => {
      const a = String(r.action);
      const c = a.includes("Deleted") || a.includes("Reject") ? "bg-red-100 text-red-700" : a.includes("Created") || a.includes("Uploaded") ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700";
      return <span className={`text-xs px-2 py-1 rounded-full ${c}`}>{a}</span>;
    }},
    { key: "module", title: "Module", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.module)}</span> },
    { key: "details", title: "Details", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-500 truncate max-w-[250px] block">{String(r.details)}</span> },
    { key: "dateTime", title: "Date/Time", render: (_: unknown, r: Record<string, unknown>) => {
      const d = new Date(String(r.dateTime));
      return <span className="text-sm text-gray-700">{d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} {d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>;
    }},
    { key: "ipAddress", title: "IP Address", render: (_: unknown, r: Record<string, unknown>) => <span className="text-xs text-gray-400 font-mono">{String(r.ipAddress)}</span> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600"><User size={18} /></div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">User Activity Log</h2>
            <p className="text-sm text-gray-500">{filtered.length} records</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Input prefix={<Search size={14} className="text-gray-400" />} placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" allowClear />
          <Select value={userFilter} onChange={setUserFilter} className="w-40" options={[{ label: "All Users", value: "all" }, ...users.map((u) => ({ label: u, value: u }))]} />
        </div>
      </div>
      <CommonTable title="User Activity" description="User, action, module, and date/time" columns={columns} data={filtered as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.user).toLowerCase().includes(term) || String(r.action).toLowerCase().includes(term)} />
    </div>
  );
}
