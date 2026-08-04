"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Megaphone, Plus, Radio, Archive, Eye, Edit, Trash2, X } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type Announcement = {
  id: number;
  title: string;
  status: string;
  date: string;
  type: string;
  content: string;
  [key: string]: unknown;
};

const initialAnnouncements: Announcement[] = [
  { id: 1, title: "System Maintenance", status: "Active", date: "2024-02-15", type: "Maintenance", content: "" },
  { id: 2, title: "New Feature Release", status: "Active", date: "2024-02-10", type: "Update", content: "" },
  { id: 3, title: "Security Update", status: "Expired", date: "2024-01-20", type: "Security", content: "" },
  { id: 4, title: "Platform Upgrade", status: "Active", date: "2024-02-08", type: "Update", content: "" },
  { id: 5, title: "Scheduled Downtime", status: "Expired", date: "2024-01-15", type: "Maintenance", content: "" },
  { id: 6, title: "New Payment Gateway", status: "Active", date: "2024-02-05", type: "Update", content: "" },
  { id: 7, title: "Password Policy Change", status: "Active", date: "2024-02-01", type: "Security", content: "" },
  { id: 8, title: "API Rate Limit Update", status: "Expired", date: "2024-01-25", type: "General", content: "" },
  { id: 9, title: "Mobile App Release", status: "Active", date: "2024-01-28", type: "Update", content: "" },
  { id: 10, title: "Database Migration", status: "Expired", date: "2024-01-10", type: "Maintenance", content: "" },
  { id: 11, title: "Compliance Update", status: "Active", date: "2024-01-22", type: "Security", content: "" },
  { id: 12, title: "Feature Deprecation Notice", status: "Active", date: "2024-01-18", type: "Warning", content: "" },
  { id: 13, title: "Server Infrastructure Upgrade", status: "Expired", date: "2024-01-05", type: "Maintenance", content: "" },
  { id: 14, title: "Email Service Migration", status: "Active", date: "2024-01-12", type: "General", content: "" },
  { id: 15, title: "Two-Factor Authentication Required", status: "Active", date: "2024-01-08", type: "Security", content: "" },
  { id: 16, title: "New Reporting Features", status: "Active", date: "2024-01-03", type: "Update", content: "" },
  { id: 17, title: "SSL Certificate Renewal", status: "Expired", date: "2023-12-28", type: "Maintenance", content: "" },
  { id: 18, title: "Data Backup Policy Update", status: "Active", date: "2023-12-25", type: "General", content: "" },
  { id: 19, title: "Performance Optimization", status: "Active", date: "2023-12-20", type: "Update", content: "" },
  { id: 20, title: "Security Audit Complete", status: "Expired", date: "2023-12-15", type: "Security", content: "" },
  { id: 21, title: "Holiday Support Hours", status: "Expired", date: "2023-12-10", type: "General", content: "" },
  { id: 22, title: "Year-End System Review", status: "Expired", date: "2023-12-05", type: "Maintenance", content: "" },
];

const defaultForm = {
  title: "",
  type: "Maintenance",
  status: "Active",
  content: "",
};

const ANNOUNCEMENT_TYPES = ["Maintenance", "Update", "Security", "General", "Warning"];

export default function SystemAnnouncementsSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(defaultForm);

  const openCreate = () => {
    setEditingId(null);
    setForm(defaultForm);
    setModalOpen(true);
  };

  const openEdit = (record: Announcement) => {
    setEditingId(record.id);
    setForm({ title: record.title, type: record.type, status: record.status, content: record.content || "" });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editingId) {
      setAnnouncements((prev) =>
        prev.map((a) =>
          a.id === editingId ? { ...a, title: form.title, type: form.type, status: form.status, content: form.content } : a,
        ),
      );
    } else {
      const newEntry: Announcement = {
        id: Date.now(),
        title: form.title,
        type: form.type,
        status: form.status,
        date: new Date().toISOString().split("T")[0],
        content: form.content,
      };
      setAnnouncements((prev) => [newEntry, ...prev]);
    }
    setModalOpen(false);
  };

  const columns: CommonTableColumn<Announcement>[] = [
    {
      key: "title",
      title: "Announcement",
      render: (value) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50">
            <Megaphone size={16} className="text-blue-600" />
          </div>
          <span className="font-medium text-gray-900">{String(value)}</span>
        </div>
      ),
    },
    {
      key: "type",
      title: "Type",
      render: (value) => (
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
          {String(value)}
        </span>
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
              status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {status}
          </span>
        );
      },
    },
    {
      key: "date",
      title: "Date",
    },
    {
      key: "_actions",
      title: "Actions",
      render: (_value, record) => (
        <div className="flex items-center gap-1">
          <button
            title="View"
            onClick={() => window.alert(`Announcement: ${record.title}\nType: ${record.type}\nStatus: ${record.status}\nDate: ${record.date}`)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Eye size={16} />
          </button>
          <button
            title="Edit"
            onClick={() => openEdit(record as Announcement)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <Edit size={16} />
          </button>
          <button
            title="Delete"
            onClick={() => {
              if (window.confirm(`Delete "${record.title}"?`)) {
                setAnnouncements((prev) => prev.filter((a) => a.id !== record.id));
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
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">System Announcements</h1>
          <p className="text-sm text-gray-500 mt-1">Create and manage system-wide announcements</p>
        </div>
        <button
          onClick={openCreate}
          className="btn-action"
        >
          <Plus size={18} />
          Create Announcement
        </button>
      </div>

      {/* Announcement Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Announcements</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{announcements.length}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500">
              <Megaphone size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{announcements.filter((a) => a.status === "Active").length}</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500">
              <Radio size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Expired</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{announcements.filter((a) => a.status === "Expired").length}</p>
            </div>
            <div className="p-3 rounded-lg bg-gray-500">
              <Archive size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Announcements Table */}
      <CommonTable
        title="System Announcements"
        description="Manage system-wide announcements and notifications"
        data={announcements}
        columns={columns}
        searchPlaceholder="Search announcements..."
        searchKey={(record, term) => String(record.title).toLowerCase().includes(term)}
      />

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 cursor-pointer" onClick={() => setModalOpen(false)} />

          {/* Modal */}
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingId ? "Edit Announcement" : "Create Announcement"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="cursor-pointer p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Enter announcement title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Type + Status row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors bg-white"
                  >
                    {ANNOUNCEMENT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors bg-white"
                  >
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                  </select>
                </div>
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <EditorTiny
                  value={form.content}
                  onChange={(val) => setForm((p) => ({ ...p, content: val }))}
                  placeholder="Write announcement details..."
                  minHeight={160}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => setModalOpen(false)}
                className="cursor-pointer px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!form.title.trim()}
                className="btn-action disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
