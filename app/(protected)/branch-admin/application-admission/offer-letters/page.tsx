"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Tabs, Upload, message } from "antd";
import { SearchOutlined, ReloadOutlined, UploadOutlined, EyeOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Clock, CheckCircle, FileText } from "lucide-react";
import dayjs from "dayjs";

type OfferLetter = {
  id: string;
  studentName: string;
  university: string;
  course: string;
  offerDate: string;
  offerType: "Pending" | "Conditional" | "Unconditional";
  documentAttached: boolean;
  conditions?: string;
};

const mockOffers: OfferLetter[] = [
  { id: "APP-004", studentName: "Omar Khalil", university: "University of Sydney", course: "BSc Computer Science", offerDate: "2026-07-28T10:00:00", offerType: "Unconditional", documentAttached: true },
  { id: "APP-005", studentName: "Khalid Mansour", university: "University of Leeds", course: "MBA", offerDate: "2026-08-01T14:00:00", offerType: "Conditional", documentAttached: true, conditions: "Must achieve IELTS 7.0 overall" },
  { id: "APP-003", studentName: "Yasmin Nasser", university: "University of Melbourne", course: "MSc Data Science", offerDate: "", offerType: "Pending", documentAttached: false },
  { id: "APP-009", studentName: "Lina Adel", university: "University of British Columbia", course: "MEng", offerDate: "", offerType: "Pending", documentAttached: false },
  { id: "APP-001", studentName: "Mariam Saeed", university: "University of Toronto", course: "MBA", offerDate: "2026-08-02T09:00:00", offerType: "Conditional", documentAttached: false, conditions: "Submit final transcript by August 30" },
  { id: "APP-006", studentName: "Sara Al-Farsi", university: "University of Auckland", course: "MSc Finance", offerDate: "", offerType: "Pending", documentAttached: false },
];

const offerTypeColorMap: Record<string, string> = { Pending: "gold", Conditional: "orange", Unconditional: "green" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function OfferLettersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const pending = mockOffers.filter((o) => o.offerType === "Pending");
  const conditional = mockOffers.filter((o) => o.offerType === "Conditional");
  const unconditional = mockOffers.filter((o) => o.offerType === "Unconditional");

  const getFilteredData = () => {
    let data = mockOffers;
    if (activeTab === "pending") data = pending;
    else if (activeTab === "conditional") data = conditional;
    else if (activeTab === "unconditional") data = unconditional;

    return data.filter((o) => {
      return !searchTerm ||
        o.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.university.toLowerCase().includes(searchTerm.toLowerCase());
    });
  };

  const filteredData = getFilteredData();

  const statCards = [
    { label: "Pending Offers", value: String(pending.length), change: "0", up: false, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Conditional", value: String(conditional.length), change: "+1", up: true, icon: FileText, color: "bg-orange-50 text-orange-600" },
    { label: "Unconditional", value: String(unconditional.length), change: "+1", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Student", dataIndex: "studentName", width: 180, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>
    )},
    { title: "University", dataIndex: "university", width: 200, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Course", dataIndex: "course", width: 150, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Offer Type", dataIndex: "offerType", width: 130, render: (v: string) => <Tag color={offerTypeColorMap[v]}>{v}</Tag> },
    { title: "Offer Date", dataIndex: "offerDate", width: 120, render: (v: string) => v ? <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> : <span className="text-xs text-gray-400">Awaiting</span> },
    { title: "Conditions", dataIndex: "conditions", width: 200, responsive: ["lg" as const], ellipsis: true, render: (v: string | undefined) => v ? <span className="text-xs text-orange-600">{v}</span> : <span className="text-xs text-gray-300">—</span> },
    { title: "Document", dataIndex: "documentAttached", width: 100, render: (v: boolean) => v ? <Tag color="green">Attached</Tag> : <Tag color="default">Missing</Tag> },
    { title: "", width: 80, render: (_: unknown, record: OfferLetter) => (
      <Upload beforeUpload={() => { message.info(`Uploading offer letter for ${record.studentName}`); return false; }} showUploadList={false}>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer" title="Upload Offer Letter">
          <UploadOutlined size={14} className="text-gray-400" />
        </button>
      </Upload>
    )},
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Offer Letters</h1>
        <p className="text-sm text-gray-500 mt-1">Track and manage university offer letters</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
            { key: "all", label: `All (${mockOffers.length})` },
            { key: "pending", label: `Pending (${pending.length})` },
            { key: "conditional", label: `Conditional (${conditional.length})` },
            { key: "unconditional", label: `Unconditional (${unconditional.length})` },
          ]} />

          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by student, university..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Button icon={<ReloadOutlined />} onClick={() => setSearchTerm("")}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
