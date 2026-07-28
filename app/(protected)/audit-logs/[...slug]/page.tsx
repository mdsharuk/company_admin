"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { ShieldCheck, LogIn, Building2, User, DollarSign, Eye, Trash2 } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

type AuditLog = {
  id: number;
  type: string;
  user: string;
  action: string;
  timestamp: string;
  ip: string;
  [key: string]: unknown;
};

const initialLogs: AuditLog[] = [
  { id: 1, type: "Login", user: "Admin User", action: "Logged in", timestamp: "2024-02-15 10:30 AM", ip: "192.168.1.1" },
  { id: 2, type: "Company", user: "System", action: "Company activated", timestamp: "2024-02-15 09:15 AM", ip: "System" },
  { id: 3, type: "Payment", user: "Payment Gateway", action: "Payment received", timestamp: "2024-02-14 04:45 PM", ip: "Stripe" },
  { id: 4, type: "Admin", user: "Support User", action: "Settings updated", timestamp: "2024-02-14 02:20 PM", ip: "10.0.0.1" },
  { id: 5, type: "Login", user: "Manager User", action: "Logged in", timestamp: "2024-02-14 01:15 PM", ip: "192.168.1.5" },
  { id: 6, type: "Company", user: "Admin User", action: "Company suspended", timestamp: "2024-02-14 11:30 AM", ip: "192.168.1.1" },
  { id: 7, type: "Payment", user: "Payment Gateway", action: "Payment failed", timestamp: "2024-02-13 05:20 PM", ip: "Stripe" },
  { id: 8, type: "Admin", user: "Technical User", action: "Feature enabled", timestamp: "2024-02-13 03:45 PM", ip: "192.168.1.3" },
  { id: 9, type: "Login", user: "Support User", action: "Logged in", timestamp: "2024-02-13 10:00 AM", ip: "192.168.1.2" },
  { id: 10, type: "Company", user: "System", action: "Trial expired", timestamp: "2024-02-12 12:00 AM", ip: "System" },
  { id: 11, type: "Payment", user: "Payment Gateway", action: "Subscription renewed", timestamp: "2024-02-12 09:30 AM", ip: "Stripe" },
  { id: 12, type: "Admin", user: "Admin User", action: "User created", timestamp: "2024-02-12 08:15 AM", ip: "192.168.1.1" },
  { id: 13, type: "Login", user: "Manager User", action: "Logged out", timestamp: "2024-02-11 06:45 PM", ip: "192.168.1.5" },
  { id: 14, type: "Company", user: "Admin User", action: "Plan upgraded", timestamp: "2024-02-11 04:30 PM", ip: "192.168.1.1" },
  { id: 15, type: "Payment", user: "Payment Gateway", action: "Invoice generated", timestamp: "2024-02-11 02:15 PM", ip: "Stripe" },
  { id: 16, type: "Admin", user: "Support User", action: "Ticket resolved", timestamp: "2024-02-11 11:00 AM", ip: "192.168.1.2" },
  { id: 17, type: "Login", user: "Technical User", action: "Logged in", timestamp: "2024-02-10 09:45 AM", ip: "192.168.1.3" },
  { id: 18, type: "Company", user: "System", action: "Company created", timestamp: "2024-02-10 08:30 AM", ip: "System" },
  { id: 19, type: "Payment", user: "Payment Gateway", action: "Refund processed", timestamp: "2024-02-10 05:15 PM", ip: "Stripe" },
  { id: 20, type: "Admin", user: "Admin User", action: "Settings updated", timestamp: "2024-02-10 03:00 PM", ip: "192.168.1.1" },
  { id: 21, type: "Login", user: "Support User", action: "Logged in", timestamp: "2024-02-09 10:30 AM", ip: "192.168.1.2" },
  { id: 22, type: "Company", user: "Admin User", action: "Company activated", timestamp: "2024-02-09 09:15 AM", ip: "192.168.1.1" },
];

export default function AuditLogsSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  const [logs, setLogs] = useState<AuditLog[]>(initialLogs);

  const columns: CommonTableColumn<AuditLog>[] = [
    {
      key: "type",
      title: "Type",
      render: (value) => {
        const type = String(value);
        return (
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              type === "Login"
                ? "bg-green-100 text-green-700"
                : type === "Company"
                ? "bg-blue-100 text-blue-700"
                : type === "Payment"
                ? "bg-orange-100 text-orange-700"
                : "bg-purple-100 text-purple-700"
            }`}
          >
            {type}
          </span>
        );
      },
    },
    {
      key: "user",
      title: "User",
      render: (value) => (
        <div className="flex items-center gap-2">
          <User size={14} className="text-gray-400" />
          <span className="text-gray-900">{String(value)}</span>
        </div>
      ),
    },
    {
      key: "action",
      title: "Action",
    },
    {
      key: "timestamp",
      title: "Timestamp",
    },
    {
      key: "ip",
      title: "IP Address",
    },
    {
      key: "_actions",
      title: "Actions",
      render: (_value, record) => (
        <div className="flex items-center gap-1">
          <button
            title="View Details"
            onClick={() => window.alert(`Log #${record.id}\nType: ${record.type}\nUser: ${record.user}\nAction: ${record.action}\nTime: ${record.timestamp}\nIP: ${record.ip}`)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Eye size={16} />
          </button>
          <button
            title="Delete Log"
            onClick={() => {
              if (window.confirm("Delete this log entry?")) {
                setLogs((prev) => prev.filter((l) => l.id !== record.id));
              }
            }}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const getRowId = (item: Record<string, unknown>) => item.id ?? item._id ?? item.key;

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Audit Logs</h1>
          <p className="text-sm text-gray-500 mt-1">Track system activity and changes</p>
        </div>
      </div>

      {/* Log Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Logs</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">1,234</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500">
              <ShieldCheck size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Login Logs</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">567</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500">
              <LogIn size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Company Activity</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">456</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-500">
              <Building2 size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Payment Logs</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">211</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-500">
              <DollarSign size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <CommonTable
        title="Audit Logs"
        description="Track all system activity and changes"
        data={logs}
        columns={columns}
        searchPlaceholder="Search logs..."
        searchKey={(record, term) => `${record.user} ${record.action}`.toLowerCase().includes(term)}
      />
    </div>
  );
}
