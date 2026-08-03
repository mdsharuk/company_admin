"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, Switch, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, EyeOutlined, CheckOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, Target, CheckCircle, ListTodo, Layers } from "lucide-react";
import dayjs from "dayjs";
import { branchTasks, branchStaff, DEMO_TODAY } from "@/data/branch-task-followup.data";
import type { BranchTask } from "@/data/branch-task-followup.data";

const today = DEMO_TODAY;

const statusColorMap: Record<string, string> = {
  Pending: "gold", "In Progress": "blue", Completed: "green", Overdue: "red",
};
const priorityColorMap: Record<string, string> = {
  High: "red", Medium: "orange", Low: "blue",
};
const relatedToColorMap: Record<string, string> = {
  Lead: "cyan", Student: "purple", Application: "geekblue",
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
  const [groupByMember, setGroupByMember] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<BranchTask | null>(null);
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [taskToComplete, setTaskToComplete] = useState<BranchTask | null>(null);

  const filteredData = useMemo(() => {
    return branchTasks.filter((task) => {
      const matchesSearch = !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.relatedName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || task.status === statusFilter;
      const matchesPriority = !priorityFilter || task.priority === priorityFilter;
      const matchesMember = !memberFilter || task.assignedTo === memberFilter;
      return matchesSearch && matchesStatus && matchesPriority && matchesMember;
    });
  }, [searchTerm, statusFilter, priorityFilter, memberFilter]);

  const grouped = useMemo(() => {
    if (!groupByMember) return [];
    return branchStaff
      .map((member) => ({ member, tasks: filteredData.filter((t) => t.assignedTo === member) }))
      .filter((g) => g.tasks.length > 0);
  }, [groupByMember, filteredData]);

  const totalMembers = branchStaff.length;
  const activeTasks = branchTasks.filter((t) => t.status === "Pending" || t.status === "In Progress").length;
  const completedTasks = branchTasks.filter((t) => t.status === "Completed").length;
  const completionRate = branchTasks.length > 0 ? Math.round((completedTasks / branchTasks.length) * 100) : 0;
  const avgTasksPerMember = totalMembers > 0 ? (branchTasks.length / totalMembers).toFixed(1) : "0";

  const statCards = [
    { label: "Team Members", value: String(totalMembers), icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Active Tasks", value: String(activeTasks), icon: Target, color: "bg-amber-50 text-amber-600" },
    { label: "Completion Rate", value: `${completionRate}%`, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Avg Tasks/Member", value: avgTasksPerMember, icon: ListTodo, color: "bg-violet-50 text-violet-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Task", dataIndex: "title", width: 240, render: (v: string, r: BranchTask) => <div><p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{v}</p><p className="text-xs text-gray-400 truncate max-w-[200px]">{r.description}</p></div> },
    { title: "Related To", dataIndex: "relatedTo", width: 180, render: (_: unknown, r: BranchTask) => <div><span className="block text-sm text-gray-700 truncate max-w-[140px]">{r.relatedName}</span><div><Tag color={relatedToColorMap[r.relatedTo]} className="text-[10px]">{r.relatedTo}</Tag></div></div> },
    {
      title: "Assigned To", dataIndex: "assignedTo", width: 170, render: (name: string) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
          <span className="text-sm text-gray-600">{name}</span>
        </div>
      ),
    },
    { title: "Priority", dataIndex: "priority", width: 100, render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag> },
    { title: "Status", dataIndex: "status", width: 120, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Due Date", dataIndex: "dueDate", width: 120, render: (v: string) => <span className={`text-sm ${v < today ? "text-red-600 font-medium" : "text-gray-600"}`}>{dayjs(v).format("MMM D, YYYY")}</span> },
    {
      title: "Actions", width: 130, render: (_: unknown, record: BranchTask) => (
        <Space size="small">
          <Button size="small" icon={<EyeOutlined />} style={{ transition: "none" }} onClick={() => { setSelectedTask(record); setViewModalOpen(true); }}>View</Button>
          {record.status !== "Completed" && (
            <Button size="small" type="primary" icon={<CheckOutlined />} style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }} onClick={() => { setTaskToComplete(record); setCompleteModalOpen(true); }}>Complete</Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Team Tasks</h1>
        <p className="text-sm text-gray-500 mt-1">Every task assigned to anyone in the branch</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Input placeholder="Search tasks..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={[
              { value: "Pending", label: "Pending" }, { value: "In Progress", label: "In Progress" }, { value: "Completed", label: "Completed" }, { value: "Overdue", label: "Overdue" },
            ]} />
            <Select placeholder="Priority" value={priorityFilter || undefined} onChange={(v) => setPriorityFilter(v || "")} className="w-36" allowClear options={[
              { value: "High", label: "High" }, { value: "Medium", label: "Medium" }, { value: "Low", label: "Low" },
            ]} />
            <Select placeholder="Team Member" value={memberFilter || undefined} onChange={(v) => setMemberFilter(v || "")} className="w-44" allowClear options={branchStaff.map((m) => ({ value: m, label: m }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); setPriorityFilter(""); setMemberFilter(""); }}>Reset</Button>
            <div className="flex items-center gap-2 ml-auto">
              <Layers size={16} className="text-gray-400" />
              <span className="text-xs text-gray-500">Group by staff member</span>
              <Switch size="small" checked={groupByMember} onChange={setGroupByMember} />
            </div>
          </div>

          {groupByMember ? (
            <div className="space-y-4">
              {grouped.map((group) => (
                <div key={group.member} className="rounded-xl border border-gray-200 overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ backgroundColor: getAvatarColor(group.member) }}>{getInitials(group.member)}</div>
                    <span className="text-sm font-semibold text-gray-900">{group.member}</span>
                    <span className="text-xs text-gray-500 ml-auto">{group.tasks.length} task{group.tasks.length !== 1 ? "s" : ""}</span>
                  </div>
                  <Table
                    columns={columns.filter((c) => c.title !== "Assigned To")}
                    dataSource={group.tasks}
                    rowKey="id"
                    scroll={{ x: 1100 }}
                    pagination={false}
                    size="small"
                  />
                </div>
              ))}
              {grouped.length === 0 && (
                <div className="text-center py-8 text-sm text-gray-400">No tasks match the current filters</div>
              )}
            </div>
          ) : (
            <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1250 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
          )}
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
              <div><span className="text-gray-400">Related To:</span> <span className="text-gray-700 ml-1">{selectedTask.relatedName} <Tag color={relatedToColorMap[selectedTask.relatedTo]} className="text-[10px]">{selectedTask.relatedTo}</Tag></span></div>
              <div><span className="text-gray-400">Priority:</span> <Tag color={priorityColorMap[selectedTask.priority]} className="ml-1">{selectedTask.priority}</Tag></div>
              <div><span className="text-gray-400">Category:</span> <span className="text-gray-700 ml-1">{selectedTask.category}</span></div>
              <div><span className="text-gray-400">Assigned By:</span> <span className="text-gray-700 ml-1">{selectedTask.assignedBy}</span></div>
              <div><span className="text-gray-400">Due Date:</span> <span className={`text-gray-700 ml-1 ${selectedTask.dueDate < today ? "text-red-600 font-medium" : ""}`}>{dayjs(selectedTask.dueDate).format("MMM D, YYYY")}</span></div>
              <div><span className="text-gray-400">Created:</span> <span className="text-gray-700 ml-1">{dayjs(selectedTask.createdAt).format("MMM D, YYYY")}</span></div>
            </div>
          </div>
        )}
      </Modal>

      <Modal title="Complete Task" open={completeModalOpen} onCancel={() => setCompleteModalOpen(false)} onOk={() => setCompleteModalOpen(false)} okText="Mark Complete" okButtonProps={{ icon: <CheckOutlined />, style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}>
        {taskToComplete && (
          <p className="text-sm text-gray-600">Are you sure you want to mark <strong>{taskToComplete.title}</strong> as completed?</p>
        )}
      </Modal>
    </div>
  );
}
