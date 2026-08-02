"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Users, UserCheck, Clock, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";

type BranchStudent = {
  id: string;
  name: string;
  countryInterest: string;
  courseInterest: string;
  status: "Active" | "Completed" | "Cancelled" | "Inactive";
  assignedCounsellor: string;
  phone: string;
  email: string;
  enrolledDate: string;
  university: string;
};

const mockStudents: BranchStudent[] = [
  { id: "STU-001", name: "Mariam Saeed", countryInterest: "Canada", courseInterest: "MBA", status: "Active", assignedCounsellor: "Ali Khan", phone: "+971-50-123-4567", email: "mariam@email.com", enrolledDate: "2026-07-15", university: "University of Toronto" },
  { id: "STU-002", name: "Yasmin Nasser", countryInterest: "Australia", courseInterest: "MSc Data Science", status: "Active", assignedCounsellor: "Sara Malik", phone: "+971-50-567-8901", email: "yasmin@email.com", enrolledDate: "2026-07-10", university: "University of Melbourne" },
  { id: "STU-003", name: "Omar Khalil", countryInterest: "Australia", courseInterest: "BSc Computer Science", status: "Completed", assignedCounsellor: "Hassan Ibrahim", phone: "+971-52-456-7890", email: "omar@email.com", enrolledDate: "2026-06-01", university: "University of Sydney" },
  { id: "STU-004", name: "Khalid Mansour", countryInterest: "UK", courseInterest: "MBA", status: "Active", assignedCounsellor: "Ali Khan", phone: "+971-55-678-9012", email: "khalid@email.com", enrolledDate: "2026-07-20", university: "University of Leeds" },
  { id: "STU-005", name: "Sara Al-Farsi", countryInterest: "New Zealand", courseInterest: "MSc Finance", status: "Active", assignedCounsellor: "Sara Malik", phone: "+971-50-345-6789", email: "sara.f@email.com", enrolledDate: "2026-07-22", university: "University of Auckland" },
  { id: "STU-006", name: "Mohanad Al-Hassan", countryInterest: "Canada", courseInterest: "MEng", status: "Cancelled", assignedCounsellor: "Ali Khan", phone: "+971-56-456-7890", email: "mohanad@email.com", enrolledDate: "2026-05-15", university: "University of British Columbia" },
  { id: "STU-007", name: "Leila Abbas", countryInterest: "Germany", courseInterest: "MSc Engineering", status: "Inactive", assignedCounsellor: "Hassan Ibrahim", phone: "+971-50-234-5678", email: "leila@email.com", enrolledDate: "2026-04-10", university: "TU Munich" },
  { id: "STU-008", name: "Tariq Osman", countryInterest: "New Zealand", courseInterest: "MBA", status: "Active", assignedCounsellor: "Sara Malik", phone: "+971-52-890-1234", email: "tariq@email.com", enrolledDate: "2026-07-28", university: "University of Auckland" },
];

const statusColorMap: Record<string, string> = { Active: "green", Completed: "blue", Cancelled: "red", Inactive: "default" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueCounsellors = [...new Set(mockStudents.map((s) => s.assignedCounsellor))];
const uniqueCountries = [...new Set(mockStudents.map((s) => s.countryInterest))];

export default function BranchStudentsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [countryFilter, setCountryFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockStudents.filter((s) => {
      const matchesSearch = !searchTerm ||
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || s.status === statusFilter;
      const matchesCounsellor = !counsellorFilter || s.assignedCounsellor === counsellorFilter;
      const matchesCountry = !countryFilter || s.countryInterest === countryFilter;
      return matchesSearch && matchesStatus && matchesCounsellor && matchesCountry;
    });
  }, [searchTerm, statusFilter, counsellorFilter, countryFilter]);

  const total = mockStudents.length;
  const active = mockStudents.filter((s) => s.status === "Active").length;
  const completed = mockStudents.filter((s) => s.status === "Completed").length;
  const cancelled = mockStudents.filter((s) => s.status === "Cancelled").length;

  const statCards = [
    { label: "Total Students", value: String(total), change: "+4", up: true, icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Active", value: String(active), change: "+2", up: true, icon: UserCheck, color: "bg-emerald-50 text-emerald-600" },
    { label: "Completed", value: String(completed), change: "+1", up: true, icon: Clock, color: "bg-violet-50 text-violet-600" },
    { label: "Cancelled", value: String(cancelled), change: "0", up: false, icon: XCircle, color: "bg-red-50 text-red-600" },
  ];

  const columns = [
    { title: "Student ID", dataIndex: "id", width: 100, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Name", dataIndex: "name", width: 200, render: (name: string, record: BranchStudent) => (
      <button onClick={() => router.push(`/branch-admin/student-management/student-profiles/${record.id}`)} className="flex items-center gap-2 hover:opacity-80 cursor-pointer">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-blue-600 truncate">{name}</span>
      </button>
    )},
    { title: "Country Interest", dataIndex: "countryInterest", width: 130, render: (v: string) => <Tag color="blue">{v}</Tag> },
    { title: "Course Interest", dataIndex: "courseInterest", width: 160, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "University", dataIndex: "university", width: 200, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 110, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Counsellor", dataIndex: "assignedCounsellor", width: 140, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Enrolled", dataIndex: "enrolledDate", width: 110, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Students</h1>
        <p className="text-sm text-gray-500 mt-1">All students across this branch</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Student List" description={`${filteredData.length} students`} />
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
