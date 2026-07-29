"use client";

import { Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Lead } from "@/types/lead.types";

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
  { title: "Email", dataIndex: "email", width: 250, ellipsis: true, render: (email: string) => <span className="text-sm text-gray-600">{email}</span> },
  { title: "Lead Owner", dataIndex: "assignedTo", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Lead Status", dataIndex: "status", width: 120, render: (status: string) => <Tag color={leadStatusColorMap[status] || "default"}>{status}</Tag> },
  { title: "Call Status", dataIndex: "callStatus", width: 120, render: (cs: string) => <Tag color={callStatusColorMap[cs] || "default"}>{cs || "-"}</Tag> },
  { title: "Lead Type", dataIndex: "leadType", width: 100, render: (lt: string) => <Tag color={leadTypeColorMap[lt] || "default"}>{lt || "N/A"}</Tag> },
  { title: "Is English Tested", dataIndex: "isEnglishTested", width: 130, render: (v: boolean) => <span className="text-sm text-gray-600">{v ? "Yes" : "No"}</span> },
  { title: "Is Walking", dataIndex: "isWalking", width: 100, render: (v: boolean) => <span className="text-sm text-gray-600">{v ? "Yes" : "No"}</span> },
  { title: "Course Level", dataIndex: "courseLevel", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Country Preference", dataIndex: "countryPreference", width: 150, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Intake", dataIndex: "intake", width: 100, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Department", dataIndex: "department", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Specialization", dataIndex: "specialization", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Education", dataIndex: "education", width: 100, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "English Proficiencies", dataIndex: "englishProficiencies", width: 150, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "Lead Source", dataIndex: "source", width: 110, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  { title: "Country", dataIndex: "country", width: 100, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  { title: "State", dataIndex: "state", width: 100, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
  { title: "City", dataIndex: "city", width: 100, render: (v: string) => <span className="text-sm text-gray-600">{v || "-"}</span> },
];
