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
  Avatar,
  Descriptions,
  Badge,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  PhoneOutlined,
  MailOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, UserCheck, TrendingUp, Target } from "lucide-react";
import dayjs from "dayjs";

const branchId = "BR-001";

interface AgentLead {
  id: string;
  agentName: string;
  leadName: string;
  leadPhone: string;
  assignedDate: string;
  status: "New" | "Contacted" | "Qualified" | "Converted" | "Lost";
  lastActivity: string;
  priority: "High" | "Medium" | "Low";
}

const mockAgentLeads: AgentLead[] = [
  {
    id: "AL-001",
    agentName: "Rahul Sharma",
    leadName: "Arjun Kapoor",
    leadPhone: "+91 98760 00001",
    assignedDate: "2026-01-15",
    status: "Converted",
    lastActivity: "2026-01-28",
    priority: "High",
  },
  {
    id: "AL-002",
    agentName: "Rahul Sharma",
    leadName: "Sneha Joshi",
    leadPhone: "+91 98760 00002",
    assignedDate: "2026-01-18",
    status: "Qualified",
    lastActivity: "2026-02-01",
    priority: "Medium",
  },
  {
    id: "AL-003",
    agentName: "Priya Verma",
    leadName: "Rohan Malhotra",
    leadPhone: "+91 98760 00003",
    assignedDate: "2026-01-20",
    status: "Contacted",
    lastActivity: "2026-01-30",
    priority: "High",
  },
  {
    id: "AL-004",
    agentName: "Priya Verma",
    leadName: "Meera Iyer",
    leadPhone: "+91 98760 00004",
    assignedDate: "2026-01-22",
    status: "New",
    lastActivity: "2026-01-22",
    priority: "Low",
  },
  {
    id: "AL-005",
    agentName: "Amit Singh",
    leadName: "Kabir Das",
    leadPhone: "+91 98760 00005",
    assignedDate: "2026-01-25",
    status: "Lost",
    lastActivity: "2026-02-05",
    priority: "Medium",
  },
  {
    id: "AL-006",
    agentName: "Vikram Patel",
    leadName: "Tara Singh",
    leadPhone: "+91 98760 00006",
    assignedDate: "2026-01-28",
    status: "Converted",
    lastActivity: "2026-02-10",
    priority: "High",
  },
  {
    id: "AL-007",
    agentName: "Vikram Patel",
    leadName: "Aditya Rao",
    leadPhone: "+91 98760 00007",
    assignedDate: "2026-02-01",
    status: "Qualified",
    lastActivity: "2026-02-12",
    priority: "Medium",
  },
  {
    id: "AL-008",
    agentName: "Ananya Reddy",
    leadName: "Nisha Banerjee",
    leadPhone: "+91 98760 00008",
    assignedDate: "2026-02-03",
    status: "Contacted",
    lastActivity: "2026-02-14",
    priority: "Low",
  },
  {
    id: "AL-009",
    agentName: "Deepika Nair",
    leadName: "Vivek Chandra",
    leadPhone: "+91 98760 00009",
    assignedDate: "2026-02-05",
    status: "New",
    lastActivity: "2026-02-05",
    priority: "High",
  },
  {
    id: "AL-010",
    agentName: "Deepika Nair",
    leadName: "Pooja Saxena",
    leadPhone: "+91 98760 00010",
    assignedDate: "2026-02-08",
    status: "Converted",
    lastActivity: "2026-02-18",
    priority: "Medium",
  },
];

const statusColors: Record<string, string> = {
  New: "blue",
  Contacted: "orange",
  Qualified: "purple",
  Converted: "green",
  Lost: "red",
};

const priorityColors: Record<string, string> = {
  High: "red",
  Medium: "orange",
  Low: "default",
};

export default function AgentLeadsPage() {
  const [searchText, setSearchText] = useState("");
  const [agentFilter, setAgentFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<string | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedLead, setSelectedLead] = useState<AgentLead | null>(null);

  const agentNames = useMemo(
    () => [...new Set(mockAgentLeads.map((l) => l.agentName))],
    []
  );

  const filteredLeads = useMemo(() => {
    return mockAgentLeads.filter((lead) => {
      const matchesSearch =
        lead.leadName.toLowerCase().includes(searchText.toLowerCase()) ||
        lead.agentName.toLowerCase().includes(searchText.toLowerCase()) ||
        lead.id.toLowerCase().includes(searchText.toLowerCase());
      const matchesAgent = !agentFilter || lead.agentName === agentFilter;
      const matchesStatus = !statusFilter || lead.status === statusFilter;
      const matchesPriority = !priorityFilter || lead.priority === priorityFilter;
      return matchesSearch && matchesAgent && matchesStatus && matchesPriority;
    });
  }, [searchText, agentFilter, statusFilter, priorityFilter]);

  const totalLeads = mockAgentLeads.length;
  const activeLeads = mockAgentLeads.filter(
    (l) => l.status !== "Converted" && l.status !== "Lost"
  ).length;
  const convertedLeads = mockAgentLeads.filter((l) => l.status === "Converted").length;
  const conversionRate = ((convertedLeads / totalLeads) * 100).toFixed(1);

  const handleViewLead = (lead: AgentLead) => {
    setSelectedLead(lead);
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
      title: "Agent",
      dataIndex: "agentName",
      key: "agentName",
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
      title: "Lead",
      dataIndex: "leadName",
      key: "leadName",
      width: 150,
      ellipsis: true,
      render: (name: string) => (
        <Space>
          <Avatar style={{ backgroundColor: "#87d068" }} icon={<UserOutlined />} />
          {name}
        </Space>
      ),
    },
    {
      title: "Phone",
      dataIndex: "leadPhone",
      key: "leadPhone",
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
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: string) => (
        <Tag color={statusColors[status]}>{status}</Tag>
      ),
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 90,
      render: (priority: string) => (
        <Tag color={priorityColors[priority]}>{priority}</Tag>
      ),
    },
    {
      title: "Assigned",
      dataIndex: "assignedDate",
      key: "assignedDate",
      width: 110,
      ellipsis: true,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
      sorter: (a: AgentLead, b: AgentLead) =>
        new Date(a.assignedDate).getTime() - new Date(b.assignedDate).getTime(),
    },
    {
      title: "Last Activity",
      dataIndex: "lastActivity",
      key: "lastActivity",
      width: 110,
      ellipsis: true,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
      sorter: (a: AgentLead, b: AgentLead) =>
        new Date(a.lastActivity).getTime() - new Date(b.lastActivity).getTime(),
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      fixed: "right" as const,
      render: (_: unknown, record: AgentLead) => (
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => handleViewLead(record)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Agent Leads</h1>
          <p className="text-sm text-gray-500 mt-1">Leads assigned to agents</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Agent Leads"
          value={String(totalLeads)}
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Active"
          value={String(activeLeads)}
          icon={UserCheck}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Converted"
          value={String(convertedLeads)}
          icon={TrendingUp}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Conversion Rate"
          value={`${conversionRate}%`}
          icon={Target}
          color="bg-orange-50 text-orange-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search leads..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Filter by agent"
              value={agentFilter}
              onChange={setAgentFilter}
              allowClear
              className="w-40"
              options={agentNames.map((name) => ({ label: name, value: name }))}
            />
            <Select
              placeholder="Filter by status"
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
              className="w-40"
              options={Object.keys(statusColors).map((s) => ({
                label: s,
                value: s,
              }))}
            />
            <Select
              placeholder="Filter by priority"
              value={priorityFilter}
              onChange={setPriorityFilter}
              allowClear
              className="w-40"
              options={Object.keys(priorityColors).map((p) => ({
                label: p,
                value: p,
              }))}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setSearchText("");
                setAgentFilter(null);
                setStatusFilter(null);
                setPriorityFilter(null);
              }}
            >
              Reset
            </Button>
          </div>

          <Table
            dataSource={filteredLeads}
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
        title="Lead Details"
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        width={600}
      >
        {selectedLead && (
          <div>
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="ID">{selectedLead.id}</Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={statusColors[selectedLead.status]}>
                  {selectedLead.status}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Agent">{selectedLead.agentName}</Descriptions.Item>
              <Descriptions.Item label="Lead">{selectedLead.leadName}</Descriptions.Item>
              <Descriptions.Item label="Phone">{selectedLead.leadPhone}</Descriptions.Item>
              <Descriptions.Item label="Priority">
                <Tag color={priorityColors[selectedLead.priority]}>
                  {selectedLead.priority}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Assigned Date">
                {dayjs(selectedLead.assignedDate).format("DD MMM YYYY")}
              </Descriptions.Item>
              <Descriptions.Item label="Last Activity">
                {dayjs(selectedLead.lastActivity).format("DD MMM YYYY")}
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  );
}
