"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, Modal, DatePicker } from "antd";
import { SearchOutlined, ReloadOutlined, CheckOutlined, EyeOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AlertTriangle, Clock, Timer, Target } from "lucide-react";
import dayjs from "dayjs";

type OverdueTask = {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed" | "Overdue";
  dueDate: string;
  createdAt: string;
  category: "Follow-up" | "Document" | "Call" | "Meeting" | "Other";
  daysOverdue: number;
};

const mockOverdueTasks: OverdueTask[] = [
  { id: "TK-3005", title: "Update visa file for Khalid Mansour", description: "Add financial documents to the visa application file", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "High", status: "Overdue", dueDate: "2026-07-30", createdAt: "2026-07-25", category: "Document", daysOverdue: 3 },
  { id: "TK-3008", title: "Send application reminder to Lina Adel", description: "Remind student to submit pending bank statements", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Low", status: "Overdue", dueDate: "2026-07-29", createdAt: "2026-07-26", category: "Follow-up", daysOverdue: 4 },
  { id: "TK-3011", title: "Follow up with Tariq Osman visa status", description: "Check status of New Zealand student visa application", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "High", status: "Overdue", dueDate: "2026-07-28", createdAt: "2026-07-24", category: "Call", daysOverdue: 5 },
  { id: "TK-3012", title: "Collect medical certificates from Fatima Hassan", description: "Student needs to submit medical reports for Australian visa", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "Medium", status: "Overdue", dueDate: "2026-07-31", createdAt: "2026-07-27", category: "Document", daysOverdue: 2 },
  { id: "TK-3013", title: "Send offer letter follow-up to Nadia Farouk", description: "University of Sydney offer letter pending response", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "Medium", status: "Overdue", dueDate: "2026-07-27", createdAt: "2026-07-23", category: "Follow-up", daysOverdue: 6 },
  { id: "TK-3014", title: "Update financial documents for Rami Saleh", description: "Bank statements expired, need updated copies for embassy", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "High", status: "Overdue", dueDate: "2026-08-01", createdAt: "2026-07-28", category: "Document", daysOverdue: 1 },
  { id: "TK-3015", title: "Schedule counselling session for Ahmed Al-Rashid", description: "Student requested additional consultation on UK universities", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "Low", status: "Overdue", dueDate: "2026-07-30", createdAt: "2026-07-26", category: "Meeting", daysOverdue: 3 },
];

const uniqueStaff = [...new Set(mockOverdueTasks.map((t) => t.assignedTo))];

const statusColorMap: Record<string, string> = {
  Pending: "gold", "In Progress": "blue", Completed: "green", Overdue: "red",
};
const priorityColorMap: Record<string, string> = {
  High: "red", Medium: "orange", Low: "blue",
};

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function OverdueTasksPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("");
  const [assignedToFilter, setAssignedToFilter] = useState<string>("");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<OverdueTask | null>(null);
  const [extendModalOpen, setExtendModalOpen] = useState(false);
  const [taskToExtend, setTaskToExtend] = useState<OverdueTask | null>(null);
  const [newDeadline, setNewDeadline] = useState<string>("");
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [taskToComplete, setTaskToComplete] = useState<OverdueTask | null>(null);

  const filteredData = useMemo(() => {
    return mockOverdueTasks.filter((task) => {
      const matchesSearch = !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = !priorityFilter || task.priority === priorityFilter;
      const matchesAssigned = !assignedToFilter || task.assignedTo === assignedToFilter;
      return matchesSearch && matchesPriority && matchesAssigned;
    });
  }, [searchTerm, priorityFilter, assignedToFilter]);

  const totalOverdue = mockOverdueTasks.length;
  const highPriority = mockOverdueTasks.filter((t) => t.priority === "High").length;
  const mediumPriority = mockOverdueTasks.filter((t) => t.priority === "Medium").length;
  const avgDaysOverdue = totalOverdue > 0 ? (mockOverdueTasks.reduce((sum, t) => sum + t.daysOverdue, 0) / totalOverdue).toFixed(1) : "0";

  const statCards = [
    { label: "Total Overdue", value: String(totalOverdue), icon: AlertTriangle, color: "bg-red-50 text-red-600" },
    { label: "High Priority", value: String(highPriority), icon: Clock, color: "bg-orange-50 text-orange-600" },
    { label: "Medium Priority", value: String(mediumPriority), icon: Timer, color: "bg-amber-50 text-amber-600" },
    { label: "Avg Days Overdue", value: avgDaysOverdue, icon: Target, color: "bg-violet-50 text-violet-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Title", dataIndex: "title", width: 280, render: (v: string) => <span className="text-sm font-medium text-gray-900">{v}</span> },
    {
      title: "Assigned To", dataIndex: "assignedTo", width: 170, render: (name: string) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
          <span className="text-sm text-gray-600">{name}</span>
        </div>
      ),
    },
    { title: "Priority", dataIndex: "priority", width: 100, render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag> },
    { title: "Due Date", dataIndex: "dueDate", width: 120, render: (v: string) => <span className="text-sm text-red-600 font-medium">{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Days Overdue", dataIndex: "daysOverdue", width: 120, render: (v: number) => (
        <span className={`text-sm font-semibold ${v >= 5 ? "text-red-600" : v >= 3 ? "text-orange-500" : "text-amber-500"}`}>
          {v} day{v !== 1 ? "s" : ""}
        </span>
      ),
    },
    { title: "Category", dataIndex: "category", width: 110, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    {
      title: "Actions", width: 170, render: (_: unknown, record: OverdueTask) => (
        <Space size="small">
          <Button size="small" icon={<EyeOutlined />} style={{ transition: "none" }} onClick={() => { setSelectedTask(record); setViewModalOpen(true); }}>View</Button>
          <Button size="small" type="primary" danger icon={<CheckOutlined />} style={{ transition: "none" }} onClick={() => { setTaskToComplete(record); setCompleteModalOpen(true); }}>Complete</Button>
          <Button size="small" style={{ transition: "none" }} onClick={() => { setTaskToExtend(record); setNewDeadline(""); setExtendModalOpen(true); }}>Extend</Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Overdue Tasks</h1>
        <p className="text-sm text-gray-500 mt-1">Tasks past their due date</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>

          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search tasks..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Priority" value={priorityFilter || undefined} onChange={(v) => setPriorityFilter(v || "")} className="w-36" allowClear options={[
              { value: "High", label: "High" }, { value: "Medium", label: "Medium" }, { value: "Low", label: "Low" },
            ]} />
            <Select placeholder="Assigned To" value={assignedToFilter || undefined} onChange={(v) => setAssignedToFilter(v || "")} className="w-44" allowClear options={uniqueStaff.map((s) => ({ value: s, label: s }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setPriorityFilter(""); setAssignedToFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Task Details" open={viewModalOpen} onCancel={() => setViewModalOpen(false)} footer={null} width={560}>
        {selectedTask && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-mono">{selectedTask.id}</span>
              <Tag color={priorityColorMap[selectedTask.priority]}>{selectedTask.priority}</Tag>
              <span className="text-sm font-semibold text-red-600 ml-auto">{selectedTask.daysOverdue} day{selectedTask.daysOverdue !== 1 ? "s" : ""} overdue</span>
            </div>
            <h3 className="text-base font-semibold text-gray-900">{selectedTask.title}</h3>
            <p className="text-sm text-gray-600">{selectedTask.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-400">Assigned To:</span> <span className="text-gray-700 ml-1">{selectedTask.assignedTo}</span></div>
              <div><span className="text-gray-400">Assigned By:</span> <span className="text-gray-700 ml-1">{selectedTask.assignedBy}</span></div>
              <div><span className="text-gray-400">Category:</span> <span className="text-gray-700 ml-1">{selectedTask.category}</span></div>
              <div><span className="text-gray-400">Due Date:</span> <span className="text-red-600 font-medium ml-1">{dayjs(selectedTask.dueDate).format("MMM D, YYYY")}</span></div>
              <div><span className="text-gray-400">Created:</span> <span className="text-gray-700 ml-1">{dayjs(selectedTask.createdAt).format("MMM D, YYYY")}</span></div>
            </div>
          </div>
        )}
      </Modal>

      <Modal title="Mark Task Complete" open={completeModalOpen} onCancel={() => setCompleteModalOpen(false)} onOk={() => setCompleteModalOpen(false)} okText="Confirm Complete" okButtonProps={{ icon: <CheckOutlined /> }}>
        {taskToComplete && (
          <p className="text-sm text-gray-600">Are you sure you want to mark <strong>{taskToComplete.title}</strong> as completed?</p>
        )}
      </Modal>

      <Modal title="Extend Deadline" open={extendModalOpen} onCancel={() => setExtendModalOpen(false)} onOk={() => setExtendModalOpen(false)} okText="Update Deadline">
        {taskToExtend && (
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Task: <strong>{taskToExtend.title}</strong></p>
            <p className="text-sm text-gray-500">Current deadline: <span className="text-red-500 font-medium">{dayjs(taskToExtend.dueDate).format("MMM D, YYYY")}</span></p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Deadline</label>
              <DatePicker className="w-full" onChange={(_date, dateString) => setNewDeadline(dateString as string)} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
