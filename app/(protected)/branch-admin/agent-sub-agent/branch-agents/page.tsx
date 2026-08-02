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
  Progress,
  DatePicker,
  Avatar,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  EyeOutlined,
  PhoneOutlined,
  MailOutlined,
  UserOutlined,
  TeamOutlined,
  BarChartOutlined,
  EditOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  Users,
  UserCheck,
  UserPlus,
  TrendingUp,
  Target,
  BarChart3,
  Phone,
  Mail,
  Award,
} from "lucide-react";
import dayjs from "dayjs";

const branchId = "BR-001";

interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: "Agent" | "Sub-Agent";
  status: "Active" | "Inactive";
  leadsAssigned: number;
  studentsConverted: number;
  conversionRate: number;
  joinDate: string;
  supervisor?: string;
}

const mockAgents: Agent[] = [
  {
    id: "AG-001",
    name: "Rahul Sharma",
    email: "rahul.sharma@edunova.com",
    phone: "+91 98765 43210",
    type: "Agent",
    status: "Active",
    leadsAssigned: 85,
    studentsConverted: 32,
    conversionRate: 37.6,
    joinDate: "2024-01-15",
  },
  {
    id: "AG-002",
    name: "Priya Verma",
    email: "priya.verma@edunova.com",
    phone: "+91 98765 43211",
    type: "Agent",
    status: "Active",
    leadsAssigned: 72,
    studentsConverted: 28,
    conversionRate: 38.9,
    joinDate: "2024-02-20",
  },
  {
    id: "AG-003",
    name: "Amit Singh",
    email: "amit.singh@edunova.com",
    phone: "+91 98765 43212",
    type: "Agent",
    status: "Active",
    leadsAssigned: 60,
    studentsConverted: 18,
    conversionRate: 30.0,
    joinDate: "2024-03-10",
  },
  {
    id: "AG-004",
    name: "Neha Gupta",
    email: "neha.gupta@edunova.com",
    phone: "+91 98765 43213",
    type: "Agent",
    status: "Inactive",
    leadsAssigned: 45,
    studentsConverted: 12,
    conversionRate: 26.7,
    joinDate: "2024-04-05",
  },
  {
    id: "SA-001",
    name: "Vikram Patel",
    email: "vikram.patel@edunova.com",
    phone: "+91 98765 43214",
    type: "Sub-Agent",
    status: "Active",
    leadsAssigned: 35,
    studentsConverted: 14,
    conversionRate: 40.0,
    joinDate: "2024-05-12",
    supervisor: "Rahul Sharma",
  },
  {
    id: "SA-002",
    name: "Ananya Reddy",
    email: "ananya.reddy@edunova.com",
    phone: "+91 98765 43215",
    type: "Sub-Agent",
    status: "Active",
    leadsAssigned: 28,
    studentsConverted: 10,
    conversionRate: 35.7,
    joinDate: "2024-06-18",
    supervisor: "Priya Verma",
  },
  {
    id: "SA-003",
    name: "Karan Mehta",
    email: "karan.mehta@edunova.com",
    phone: "+91 98765 43216",
    type: "Sub-Agent",
    status: "Inactive",
    leadsAssigned: 20,
    studentsConverted: 5,
    conversionRate: 25.0,
    joinDate: "2024-07-22",
    supervisor: "Amit Singh",
  },
  {
    id: "SA-004",
    name: "Deepika Nair",
    email: "deepika.nair@edunova.com",
    phone: "+91 98765 43217",
    type: "Sub-Agent",
    status: "Active",
    leadsAssigned: 40,
    studentsConverted: 16,
    conversionRate: 40.0,
    joinDate: "2024-08-01",
    supervisor: "Rahul Sharma",
  },
];

export default function BranchAgentsPage() {
  const [searchText, setSearchText] = useState("");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const filteredAgents = useMemo(() => {
    return mockAgents.filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(searchText.toLowerCase()) ||
        agent.email.toLowerCase().includes(searchText.toLowerCase()) ||
        agent.id.toLowerCase().includes(searchText.toLowerCase());
      const matchesType = !typeFilter || agent.type === typeFilter;
      const matchesStatus = !statusFilter || agent.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchText, typeFilter, statusFilter]);

  const totalAgents = mockAgents.filter((a) => a.type === "Agent").length;
  const activeAgents = mockAgents.filter((a) => a.status === "Active").length;
  const totalSubAgents = mockAgents.filter((a) => a.type === "Sub-Agent").length;
  const avgConversion =
    mockAgents.reduce((acc, a) => acc + a.conversionRate, 0) /
    mockAgents.length;

  const handleViewAgent = (agent: Agent) => {
    setSelectedAgent(agent);
    setViewModalVisible(true);
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
      ellipsis: true,
      render: (id: string) => <span style={{ fontWeight: 500 }}>{id}</span>,
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      width: 150,
      ellipsis: true,
      render: (name: string) => (
        <Space>
          <Avatar style={{ backgroundColor: "#1677ff" }} icon={<UserOutlined />} />
          {name}
        </Space>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: 180,
      ellipsis: true,
      render: (email: string) => (
        <Space>
          <MailOutlined />
          {email}
        </Space>
      ),
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      width: 130,
      ellipsis: true,
      render: (phone: string) => (
        <Space>
          <PhoneOutlined />
          {phone}
        </Space>
      ),
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      width: 100,
      render: (type: string) => (
        <Tag color={type === "Agent" ? "blue" : "green"}>
          {type === "Agent" ? <UserOutlined /> : <TeamOutlined />} {type}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 90,
      render: (status: string) => (
        <Tag color={status === "Active" ? "success" : "default"}>{status}</Tag>
      ),
    },
    {
      title: "Leads",
      dataIndex: "leadsAssigned",
      key: "leadsAssigned",
      width: 70,
      sorter: (a: Agent, b: Agent) => a.leadsAssigned - b.leadsAssigned,
    },
    {
      title: "Converted",
      dataIndex: "studentsConverted",
      key: "studentsConverted",
      width: 90,
      sorter: (a: Agent, b: Agent) =>
        a.studentsConverted - b.studentsConverted,
    },
    {
      title: "Conv. Rate",
      dataIndex: "conversionRate",
      key: "conversionRate",
      width: 120,
      sorter: (a: Agent, b: Agent) => a.conversionRate - b.conversionRate,
      render: (rate: number) => (
        <Progress
          percent={rate}
          size="small"
          strokeColor={rate >= 35 ? "#52c41a" : rate >= 25 ? "#faad14" : "#ff4d4f"}
        />
      ),
    },
    {
      title: "Supervisor",
      dataIndex: "supervisor",
      key: "supervisor",
      width: 120,
      ellipsis: true,
      render: (supervisor?: string) => supervisor || "-",
    },
    {
      title: "Joined",
      dataIndex: "joinDate",
      key: "joinDate",
      width: 100,
      ellipsis: true,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
      sorter: (a: Agent, b: Agent) =>
        new Date(a.joinDate).getTime() - new Date(b.joinDate).getTime(),
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      fixed: "right" as const,
      render: (_: unknown, record: Agent) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleViewAgent(record)}
          />
          <Button
            type="text"
            icon={<EditOutlined />}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Agents</h1>
          <p className="text-sm text-gray-500 mt-1">All agents and sub-agents in this branch</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Agents"
          value={String(totalAgents)}
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Active"
          value={String(activeAgents)}
          icon={UserCheck}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Total Sub-Agents"
          value={String(totalSubAgents)}
          icon={UserPlus}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Avg Conversion"
          value={`${avgConversion.toFixed(1)}%`}
          icon={TrendingUp}
          color="bg-orange-50 text-orange-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search agents..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Filter by type"
              value={typeFilter}
              onChange={setTypeFilter}
              allowClear
              className="w-40"
              options={[
                { label: "Agent", value: "Agent" },
                { label: "Sub-Agent", value: "Sub-Agent" },
              ]}
            />
            <Select
              placeholder="Filter by status"
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              className="w-40"
              options={[
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
              ]}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setSearchText("");
                setTypeFilter(null);
                setStatusFilter(null);
              }}
            >
              Reset
            </Button>
            <Button type="primary" icon={<PlusOutlined />}>
              Add Agent
            </Button>
          </div>

          <Table
            dataSource={filteredAgents}
            columns={columns}
            rowKey="id"
            scroll={{ x: 1400 }}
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
        title="Agent Details"
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        width={600}
      >
        {selectedAgent && (
          <div>
            <Space style={{ marginBottom: 16 }}>
              <Avatar size={64} style={{ backgroundColor: "#1677ff" }} icon={<UserOutlined />} />
              <div>
                <h2 style={{ margin: 0 }}>{selectedAgent.name}</h2>
                <p style={{ margin: 0, color: "#666" }}>{selectedAgent.id}</p>
              </div>
            </Space>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 24 }}>
              <div>
                <p style={{ color: "#666", margin: "0 0 4px" }}>Email</p>
                <p style={{ margin: 0 }}><MailOutlined /> {selectedAgent.email}</p>
              </div>
              <div>
                <p style={{ color: "#666", margin: "0 0 4px" }}>Phone</p>
                <p style={{ margin: 0 }}><PhoneOutlined /> {selectedAgent.phone}</p>
              </div>
              <div>
                <p style={{ color: "#666", margin: "0 0 4px" }}>Type</p>
                <Tag color={selectedAgent.type === "Agent" ? "blue" : "green"}>
                  {selectedAgent.type}
                </Tag>
              </div>
              <div>
                <p style={{ color: "#666", margin: "0 0 4px" }}>Status</p>
                <Tag color={selectedAgent.status === "Active" ? "success" : "default"}>
                  {selectedAgent.status}
                </Tag>
              </div>
              <div>
                <p style={{ color: "#666", margin: "0 0 4px" }}>Joined</p>
                <p style={{ margin: 0 }}>{dayjs(selectedAgent.joinDate).format("DD MMM YYYY")}</p>
              </div>
              {selectedAgent.supervisor && (
                <div>
                  <p style={{ color: "#666", margin: "0 0 4px" }}>Supervisor</p>
                  <p style={{ margin: 0 }}>{selectedAgent.supervisor}</p>
                </div>
              )}
            </div>

            <div style={{ borderTop: "1px solid #f0f0f0", marginTop: 24, paddingTop: 16 }}>
              <h4>Performance Stats</h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 12 }}>
                <div style={{ textAlign: "center", padding: 12, background: "#fafafa", borderRadius: 8 }}>
                  <p style={{ color: "#666", margin: 0 }}>Leads Assigned</p>
                  <p style={{ fontSize: 24, fontWeight: 600, margin: "4px 0 0" }}>{selectedAgent.leadsAssigned}</p>
                </div>
                <div style={{ textAlign: "center", padding: 12, background: "#fafafa", borderRadius: 8 }}>
                  <p style={{ color: "#666", margin: 0 }}>Converted</p>
                  <p style={{ fontSize: 24, fontWeight: 600, margin: "4px 0 0", color: "#52c41a" }}>
                    {selectedAgent.studentsConverted}
                  </p>
                </div>
                <div style={{ textAlign: "center", padding: 12, background: "#fafafa", borderRadius: 8 }}>
                  <p style={{ color: "#666", margin: 0 }}>Conv. Rate</p>
                  <p style={{ fontSize: 24, fontWeight: 600, margin: "4px 0 0", color: "#1677ff" }}>
                    {selectedAgent.conversionRate}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
