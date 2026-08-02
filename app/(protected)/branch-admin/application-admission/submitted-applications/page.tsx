"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Button, Modal } from "antd";
import { SearchOutlined, ReloadOutlined, HistoryOutlined } from "@ant-design/icons";
import { Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import dayjs from "dayjs";

type Application = {
  id: string;
  studentName: string;
  university: string;
  course: string;
  status: "Submitted" | "Under Review";
  submittedDate: string;
  officer: string;
  statusHistory: { date: string; status: string; note: string }[];
};

const mockSubmitted: Application[] = [
  { id: "APP-001", studentName: "Mariam Saeed", university: "University of Toronto", course: "MBA", status: "Submitted", submittedDate: "2026-08-01T10:00:00", officer: "Ali Khan", statusHistory: [
    { date: "2026-07-20T09:00:00", status: "Draft", note: "Application created" },
    { date: "2026-07-25T14:00:00", status: "Pending", note: "Documents attached" },
    { date: "2026-08-01T10:00:00", status: "Submitted", note: "Submitted to university" },
  ]},
  { id: "APP-002", studentName: "Mariam Saeed", university: "Western University", course: "MBA", status: "Submitted", submittedDate: "2026-08-01T10:00:00", officer: "Ali Khan", statusHistory: [
    { date: "2026-07-22T11:00:00", status: "Draft", note: "Application created" },
    { date: "2026-08-01T10:00:00", status: "Submitted", note: "Submitted to university" },
  ]},
  { id: "APP-005", studentName: "Khalid Mansour", university: "University of Leeds", course: "MBA", status: "Under Review", submittedDate: "2026-07-20T09:00:00", officer: "Ali Khan", statusHistory: [
    { date: "2026-07-15T08:00:00", status: "Draft", note: "Application created" },
    { date: "2026-07-18T16:00:00", status: "Pending", note: "All documents attached" },
    { date: "2026-07-20T09:00:00", status: "Submitted", note: "Submitted to university" },
    { date: "2026-07-28T11:00:00", status: "Under Review", note: "University acknowledged receipt" },
  ]},
  { id: "APP-006", studentName: "Sara Al-Farsi", university: "University of Auckland", course: "MSc Finance", status: "Submitted", submittedDate: "2026-07-22T11:30:00", officer: "Sara Malik", statusHistory: [
    { date: "2026-07-18T10:00:00", status: "Draft", note: "Application created" },
    { date: "2026-07-22T11:30:00", status: "Submitted", note: "Submitted to university" },
  ]},
  { id: "APP-010", studentName: "Rami Saleh", university: "TU Munich", course: "MSc Engineering", status: "Submitted", submittedDate: "2026-07-28T13:00:00", officer: "Hassan Ibrahim", statusHistory: [
    { date: "2026-07-25T09:00:00", status: "Draft", note: "Application created" },
    { date: "2026-07-28T13:00:00", status: "Submitted", note: "Submitted to university" },
  ]},
];

const statusColorMap: Record<string, string> = { Submitted: "blue", "Under Review": "purple" };

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

export default function SubmittedApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [historyModal, setHistoryModal] = useState<{ open: boolean; app: Application | null }>({ open: false, app: null });

  const filteredData = useMemo(() => {
    return mockSubmitted.filter((a) => {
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
    { title: "University", dataIndex: "university", width: 200, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Course", dataIndex: "course", width: 150, responsive: ["md" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 130, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Submitted", dataIndex: "submittedDate", width: 120, render: (v: string) => <span className="text-sm text-gray-600">{dayjs(v).format("MMM D, YYYY")}</span> },
    { title: "Officer", dataIndex: "officer", width: 120, responsive: ["lg" as const], render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "", width: 60, render: (_: unknown, record: Application) => (
      <button onClick={() => setHistoryModal({ open: true, app: record })} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer" title="Status History">
        <HistoryOutlined size={14} className="text-gray-400" />
      </button>
    )},
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Submitted Applications</h1>
        <p className="text-sm text-gray-500 mt-1">Applications submitted to universities with status tracking</p>
      </div>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input placeholder="Search by student, university..." prefix={<SearchOutlined className="text-gray-400" />} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="max-w-xs" allowClear />
            <Select placeholder="Status" value={statusFilter || undefined} onChange={(v) => setStatusFilter(v || "")} className="w-40" allowClear options={[
              { value: "Submitted", label: "Submitted" }, { value: "Under Review", label: "Under Review" },
            ]} />
            <Button icon={<ReloadOutlined />} onClick={() => { setSearchTerm(""); setStatusFilter(""); }}>Reset</Button>
          </div>
          <Table columns={columns} dataSource={filteredData} rowKey="id" scroll={{ x: 1000 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>

      <Modal title="Application Status History" open={historyModal.open} onCancel={() => setHistoryModal({ open: false, app: null })} footer={[
        <Button key="close" onClick={() => setHistoryModal({ open: false, app: null })}>Close</Button>,
      ]} width={500}>
        {historyModal.app && (
          <div className="py-2">
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <p className="text-sm font-medium text-gray-900">{historyModal.app.studentName} — {historyModal.app.university}</p>
              <p className="text-xs text-gray-500">{historyModal.app.course} | {historyModal.app.id}</p>
            </div>
            <div className="relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-200" />
              <div className="space-y-4">
                {historyModal.app.statusHistory.map((entry, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className={`absolute left-1.5 top-1 w-3 h-3 rounded-full border-2 border-white ${idx === historyModal.app!.statusHistory.length - 1 ? "bg-blue-500" : "bg-gray-300"}`} />
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-1">
                        <Tag color={statusColorMap[entry.status] || "default"}>{entry.status}</Tag>
                        <span className="text-[10px] text-gray-400">{dayjs(entry.date).format("MMM D, YYYY h:mm A")}</span>
                      </div>
                      <p className="text-xs text-gray-600">{entry.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
