"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Tabs, message } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Clock, AlertTriangle } from "lucide-react";
import dayjs from "dayjs";

type CallbackLead = {
  id: string;
  leadName: string;
  leadPhone: string;
  requestedTime: string;
  assignedAgent: string;
  notes: string;
  priority: "Hot" | "Warm" | "Cold";
};

type NoResponseLead = {
  id: string;
  leadName: string;
  leadPhone: string;
  lastCallDate: string;
  totalAttempts: number;
  lastStatus: string;
  assignedAgent: string;
  daysSinceLastCall: number;
};

const mockCallbacks: CallbackLead[] = [
  { id: "CB-3001", leadName: "Khalid Mansour", leadPhone: "+971-55-678-9012", requestedTime: "2026-08-02T14:00:00", assignedAgent: "Ali Khan", notes: "Requested callback after 2pm regarding visa documents", priority: "Hot" },
  { id: "CB-3002", leadName: "Sara Al-Farsi", leadPhone: "+971-50-345-6789", requestedTime: "2026-08-02T10:30:00", assignedAgent: "Sara Malik", notes: "Wants to discuss scholarship options", priority: "Warm" },
  { id: "CB-3003", leadName: "Mohanad Al-Hassan", leadPhone: "+971-56-456-7890", requestedTime: "2026-08-02T16:00:00", assignedAgent: "Hassan Ibrahim", notes: "Called about MBA admission requirements", priority: "Hot" },
  { id: "CB-3004", leadName: "Nadia Farouk", leadPhone: "+971-56-789-0123", requestedTime: "2026-08-03T09:00:00", assignedAgent: "Ali Khan", notes: "Tomorrow morning — document submission query", priority: "Warm" },
  { id: "CB-3005", leadName: "Yasmin Nasser", leadPhone: "+971-50-567-8901", requestedTime: "2026-08-02T11:00:00", assignedAgent: "Sara Malik", notes: "Callback for fee structure discussion", priority: "Cold" },
];

const mockNoResponse: NoResponseLead[] = [
  { id: "NR-4001", leadName: "Ahmed Al-Rashid", leadPhone: "+971-55-234-5678", lastCallDate: "2026-08-01T14:30:00", totalAttempts: 5, lastStatus: "No Answer", assignedAgent: "Sara Malik", daysSinceLastCall: 1 },
  { id: "NR-4002", leadName: "Tariq Osman", leadPhone: "+971-52-890-1234", lastCallDate: "2026-07-29T13:15:00", totalAttempts: 4, lastStatus: "No Answer", assignedAgent: "Sara Malik", daysSinceLastCall: 4 },
  { id: "NR-4003", leadName: "Rami Saleh", leadPhone: "+971-55-012-3456", lastCallDate: "2026-08-01T17:00:00", totalAttempts: 6, lastStatus: "No Answer", assignedAgent: "Hassan Ibrahim", daysSinceLastCall: 1 },
  { id: "NR-4004", leadName: "Omar Khalil", leadPhone: "+971-52-456-7890", lastCallDate: "2026-07-30T16:45:00", totalAttempts: 3, lastStatus: "Voicemail", assignedAgent: "Hassan Ibrahim", daysSinceLastCall: 3 },
  { id: "NR-4005", leadName: "Leila Abbas", leadPhone: "+971-50-234-5678", lastCallDate: "2026-07-28T11:00:00", totalAttempts: 7, lastStatus: "Busy", assignedAgent: "Ali Khan", daysSinceLastCall: 5 },
];

const priorityColorMap: Record<string, string> = { Hot: "red", Warm: "gold", Cold: "blue" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueAgents = [...new Set([...mockCallbacks.map((c) => c.assignedAgent), ...mockNoResponse.map((n) => n.assignedAgent)])];

export default function CallbackListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [agentFilter, setAgentFilter] = useState<string>("");
  const [activeTab, setActiveTab] = useState("callbacks");
  const [priorityFilter, setPriorityFilter] = useState<string>("");

  const filteredCallbacks = useMemo(() => {
    return mockCallbacks.filter((cb) => {
      const matchesSearch = !searchTerm ||
        cb.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cb.leadPhone.includes(searchTerm);
      const matchesAgent = !agentFilter || cb.assignedAgent === agentFilter;
      const matchesPriority = !priorityFilter || cb.priority === priorityFilter;
      return matchesSearch && matchesAgent && matchesPriority;
    });
  }, [searchTerm, agentFilter, priorityFilter]);

  const filteredNoResponse = useMemo(() => {
    return mockNoResponse.filter((nr) => {
      const matchesSearch = !searchTerm ||
        nr.leadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        nr.leadPhone.includes(searchTerm);
      const matchesAgent = !agentFilter || nr.assignedAgent === agentFilter;
      return matchesSearch && matchesAgent;
    });
  }, [searchTerm, agentFilter]);

  const statCards = [
    { label: "Pending Callbacks", value: String(mockCallbacks.length), change: "+2", up: true, icon: Clock, color: "bg-blue-50 text-blue-600" },
    { label: "No Response Leads", value: String(mockNoResponse.length), change: "+1", up: false, icon: AlertTriangle, color: "bg-amber-50 text-amber-600" },
    { label: "At Risk (3+ days)", value: String(mockNoResponse.filter((n) => n.daysSinceLastCall >= 3).length), change: "0", up: false, icon: AlertTriangle, color: "bg-red-50 text-red-600" },
  ];

  const callbackColumns = [
    { title: "Lead Name", dataIndex: "leadName", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Phone", dataIndex: "leadPhone", width: 155, render: (v: string) => <span className="text-sm text-gray-600 font-mono">{v}</span> },
    { title: "Priority", dataIndex: "priority", width: 100, render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag> },
    { title: "Requested Time", dataIndex: "requestedTime", width: 160, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, h:mm A")}</span> },
    { title: "Assigned Agent", dataIndex: "assignedAgent", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Notes", dataIndex: "notes", width: 250, ellipsis: true, render: (v: string) => <span className="text-sm text-gray-500">{v}</span> },
  ];

  const noResponseColumns = [
    { title: "Lead Name", dataIndex: "leadName", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Phone", dataIndex: "leadPhone", width: 155, render: (v: string) => <span className="text-sm text-gray-600 font-mono">{v}</span> },
    { title: "Total Attempts", dataIndex: "totalAttempts", width: 120, render: (v: number) => <span className="text-sm font-medium text-gray-900">{v}</span> },
    { title: "Last Status", dataIndex: "lastStatus", width: 120, render: (v: string) => <Tag color="orange">{v}</Tag> },
    { title: "Days Since Last Call", dataIndex: "daysSinceLastCall", width: 150, render: (v: number) => (
      <span className={`text-sm font-medium ${v >= 5 ? "text-red-600" : v >= 3 ? "text-amber-600" : "text-gray-600"}`}>{v} days</span>
    )},
    { title: "Last Call", dataIndex: "lastCallDate", width: 130, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D")}</span> },
    { title: "Assigned Agent", dataIndex: "assignedAgent", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Callback & Follow-up List</h1>
        <p className="text-sm text-gray-500 mt-1">Track callbacks and leads at risk of going cold</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
            { key: "callbacks", label: `Callback Requests (${mockCallbacks.length})` },
            { key: "noResponse", label: `No Response Leads (${mockNoResponse.length})` },
          ]} />

          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, phone..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Agent" value={agentFilter || undefined} onChange={(v) => setAgentFilter(v || "")} className="w-40" allowClear options={uniqueAgents.map((a) => ({ value: a, label: a }))} />
            {activeTab === "callbacks" && (
              <Select placeholder="Priority" value={priorityFilter || undefined} onChange={(v) => setPriorityFilter(v || "")} className="w-32" allowClear options={[
                { value: "Hot", label: "Hot" }, { value: "Warm", label: "Warm" }, { value: "Cold", label: "Cold" },
              ]} />
            )}
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setAgentFilter(""); setPriorityFilter(""); }}>Reset</Button>
          </div>

          {activeTab === "callbacks" ? (
            <Table columns={callbackColumns} dataSource={filteredCallbacks} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
          ) : (
            <Table columns={noResponseColumns} dataSource={filteredNoResponse} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
          )}
        </CardPadding>
      </Card>
    </div>
  );
}
