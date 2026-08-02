"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, EyeOutlined, CheckOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, Target, CheckCircle, ListTodo } from "lucide-react";
import dayjs from "dayjs";

type TeamTask = {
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
};

const mockTeamTasks: TeamTask[] = [
  { id: "TK-3001", title: "Follow up with Mariam Saeed", description: "Check application status for University of Toronto", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "High", status: "Pending", dueDate: "2026-08-03", createdAt: "2026-07-28", category: "Follow-up" },
  { id: "TK-3002", title: "Collect documents from Ahmed Al-Rashid", description: "Gather passport copies and transcripts for UK application", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "High", status: "In Progress", dueDate: "2026-08-04", createdAt: "2026-07-29", category: "Document" },
  { id: "TK-3003", title: "Call Fatima Hassan regarding IELTS scores", description: "Confirm IELTS results and update student profile", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Medium", status: "Completed", dueDate: "2026-08-01", createdAt: "2026-07-27", category: "Call" },
  { id: "TK-3004", title: "Schedule meeting with Omar Khalil", description: "Discuss offer letter from University of Melbourne", assignedTo: "Hassan Ibrahim", assignedBy: "Sara Malik", priority: "Medium", status: "Pending", dueDate: "2026-08-05", createdAt: "2026-07-30", category: "Meeting" },
  { id: "TK-3005", title: "Update visa file for Khalid Mansour", description: "Add financial documents to the visa application file", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "High", status: "Overdue", dueDate: "2026-07-30", createdAt: "2026-07-25", category: "Document" },
  { id: "TK-3006", title: "Follow up with Nadia Farouk", description: "Check nursing program admission status in Australia", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "Low", status: "Pending", dueDate: "2026-08-07", createdAt: "2026-08-01", category: "Follow-up" },
  { id: "TK-3007", title: "Call Tariq Osman about offer letter", description: "University of Auckland offer received, confirm acceptance", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "Medium", status: "In Progress", dueDate: "2026-08-03", createdAt: "2026-07-30", category: "Call" },
  { id: "TK-3008", title: "Send application reminder to Lina Adel", description: "Remind student to submit pending bank statements", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Low", status: "Overdue", dueDate: "2026-07-29", createdAt: "2026-07-26", category: "Follow-up" },
  { id: "TK-3009", title: "Review visa application for Rami Saleh", description: "Verify all documents before embassy submission", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "High", status: "Pending", dueDate: "2026-08-06", createdAt: "2026-08-01", category: "Other" },
  { id: "TK-3010", title: "Schedule follow-up with Yasmin Nasser", description: "Post-enrolment check-in and orientation planning", assignedTo: "Sara Malik", assignedBy: "Branch Manager", priority: "Low", status: "Completed", dueDate: "2026-08-02", createdAt: "2026-07-31", category: "Meeting" },
];

const teamMembers = [...new Set(mockTeamTasks.map((t) => t.assignedTo))];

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

export default function TeamTasksPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [priorityFilter, setPriorityFilter] = useState<string>("");
  const [memberFilter, setMemberFilter] = useState<string>("");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TeamTask | null>(null);

  const filteredData = useMemo(() => {
    return mockTeamTasks.filter((task) => {
      const matchesSearch = !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || task.status === statusFilter;
      const matchesPriority = !priorityFilter || task.priority === priorityFilter;
      const matchesMember = !memberFilter || task.assignedTo === memberFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesMember;
    });
  }, [searchTerm, statusFilter, priorityFilter, memberFilter]);

  const totalMembers = teamMembers.length;
  const activeTasks = mockTeamTasks.filter((t) => t.status === "Pending" || t.status === "In Progress").length;
  const completedTasks = mockTeamTasks.filter((t) => t.status === "Completed").length;
  const completionRate = mockTeamTasks.length > 0 ? Math.round((completedTasks / mockTeamTasks.length) * 100) : 0;
  const avgTasksPerMember = totalMembers > 0 ? (mockTeamTasks.length / totalMembers).toFixed(1) : "0";

  const statCards = [
    { label: "Team Members", value: String(totalMembers), icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Active Tasks", value: String(activeTasks), icon: Target, color: "bg-amber-50 text-amber-600" },
    { label: "Completion Rate", value: `${completionRate}%`, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Avg Tasks/Member", value: avgTasksPerMember, icon: ListTodo, color: "bg-violet-50 text-violet-600" },
  ];

  const columns = [
    {
      title: "Team Member", dataIndex: "assignedTo", width: 220, render: (name: string) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
          <span className="text-sm font-medium text-gray-900">{name}</span>
        </div>
      ),
    },
    { title: "Task", dataIndex: "title", width: 260, render: (v: string) => <span className="text-sm text-gray-700">{v}</span> },
    { title: "Priority", dataIndex: "priority", width: 100, render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag> },
    { title: "Status", dataIndex: "status", width: 120, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Category", dataIndex: "category", width: 110, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Due Date", dataIndex: "dueDate", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Actions", width: 80, render: (_: unknown, record: TeamTask) => (
        <Button size="small" icon={<EyeOutlined />} style={{ transition: "none" }} onClick={() => { setSelectedTask(record); setViewModalOpen(true); }}>View</Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Team Tasks</h1>
        <p className="text-sm text-gray-500 mt-1">Tasks assigned to team members</p>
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
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={[
              { value: "Pending", label: "Pending" }, { value: "In Progress", label: "In Progress" }, { value: "Completed", label: "Completed" }, { value: "Overdue", label: "Overdue" },
            ]} />
            <Select placeholder="Priority" value={priorityFilter || undefined} onChange={(v) => setPriorityFilter(v || "")} className="w-36" allowClear options={[
              { value: "High", label: "High" }, { value: "Medium", label: "Medium" }, { value: "Low", label: "Low" },
            ]} />
            <Select placeholder="Team Member" value={memberFilter || undefined} onChange={(v) => setMemberFilter(v || "")} className="w-44" allowClear options={teamMembers.map((m) => ({ value: m, label: m }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); setPriorityFilter(""); setMemberFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Task Details" open={viewModalOpen} onCancel={() => setViewModalOpen(false)} footer={null} width={560}>
        {selectedTask && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ backgroundColor: getAvatarColor(selectedTask.assignedTo) }}>{getInitials(selectedTask.assignedTo)}</div>
              <div>
                <p className="text-sm font-medium text-gray-900">{selectedTask.assignedTo}</p>
                <p className="text-xs text-gray-400">{selectedTask.id}</p>
              </div>
              <Tag color={statusColorMap[selectedTask.status]} className="ml-auto">{selectedTask.status}</Tag>
            </div>
            <h3 className="text-base font-semibold text-gray-900">{selectedTask.title}</h3>
            <p className="text-sm text-gray-600">{selectedTask.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-400">Priority:</span> <Tag color={priorityColorMap[selectedTask.priority]} className="ml-1">{selectedTask.priority}</Tag></div>
              <div><span className="text-gray-400">Category:</span> <span className="text-gray-700 ml-1">{selectedTask.category}</span></div>
              <div><span className="text-gray-400">Assigned By:</span> <span className="text-gray-700 ml-1">{selectedTask.assignedBy}</span></div>
              <div><span className="text-gray-400">Due Date:</span> <span className="text-gray-700 ml-1">{dayjs(selectedTask.dueDate).format("MMM D, YYYY")}</span></div>
              <div><span className="text-gray-400">Created:</span> <span className="text-gray-700 ml-1">{dayjs(selectedTask.createdAt).format("MMM D, YYYY")}</span></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
