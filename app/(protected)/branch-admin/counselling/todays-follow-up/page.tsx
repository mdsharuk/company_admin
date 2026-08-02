"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Phone, Users, CalendarCheck, AlertCircle, Clock, CheckCircle } from "lucide-react";
import dayjs from "dayjs";

type TodayFollowUp = {
  id: string;
  leadName: string;
  time: string;
  counsellor: string;
  type: "Call" | "Meeting" | "Video Call" | "Email";
  stage: string;
  status: "Pending" | "Completed" | "Missed";
  notes: string;
};

const mockTodayFollowUps: TodayFollowUp[] = [
  { id: "TF-7001", leadName: "Ahmed Al-Rashid", time: "09:00", counsellor: "Sara Malik", type: "Meeting", stage: "Initial Consultation", status: "Completed", notes: "Initial meeting done, student interested in UK universities" },
  { id: "TF-7002", leadName: "Nadia Farouk", time: "10:30", counsellor: "Hassan Ibrahim", type: "Call", stage: "Initial Consultation", status: "Completed", notes: "Follow-up call completed, awaiting documents" },
  { id: "TF-7003", leadName: "Mariam Saeed", time: "11:00", counsellor: "Ali Khan", type: "Call", stage: "Application Submitted", status: "Pending", notes: "" },
  { id: "TF-7004", leadName: "Rami Saleh", time: "14:00", counsellor: "Hassan Ibrahim", type: "Meeting", stage: "Offer Received", status: "Pending", notes: "" },
  { id: "TF-7005", leadName: "Khalid Mansour", time: "15:30", counsellor: "Ali Khan", type: "Video Call", stage: "Visa Processing", status: "Pending", notes: "" },
  { id: "TF-7006", leadName: "Sara Al-Farsi", time: "16:00", counsellor: "Sara Malik", type: "Call", stage: "Enrolled", status: "Missed", notes: "Student did not answer" },
];

const typeColorMap: Record<string, string> = { Call: "blue", Meeting: "purple", "Video Call": "green", Email: "gold" };
const statusColorMap: Record<string, string> = { Pending: "gold", Completed: "green", Missed: "red" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueCounsellors = [...new Set(mockTodayFollowUps.map((f) => f.counsellor))];

export default function TodaysFollowUpPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockTodayFollowUps.filter((fu) => {
      const matchesSearch = !searchTerm ||
        fu.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        fu.counsellor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCounsellor = !counsellorFilter || fu.counsellor === counsellorFilter;
      const matchesStatus = !statusFilter || fu.status === statusFilter;
      return matchesSearch && matchesCounsellor && matchesStatus;
    });
  }, [searchTerm, counsellorFilter, statusFilter]);

  const total = mockTodayFollowUps.length;
  const completed = mockTodayFollowUps.filter((f) => f.status === "Completed").length;
  const pending = mockTodayFollowUps.filter((f) => f.status === "Pending").length;
  const missed = mockTodayFollowUps.filter((f) => f.status === "Missed").length;

  const statCards = [
    { label: "Today's Follow-ups", value: String(total), change: "0", up: true, icon: CalendarCheck, color: "bg-blue-50 text-blue-600" },
    { label: "Completed", value: String(completed), change: "0", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Pending", value: String(pending), change: "0", up: false, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Missed", value: String(missed), change: "0", up: false, icon: AlertCircle, color: "bg-red-50 text-red-600" },
  ];

  const columns = [
    { title: "Lead", dataIndex: "leadName", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Time", dataIndex: "time", width: 80, render: (v: string) => <span className="text-sm font-semibold text-gray-900 font-mono">{v}</span> },
    { title: "Counsellor", dataIndex: "counsellor", width: 150, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Type", dataIndex: "type", width: 110, render: (v: string) => <Tag color={typeColorMap[v]}>{v}</Tag> },
    { title: "Stage", dataIndex: "stage", width: 170, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 110, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Notes", dataIndex: "notes", width: 250, responsive: ["lg" as const], ellipsis: true, render: (v: string) => v ? <span className="text-sm text-gray-500">{v}</span> : <span className="text-xs text-gray-300">—</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Today&apos;s Follow-ups</h1>
        <p className="text-sm text-gray-500 mt-1">{dayjs().format("dddd, MMMM D, YYYY")} — Daily follow-up schedule</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Today's Schedule" description={`${filteredData.length} follow-ups today`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by lead, counsellor..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-44" allowClear options={uniqueCounsellors.map((c) => ({ value: c, label: c }))} />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-36" allowClear options={[
              { value: "Pending", label: "Pending" }, { value: "Completed", label: "Completed" }, { value: "Missed", label: "Missed" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setCounsellorFilter(""); setStatusFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={false} />
        </CardPadding>
      </Card>
    </div>
  );
}
