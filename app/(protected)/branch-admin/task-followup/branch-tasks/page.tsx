"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, PlusOutlined, CheckOutlined, EyeOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { ListTodo, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import dayjs from "dayjs";

type BranchTask = {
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

const branchId = "BR-001";

const mockTasks: BranchTask[] = [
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

const branchStaff = [...new Set(mockTasks.map((t) => t.assignedTo))];

const statusColorMap: Record<string, string> = {
  Pending: "gold", "In Progress": "blue", Completed: "green", Overdue: "red",
};
const priorityColorMap: Record<string, string> = {
  High: "red", Medium: "orange", Low: "blue",
};
const categoryColorMap: Record<string, string> = {
  "Follow-up": "purple", Document: "cyan", Call: "blue", Meeting: "green", Other: "default",
};

export default function BranchTasksPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [priorityFilter, setPriorityFilter] = useState<string>("");
  const [assignedToFilter, setAssignedToFilter] = useState<string>("");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<BranchTask | null>(null);
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [taskToComplete, setTaskToComplete] = useState<BranchTask | null>(null);

  const filteredData = useMemo(() => {
    return mockTasks.filter((task) => {
      const matchesSearch = !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || task.status === statusFilter;
      const matchesPriority = !priorityFilter || task.priority === priorityFilter;
      const matchesAssigned = !assignedToFilter || task.assignedTo === assignedToFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesAssigned;
    });
  }, [searchTerm, statusFilter, priorityFilter, assignedToFilter]);

  const totalTasks = mockTasks.length;
  const pendingCount = mockTasks.filter((t) => t.status === "Pending").length;
  const completedCount = mockTasks.filter((t) => t.status === "Completed").length;
  const overdueCount = mockTasks.filter((t) => t.status === "Overdue").length;

  const statCards = [
    { label: "Total Tasks", value: String(totalTasks), icon: ListTodo, color: "bg-blue-50 text-blue-600" },
    { label: "Pending", value: String(pendingCount), icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Completed", value: String(completedCount), icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Overdue", value: String(overdueCount), icon: AlertTriangle, color: "bg-red-50 text-red-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Title", dataIndex: "title", width: 280, render: (v: string) => <span className="text-sm font-medium text-gray-900">{v}</span> },
    { title: "Assigned To", dataIndex: "assignedTo", width: 150, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Priority", dataIndex: "priority", width: 100, render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag> },
    { title: "Status", dataIndex: "status", width: 120, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Category", dataIndex: "category", width: 110, render: (v: string) => <Tag color={categoryColorMap[v]}>{v}</Tag> },
    { title: "Due Date", dataIndex: "dueDate", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Actions", width: 120, render: (_: unknown, record: BranchTask) => (
        <Space size="small">
          <Button size="small" icon={<EyeOutlined />} style={{ transition: "none" }} onClick={() => { setSelectedTask(record); setViewModalOpen(true); }}>View</Button>
          {record.status !== "Completed" && (
            <Button size="small" type="primary" icon={<CheckOutlined />} style={{ transition: "none" }} onClick={() => { setTaskToComplete(record); setCompleteModalOpen(true); }}>Complete</Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Tasks</h1>
        <p className="text-sm text-gray-500 mt-1">All tasks assigned within this branch</p>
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
            <Select placeholder="Assigned To" value={assignedToFilter || undefined} onChange={(v) => setAssignedToFilter(v || "")} className="w-44" allowClear options={branchStaff.map((s) => ({ value: s, label: s }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); setPriorityFilter(""); setAssignedToFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Task Details" open={viewModalOpen} onCancel={() => setViewModalOpen(false)} footer={null} width={560}>
        {selectedTask && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-mono">{selectedTask.id}</span>
              <Tag color={statusColorMap[selectedTask.status]}>{selectedTask.status}</Tag>
              <Tag color={priorityColorMap[selectedTask.priority]}>{selectedTask.priority}</Tag>
            </div>
            <h3 className="text-base font-semibold text-gray-900">{selectedTask.title}</h3>
            <p className="text-sm text-gray-600">{selectedTask.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-400">Assigned To:</span> <span className="text-gray-700 ml-1">{selectedTask.assignedTo}</span></div>
              <div><span className="text-gray-400">Assigned By:</span> <span className="text-gray-700 ml-1">{selectedTask.assignedBy}</span></div>
              <div><span className="text-gray-400">Category:</span> <span className="text-gray-700 ml-1">{selectedTask.category}</span></div>
              <div><span className="text-gray-400">Due Date:</span> <span className="text-gray-700 ml-1">{dayjs(selectedTask.dueDate).format("MMM D, YYYY")}</span></div>
              <div><span className="text-gray-400">Created:</span> <span className="text-gray-700 ml-1">{dayjs(selectedTask.createdAt).format("MMM D, YYYY")}</span></div>
              <div><span className="text-gray-400">Branch:</span> <span className="text-gray-700 ml-1">{branchId}</span></div>
            </div>
          </div>
        )}
      </Modal>

      <Modal title="Complete Task" open={completeModalOpen} onCancel={() => setCompleteModalOpen(false)} onOk={() => setCompleteModalOpen(false)} okText="Mark Complete" okButtonProps={{ icon: <CheckOutlined /> }}>
        {taskToComplete && (
          <p className="text-sm text-gray-600">Are you sure you want to mark <strong>{taskToComplete.title}</strong> as completed?</p>
        )}
      </Modal>
    </div>
  );
}
