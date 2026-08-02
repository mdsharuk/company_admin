"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button, Progress } from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  DownloadOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, TrendingUp, Star, Clock } from "lucide-react";

const mockTeamData = [
  { id: 1, name: "Sarah Johnson", role: "Senior Counselor", leadsHandled: 85, studentsManaged: 42, tasksCompleted: 128, avgResponseTime: "1.2h", rating: 4.9, attendance: 98.5 },
  { id: 2, name: "Michael Chen", role: "Counselor", leadsHandled: 72, studentsManaged: 38, tasksCompleted: 112, avgResponseTime: "1.8h", rating: 4.7, attendance: 97.2 },
  { id: 3, name: "Emily Rodriguez", role: "Counselor", leadsHandled: 68, studentsManaged: 35, tasksCompleted: 105, avgResponseTime: "2.0h", rating: 4.6, attendance: 96.8 },
  { id: 4, name: "David Kim", role: "Junior Counselor", leadsHandled: 55, studentsManaged: 28, tasksCompleted: 89, avgResponseTime: "2.5h", rating: 4.4, attendance: 95.5 },
  { id: 5, name: "Lisa Thompson", role: "Admissions Officer", leadsHandled: 48, studentsManaged: 30, tasksCompleted: 95, avgResponseTime: "1.5h", rating: 4.8, attendance: 99.1 },
  { id: 6, name: "James Wilson", role: "Junior Counselor", leadsHandled: 42, studentsManaged: 22, tasksCompleted: 76, avgResponseTime: "3.0h", rating: 4.2, attendance: 94.3 },
];

const roleOptions = [
  { value: "Senior Counselor", label: "Senior Counselor" },
  { value: "Counselor", label: "Counselor" },
  { value: "Junior Counselor", label: "Junior Counselor" },
  { value: "Admissions Officer", label: "Admissions Officer" },
];

export default function TeamReportPage() {
  const [roleFilter, setRoleFilter] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const filteredData = useMemo(() => {
    return mockTeamData.filter((item) => {
      if (roleFilter && item.role !== roleFilter) return false;
      if (searchText && !item.name.toLowerCase().includes(searchText.toLowerCase())) return false;
      return true;
    });
  }, [roleFilter, searchText]);

  const teamSize = filteredData.length;
  const avgPerformance = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.rating, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);
  const bestPerformer = useMemo(() => {
    return filteredData.sort((a, b) => b.rating - a.rating)[0]?.name || "N/A";
  }, [filteredData]);
  const avgAttendance = useMemo(() => {
    if (filteredData.length === 0) return 0;
    return (filteredData.reduce((sum, item) => sum + item.attendance, 0) / filteredData.length).toFixed(1);
  }, [filteredData]);

  const columns = [
    { title: "Staff", dataIndex: "name", key: "name", render: (val: string) => <span style={{ fontWeight: 500 }}>{val}</span> },
    { title: "Role", dataIndex: "role", key: "role", render: (val: string) => <Tag color="blue">{val}</Tag> },
    { title: "Leads Handled", dataIndex: "leadsHandled", key: "leadsHandled", sorter: (a: any, b: any) => a.leadsHandled - b.leadsHandled },
    { title: "Students", dataIndex: "studentsManaged", key: "studentsManaged" },
    { title: "Tasks Done", dataIndex: "tasksCompleted", key: "tasksCompleted", sorter: (a: any, b: any) => a.tasksCompleted - b.tasksCompleted },
    { title: "Avg Response", dataIndex: "avgResponseTime", key: "avgResponseTime" },
    { title: "Rating", dataIndex: "rating", key: "rating", render: (val: number) => <Tag color="gold">{"★".repeat(Math.round(val))} {val}</Tag> },
    { title: "Attendance (%)", dataIndex: "attendance", key: "attendance", render: (val: number) => <Progress percent={val} size="small" strokeColor={val >= 97 ? "#52c41a" : val >= 95 ? "#faad14" : "#ff4d4f"} /> },
  ];

  const handleReset = () => {
    setRoleFilter(null);
    setSearchText("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Team Report</h1>
          <p className="text-sm text-gray-500 mt-1">Staff performance and productivity metrics</p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Team Size"
          value={String(teamSize)}
          icon={Users}
        />
        <StatCard
          label="Avg Performance"
          value={`${avgPerformance} ★`}
          icon={Star}
          change="4.2%"
          up={true}
        />
        <StatCard
          label="Best Performer"
          value={bestPerformer}
          icon={TrendingUp}
        />
        <StatCard
          label="Attendance Rate"
          value={`${avgAttendance}%`}
          icon={Clock}
          change="1.5%"
          up={true}
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Select
              placeholder="Role"
              value={roleFilter}
              onChange={setRoleFilter}
              options={roleOptions}
              allowClear
              className="w-40"
            />
            <Input
              placeholder="Search staff..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
            />
            <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
          </div>

          <Table
            columns={columns}
            dataSource={filteredData}
            rowKey="id"
            scroll={{ x: 1100 }}
            pagination={{
              defaultPageSize: 10,
              showSizeChanger: true,
              pageSizeOptions: ["10", "15", "20"],
              showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            }}
          />
        </CardPadding>
      </Card>
    </div>
  );
}
