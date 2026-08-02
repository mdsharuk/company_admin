"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, DatePicker, Modal, message } from "antd";
import { SearchOutlined, ReloadOutlined, PlusOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { FileText, Clock, CheckCircle, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";

type Application = {
  id: string;
  studentName: string;
  studentId: string;
  university: string;
  course: string;
  status: "Draft" | "Pending" | "Submitted" | "Under Review" | "Offer Received" | "Rejected";
  submittedDate: string;
  officer: string;
};

const mockApplications: Application[] = [
  { id: "APP-001", studentName: "Mariam Saeed", studentId: "STU-001", university: "University of Toronto", course: "MBA", status: "Submitted", submittedDate: "2026-08-01T10:00:00", officer: "Ali Khan" },
  { id: "APP-002", studentName: "Mariam Saeed", studentId: "STU-001", university: "Western University", course: "MBA", status: "Submitted", submittedDate: "2026-08-01T10:00:00", officer: "Ali Khan" },
  { id: "APP-003", studentName: "Yasmin Nasser", studentId: "STU-002", university: "University of Melbourne", course: "MSc Data Science", status: "Pending", submittedDate: "", officer: "Sara Malik" },
  { id: "APP-004", studentName: "Omar Khalil", studentId: "STU-003", university: "University of Sydney", course: "BSc Computer Science", status: "Offer Received", submittedDate: "2026-07-15T14:00:00", officer: "Hassan Ibrahim" },
  { id: "APP-005", studentName: "Khalid Mansour", studentId: "STU-004", university: "University of Leeds", course: "MBA", status: "Under Review", submittedDate: "2026-07-20T09:00:00", officer: "Ali Khan" },
  { id: "APP-006", studentName: "Sara Al-Farsi", studentId: "STU-005", university: "University of Auckland", course: "MSc Finance", status: "Submitted", submittedDate: "2026-07-22T11:30:00", officer: "Sara Malik" },
  { id: "APP-007", studentName: "Tariq Osman", studentId: "STU-008", university: "University of Auckland", course: "MBA", status: "Draft", submittedDate: "", officer: "Sara Malik" },
  { id: "APP-008", studentName: "Nadia Farouk", studentId: "STU-009", university: "University of Melbourne", course: "MSc Nursing", status: "Rejected", submittedDate: "2026-07-10T16:00:00", officer: "Hassan Ibrahim" },
  { id: "APP-009", studentName: "Lina Adel", studentId: "STU-010", university: "University of British Columbia", course: "MEng", status: "Pending", submittedDate: "", officer: "Ali Khan" },
  { id: "APP-010", studentName: "Rami Saleh", studentId: "STU-011", university: "TU Munich", course: "MSc Engineering", status: "Submitted", submittedDate: "2026-07-28T13:00:00", officer: "Hassan Ibrahim" },
];

const statusColorMap: Record<string, string> = { Draft: "default", Pending: "gold", Submitted: "blue", "Under Review": "purple", "Offer Received": "green", Rejected: "red" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueStatuses = [...new Set(mockApplications.map((a) => a.status))];
const uniqueOfficers = [...new Set(mockApplications.map((a) => a.officer))];

export default function BranchApplicationsPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [officerFilter, setOfficerFilter] = useState<string>("");
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);
  const [addModal, setAddModal] = useState(false);

  const filteredData = useMemo(() => {
    return mockApplications.filter((a) => {
      const matchesSearch = !searchTerm ||
        a.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.university.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || a.status === statusFilter;
      const matchesOfficer = !officerFilter || a.officer === officerFilter;
      let matchesDate = true;
      if (dateRange && dateRange[0] && dateRange[1] && a.submittedDate) {
        const appDate = dayjs(a.submittedDate);
        matchesDate = appDate.isAfter(dateRange[0].startOf("day")) && appDate.isBefore(dateRange[1].endOf("day"));
      }
      return matchesSearch && matchesStatus && matchesOfficer && matchesDate;
    });
  }, [searchTerm, statusFilter, officerFilter, dateRange]);

  const total = mockApplications.length;
  const pending = mockApplications.filter((a) => a.status === "Pending" || a.status === "Draft").length;
  const submitted = mockApplications.filter((a) => a.status === "Submitted" || a.status === "Under Review").length;
  const offers = mockApplications.filter((a) => a.status === "Offer Received").length;

  const statCards = [
    { label: "Total Applications", value: String(total), change: "+5", up: true, icon: FileText, color: "bg-blue-50 text-blue-600" },
    { label: "Pending", value: String(pending), change: "+2", up: false, icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Submitted", value: String(submitted), change: "+3", up: true, icon: Send, color: "bg-violet-50 text-violet-600" },
    { label: "Offers Received", value: String(offers), change: "+1", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Student", dataIndex: "studentName", width: 180, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900">{name}</span>
      </div>
    )},
    { title: "University", dataIndex: "university", width: 200, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Course", dataIndex: "course", width: 150, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 130, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Submitted", dataIndex: "submittedDate", width: 120, render: (v: string) => v ? <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> : <span className="text-xs text-gray-400">—</span> },
    { title: "Officer", dataIndex: "officer", width: 120, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Applications</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all university applications across this branch</p>
        </div>
        <button onClick={() => setAddModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-colors cursor-pointer" style={{ backgroundColor: "#0B3A5D", color: "#fff", transition: "none" }}>
          <PlusOutlined size={14} /> Add Application
        </button>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by student, university..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={uniqueStatuses.map((s) => ({ value: s, label: s }))} />
            <Select placeholder="Officer" value={officerFilter || undefined} onChange={(v) => setOfficerFilter(v || "")} className="w-40" allowClear options={uniqueOfficers.map((o) => ({ value: o, label: o }))} />
            <DatePicker.RangePicker value={dateRange} onChange={(dates) => setDateRange(dates as [dayjs.Dayjs | null, dayjs.Dayjs | null])} className="w-64" />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); setOfficerFilter(""); setDateRange(null); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Add Application" open={addModal} onOk={() => { setAddModal(false); message.success("Application created"); }} onCancel={() => setAddModal(false)} okText="Create Application" width={600}>
        <div className="py-2 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">Student</label>
            <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="">Select student</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">University</label>
              <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="University name" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Course</label>
              <input className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Course name" />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
