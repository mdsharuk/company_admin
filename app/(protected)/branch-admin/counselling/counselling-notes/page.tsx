"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Tabs, Modal, message } from "antd";
import { SearchOutlined, ReloadOutlined, PlusOutlined } from "@ant-design/icons";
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

const branchLeads = [
  { id: "CL-5001", name: "Mariam Saeed", counsellor: "Ali Khan" },
  { id: "CL-5002", name: "Ahmed Al-Rashid", counsellor: "Sara Malik" },
  { id: "CL-5003", name: "Fatima Hassan", counsellor: "Ali Khan" },
  { id: "CL-5004", name: "Omar Khalil", counsellor: "Hassan Ibrahim" },
  { id: "CL-5005", name: "Yasmin Nasser", counsellor: "Sara Malik" },
];

export default function CounsellingNotesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [activeTab, setActiveTab] = useState("sessions");
  const [addModal, setAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ leadId: "", sessionType: "Call", summary: "", actionItems: "", followUpDate: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const selectedLead = branchLeads.find((l) => l.id === addForm.leadId);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!addForm.leadId) e.leadId = "Select a student/lead";
    if (!addForm.summary.trim()) e.summary = "Summary is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      console.log("Saving counselling note:", { ...addForm, leadName: selectedLead?.name });
      setAddModal(false);
      setAddForm({ leadId: "", sessionType: "Call", summary: "", actionItems: "", followUpDate: "" });
      message.success("Counselling note saved successfully");
    }
  };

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Counselling Notes</h1>
          <p className="text-sm text-gray-500 mt-1">Manage counselling sessions and notes</p>
        </div>
        <button onClick={() => setAddModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-colors cursor-pointer" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
          <PlusOutlined size={14} /> Add Counselling Note
        </button>
      </div>

      <Card>
        <CardPadding>
          <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
            { key: "sessions", label: `Session Log (${mockSessions.length})` },
          ]} />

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

      <Modal title="Add Counselling Note" open={addModal} onOk={handleSubmit} onCancel={() => setAddModal(false)} okText="Save Note" width={600}>
        <div className="py-2 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Student/Lead *</label>
            <select value={addForm.leadId} onChange={(e) => setAddForm({ ...addForm, leadId: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.leadId ? "border-red-300" : "border-gray-200"}`}>
              <option value="">Select student/lead</option>
              {branchLeads.map((l) => <option key={l.id} value={l.id}>{l.name} ({l.id})</option>)}
            </select>
            {errors.leadId && <p className="text-xs text-red-500 mt-1">{errors.leadId}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Session Type</label>
              <select value={addForm.sessionType} onChange={(e) => setAddForm({ ...addForm, sessionType: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="Call">Call</option>
                <option value="Meeting">Meeting</option>
                <option value="Video Call">Video Call</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Follow-up Date</label>
              <input type="date" value={addForm.followUpDate} onChange={(e) => setAddForm({ ...addForm, followUpDate: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Session Summary *</label>
            <textarea value={addForm.summary} onChange={(e) => setAddForm({ ...addForm, summary: e.target.value })} rows={4} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${errors.summary ? "border-red-300" : "border-gray-200"}`} placeholder="Describe the counselling session..." />
            {errors.summary && <p className="text-xs text-red-500 mt-1">{errors.summary}</p>}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Action Items</label>
            <textarea value={addForm.actionItems} onChange={(e) => setAddForm({ ...addForm, actionItems: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Follow-up actions..." />
          </div>
        </div>
      </Modal>
    </div>
  );
}
