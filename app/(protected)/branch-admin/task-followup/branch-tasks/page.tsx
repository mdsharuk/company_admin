"use client";

import { useState, useMemo } from "react";
import {
  Table,
  Tag,
  Input,
  Select,
  Space,
  Button,
  Modal,
  DatePicker,
  message,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  CheckOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  ListTodo,
  Clock,
  CheckCircle,
  AlertTriangle,
  CalendarDays,
} from "lucide-react";
import dayjs from "dayjs";
import {
  branchTasks,
  branchStaff,
  DEMO_TODAY,
} from "@/data/branch-task-followup.data";
import type { BranchTask } from "@/data/branch-task-followup.data";

const statusColorMap: Record<string, string> = {
  Pending: "gold",
  "In Progress": "blue",
  Completed: "green",
  Overdue: "red",
};
const priorityColorMap: Record<string, string> = {
  High: "red",
  Medium: "orange",
  Low: "blue",
};
const relatedToColorMap: Record<string, string> = {
  Lead: "cyan",
  Student: "purple",
  Application: "geekblue",
};

const today = DEMO_TODAY;

export default function BranchTasksPage() {
  const [tasks, setTasks] = useState<BranchTask[]>(branchTasks);
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [priorityFilter, setPriorityFilter] = useState<string>("");
  const [assignedToFilter, setAssignedToFilter] = useState<string>("");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<BranchTask | null>(null);
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [taskToComplete, setTaskToComplete] = useState<BranchTask | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const tabFiltered = useMemo(() => {
    let list = tasks;
    if (activeTab === "today") list = list.filter((t) => t.dueDate === today);
    if (activeTab === "upcoming")
      list = list.filter((t) => t.dueDate > today && t.status !== "Completed");
    if (activeTab === "completed")
      list = list.filter((t) => t.status === "Completed");
    return list;
  }, [tasks, activeTab]);

  const filteredData = useMemo(() => {
    return tabFiltered.filter((task) => {
      const matchesSearch =
        !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.relatedName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || task.status === statusFilter;
      const matchesPriority =
        !priorityFilter || task.priority === priorityFilter;
      const matchesAssigned =
        !assignedToFilter || task.assignedTo === assignedToFilter;
      return (
        matchesSearch && matchesStatus && matchesPriority && matchesAssigned
      );
    });
  }, [tabFiltered, searchTerm, statusFilter, priorityFilter, assignedToFilter]);

  const totalTasks = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === "Pending").length;
  const completedCount = tasks.filter((t) => t.status === "Completed").length;
  const overdueCount = tasks.filter((t) => t.status === "Overdue").length;

  const statCards = [
    {
      label: "Total Tasks",
      value: String(totalTasks),
      icon: ListTodo,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Today's Tasks",
      value: String(tasks.filter((t) => t.dueDate === today).length),
      icon: CalendarDays,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Pending",
      value: String(pendingCount),
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "Completed",
      value: String(completedCount),
      icon: CheckCircle,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Overdue",
      value: String(overdueCount),
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
    },
  ];

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      width: 90,
      render: (id: string) => (
        <span className="text-xs text-gray-500 font-mono">{id}</span>
      ),
    },
    {
      title: "Task",
      dataIndex: "title",
      width: 260,
      render: (v: string, r: BranchTask) => (
        <div>
          <p className="text-sm font-medium text-gray-900 truncate max-w-[220px]">
            {v}
          </p>
          <p className="text-xs text-gray-400 truncate max-w-[220px]">
            {r.description}
          </p>
        </div>
      ),
    },
    {
      title: "Related To",
      dataIndex: "relatedTo",
      width: 200,
      render: (_: unknown, r: BranchTask) => (
        <div className="flex items-center gap-2">
          <span className="block text-sm text-gray-700 truncate max-w-[150px]">
            {r.relatedName}
          </span>
          <div>
            <Tag color={relatedToColorMap[r.relatedTo]} className="text-[10px]">
              {r.relatedTo}
            </Tag>
          </div>
        </div>
      ),
    },
    {
      title: "Assigned To",
      dataIndex: "assignedTo",
      width: 140,
      render: (v: string) => (
        <span className="text-sm text-gray-600 truncate block max-w-[130px]">
          {v}
        </span>
      ),
    },
    {
      title: "Priority",
      dataIndex: "priority",
      width: 100,
      render: (v: string) => <Tag color={priorityColorMap[v]}>{v}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 120,
      render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag>,
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      width: 120,
      render: (v: string) => (
        <span
          className={`text-sm ${v < today ? "text-red-600 font-medium" : "text-gray-600"}`}
        >
          {dayjs(v).format("MMM D, YYYY")}
        </span>
      ),
    },
    {
      title: "Actions",
      width: 140,
      render: (_: unknown, record: BranchTask) => (
        <Space size="small">
          <Button
            size="small"
            icon={<EyeOutlined />}
            style={{ transition: "none" }}
            onClick={() => {
              setSelectedTask(record);
              setViewModalOpen(true);
            }}
          >
            View
          </Button>
          {record.status !== "Completed" && (
            <Button
              size="small"
              type="primary"
              icon={<CheckOutlined />}
              style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}
              onClick={() => {
                setTaskToComplete(record);
                setCompleteModalOpen(true);
              }}
            >
              Complete
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const handleAddTask = (
    values: Omit<
      BranchTask,
      "id" | "createdAt" | "assignedBy" | "status" | "category"
    >,
  ) => {
    const newTask: BranchTask = {
      ...values,
      id: `TK-${String(tasks.length + 3015)}`,
      assignedBy: "Branch Manager",
      status: "Pending",
      category: "Other",
      createdAt: today,
      description: values.description || "No description",
    };
    setTasks((prev) => [newTask, ...prev]);
    setAddModalOpen(false);
    message.success("Task created");
  };

  const quickFormState = {
    title: "",
    relatedTo: "Lead",
    relatedName: "",
    assignedTo: "",
    priority: "Medium" as const,
    dueDate: "",
    description: "",
  };

  const tabs = [
    { key: "all", label: "All Tasks" },
    { key: "today", label: "Today's Tasks" },
    { key: "upcoming", label: "Upcoming Tasks" },
    { key: "completed", label: "Completed Tasks" },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
            Branch Tasks
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            All tasks assigned within this branch
          </p>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          style={{ backgroundColor: "#0B3A5D", color: "#fff", transition: "none" }}
          onClick={() => setAddModalOpen(true)}
        >
          Add Task
        </Button>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setSearchTerm("");
                    setStatusFilter("");
                    setPriorityFilter("");
                    setAssignedToFilter("");
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer capitalize ${activeTab === tab.key ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search tasks..."
              prefix={<SearchOutlined className="text-gray-400" />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Status"
              value={statusFilter || undefined}
              onChange={(v) => setStatusFilter(v || "")}
              className="w-40"
              allowClear
              options={[
                { value: "Pending", label: "Pending" },
                { value: "In Progress", label: "In Progress" },
                { value: "Completed", label: "Completed" },
                { value: "Overdue", label: "Overdue" },
              ]}
            />
            <Select
              placeholder="Priority"
              value={priorityFilter || undefined}
              onChange={(v) => setPriorityFilter(v || "")}
              className="w-36"
              allowClear
              options={[
                { value: "High", label: "High" },
                { value: "Medium", label: "Medium" },
                { value: "Low", label: "Low" },
              ]}
            />
            <Select
              placeholder="Assigned To"
              value={assignedToFilter || undefined}
              onChange={(v) => setAssignedToFilter(v || "")}
              className="w-44"
              allowClear
              options={branchStaff.map((s) => ({ value: s, label: s }))}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("");
                setPriorityFilter("");
                setAssignedToFilter("");
              }}
            >
              Reset
            </Button>
          </div>
          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            scroll={{ x: 1250 }}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total, range) =>
                `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            }}
          />
        </CardPadding>
      </Card>

      <Modal
        title="Task Details"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={null}
        width={560}
      >
        {selectedTask && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-mono">
                {selectedTask.id}
              </span>
              <Tag color={statusColorMap[selectedTask.status]}>
                {selectedTask.status}
              </Tag>
              <Tag color={priorityColorMap[selectedTask.priority]}>
                {selectedTask.priority}
              </Tag>
              <Tag color={relatedToColorMap[selectedTask.relatedTo]}>
                {selectedTask.relatedTo}
              </Tag>
            </div>
            <h3 className="text-base font-semibold text-gray-900">
              {selectedTask.title}
            </h3>
            <p className="text-sm text-gray-600">{selectedTask.description}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-400">Related To:</span>{" "}
                <span className="text-gray-700 ml-1">
                  {selectedTask.relatedName}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Assigned To:</span>{" "}
                <span className="text-gray-700 ml-1">
                  {selectedTask.assignedTo}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Assigned By:</span>{" "}
                <span className="text-gray-700 ml-1">
                  {selectedTask.assignedBy}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Category:</span>{" "}
                <span className="text-gray-700 ml-1">
                  {selectedTask.category}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Due Date:</span>{" "}
                <span
                  className={`text-gray-700 ml-1 ${selectedTask.dueDate < today ? "text-red-600 font-medium" : ""}`}
                >
                  {dayjs(selectedTask.dueDate).format("MMM D, YYYY")}
                </span>
              </div>
              <div>
                <span className="text-gray-400">Created:</span>{" "}
                <span className="text-gray-700 ml-1">
                  {dayjs(selectedTask.createdAt).format("MMM D, YYYY")}
                </span>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        title="Complete Task"
        open={completeModalOpen}
        onCancel={() => setCompleteModalOpen(false)}
        onOk={() => setCompleteModalOpen(false)}
        okText="Mark Complete"
        okButtonProps={{ icon: <CheckOutlined />, style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        {taskToComplete && (
          <p className="text-sm text-gray-600">
            Are you sure you want to mark{" "}
            <strong>{taskToComplete.title}</strong> as completed?
          </p>
        )}
      </Modal>

      <Modal
        title="Add Task"
        open={addModalOpen}
        onCancel={() => setAddModalOpen(false)}
        footer={null}
        width={640}
        destroyOnClose
      >
        <QuickAddTaskForm
          initial={quickFormState}
          staff={branchStaff}
          onCancel={() => setAddModalOpen(false)}
          onSubmit={handleAddTask}
        />
      </Modal>
    </div>
  );
}

function QuickAddTaskForm({
  initial,
  staff,
  onCancel,
  onSubmit,
}: {
  initial: {
    title: string;
    description: string;
    relatedTo: string;
    relatedName: string;
    assignedTo: string;
    priority: string;
    dueDate: string;
  };
  staff: string[];
  onCancel: () => void;
  onSubmit: (
    values: Omit<
      BranchTask,
      "id" | "createdAt" | "assignedBy" | "status" | "category"
    >,
  ) => void;
}) {
  const [title, setTitle] = useState(initial.title);
  const [description, setDescription] = useState(initial.description);
  const [relatedTo, setRelatedTo] = useState(initial.relatedTo);
  const [relatedName, setRelatedName] = useState(initial.relatedName);
  const [assignedTo, setAssignedTo] = useState(initial.assignedTo);
  const [priority, setPriority] = useState(initial.priority);
  const [dueDate, setDueDate] = useState(initial.dueDate);

  const handleSubmit = () => {
    if (!title.trim() || !relatedName.trim() || !assignedTo || !dueDate) {
      message.error("Please fill required fields");
      return;
    }
    onSubmit({
      title,
      description,
      relatedTo: relatedTo as BranchTask["relatedTo"],
      relatedName,
      assignedTo,
      priority: priority as BranchTask["priority"],
      dueDate,
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Title *
          </label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Follow up with student"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Related To *
          </label>
          <Select
            value={relatedTo}
            onChange={(v) => setRelatedTo(v)}
            className="w-full"
            options={[
              { value: "Lead", label: "Lead" },
              { value: "Student", label: "Student" },
              { value: "Application", label: "Application" },
            ]}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Related Name *
          </label>
          <Input
            value={relatedName}
            onChange={(e) => setRelatedName(e.target.value)}
            placeholder="e.g. Mariam Saeed"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Assigned To *
          </label>
          <Select
            value={assignedTo || undefined}
            onChange={(v) => setAssignedTo(v)}
            className="w-full"
            placeholder="Select assignee"
            options={staff.map((s) => ({ value: s, label: s }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <Select
            value={priority}
            onChange={(v) => setPriority(v)}
            className="w-full"
            options={[
              { value: "Low", label: "Low" },
              { value: "Medium", label: "Medium" },
              { value: "High", label: "High" },
            ]}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Due Date *
          </label>
          <DatePicker
            className="w-full"
            value={dueDate ? dayjs(dueDate) : null}
            onChange={(_d, ds) => setDueDate(ds as string)}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <Input.TextArea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Short description (optional)"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          style={{ backgroundColor: "#0B3A5D", color: "#fff", transition: "none" }}
          onClick={handleSubmit}
        >
          Create Task
        </Button>
      </div>
    </div>
  );
}
