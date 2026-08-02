"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import dayjs from "dayjs";

type Application = {
  id: string;
  studentName: string;
  studentId: string;
  university: string;
  course: string;
  status: "Draft" | "Pending";
  submittedDate: string;
  officer: string;
  notes: string;
};

const mockPending: Application[] = [
  { id: "APP-003", studentName: "Yasmin Nasser", studentId: "STU-002", university: "University of Melbourne", course: "MSc Data Science", status: "Pending", submittedDate: "", officer: "Sara Malik", notes: "Awaiting transcripts from previous institution" },
  { id: "APP-007", studentName: "Tariq Osman", studentId: "STU-008", university: "University of Auckland", course: "MBA", status: "Draft", submittedDate: "", officer: "Sara Malik", notes: "SOP draft in progress" },
  { id: "APP-009", studentName: "Lina Adel", studentId: "STU-010", university: "University of British Columbia", course: "MEng", status: "Pending", submittedDate: "", officer: "Ali Khan", notes: "Waiting for English test scores" },
];

const statusColorMap: Record<string, string> = { Draft: "default", Pending: "gold" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function PendingApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockPending.filter((a) => {
      const matchesSearch = !searchTerm ||
        a.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.university.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || a.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Student", dataIndex: "studentName", width: 180, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>
    )},
    { title: "University", dataIndex: "university", width: 220, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Course", dataIndex: "course", width: 160, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 110, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Officer", dataIndex: "officer", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Notes", dataIndex: "notes", width: 250, ellipsis: true, render: (v: string) => <span className="text-sm text-gray-500">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Pending Applications</h1>
        <p className="text-sm text-gray-500 mt-1">Applications not yet submitted to universities</p>
      </div>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by student, university..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-36" allowClear options={[
              { value: "Draft", label: "Draft" }, { value: "Pending", label: "Pending" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
