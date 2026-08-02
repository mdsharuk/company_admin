"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined, CalendarOutlined, UserOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, TrendingUp, Clock, CheckCircle, Calendar } from "lucide-react";
import dayjs from "dayjs";

type CounsellingLead = {
  id: string;
  leadName: string;
  assignedCounsellor: string;
  stage: "Initial Consultation" | "Document Review" | "Application Submitted" | "Offer Received" | "Visa Processing" | "Enrolled";
  lastContact: string;
  nextFollowUp: string;
  source: string;
  country: string;
};

const mockCounsellingLeads: CounsellingLead[] = [
  { id: "CL-5001", leadName: "Mariam Saeed", assignedCounsellor: "Ali Khan", stage: "Application Submitted", lastContact: "2026-08-01T14:30:00", nextFollowUp: "2026-08-03T10:00:00", source: "Website", country: "Canada" },
  { id: "CL-5002", leadName: "Ahmed Al-Rashid", assignedCounsellor: "Sara Malik", stage: "Initial Consultation", lastContact: "2026-07-30T11:00:00", nextFollowUp: "2026-08-02T15:00:00", source: "Facebook", country: "UK" },
  { id: "CL-5003", leadName: "Fatima Hassan", assignedCounsellor: "Ali Khan", stage: "Document Review", lastContact: "2026-08-01T09:15:00", nextFollowUp: "2026-08-04T11:00:00", source: "Referral", country: "Australia" },
  { id: "CL-5004", leadName: "Omar Khalil", assignedCounsellor: "Hassan Ibrahim", stage: "Offer Received", lastContact: "2026-07-29T16:00:00", nextFollowUp: "2026-08-05T14:00:00", source: "Google Ads", country: "USA" },
  { id: "CL-5005", leadName: "Yasmin Nasser", assignedCounsellor: "Sara Malik", stage: "Enrolled", lastContact: "2026-08-02T08:00:00", nextFollowUp: "", source: "Instagram", country: "Canada" },
  { id: "CL-5006", leadName: "Khalid Mansour", assignedCounsellor: "Ali Khan", stage: "Visa Processing", lastContact: "2026-08-01T10:30:00", nextFollowUp: "2026-08-03T09:00:00", source: "Walk-in", country: "UK" },
  { id: "CL-5007", leadName: "Nadia Farouk", assignedCounsellor: "Hassan Ibrahim", stage: "Initial Consultation", lastContact: "2026-08-02T07:45:00", nextFollowUp: "2026-08-03T14:00:00", source: "Website", country: "Australia" },
  { id: "CL-5008", leadName: "Tariq Osman", assignedCounsellor: "Sara Malik", stage: "Application Submitted", lastContact: "2026-07-28T13:00:00", nextFollowUp: "2026-08-06T10:00:00", source: "Agent", country: "New Zealand" },
  { id: "CL-5009", leadName: "Lina Adel", assignedCounsellor: "Ali Khan", stage: "Document Review", lastContact: "2026-08-01T15:20:00", nextFollowUp: "2026-08-04T16:00:00", source: "Facebook", country: "Canada" },
  { id: "CL-5010", leadName: "Rami Saleh", assignedCounsellor: "Hassan Ibrahim", stage: "Offer Received", lastContact: "2026-07-31T11:45:00", nextFollowUp: "2026-08-03T11:00:00", source: "Referral", country: "Germany" },
];

const stageColorMap: Record<string, string> = {
  "Initial Consultation": "blue", "Document Review": "gold", "Application Submitted": "purple",
  "Offer Received": "geekblue", "Visa Processing": "orange", "Enrolled": "green",
};

const uniqueCounsellors = [...new Set(mockCounsellingLeads.map((l) => l.assignedCounsellor))];
const uniqueStages = [...new Set(mockCounsellingLeads.map((l) => l.stage))];

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function BranchCounsellingLeadsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [stageFilter, setStageFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockCounsellingLeads.filter((lead) => {
      const matchesSearch = !searchTerm ||
        lead.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCounsellor = !counsellorFilter || lead.assignedCounsellor === counsellorFilter;
      const matchesStage = !stageFilter || lead.stage === stageFilter;
      return matchesSearch && matchesCounsellor && matchesStage;
    });
  }, [searchTerm, counsellorFilter, stageFilter]);

  const totalLeads = mockCounsellingLeads.length;
  const enrolled = mockCounsellingLeads.filter((l) => l.stage === "Enrolled").length;
  const visaProcessing = mockCounsellingLeads.filter((l) => l.stage === "Visa Processing").length;
  const todayFollowUps = mockCounsellingLeads.filter((l) => l.nextFollowUp && dayjs(l.nextFollowUp).isSame(dayjs(), "day")).length;

  const statCards = [
    { label: "Branch Counselling Leads", value: String(totalLeads), change: "+8", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Enrolled", value: String(enrolled), change: "+2", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Visa Processing", value: String(visaProcessing), change: "+1", up: true, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Today's Follow-ups", value: String(todayFollowUps), change: "0", up: false, icon: Calendar, color: "bg-violet-50 text-violet-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Lead Name", dataIndex: "leadName", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Assigned Counsellor", dataIndex: "assignedCounsellor", width: 160, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Stage", dataIndex: "stage", width: 170, render: (v: string) => <Tag color={stageColorMap[v]}>{v}</Tag> },
    { title: "Source", dataIndex: "source", width: 110, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Country", dataIndex: "country", width: 110, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Last Contact", dataIndex: "lastContact", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, h:mm A")}</span> },
    { title: "Next Follow-up", dataIndex: "nextFollowUp", width: 150, render: (v: string) => v ? <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, h:mm A")}</span> : <span className="text-xs text-gray-400 italic">Completed</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Counselling Leads</h1>
        <p className="text-sm text-gray-500 mt-1">All counselling leads across the branch with stage tracking</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Counselling Leads" description={`${filteredData.length} leads tracked`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, ID..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-44" allowClear options={uniqueCounsellors.map((c) => ({ value: c, label: c }))} />
            <Select placeholder="Stage" value={stageFilter || undefined} onChange={(v) => setStageFilter(v || "")} className="w-48" allowClear options={uniqueStages.map((s) => ({ value: s, label: s }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setCounsellorFilter(""); setStageFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1200 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
