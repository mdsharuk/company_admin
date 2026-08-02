"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined, EyeOutlined } from "@ant-design/icons";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";

type StudentProfile = {
  id: string;
  name: string;
  email: string;
  phone: string;
  countryInterest: string;
  courseInterest: string;
  university: string;
  status: "Active" | "Completed" | "Cancelled" | "Inactive";
  counsellor: string;
  enrolledDate: string;
  lastActivity: string;
};

const mockProfiles: StudentProfile[] = [
  { id: "STU-001", name: "Mariam Saeed", email: "mariam@email.com", phone: "+971-50-123-4567", countryInterest: "Canada", courseInterest: "MBA", university: "University of Toronto", status: "Active", counsellor: "Ali Khan", enrolledDate: "2026-07-15", lastActivity: "2026-08-02T14:30:00" },
  { id: "STU-002", name: "Yasmin Nasser", email: "yasmin@email.com", phone: "+971-50-567-8901", countryInterest: "Australia", courseInterest: "MSc Data Science", university: "University of Melbourne", status: "Active", counsellor: "Sara Malik", enrolledDate: "2026-07-10", lastActivity: "2026-08-01T11:00:00" },
  { id: "STU-003", name: "Omar Khalil", email: "omar@email.com", phone: "+971-52-456-7890", countryInterest: "Australia", courseInterest: "BSc Computer Science", university: "University of Sydney", status: "Completed", counsellor: "Hassan Ibrahim", enrolledDate: "2026-06-01", lastActivity: "2026-07-28T09:15:00" },
  { id: "STU-004", name: "Khalid Mansour", email: "khalid@email.com", phone: "+971-55-678-9012", countryInterest: "UK", courseInterest: "MBA", university: "University of Leeds", status: "Active", counsellor: "Ali Khan", enrolledDate: "2026-07-20", lastActivity: "2026-08-01T10:30:00" },
  { id: "STU-005", name: "Sara Al-Farsi", email: "sara.f@email.com", phone: "+971-50-345-6789", countryInterest: "New Zealand", courseInterest: "MSc Finance", university: "University of Auckland", status: "Active", counsellor: "Sara Malik", enrolledDate: "2026-07-22", lastActivity: "2026-07-30T16:00:00" },
  { id: "STU-006", name: "Mohanad Al-Hassan", email: "mohanad@email.com", phone: "+971-56-456-7890", countryInterest: "Canada", courseInterest: "MEng", university: "University of British Columbia", status: "Cancelled", counsellor: "Ali Khan", enrolledDate: "2026-05-15", lastActivity: "2026-06-20T14:00:00" },
  { id: "STU-007", name: "Leila Abbas", email: "leila@email.com", phone: "+971-50-234-5678", countryInterest: "Germany", courseInterest: "MSc Engineering", university: "TU Munich", status: "Inactive", counsellor: "Hassan Ibrahim", enrolledDate: "2026-04-10", lastActivity: "2026-05-10T09:00:00" },
  { id: "STU-008", name: "Tariq Osman", email: "tariq@email.com", phone: "+971-52-890-1234", countryInterest: "New Zealand", courseInterest: "MBA", university: "University of Auckland", status: "Active", counsellor: "Sara Malik", enrolledDate: "2026-07-28", lastActivity: "2026-08-02T08:00:00" },
];

const statusColorMap: Record<string, string> = { Active: "green", Completed: "blue", Cancelled: "red", Inactive: "default" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueCounsellors = [...new Set(mockProfiles.map((s) => s.counsellor))];
const uniqueCountries = [...new Set(mockProfiles.map((s) => s.countryInterest))];

export default function StudentProfilesPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [countryFilter, setCountryFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockProfiles.filter((s) => {
      const matchesSearch = !searchTerm ||
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || s.status === statusFilter;
      const matchesCounsellor = !counsellorFilter || s.counsellor === counsellorFilter;
      const matchesCountry = !countryFilter || s.countryInterest === countryFilter;
      return matchesSearch && matchesStatus && matchesCounsellor && matchesCountry;
    });
  }, [searchTerm, statusFilter, counsellorFilter, countryFilter]);

  const columns = [
    { title: "Student ID", dataIndex: "id", width: 100, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Name", dataIndex: "name", width: 200, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>
    )},
    { title: "Email", dataIndex: "email", width: 180, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Country", dataIndex: "countryInterest", width: 120, render: (v: string) => <Tag color="blue">{v}</Tag> },
    { title: "Course", dataIndex: "courseInterest", width: 150, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "University", dataIndex: "university", width: 200, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 110, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Counsellor", dataIndex: "counsellor", width: 130, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Last Activity", dataIndex: "lastActivity", width: 130, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, h:mm A")}</span> },
    { title: "", width: 60, render: (_: unknown, record: StudentProfile) => (
      <button onClick={() => router.push(`/branch-admin/student-management/student-profiles/${record.id}`)} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer" title="View Profile">
        <EyeOutlined size={14} className="text-gray-400" />
      </button>
    )},
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Student Profiles</h1>
        <p className="text-sm text-gray-500 mt-1">View and manage detailed student profiles</p>
      </div>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, ID, email..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-36" allowClear options={[
              { value: "Active", label: "Active" }, { value: "Completed", label: "Completed" }, { value: "Cancelled", label: "Cancelled" }, { value: "Inactive", label: "Inactive" },
            ]} />
            <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-44" allowClear options={uniqueCounsellors.map((c) => ({ value: c, label: c }))} />
            <Select placeholder="Country" value={countryFilter || undefined} onChange={(v) => setCountryFilter(v || "")} className="w-36" allowClear options={uniqueCountries.map((c) => ({ value: c, label: c }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); setCounsellorFilter(""); setCountryFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1200 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
