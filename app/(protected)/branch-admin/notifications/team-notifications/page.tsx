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
} from "antd";
import {
  SearchOutlined,
  CheckOutlined,
  DeleteOutlined,
  BellOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Bell, Users, AlertCircle, MessageSquare } from "lucide-react";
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

interface TeamNotification {
  id: string;
  title: string;
  message: string;
  type: "Info" | "Warning" | "Success" | "Error";
  date: string;
  read: boolean;
  module: "Lead" | "Student" | "Task" | "System";
  teamMember: string;
  actionUrl: string;
}

const mockTeamNotifications: TeamNotification[] = [
  {
    id: "TN-001",
    title: "Lead Assigned to Team",
    message: "New lead 'Rahul Mehta' assigned to counselor Priya Verma.",
    type: "Info",
    date: "2026-08-01T11:00:00",
    read: false,
    module: "Lead",
    teamMember: "Priya Verma",
    actionUrl: "/leads/LEAD-010",
  },
  {
    id: "TN-002",
    title: "Student Admission Pending",
    message: "Admission form for 'Neha Gupta' requires review by admin.",
    type: "Warning",
    date: "2026-08-01T10:15:00",
    read: false,
    module: "Student",
    teamMember: "Ankit Sharma",
    actionUrl: "/students/STU-090",
  },
  {
    id: "TN-003",
    title: "Follow-up Completed",
    message: "Sanjay Patel completed follow-up with lead 'Deepak Joshi'.",
    type: "Success",
    date: "2026-07-31T17:30:00",
    read: true,
    module: "Lead",
    teamMember: "Sanjay Patel",
    actionUrl: "/leads/LEAD-015",
  },
  {
    id: "TN-004",
    title: "Task Deadline Approaching",
    message: "Branch report compilation task due in 2 days.",
    type: "Warning",
    date: "2026-07-31T14:00:00",
    read: false,
    module: "Task",
    teamMember: "Rohit Kumar",
    actionUrl: "/tasks/TASK-201",
  },
  {
    id: "TN-005",
    title: "Fee Payment Received",
    message: "Tk 25,000 payment received from student 'Kavita Singh'.",
    type: "Success",
    date: "2026-07-31T12:00:00",
    read: true,
    module: "Student",
    teamMember: "Priya Verma",
    actionUrl: "/students/STU-055",
  },
  {
    id: "TN-006",
    title: "New Team Member Added",
    message: "Mohan Lal has been added to the branch team.",
    type: "Info",
    date: "2026-07-30T16:00:00",
    read: false,
    module: "System",
    teamMember: "Admin",
    actionUrl: "/team",
  },
  {
    id: "TN-007",
    title: "Student Complaint Received",
    message: "Complaint from student 'Aakash Reddy' regarding batch timing.",
    type: "Error",
    date: "2026-07-30T11:30:00",
    read: false,
    module: "Student",
    teamMember: "Ankit Sharma",
    actionUrl: "/students/STU-068",
  },
  {
    id: "TN-008",
    title: "Campaign Results Updated",
    message: "Marketing campaign 'August Drive' performance report is ready.",
    type: "Info",
    date: "2026-07-29T15:45:00",
    read: true,
    module: "Lead",
    teamMember: "Sanjay Patel",
    actionUrl: "/campaigns/CMP-012",
  },
  {
    id: "TN-009",
    title: "Batch Schedule Conflict",
    message: "Schedule conflict detected for Batch 2026-B on Monday.",
    type: "Warning",
    date: "2026-07-29T10:00:00",
    read: false,
    module: "System",
    teamMember: "Rohit Kumar",
    actionUrl: "/batches/BAT-004",
  },
  {
    id: "TN-010",
    title: "Target Achieved",
    message: "Branch monthly admission target of 50 students achieved.",
    type: "Success",
    date: "2026-07-28T18:00:00",
    read: true,
    module: "System",
    teamMember: "Admin",
    actionUrl: "#",
  },
];

export default function TeamNotificationsPage() {
  const [notifications, setNotifications] =
    useState<TeamNotification[]>(mockTeamNotifications);
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      const matchesSearch =
        n.title.toLowerCase().includes(searchText.toLowerCase()) ||
        n.message.toLowerCase().includes(searchText.toLowerCase()) ||
        n.teamMember.toLowerCase().includes(searchText.toLowerCase());
      const matchesType = !typeFilter || n.type === typeFilter;
      const matchesRead = !showUnreadOnly || !n.read;
      return matchesSearch && matchesType && matchesRead;
    });
  }, [notifications, searchText, typeFilter, showUnreadOnly]);

  const stats = useMemo(() => {
    const unread = notifications.filter((n) => !n.read).length;
    const uniqueMembers = new Set(
      notifications.filter((n) => !n.read).map((n) => n.teamMember)
    ).size;
    const critical = notifications.filter(
      (n) => n.type === "Error" || n.type === "Warning"
    ).length;
    return {
      total: notifications.length,
      unread,
      teamMembersAffected: uniqueMembers,
      critical,
    };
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
      render: (text: string, record: TeamNotification) => (
        <Space direction="vertical" size={2}>
          <span style={{ fontWeight: record.read ? 400 : 600 }}>{text}</span>
          <span style={{ fontSize: 12, color: "#8c8c8c" }}>
            {record.message.length > 55
              ? record.message.substring(0, 55) + "..."
              : record.message}
          </span>
        </Space>
      ),
    },
    {
      title: "Team Member",
      dataIndex: "teamMember",
      key: "teamMember",
      width: 150,
      render: (name: string) => (
        <Space>
          <span style={{ fontWeight: 500 }}>{name}</span>
        </Space>
      ),
    },
    {
      title: "Module",
      dataIndex: "module",
      key: "module",
      width: 100,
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
      render: (_: unknown, record: TeamNotification) => (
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
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Team Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">Notifications for all team members</p>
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
          label="Team Members Affected"
          value={String(stats.teamMembersAffected)}
          icon={Users}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Critical"
          value={String(stats.critical)}
          icon={MessageSquare}
          color="bg-red-50 text-red-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search by title, message, or team member..."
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
