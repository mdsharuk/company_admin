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
import { Users, UserCheck, TrendingUp, DollarSign } from "lucide-react";
import dayjs from "dayjs";

const branchId = "BR-001";

interface AgentStudent {
  id: string;
  agentName: string;
  studentName: string;
  studentEmail: string;
  country: string;
  university: string;
  course: string;
  status: "Enrolled" | "Completed" | "Withdrawn";
  referralDate: string;
  commission: number;
}

const mockAgentStudents: AgentStudent[] = [
  {
    id: "AS-001",
    agentName: "Rahul Sharma",
    studentName: "Aarav Mehta",
    studentEmail: "aarav.mehta@email.com",
    country: "Canada",
    university: "University of Toronto",
    course: "MSc Computer Science",
    status: "Enrolled",
    referralDate: "2025-09-10",
    commission: 25000,
  },
  {
    id: "AS-002",
    agentName: "Rahul Sharma",
    studentName: "Ishita Sharma",
    studentEmail: "ishita.sharma@email.com",
    country: "UK",
    university: "University of Manchester",
    course: "MBA Finance",
    status: "Completed",
    referralDate: "2025-08-05",
    commission: 30000,
  },
  {
    id: "AS-003",
    agentName: "Priya Verma",
    studentName: "Vihaan Kumar",
    studentEmail: "vihaan.kumar@email.com",
    country: "Australia",
    university: "University of Melbourne",
    course: "BEng Mechanical",
    status: "Enrolled",
    referralDate: "2025-10-12",
    commission: 28000,
  },
  {
    id: "AS-004",
    agentName: "Priya Verma",
    studentName: "Diya Patel",
    studentEmail: "diya.patel@email.com",
    country: "USA",
    university: "Boston University",
    course: "MS Data Science",
    status: "Enrolled",
    referralDate: "2025-11-20",
    commission: 35000,
  },
  {
    id: "AS-005",
    agentName: "Amit Singh",
    studentName: "Reyansh Gupta",
    studentEmail: "reyansh.gupta@email.com",
    country: "Canada",
    university: "University of British Columbia",
    course: "MSc Data Analytics",
    status: "Withdrawn",
    referralDate: "2025-07-18",
    commission: 0,
  },
  {
    id: "AS-006",
    agentName: "Vikram Patel",
    studentName: "Anika Joshi",
    studentEmail: "anika.joshi@email.com",
    country: "Germany",
    university: "TU Munich",
    course: "MS Computer Science",
    status: "Enrolled",
    referralDate: "2025-12-01",
    commission: 32000,
  },
  {
    id: "AS-007",
    agentName: "Ananya Reddy",
    studentName: "Kabir Singh",
    studentEmail: "kabir.singh@email.com",
    country: "UK",
    university: "University of Edinburgh",
    course: "MA Business Management",
    status: "Completed",
    referralDate: "2025-06-22",
    commission: 27000,
  },
  {
    id: "AS-008",
    agentName: "Deepika Nair",
    studentName: "Saanvi Reddy",
    studentEmail: "saanvi.reddy@email.com",
    country: "Australia",
    university: "University of Sydney",
    course: "BSc Nursing",
    status: "Enrolled",
    referralDate: "2026-01-05",
    commission: 22000,
  },
];

const statusColors: Record<string, string> = {
  Enrolled: "blue",
  Completed: "green",
  Withdrawn: "red",
};

const countries = [...new Set(mockAgentStudents.map((s) => s.country))];
const agentNames = [...new Set(mockAgentStudents.map((s) => s.agentName))];

export default function AgentStudentsPage() {
  const [searchText, setSearchText] = useState("");
  const [agentFilter, setAgentFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [countryFilter, setCountryFilter] = useState<string | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<AgentStudent | null>(null);

  const filteredStudents = useMemo(() => {
    return mockAgentStudents.filter((student) => {
      const matchesSearch =
        student.studentName.toLowerCase().includes(searchText.toLowerCase()) ||
        student.agentName.toLowerCase().includes(searchText.toLowerCase()) ||
        student.university.toLowerCase().includes(searchText.toLowerCase());
      const matchesAgent = !agentFilter || student.agentName === agentFilter;
      const matchesStatus = !statusFilter || student.status === statusFilter;
      const matchesCountry = !countryFilter || student.country === countryFilter;
      return matchesSearch && matchesAgent && matchesStatus && matchesCountry;
    });
  }, [searchText, agentFilter, statusFilter, countryFilter]);

  const totalReferrals = mockAgentStudents.length;
  const activeStudents = mockAgentStudents.filter(
    (s) => s.status === "Enrolled"
  ).length;
  const totalCommission = mockAgentStudents.reduce(
    (acc, s) => acc + s.commission,
    0
  );
  const avgCommission = totalCommission / totalReferrals;

  const handleViewStudent = (student: AgentStudent) => {
    setSelectedStudent(student);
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
      width: 140,
      ellipsis: true,
      render: (name: string) => (
        <Space>
          <Avatar style={{ backgroundColor: "#1677ff" }} icon={<UserOutlined />} />
          {name}
        </Space>
      ),
    },
    {
      title: "Student",
      dataIndex: "studentName",
      key: "studentName",
      width: 140,
      ellipsis: true,
      render: (name: string) => (
        <Space>
          <Avatar style={{ backgroundColor: "#87d068" }} icon={<UserOutlined />} />
          {name}
        </Space>
      ),
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      width: 100,
    },
    {
      title: "University",
      dataIndex: "university",
      key: "university",
      width: 180,
      ellipsis: true,
    },
    {
      title: "Course",
      dataIndex: "course",
      key: "course",
      width: 160,
      ellipsis: true,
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
      title: "Referral Date",
      dataIndex: "referralDate",
      key: "referralDate",
      width: 110,
      ellipsis: true,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
      sorter: (a: AgentStudent, b: AgentStudent) =>
        new Date(a.referralDate).getTime() - new Date(b.referralDate).getTime(),
    },
    {
      title: "Commission",
      dataIndex: "commission",
      key: "commission",
      width: 100,
      render: (amount: number) =>
        amount > 0 ? `Tk ${amount.toLocaleString()}` : "-",
      sorter: (a: AgentStudent, b: AgentStudent) => a.commission - b.commission,
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      fixed: "right" as const,
      render: (_: unknown, record: AgentStudent) => (
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => handleViewStudent(record)}
        />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Agent Students</h1>
          <p className="text-sm text-gray-500 mt-1">Students referred by agents</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Referrals"
          value={String(totalReferrals)}
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Active Students"
          value={String(activeStudents)}
          icon={UserCheck}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="Total Commission"
          value={`Tk ${totalCommission.toLocaleString()}`}
          icon={DollarSign}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          label="Avg Commission/Student"
          value={`Tk ${Math.round(avgCommission).toLocaleString()}`}
          icon={TrendingUp}
          color="bg-purple-50 text-purple-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search students..."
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
              placeholder="Filter by country"
              value={countryFilter}
              onChange={setCountryFilter}
              allowClear
              className="w-40"
              options={countries.map((c) => ({ label: c, value: c }))}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setSearchText("");
                setAgentFilter(null);
                setStatusFilter(null);
                setCountryFilter(null);
              }}
            >
              Reset
            </Button>
          </div>

          <Table
            dataSource={filteredStudents}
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
        title="Student Details"
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        width={600}
      >
        {selectedStudent && (
          <div>
            <Descriptions column={2} bordered size="small">
              <Descriptions.Item label="ID">{selectedStudent.id}</Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={statusColors[selectedStudent.status]}>
                  {selectedStudent.status}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Agent">{selectedStudent.agentName}</Descriptions.Item>
              <Descriptions.Item label="Student">{selectedStudent.studentName}</Descriptions.Item>
              <Descriptions.Item label="Email">{selectedStudent.studentEmail}</Descriptions.Item>
              <Descriptions.Item label="Country">{selectedStudent.country}</Descriptions.Item>
              <Descriptions.Item label="University">{selectedStudent.university}</Descriptions.Item>
              <Descriptions.Item label="Course">{selectedStudent.course}</Descriptions.Item>
              <Descriptions.Item label="Referral Date">
                {dayjs(selectedStudent.referralDate).format("DD MMM YYYY")}
              </Descriptions.Item>
              <Descriptions.Item label="Commission">
                {selectedStudent.commission > 0
                  ? `Tk ${selectedStudent.commission.toLocaleString()}`
                  : "-"}
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  );
}
