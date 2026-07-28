"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { LifeBuoy, Mail, Clock, CheckCircle, Building2, Eye, Edit, Trash2 } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

type Ticket = {
  id: number;
  subject: string;
  company: string;
  status: string;
  priority: string;
  created: string;
  [key: string]: unknown;
};

const initialTickets: Ticket[] = [
  { id: 1, subject: "Login Issue", company: "EduWorld", status: "Open", priority: "High", created: "2024-02-15" },
  { id: 2, subject: "Payment Failed", company: "Study Abroad Plus", status: "Pending", priority: "Medium", created: "2024-02-14" },
  { id: 3, subject: "Feature Request", company: "Global Education Hub", status: "Resolved", priority: "Low", created: "2024-02-13" },
  { id: 4, subject: "API Error", company: "Future Leaders", status: "Open", priority: "High", created: "2024-02-12" },
  { id: 5, subject: "Data Export Issue", company: "Pacific Education", status: "Open", priority: "Medium", created: "2024-02-11" },
  { id: 6, subject: "Account Access", company: "Bright Future", status: "Resolved", priority: "Low", created: "2024-02-10" },
  { id: 7, subject: "Billing Discrepancy", company: "Global Study", status: "Pending", priority: "High", created: "2024-02-09" },
  { id: 8, subject: "Mobile App Crash", company: "Overseas Education", status: "Open", priority: "High", created: "2024-02-08" },
  { id: 9, subject: "Report Generation", company: "Top Scholars", status: "Resolved", priority: "Low", created: "2024-02-07" },
  { id: 10, subject: "Integration Setup", company: "Prestige Study", status: "Pending", priority: "Medium", created: "2024-02-06" },
  { id: 11, subject: "Email Notifications", company: "Campus Connect", status: "Open", priority: "Medium", created: "2024-02-05" },
  { id: 12, subject: "Database Error", company: "Meridian Education", status: "Open", priority: "High", created: "2024-02-04" },
  { id: 13, subject: "User Permission", company: "Academic Pathways", status: "Resolved", priority: "Low", created: "2024-02-03" },
  { id: 14, subject: "Performance Issue", company: "ScholarHub", status: "Pending", priority: "Medium", created: "2024-02-02" },
  { id: 15, subject: "Missing Feature", company: "Edvisors", status: "Open", priority: "Low", created: "2024-02-01" },
  { id: 16, subject: "SSL Certificate", company: "StudyNest", status: "Resolved", priority: "High", created: "2024-01-30" },
  { id: 17, subject: "Backup Failure", company: "GlobalEdu", status: "Open", priority: "High", created: "2024-01-28" },
  { id: 18, subject: "UI Bug", company: "ProStudy", status: "Pending", priority: "Low", created: "2024-01-25" },
  { id: 19, subject: "Webhook Setup", company: "Elite Education", status: "Resolved", priority: "Medium", created: "2024-01-22" },
  { id: 20, subject: "Storage Limit", company: "FutureReady", status: "Open", priority: "Medium", created: "2024-01-20" },
  { id: 21, subject: "Custom Branding", company: "Worldwide Study", status: "Pending", priority: "Low", created: "2024-01-18" },
  { id: 22, subject: "Two-Factor Auth", company: "EduWorld", status: "Open", priority: "High", created: "2024-01-15" },
];

export default function SupportTicketsSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  const columns: CommonTableColumn<Ticket>[] = [
    {
      key: "subject",
      title: "Ticket",
      render: (value, record) => (
        <p className="font-medium text-gray-900">#{record.id} - {String(value)}</p>
      ),
    },
    {
      key: "company",
      title: "Company",
      render: (value) => (
        <div className="flex items-center gap-2">
          <Building2 size={14} className="text-gray-400" />
          <span className="text-gray-700">{String(value)}</span>
        </div>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (value) => {
        const status = String(value);
        return (
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              status === "Open"
                ? "bg-green-100 text-green-700"
                : status === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {status}
          </span>
        );
      },
    },
    {
      key: "priority",
      title: "Priority",
      render: (value) => {
        const priority = String(value);
        return (
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              priority === "High"
                ? "bg-red-100 text-red-700"
                : priority === "Medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {priority}
          </span>
        );
      },
    },
    {
      key: "created",
      title: "Created",
    },
    {
      key: "_actions",
      title: "Actions",
      render: (_value, record) => (
        <div className="flex items-center gap-1">
          <button
            title="View"
            onClick={() => window.alert(`Ticket #${record.id}: ${record.subject}\nCompany: ${record.company}\nStatus: ${record.status}\nPriority: ${record.priority}\nCreated: ${record.created}`)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Eye size={16} />
          </button>
          <button
            title="Edit"
            onClick={() => window.alert(`Edit Ticket #${record.id}: ${record.subject}`)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <Edit size={16} />
          </button>
          <button
            title="Delete"
            onClick={() => {
              if (window.confirm(`Delete "${record.subject}"?`)) {
                setTickets((prev) => prev.filter((t) => t.id !== record.id));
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
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Support Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and respond to support requests</p>
        </div>
        <button className="btn-action">
          <LifeBuoy size={18} />
          Create Ticket
        </button>
      </div>

      {/* Ticket Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tickets</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">156</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500">
              <LifeBuoy size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Open Tickets</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">23</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500">
              <Mail size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">12</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-500">
              <Clock size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">121</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500">
              <CheckCircle size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Tickets Table */}
      <CommonTable
        title="Support Tickets"
        description="Manage and track all support tickets"
        data={tickets}
        columns={columns}
        searchPlaceholder="Search tickets..."
        searchKey={(record, term) => String(record.subject).toLowerCase().includes(term)}
      />
    </div>
  );
}
