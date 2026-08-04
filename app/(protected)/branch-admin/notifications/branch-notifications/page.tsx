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
  Switch,
  Tabs,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  EyeOutlined,
  BellOutlined,
  CheckOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Bell, CheckCircle, Clock, AlertCircle } from "lucide-react";
import dayjs from "dayjs";

const typeOptions = [
  { label: "All Types", value: "" },
  { label: "Info", value: "Info" },
  { label: "Warning", value: "Warning" },
  { label: "Success", value: "Success" },
  { label: "Error", value: "Error" },
];

const typeColorMap: Record<string, string> = {
  Info: "blue",
  Warning: "orange",
  Success: "green",
  Error: "red",
};

const moduleColorMap: Record<string, string> = {
  Lead: "purple",
  Student: "cyan",
  Task: "geekblue",
  System: "default",
};

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "Info" | "Warning" | "Success" | "Error";
  date: string;
  read: boolean;
  module: "Lead" | "Student" | "Task" | "System";
  actionUrl: string;
}

const mockNotifications: Notification[] = [
  {
    id: "BRN-001",
    title: "New Lead Assigned",
    message: "A new lead 'Rajesh Kumar' has been assigned to your branch.",
    type: "Info",
    date: "2026-08-01T10:30:00",
    read: false,
    module: "Lead",
    actionUrl: "/leads/LEAD-001",
  },
  {
    id: "BRN-002",
    title: "Payment Overdue Alert",
    message: "Student admission payment for 'Priya Sharma' is overdue by 5 days.",
    type: "Warning",
    date: "2026-08-01T09:15:00",
    read: false,
    module: "Student",
    actionUrl: "/students/STU-045",
  },
  {
    id: "BRN-003",
    title: "Task Completed",
    message: "Branch inventory audit has been completed by Ankit Verma.",
    type: "Success",
    date: "2026-07-31T16:45:00",
    read: true,
    module: "Task",
    actionUrl: "/tasks/TASK-112",
  },
  {
    id: "BRN-004",
    title: "System Maintenance Scheduled",
    message: "System will undergo maintenance on Aug 3rd from 2:00 AM to 4:00 AM.",
    type: "Warning",
    date: "2026-07-31T14:20:00",
    read: false,
    module: "System",
    actionUrl: "#",
  },
  {
    id: "BRN-005",
    title: "Student Enrollment Confirmed",
    message: "Amit Patel has been successfully enrolled in Batch 2026-A.",
    type: "Success",
    date: "2026-07-30T11:00:00",
    read: true,
    module: "Student",
    actionUrl: "/students/STU-078",
  },
  {
    id: "BRN-006",
    title: "Lead Follow-up Due",
    message: "Follow-up with lead 'Sneha Gupta' is due tomorrow.",
    type: "Info",
    date: "2026-07-30T09:00:00",
    read: false,
    module: "Lead",
    actionUrl: "/leads/LEAD-023",
  },
  {
    id: "BRN-007",
    title: "Fee Collection Error",
    message: "Error processing fee payment for student 'Vikram Singh'. Please retry.",
    type: "Error",
    date: "2026-07-29T15:30:00",
    read: false,
    module: "Student",
    actionUrl: "/students/STU-032",
  },
  {
    id: "BRN-008",
    title: "New Task Assigned",
    message: "You have been assigned a new task: Update branch notice board.",
    type: "Info",
    date: "2026-07-29T08:45:00",
    read: true,
    module: "Task",
    actionUrl: "/tasks/TASK-115",
  },
];

export default function BranchNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(
    mockNotifications
  );
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      const matchesSearch =
        n.title.toLowerCase().includes(searchText.toLowerCase()) ||
        n.message.toLowerCase().includes(searchText.toLowerCase());
      const matchesType = !typeFilter || n.type === typeFilter;
      const matchesRead = !showUnreadOnly || !n.read;
      return matchesSearch && matchesType && matchesRead;
    });
  }, [notifications, searchText, typeFilter, showUnreadOnly]);

  const stats = useMemo(() => {
    const branchNotifications = notifications;
    const unread = branchNotifications.filter((n) => !n.read).length;
    const thisWeek = branchNotifications.filter((n) =>
      dayjs(n.date).isAfter(dayjs().subtract(7, "day"))
    ).length;
    const alerts = branchNotifications.filter(
      (n) => n.type === "Warning" || n.type === "Error"
    ).length;
    return { total: branchNotifications.length, unread, thisWeek, alerts };
  }, [notifications]);

  const handleMarkRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: "Delete Notification",
      content: "Are you sure you want to delete this notification?",
      onOk: () => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      },
    });
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text: string, record: Notification) => (
        <Space direction="vertical" size={2}>
          <span style={{ fontWeight: record.read ? 400 : 600 }}>{text}</span>
          <span style={{ fontSize: 12, color: "#8c8c8c" }}>
            {record.message.length > 60
              ? record.message.substring(0, 60) + "..."
              : record.message}
          </span>
        </Space>
      ),
    },
    {
      title: "Module",
      dataIndex: "module",
      key: "module",
      width: 110,
      render: (module: string) => (
        <Tag color={moduleColorMap[module]}>{module}</Tag>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      width: 100,
      render: (type: string) => (
        <Tag color={typeColorMap[type]}>{type}</Tag>
      ),
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      width: 160,
      render: (date: string) => dayjs(date).format("MMM D, YYYY h:mm A"),
    },
    {
      title: "Status",
      dataIndex: "read",
      key: "status",
      width: 100,
      render: (read: boolean) =>
        read ? (
          <Tag icon={<CheckOutlined />} color="success">
            Read
          </Tag>
        ) : (
          <Tag icon={<BellOutlined />} color="processing">
            Unread
          </Tag>
        ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_: unknown, record: Notification) => (
        <Space>
          {!record.read && (
            <Button
              type="link"
              size="small"
              icon={<CheckOutlined />}
              onClick={() => handleMarkRead(record.id)}
            >
              Read
            </Button>
          )}
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">Notifications specific to this branch</p>
        </div>
        <Button
          type="primary"
          icon={<CheckOutlined />}
          style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", transition: "none" }}
          onClick={handleMarkAllRead}
        >
          Mark All as Read
        </Button>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Notifications"
          value={String(stats.total)}
          icon={Bell}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Unread"
          value={String(stats.unread)}
          icon={AlertCircle}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          label="This Week"
          value={String(stats.thisWeek)}
          icon={Clock}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Alerts"
          value={String(stats.alerts)}
          icon={AlertCircle}
          color="bg-red-50 text-red-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search notifications..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Filter by type"
              options={typeOptions}
              value={typeFilter}
              onChange={setTypeFilter}
              className="w-40"
              allowClear
            />
            <Space>
              <span>Unread only</span>
              <Switch
                checked={showUnreadOnly}
                onChange={setShowUnreadOnly}
              />
            </Space>
          </div>

          <Table
            columns={columns}
            dataSource={filteredNotifications}
            rowKey="id"
            scroll={{ x: 1100 }}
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
    </div>
  );
}
