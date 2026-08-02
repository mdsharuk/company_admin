"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CheckCircle, TrendingUp, Users, Award } from "lucide-react";
import dayjs from "dayjs";

type ConvertedStudent = {
  id: string;
  leadName: string;
  studentName: string;
  convertedBy: string;
  conversionDate: string;
  sourceLead: string;
  destinationUniversity: string;
  program: string;
  country: string;
};

const mockConverted: ConvertedStudent[] = [
  { id: "CV-9001", leadName: "Mariam Saeed", studentName: "Mariam Saeed", convertedBy: "Ali Khan", conversionDate: "2026-08-01T10:00:00", sourceLead: "CL-5001", destinationUniversity: "University of Toronto", program: "MBA", country: "Canada" },
  { id: "CV-9002", leadName: "Yasmin Nasser", studentName: "Yasmin Nasser", convertedBy: "Sara Malik", conversionDate: "2026-07-30T14:30:00", sourceLead: "CL-5005", destinationUniversity: "University of Melbourne", program: "MSc Data Science", country: "Australia" },
  { id: "CV-9003", leadName: "Omar Khalil", studentName: "Omar Khalil", convertedBy: "Hassan Ibrahim", conversionDate: "2026-07-28T09:15:00", sourceLead: "CL-5004", destinationUniversity: "University of Sydney", program: "BSc Computer Science", country: "Australia" },
  { id: "CV-9004", leadName: "Khalid Mansour", studentName: "Khalid Mansour", convertedBy: "Ali Khan", conversionDate: "2026-07-25T16:00:00", sourceLead: "CL-5006", destinationUniversity: "University of Leeds", program: "MBA", country: "UK" },
  { id: "CV-9005", leadName: "Sara Al-Farsi", studentName: "Sara Al-Farsi", convertedBy: "Sara Malik", conversionDate: "2026-07-22T11:00:00", sourceLead: "CL-5011", destinationUniversity: "University of Auckland", program: "MSc Finance", country: "New Zealand" },
  { id: "CV-9006", leadName: "Mohanad Al-Hassan", studentName: "Mohanad Al-Hassan", convertedBy: "Ali Khan", conversionDate: "2026-07-20T15:30:00", sourceLead: "CL-5012", destinationUniversity: "University of British Columbia", program: "MEng", country: "Canada" },
];

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const uniqueCounsellors = [...new Set(mockConverted.map((c) => c.convertedBy))];
const uniqueCountries = [...new Set(mockConverted.map((c) => c.country))];

export default function ConvertedStudentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [countryFilter, setCountryFilter] = useState<string>("");

  const filteredData = useMemo(() => {
    return mockConverted.filter((s) => {
      const matchesSearch = !searchTerm ||
        s.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.destinationUniversity.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCounsellor = !counsellorFilter || s.convertedBy === counsellorFilter;
      const matchesCountry = !countryFilter || s.country === countryFilter;
      return matchesSearch && matchesCounsellor && matchesCountry;
    });
  }, [searchTerm, counsellorFilter, countryFilter]);

  const totalConverted = mockConverted.length;
  const thisMonth = mockConverted.filter((s) => dayjs(s.conversionDate).isSame(dayjs(), "month")).length;
  const counsellorCount = uniqueCounsellors.length;

  const statCards = [
    { label: "Total Converted", value: String(totalConverted), change: "+3", up: true, icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "This Month", value: String(thisMonth), change: "+1", up: true, icon: TrendingUp, color: "bg-blue-50 text-blue-600" },
    { label: "Active Counsellors", value: String(counsellorCount), change: "0", up: true, icon: Users, color: "bg-violet-50 text-violet-600" },
  ];

  const columns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    { title: "Lead Name", dataIndex: "leadName", width: 180, render: (name: string) => (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
        <span className="text-sm font-medium text-gray-900 truncate">{name}</span>
      </div>
    )},
    { title: "Student Name", dataIndex: "studentName", width: 180, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Converted By", dataIndex: "convertedBy", width: 150, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "University", dataIndex: "destinationUniversity", width: 220, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Program", dataIndex: "program", width: 160, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Country", dataIndex: "country", width: 110, render: (v: string) => <Tag color="blue">{v}</Tag> },
    { title: "Conversion Date", dataIndex: "conversionDate", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Converted Students</h1>
        <p className="text-sm text-gray-500 mt-1">Read-only view of leads converted to students across the branch</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <Card>
        <CardPadding>
          <CardHeader title="Conversion Records" description={`${mockConverted.length} students converted`} />
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by name, ID, university..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-44" allowClear options={uniqueCounsellors.map((c) => ({ value: c, label: c }))} />
            <Select placeholder="Country" value={countryFilter || undefined} onChange={(v) => setCountryFilter(v || "")} className="w-36" allowClear options={uniqueCountries.map((c) => ({ value: c, label: c }))} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setCounsellorFilter(""); setCountryFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1200 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
