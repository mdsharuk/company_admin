"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import dayjs from "dayjs";

type CounsellingSession = {
  id: string;
  leadName: string;
  counsellor: string;
  sessionDate: string;
  summary: string;
  type: "Call" | "Meeting" | "Video Call";
  duration: string;
};

const mockSessions: CounsellingSession[] = [
  { id: "CS-8001", leadName: "Mariam Saeed", counsellor: "Ali Khan", sessionDate: "2026-08-02T14:30:00", summary: "Reviewed MBA application documents. Student has all required papers. Will submit application to University of Toronto by end of week.", type: "Video Call", duration: "45 min" },
  { id: "CS-8002", leadName: "Ahmed Al-Rashid", counsellor: "Sara Malik", sessionDate: "2026-08-02T11:00:00", summary: "Initial consultation completed. Student interested in UK universities for MSc Computer Science. Discussed tuition fees and living costs.", type: "Meeting", duration: "30 min" },
  { id: "CS-8003", leadName: "Fatima Hassan", counsellor: "Ali Khan", sessionDate: "2026-08-01T16:00:00", summary: "Document review session. Verified passport, transcripts, and English proficiency scores. All documents are in order.", type: "Call", duration: "20 min" },
  { id: "CS-8004", leadName: "Omar Khalil", counsellor: "Hassan Ibrahim", sessionDate: "2026-08-01T10:30:00", summary: "Offer letter received from University of Melbourne. Discussed acceptance deadline and next steps for visa application.", type: "Call", duration: "35 min" },
  { id: "CS-8005", leadName: "Khalid Mansour", counsellor: "Ali Khan", sessionDate: "2026-07-31T15:00:00", summary: "Visa application review. Checked all financial documents and sponsorship letters. Ready to submit to embassy.", type: "Meeting", duration: "50 min" },
  { id: "CS-8006", leadName: "Nadia Farouk", counsellor: "Hassan Ibrahim", sessionDate: "2026-07-31T09:00:00", summary: "First consultation. Student wants to study nursing in Australia. Discussed course options and entry requirements.", type: "Video Call", duration: "40 min" },
  { id: "CS-8007", leadName: "Tariq Osman", counsellor: "Sara Malik", sessionDate: "2026-07-30T14:00:00", summary: "Application submitted to University of Auckland. Student excited about the program. Waiting for offer letter.", type: "Call", duration: "15 min" },
  { id: "CS-8008", leadName: "Lina Adel", counsellor: "Ali Khan", sessionDate: "2026-07-30T11:00:00", summary: "Document collection in progress. Student needs to provide updated bank statements and medical certificates.", type: "Call", duration: "25 min" },
];

const typeColorMap: Record<string, string> = { Call: "blue", Meeting: "purple", "Video Call": "green" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueCounsellors = [...new Set(mockSessions.map((s) => s.counsellor))];

export default function CounsellingSessionListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockSessions.filter((session) => {
      const matchesSearch = !searchTerm ||
        session.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        session.summary.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCounsellor = !counsellorFilter || session.counsellor === counsellorFilter;
      const matchesType = !typeFilter || session.type === typeFilter;
      return matchesSearch && matchesCounsellor && matchesType;
    });
  }, [searchTerm, counsellorFilter, typeFilter]);

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Student/Lead", dataIndex: "leadName", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Counsellor", dataIndex: "counsellor", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Type", dataIndex: "type", width: 110, render: (v: string) => <Tag color={typeColorMap[v]}>{v}</Tag> },
    { title: "Duration", dataIndex: "duration", width: 90, render: (v: string) => <span className="text-sm text-gray-600 font-mono">{v}</span> },
    { title: "Session Date", dataIndex: "sessionDate", width: 150, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY h:mm A")}</span> },
    { title: "Summary", dataIndex: "summary", width: 350, ellipsis: true, render: (v: string) => <span className="text-sm text-gray-500">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Counselling Sessions</h1>
        <p className="text-sm text-gray-500 mt-1">Logged counselling sessions across the branch</p>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Session Log" description={`${mockSessions.length} sessions recorded`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by lead, summary..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-44" allowClear options={uniqueCounsellors.map((c) => ({ value: c, label: c }))} />
            <Select placeholder="Type" value={typeFilter || undefined} onChange={(v) => setTypeFilter(v || "")} className="w-36" allowClear options={[
              { value: "Call", label: "Call" }, { value: "Meeting", label: "Meeting" }, { value: "Video Call", label: "Video Call" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setCounsellorFilter(""); setTypeFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1200 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
