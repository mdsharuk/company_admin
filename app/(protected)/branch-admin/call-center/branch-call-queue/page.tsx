"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Tabs, Modal, message } from "antd";
import { SearchOutlined, ReloadOutlined, PhoneOutlined, ClockCircleOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, BarChart, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Phone, PhoneIncoming, PhoneMissed, PhoneForwarded, Calendar, Clock } from "lucide-react";
import dayjs from "dayjs";

type QueueLead = {
  id: string;
  name: string;
  phone: string;
  email: string;
  priority: "Hot" | "Warm" | "Cold";
  lastCallStatus: "Connected" | "No Answer" | "Busy" | "Voicemail" | "Pending" | "Callback";
  lastCallDate: string;
  assignedAgent: string;
  scheduledForToday: boolean;
};

const mockQueue: QueueLead[] = [
  { id: "LD-1001", name: "Mariam Saeed", phone: "+971-50-123-4567", email: "mariam@email.com", priority: "Hot", lastCallStatus: "Connected", lastCallDate: "2026-08-02T09:15:00", assignedAgent: "Ali Khan", scheduledForToday: true },
  { id: "LD-1002", name: "Ahmed Al-Rashid", phone: "+971-55-234-5678", email: "ahmed.r@email.com", priority: "Hot", lastCallStatus: "No Answer", lastCallDate: "2026-08-01T14:30:00", assignedAgent: "Sara Malik", scheduledForToday: true },
  { id: "LD-1003", name: "Fatima Hassan", phone: "+971-56-345-6789", email: "fatima.h@email.com", priority: "Warm", lastCallStatus: "Busy", lastCallDate: "2026-08-01T11:00:00", assignedAgent: "Ali Khan", scheduledForToday: true },
  { id: "LD-1004", name: "Omar Khalil", phone: "+971-52-456-7890", email: "omar.k@email.com", priority: "Cold", lastCallStatus: "Voicemail", lastCallDate: "2026-07-30T16:45:00", assignedAgent: "Hassan Ibrahim", scheduledForToday: false },
  { id: "LD-1005", name: "Yasmin Nasser", phone: "+971-50-567-8901", email: "yasmin.n@email.com", priority: "Hot", lastCallStatus: "Pending", lastCallDate: "", assignedAgent: "Sara Malik", scheduledForToday: true },
  { id: "LD-1006", name: "Khalid Mansour", phone: "+971-55-678-9012", email: "khalid.m@email.com", priority: "Warm", lastCallStatus: "Callback", lastCallDate: "2026-08-01T10:20:00", assignedAgent: "Ali Khan", scheduledForToday: false },
  { id: "LD-1007", name: "Nadia Farouk", phone: "+971-56-789-0123", email: "nadia.f@email.com", priority: "Hot", lastCallStatus: "Connected", lastCallDate: "2026-08-02T08:00:00", assignedAgent: "Hassan Ibrahim", scheduledForToday: true },
  { id: "LD-1008", name: "Tariq Osman", phone: "+971-52-890-1234", email: "tariq.o@email.com", priority: "Cold", lastCallStatus: "No Answer", lastCallDate: "2026-07-29T13:15:00", assignedAgent: "Sara Malik", scheduledForToday: false },
  { id: "LD-1009", name: "Lina Adel", phone: "+971-50-901-2345", email: "lina.a@email.com", priority: "Warm", lastCallStatus: "Connected", lastCallDate: "2026-08-02T07:30:00", assignedAgent: "Ali Khan", scheduledForToday: true },
  { id: "LD-1010", name: "Rami Saleh", phone: "+971-55-012-3456", email: "rami.s@email.com", priority: "Hot", lastCallStatus: "No Answer", lastCallDate: "2026-08-01T17:00:00", assignedAgent: "Hassan Ibrahim", scheduledForToday: true },
];

const priorityColorMap: Record<string, string> = { Hot: "red", Warm: "gold", Cold: "blue" };
const callStatusColorMap: Record<string, string> = { Connected: "green", "No Answer": "orange", Busy: "volcano", Voicemail: "purple", Pending: "default", Callback: "geekblue" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueAgents = [...new Set(mockQueue.map((l) => l.assignedAgent))];

export default function BranchCallQueuePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("");
  const [agentFilter, setAgentFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [activeTab, setActiveTab] = useState("queue");
  const [callModal, setCallModal] = useState<{ open: boolean; lead: QueueLead | null; type: "call" | "log" }>({ open: false, lead: null, type: "call" });
  const [logForm, setLogForm] = useState({ duration: "", outcome: "Connected", notes: "" });

  const filteredData = useMemo(() => {
    const source = activeTab === "today" ? mockQueue.filter((l) => l.scheduledForToday) : mockQueue;
    return source.filter((lead) => {
      const matchesSearch = !searchTerm ||
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm) ||
        lead.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = !priorityFilter || lead.priority === priorityFilter;
      const matchesAgent = !agentFilter || lead.assignedAgent === agentFilter;
      const matchesStatus = !statusFilter || lead.lastCallStatus === statusFilter;
      return matchesSearch && matchesPriority && matchesAgent && matchesStatus;
    });
  }, [searchTerm, priorityFilter, agentFilter, statusFilter, activeTab]);

  const totalCalls = mockQueue.length;
  const todayCalls = mockQueue.filter((l) => l.scheduledForToday).length;
  const connected = mockQueue.filter((l) => l.lastCallStatus === "Connected").length;
  const noAnswer = mockQueue.filter((l) => l.lastCallStatus === "No Answer").length;

  const statCards = [
    { label: "Total in Queue", value: String(totalCalls), change: "+5", up: true, icon: Phone, color: "bg-blue-50 text-blue-600" },
    { label: "Today's Calls", value: String(todayCalls), change: "+3", up: true, icon: Calendar, color: "bg-emerald-50 text-emerald-600" },
    { label: "Connected", value: String(connected), change: "+2", up: true, icon: PhoneIncoming, color: "bg-violet-50 text-violet-600" },
    { label: "No Answer", value: String(noAnswer), change: "-1", up: false, icon: PhoneMissed, color: "bg-amber-50 text-amber-600" },
  ];

  const chartData = mockQueue.reduce<Record<string, { connected: number; noAnswer: number; pending: number }>>((acc, l) => {
    if (!acc[l.assignedAgent]) acc[l.assignedAgent] = { connected: 0, noAnswer: 0, pending: 0 };
    if (l.lastCallStatus === "Connected") acc[l.assignedAgent].connected++;
    else if (l.lastCallStatus === "No Answer") acc[l.assignedAgent].noAnswer++;
    else acc[l.assignedAgent].pending++;
    return acc;
  }, {});
  const barData = Object.entries(chartData).map(([agent, stats]) => ({
    label: agent.split(" ")[0],
    values: [stats.connected, stats.noAnswer, stats.pending],
  }));

  const handleCallNow = (lead: QueueLead) => {
    setCallModal({ open: true, lead, type: "call" });
  };

  const handleLogCall = (lead: QueueLead) => {
    setCallModal({ open: true, lead, type: "log" });
    setLogForm({ duration: "", outcome: "Connected", notes: "" });
  };

  const handleCallAction = () => {
    if (callModal.type === "call") {
      message.info(`Initiating call to ${callModal.lead?.name} at ${callModal.lead?.phone}`);
    } else {
      message.success(`Call log saved for ${callModal.lead?.name}`);
    }
    setCallModal({ open: false, lead: null, type: "call" });
  };

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Lead Name", dataIndex: "name", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Phone", dataIndex: "phone", width: 155, render: (phone: string) => <span className="text-sm text-gray-600 font-mono">{phone}</span> },
    { title: "Priority", dataIndex: "priority", width: 100, render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag> },
    { title: "Last Call Status", dataIndex: "lastCallStatus", width: 140, render: (v: string) => <Tag color={callStatusColorMap[v]}>{v}</Tag> },
    { title: "Assigned Agent", dataIndex: "assignedAgent", width: 140, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Last Call", dataIndex: "lastCallDate", width: 130, responsive: ["lg" as const], render: (v: string) => v ? <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, h:mm A")}</span> : <span className="text-xs text-gray-400">—</span> },
    {
      title: "Action", width: 170, render: (_: unknown, record: QueueLead) => (
        <div className="flex items-center gap-2">
          <button onClick={() => handleCallNow(record)} className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-white rounded-md hover:opacity-90 cursor-pointer" style={{ backgroundColor: "#0B3A5D" }}>
            <PhoneOutlined size={11} /> Call Now
          </button>
          <button onClick={() => handleLogCall(record)} className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-600 border border-blue-200 rounded-md hover:bg-blue-50 cursor-pointer">
            <ClockCircleOutlined size={11} /> Log Call
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Call Queue</h1>
        <p className="text-sm text-gray-500 mt-1">Manage and track calls for this branch</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card>
            <CardPadding>
              <CardHeader title="Call Queue" description={`${mockQueue.length} leads in queue`} />
              <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
                { key: "queue", label: `All Calls (${mockQueue.length})` },
                { key: "today", label: `Today's Calls (${todayCalls})` },
              ]} />
              <div className="flex flex-wrap gap-3 mb-4">
                <Input placeholder="Search by name, phone, ID..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
                <Select placeholder="Priority" value={priorityFilter || undefined} onChange={(v) => setPriorityFilter(v || "")} className="w-32" allowClear options={[
                  { value: "Hot", label: "Hot" }, { value: "Warm", label: "Warm" }, { value: "Cold", label: "Cold" },
                ]} />
                <Select placeholder="Agent" value={agentFilter || undefined} onChange={(v) => setAgentFilter(v || "")} className="w-40" allowClear options={uniqueAgents.map((a) => ({ value: a, label: a }))} />
                <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-36" allowClear options={[
                  { value: "Connected", label: "Connected" }, { value: "No Answer", label: "No Answer" }, { value: "Busy", label: "Busy" },
                  { value: "Voicemail", label: "Voicemail" }, { value: "Pending", label: "Pending" }, { value: "Callback", label: "Callback" },
                ]} />
                <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setPriorityFilter(""); setAgentFilter(""); setStatusFilter(""); }}>Reset</Button>
              </div>
              <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
            </CardPadding>
          </Card>
        </div>

        <div>
          <Card>
            <CardPadding>
              <CardHeader title="Today's Calls" description="Leads scheduled for today" />
              <div className="space-y-3">
                {mockQueue.filter((l) => l.scheduledForToday).map((lead) => (
                  <div key={lead.id} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(lead.name) }}>{getInitials(lead.name)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{lead.name}</p>
                      <p className="text-xs text-gray-500">{lead.phone}</p>
                    </div>
                    <Tag color={priorityColorMap[lead.priority]} className="text-xs shrink-0">{lead.priority}</Tag>
                  </div>
                ))}
              </div>
            </CardPadding>
          </Card>

          <Card>
            <CardPadding>
              <CardHeader title="Agent Overview" description="Calls by agent" />
              <BarChart data={barData} colors={["bg-emerald-500", "bg-amber-500", "bg-gray-300"]} labels={["Connected", "No Answer", "Pending"]} height={160} />
            </CardPadding>
          </Card>
        </div>
      </div>

      <Modal
        title={callModal.type === "call" ? "Initiate Call" : "Log Call"}
        open={callModal.open}
        onOk={handleCallAction}
        onCancel={() => setCallModal({ open: false, lead: null, type: "call" })}
        okText={callModal.type === "call" ? "Start Call" : "Save Log"}
      >
        <div className="py-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ backgroundColor: callModal.lead ? getAvatarColor(callModal.lead.name) : "#999" }}>
              {callModal.lead ? getInitials(callModal.lead.name) : ""}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{callModal.lead?.name}</p>
              <p className="text-xs text-gray-500">{callModal.lead?.phone}</p>
            </div>
          </div>
          {callModal.type === "call" ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                <Phone size={28} className="text-white" />
              </div>
              <p className="text-sm text-gray-600">Click Start Call to dial {callModal.lead?.phone}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Duration</label>
                <input value={logForm.duration} onChange={(e) => setLogForm({ ...logForm, duration: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. 5m 30s" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Outcome</label>
                <select value={logForm.outcome} onChange={(e) => setLogForm({ ...logForm, outcome: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="Connected">Connected</option>
                  <option value="No Answer">No Answer</option>
                  <option value="Busy">Busy</option>
                  <option value="Voicemail">Voicemail</option>
                  <option value="Callback">Callback Requested</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
                <textarea value={logForm.notes} onChange={(e) => setLogForm({ ...logForm, notes: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Call notes..." />
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
