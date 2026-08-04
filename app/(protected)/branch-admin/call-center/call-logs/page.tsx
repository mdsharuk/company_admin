"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Modal, DatePicker } from "antd";
import { SearchOutlined, ReloadOutlined, PlusOutlined, PlayCircleOutlined, FileTextOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import dayjs from "dayjs";

type CallLog = {
  id: string;
  leadName: string;
  leadPhone: string;
  agent: string;
  callType: "Incoming" | "Outgoing";
  duration: string;
  durationSec: number;
  outcome: "Connected" | "No Answer" | "Busy" | "Voicemail" | "Callback" | "Wrong Number";
  date: string;
  notes: string;
  recordingUrl?: string;
};

const mockCallLogs: CallLog[] = [
  { id: "CL-2001", leadName: "Mariam Saeed", leadPhone: "+971-50-123-4567", agent: "Ali Khan", callType: "Outgoing", duration: "5m 32s", durationSec: 332, outcome: "Connected", date: "2026-08-02T09:15:00", notes: "Discussed MBA program at University of Toronto. Student is very interested. Sent follow-up email with fee structure.", recordingUrl: "#" },
  { id: "CL-2002", leadName: "Ahmed Al-Rashid", leadPhone: "+971-55-234-5678", agent: "Sara Malik", callType: "Outgoing", duration: "0m 0s", durationSec: 0, outcome: "No Answer", date: "2026-08-01T14:30:00", notes: "Called twice today, no answer. Will try again tomorrow morning." },
  { id: "CL-2003", leadName: "Fatima Hassan", leadPhone: "+971-56-345-6789", agent: "Ali Khan", callType: "Incoming", duration: "3m 15s", durationSec: 195, outcome: "Connected", date: "2026-08-01T11:00:00", notes: "Student called back regarding scholarship application. Guided through the process.", recordingUrl: "#" },
  { id: "CL-2004", leadName: "Omar Khalil", leadPhone: "+971-52-456-7890", agent: "Hassan Ibrahim", callType: "Outgoing", duration: "1m 45s", durationSec: 105, outcome: "Voicemail", date: "2026-07-30T16:45:00", notes: "Left voicemail about upcoming intake deadline." },
  { id: "CL-2005", leadName: "Yasmin Nasser", leadPhone: "+971-50-567-8901", agent: "Sara Malik", callType: "Outgoing", duration: "0m 0s", durationSec: 0, outcome: "Busy", date: "2026-07-31T10:00:00", notes: "Line busy. Scheduled follow-up call for tomorrow." },
  { id: "CL-2006", leadName: "Khalid Mansour", leadPhone: "+971-55-678-9012", agent: "Ali Khan", callType: "Incoming", duration: "7m 20s", durationSec: 440, outcome: "Connected", date: "2026-08-01T10:20:00", notes: "Long discussion about visa requirements for UK. Very engaged. Set up appointment for document review.", recordingUrl: "#" },
  { id: "CL-2007", leadName: "Nadia Farouk", leadPhone: "+971-56-789-0123", agent: "Hassan Ibrahim", callType: "Outgoing", duration: "4m 10s", durationSec: 250, outcome: "Connected", date: "2026-08-02T08:00:00", notes: "Confirmed enrollment documents. Student will visit branch tomorrow.", recordingUrl: "#" },
  { id: "CL-2008", leadName: "Tariq Osman", leadPhone: "+971-52-890-1234", agent: "Sara Malik", callType: "Outgoing", duration: "0m 0s", durationSec: 0, outcome: "Wrong Number", date: "2026-07-29T13:15:00", notes: "Number seems to be incorrect. Needs verification." },
  { id: "CL-2009", leadName: "Lina Adel", leadPhone: "+971-50-901-2345", agent: "Ali Khan", callType: "Incoming", duration: "2m 50s", durationSec: 170, outcome: "Connected", date: "2026-08-02T07:30:00", notes: "Quick call to confirm interview time.", recordingUrl: "#" },
  { id: "CL-2010", leadName: "Rami Saleh", leadPhone: "+971-55-012-3456", agent: "Hassan Ibrahim", callType: "Outgoing", duration: "0m 0s", durationSec: 0, outcome: "No Answer", date: "2026-08-01T17:00:00", notes: "Third attempt this week. Lead may be going cold." },
];

const outcomeColorMap: Record<string, string> = { Connected: "green", "No Answer": "orange", Busy: "volcano", Voicemail: "purple", Callback: "geekblue", "Wrong Number": "red" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueAgents = [...new Set(mockCallLogs.map((l) => l.agent))];
const uniqueOutcomes = [...new Set(mockCallLogs.map((l) => l.outcome))];

export default function CallLogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [agentFilter, setAgentFilter] = useState<string>("");
  const [outcomeFilter, setOutcomeFilter] = useState<string>("");
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [detailsModal, setDetailsModal] = useState<{ open: boolean; log: CallLog | null }>({ open: false, log: null });
  const [addModal, setAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ leadName: "", leadPhone: "", callType: "Outgoing", duration: "", outcome: "Connected", notes: "" });

  const filteredData = useMemo(() => {
    return mockCallLogs.filter((log) => {
      const matchesSearch = !searchTerm ||
        log.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.leadPhone.includes(searchTerm) ||
        log.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAgent = !agentFilter || log.agent === agentFilter;
      const matchesOutcome = !outcomeFilter || log.outcome === outcomeFilter;
      let matchesDate = true;
      if (dateRange && dateRange[0] && dateRange[1]) {
        const logDate = dayjs(log.date);
        matchesDate = logDate.isAfter(dateRange[0].startOf("day")) && logDate.isBefore(dateRange[1].endOf("day"));
      }
      return matchesSearch && matchesAgent && matchesOutcome && matchesDate;
    });
  }, [searchTerm, agentFilter, outcomeFilter, dateRange]);

  const handleAddLog = () => {
    console.log("Adding call log:", addForm);
    setAddModal(false);
    setAddForm({ leadName: "", leadPhone: "", callType: "Outgoing", duration: "", outcome: "Connected", notes: "" });
  };

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Lead", dataIndex: "leadName", width: 190, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Agent", dataIndex: "agent", width: 130, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Call Type", dataIndex: "callType", width: 100, render: (v: string) => <Tag color={v === "Incoming" ? "blue" : "green"}>{v}</Tag> },
    { title: "Duration", dataIndex: "duration", width: 90, render: (v: string) => <span className="text-sm text-gray-600 font-mono">{v}</span> },
    { title: "Outcome", dataIndex: "outcome", width: 120, render: (v: string) => <Tag color={outcomeColorMap[v]}>{v}</Tag> },
    { title: "Date/Time", dataIndex: "date", width: 150, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY h:mm A")}</span> },
    {
      title: "", width: 100, render: (_: unknown, record: CallLog) => (
        <button onClick={() => setDetailsModal({ open: true, log: record })} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
          <FileTextOutlined size={12} /> Details
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Call Logs</h1>
          <p className="text-sm text-gray-500 mt-1">Complete log of all calls made and received</p>
        </div>
        <button onClick={() => setAddModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-colors cursor-pointer" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
          <PlusOutlined size={14} /> Add Call Log
        </button>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Call Logs" description={`${mockCallLogs.length} calls recorded`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by lead, phone, ID..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Agent" value={agentFilter || undefined} onChange={(v) => setAgentFilter(v || "")} className="w-40" allowClear options={uniqueAgents.map((a) => ({ value: a, label: a }))} />
            <Select placeholder="Outcome" value={outcomeFilter || undefined} onChange={(v) => setOutcomeFilter(v || "")} className="w-36" allowClear options={uniqueOutcomes.map((o) => ({ value: o, label: o }))} />
            <DatePicker.RangePicker value={dateRange} onChange={(dates) => setDateRange(dates as [dayjs.Dayjs | null, dayjs.Dayjs | null])} className="w-64" />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setAgentFilter(""); setOutcomeFilter(""); setDateRange(null); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Call Log Details" open={detailsModal.open} onCancel={() => setDetailsModal({ open: false, log: null })} footer={[
        <Button key="close" onClick={() => setDetailsModal({ open: false, log: null })}>Close</Button>,
      ]} width={600}>
        {detailsModal.log && (
          <div className="py-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ backgroundColor: getAvatarColor(detailsModal.log.leadName) }}>
                {getInitials(detailsModal.log.leadName)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{detailsModal.log.leadName}</p>
                <p className="text-xs text-gray-500">{detailsModal.log.leadPhone}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Agent</p>
                <p className="text-sm font-medium text-gray-900">{detailsModal.log.agent}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Call Type</p>
                <Tag color={detailsModal.log.callType === "Incoming" ? "blue" : "green"}>{detailsModal.log.callType}</Tag>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Duration</p>
                <p className="text-sm font-medium text-gray-900 font-mono">{detailsModal.log.duration}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Outcome</p>
                <Tag color={outcomeColorMap[detailsModal.log.outcome]}>{detailsModal.log.outcome}</Tag>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Date/Time</p>
              <p className="text-sm font-medium text-gray-900">{dayjs(detailsModal.log.date).format("MMMM D, YYYY h:mm A")}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Notes</p>
              <p className="text-sm text-gray-700">{detailsModal.log.notes}</p>
            </div>
            {detailsModal.log.recordingUrl && (
              <div className="bg-blue-50 rounded-lg p-3 flex items-center gap-2">
                <PlayCircleOutlined size={18} className="text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Call Recording Available</span>
                <a href={detailsModal.log.recordingUrl} className="text-xs text-blue-600 underline ml-auto cursor-pointer">Play Recording</a>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal title="Add Call Log" open={addModal} onOk={handleAddLog} onCancel={() => setAddModal(false)} okText="Save Log">
        <div className="py-2 space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Lead Name</label>
            <input value={addForm.leadName} onChange={(e) => setAddForm({ ...addForm, leadName: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter lead name" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone</label>
            <input value={addForm.leadPhone} onChange={(e) => setAddForm({ ...addForm, leadPhone: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="+971-5X-XXX-XXXX" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Call Type</label>
              <select value={addForm.callType} onChange={(e) => setAddForm({ ...addForm, callType: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="Incoming">Incoming</option>
                <option value="Outgoing">Outgoing</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Duration</label>
              <input value={addForm.duration} onChange={(e) => setAddForm({ ...addForm, duration: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 5m 30s" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Outcome</label>
            <select value={addForm.outcome} onChange={(e) => setAddForm({ ...addForm, outcome: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="Connected">Connected</option>
              <option value="No Answer">No Answer</option>
              <option value="Busy">Busy</option>
              <option value="Voicemail">Voicemail</option>
              <option value="Callback">Callback Requested</option>
              <option value="Wrong Number">Wrong Number</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
            <textarea value={addForm.notes} onChange={(e) => setAddForm({ ...addForm, notes: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Call notes..." />
          </div>
        </div>
      </Modal>
    </div>
  );
}
