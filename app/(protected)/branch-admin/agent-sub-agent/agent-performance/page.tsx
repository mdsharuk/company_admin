"use client";

import { useState, useMemo } from "react";
import {
  Table,
  Tag,
  Input,
  Select,
  Space,
  Button,
  Avatar,
  Progress,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  UserOutlined,
  CrownOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Award, TrendingUp, DollarSign, Clock } from "lucide-react";

const branchId = "BR-001";

interface AgentPerformance {
  id: string;
  name: string;
  leadsAssigned: number;
  leadsContacted: number;
  conversionRate: number;
  revenue: number;
  studentsEnrolled: number;
  avgResponseTime: string;
  rating: number;
}

const mockAgentPerformance: AgentPerformance[] = [
  {
    id: "AG-001",
    name: "Rahul Sharma",
    leadsAssigned: 85,
    leadsContacted: 78,
    conversionRate: 37.6,
    revenue: 850000,
    studentsEnrolled: 32,
    avgResponseTime: "2.1 hrs",
    rating: 4.8,
  },
  {
    id: "AG-002",
    name: "Priya Verma",
    leadsAssigned: 72,
    leadsContacted: 68,
    conversionRate: 38.9,
    revenue: 780000,
    studentsEnrolled: 28,
    avgResponseTime: "1.8 hrs",
    rating: 4.7,
  },
  {
    id: "AG-003",
    name: "Amit Singh",
    leadsAssigned: 60,
    leadsContacted: 52,
    conversionRate: 30.0,
    revenue: 520000,
    studentsEnrolled: 18,
    avgResponseTime: "3.2 hrs",
    rating: 4.2,
  },
  {
    id: "AG-004",
    name: "Neha Gupta",
    leadsAssigned: 45,
    leadsContacted: 40,
    conversionRate: 26.7,
    revenue: 380000,
    studentsEnrolled: 12,
    avgResponseTime: "4.5 hrs",
    rating: 3.9,
  },
  {
    id: "SA-001",
    name: "Vikram Patel",
    leadsAssigned: 35,
    leadsContacted: 33,
    conversionRate: 40.0,
    revenue: 420000,
    studentsEnrolled: 14,
    avgResponseTime: "1.5 hrs",
    rating: 4.9,
  },
  {
    id: "SA-002",
    name: "Ananya Reddy",
    leadsAssigned: 28,
    leadsContacted: 25,
    conversionRate: 35.7,
    revenue: 310000,
    studentsEnrolled: 10,
    avgResponseTime: "2.8 hrs",
    rating: 4.5,
  },
];

const sortedByConversion = [...mockAgentPerformance].sort(
  (a, b) => b.conversionRate - a.conversionRate
);

const getRatingStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  return "★".repeat(fullStars) + (hasHalf ? "½" : "") + "☆".repeat(5 - fullStars - (hasHalf ? 1 : 0));
};

export default function AgentPerformancePage() {
  const [searchText, setSearchText] = useState("");
  const [sortField, setSortField] = useState<string>("conversionRate");

  const filteredAgents = useMemo(() => {
    const data = [...mockAgentPerformance].filter((agent) =>
      agent.name.toLowerCase().includes(searchText.toLowerCase())
    );

    if (sortField === "conversionRate") {
      data.sort((a, b) => b.conversionRate - a.conversionRate);
    } else if (sortField === "revenue") {
      data.sort((a, b) => b.revenue - a.revenue);
    } else if (sortField === "rating") {
      data.sort((a, b) => b.rating - a.rating);
    }

    return data;
  }, [searchText, sortField]);

  const topAgent = sortedByConversion[0];
  const avgConversion = (
    mockAgentPerformance.reduce((acc, a) => acc + a.conversionRate, 0) /
    mockAgentPerformance.length
  ).toFixed(1);
  const totalRevenue = mockAgentPerformance.reduce(
    (acc, a) => acc + a.revenue,
    0
  );
  const bestResponseTime = mockAgentPerformance.reduce((best, a) => {
    const bestHrs = parseFloat(best.avgResponseTime);
    const currentHrs = parseFloat(a.avgResponseTime);
    return currentHrs < bestHrs ? a : best;
  });

  const columns = [
    {
      title: "Rank",
      key: "rank",
      width: 70,
      render: (_: unknown, __: unknown, index: number) => {
        if (index === 0)
          return (
            <span style={{ color: "#faad14", fontSize: 18 }}>
              <CrownOutlined />
            </span>
          );
        return <span style={{ fontWeight: 500 }}>#{index + 1}</span>;
      },
    },
    {
      title: "Agent",
      dataIndex: "name",
      key: "name",
      width: 160,
      ellipsis: true,
      render: (name: string, record: AgentPerformance) => (
        <Space>
          <Avatar
            style={{
              backgroundColor:
                record.id === topAgent.id ? "#faad14" : "#1677ff",
            }}
            icon={<UserOutlined />}
          />
          <span style={{ fontWeight: record.id === topAgent.id ? 600 : 400 }}>
            {name}
          </span>
        </Space>
      ),
    },
    {
      title: "Leads Assigned",
      dataIndex: "leadsAssigned",
      key: "leadsAssigned",
      width: 110,
      sorter: (a: AgentPerformance, b: AgentPerformance) =>
        a.leadsAssigned - b.leadsAssigned,
    },
    {
      title: "Contacted",
      dataIndex: "leadsContacted",
      key: "leadsContacted",
      width: 100,
      sorter: (a: AgentPerformance, b: AgentPerformance) =>
        a.leadsContacted - b.leadsContacted,
    },
    {
      title: "Conversion (%)",
      dataIndex: "conversionRate",
      key: "conversionRate",
      width: 130,
      sorter: (a: AgentPerformance, b: AgentPerformance) =>
        a.conversionRate - b.conversionRate,
      render: (rate: number) => (
        <Progress
          percent={rate}
          size="small"
          strokeColor={
            rate >= 38
              ? "#52c41a"
              : rate >= 30
                ? "#faad14"
                : "#ff4d4f"
          }
        />
      ),
    },
    {
      title: "Revenue",
      dataIndex: "revenue",
      key: "revenue",
      width: 110,
      sorter: (a: AgentPerformance, b: AgentPerformance) =>
        a.revenue - b.revenue,
      render: (amount: number) => `Tk ${amount.toLocaleString()}`,
    },
    {
      title: "Students",
      dataIndex: "studentsEnrolled",
      key: "studentsEnrolled",
      width: 90,
      sorter: (a: AgentPerformance, b: AgentPerformance) =>
        a.studentsEnrolled - b.studentsEnrolled,
    },
    {
      title: "Avg Response",
      dataIndex: "avgResponseTime",
      key: "avgResponseTime",
      width: 110,
      render: (time: string) => (
        <Space>
          <Clock size={14} />
          {time}
        </Space>
      ),
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      width: 100,
      sorter: (a: AgentPerformance, b: AgentPerformance) =>
        a.rating - b.rating,
      render: (rating: number) => (
        <Space>
          <span style={{ color: "#faad14", letterSpacing: 1 }}>
            {getRatingStars(rating)}
          </span>
          <span style={{ fontSize: 12, color: "#666" }}>{rating}</span>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Agent Performance</h1>
          <p className="text-sm text-gray-500 mt-1">Performance metrics for agents</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Top Agent"
          value={topAgent.name}
          icon={Award}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          label="Avg Conversion"
          value={`${avgConversion}%`}
          icon={TrendingUp}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Total Revenue"
          value={`Tk ${totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Best Response Time"
          value={bestResponseTime.avgResponseTime}
          icon={Clock}
          color="bg-purple-50 text-purple-600"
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
              placeholder="Sort by"
              value={sortField}
              onChange={setSortField}
              className="w-40"
              options={[
                { label: "Conversion Rate", value: "conversionRate" },
                { label: "Revenue", value: "revenue" },
                { label: "Rating", value: "rating" },
              ]}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setSearchText("");
                setSortField("conversionRate");
              }}
            >
              Reset
            </Button>
          </div>

          <Table
            dataSource={filteredAgents}
            columns={columns}
            rowKey="id"
            scroll={{ x: 1400 }}
            rowClassName={(record) =>
              record.id === topAgent.id ? "ant-table-row-highlight" : ""
            }
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total, range) =>
                `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            }}
          />

          <style jsx global>{`
            .ant-table-row-highlight td {
              background-color: #fffbe6 !important;
            }
            .ant-table-row-highlight:hover td {
              background-color: #fff7cc !important;
            }
          `}</style>
        </CardPadding>
      </Card>
    </div>
  );
}
