"use client";

import { useState } from "react";
import { Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Lead } from "@/types/lead.types";
import { Trash2, Edit3, Eye, MoreVertical } from "lucide-react";

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];

const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
};

const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const leadStatusColorMap: Record<string, string> = { New: "blue", Contacted: "gold", Qualified: "purple", Proposal: "geekblue", Negotiation: "orange", Converted: "green", Lost: "red" };
const callStatusColorMap: Record<string, string> = { Connected: "green", "Switched off": "orange", RNR: "gold", "No Answer": "red", Busy: "volcano" };
const leadTypeColorMap: Record<string, string> = { Hot: "red", Warm: "orange", "N/A": "default" };

export const allLeadsColumns: ColumnsType<Lead> = [
  { title: "ID", dataIndex: "id", width: 80, fixed: "left", render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
  { title: "Student Name", dataIndex: "name", width: 200, fixed: "left", render: (name: string) => (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
      <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
    </div>
  )},
  { title: "Mobile", dataIndex: "phone", width: 150, ellipsis: true, render: (phone: string) => <span className="text-sm text-gray-600 whitespace-nowrap">{phone}</span> },
  { title: "Email", dataIndex: "email", width: 250, ellipsis: true, responsive: ["md"], render: (email: string) => <span className="text-sm text-gray-600">{email}</span> },
  { title: "Lead Owner", dataIndex: "assignedTo", width: 120, responsive: ["md"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Lead Status", dataIndex: "status", width: 120, render: (status: string) => <Tag color={leadStatusColorMap[status] || "default"}>{status}</Tag> },
  { title: "Call Status", dataIndex: "callStatus", width: 120, responsive: ["md"], render: (cs: string) => <Tag color={callStatusColorMap[cs] || "default"}>{cs || "-"}</Tag> },
  { title: "Lead Type", dataIndex: "leadType", width: 100, responsive: ["lg"], render: (lt: string) => <Tag color={leadTypeColorMap[lt] || "default"}>{lt || "N/A"}</Tag> },
  { title: "Is English Tested", dataIndex: "isEnglishTested", width: 130, responsive: ["lg"], render: (v: boolean) => <span className="text-sm text-gray-600">{v ? "Yes" : "No"}</span> },
  { title: "Is Walking", dataIndex: "isWalking", width: 100, responsive: ["lg"], render: (v: boolean) => <span className="text-sm text-gray-600">{v ? "Yes" : "No"}</span> },
  { title: "Course Level", dataIndex: "courseLevel", width: 120, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Country Preference", dataIndex: "countryPreference", width: 160, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Intake", dataIndex: "intake", width: 110, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Department", dataIndex: "department", width: 130, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Specialization", dataIndex: "specialization", width: 150, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Education", dataIndex: "education", width: 110, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "English Proficiencies", dataIndex: "englishProficiencies", width: 160, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Lead Source", dataIndex: "source", width: 120, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  { title: "Country", dataIndex: "country", width: 110, responsive: ["lg"], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  { title: "State", dataIndex: "state", width: 110, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "City", dataIndex: "city", width: 110, responsive: ["xl"], render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  {
    title: "Actions",
    dataIndex: "actions",
    width: 80,
    fixed: "right",
    render: (_: unknown, record: Lead) => (
      <ActionsDropdown record={record} />
    ),
  },
];

function ActionsDropdown({ record }: { record: Lead }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
      >
        <MoreVertical size={18} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 z-20 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
            <button
              onClick={() => { console.log("View", record.id); setOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Eye size={14} className="text-green-500" /> View
            </button>
            <button
              onClick={() => { console.log("Edit", record.id); setOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Edit3 size={14} className="text-blue-500" /> Edit
            </button>
            <button
              onClick={() => { console.log("Delete", record.id); setOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
