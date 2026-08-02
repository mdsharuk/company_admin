"use client";

import React, { useState, useMemo } from "react";
import {
  Table,
  Tag,
  Input,
  Select,
  Space,
  Button,
  Modal,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  DownloadOutlined,
  FileTextOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  CheckCircle,
  Clock,
  FileText,
} from "lucide-react";
import dayjs from "dayjs";

interface Document {
  id: string;
  fileName: string;
  fileType: string;
  uploadedBy: string;
  verifiedBy: string;
  uploadDate: string;
  verifiedDate: string;
  category: string;
  status: string;
  studentName: string;
  fileSize: string;
  relatedTo: string;
  relatedToName: string;
}

const mockDocuments: Document[] = [
  {
    id: "DOC-001",
    fileName: "passport_scan.pdf",
    fileType: "PDF",
    uploadedBy: "Ahmad Hassan",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-28",
    verifiedDate: "2026-07-29",
    category: "Passport",
    status: "Verified",
    studentName: "John Doe",
    fileSize: "2.4 MB",
    relatedTo: "Student",
    relatedToName: "John Doe",
  },
  {
    id: "DOC-005",
    fileName: "degree_certificate.pdf",
    fileType: "PDF",
    uploadedBy: "David Martinez",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-24",
    verifiedDate: "2026-07-25",
    category: "Academic",
    status: "Verified",
    studentName: "Jennifer Taylor",
    fileSize: "4.2 MB",
    relatedTo: "Application",
    relatedToName: "Jennifer Taylor - Masters Program",
  },
  {
    id: "DOC-007",
    fileName: "student_photo.jpg",
    fileType: "Image",
    uploadedBy: "Kevin White",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-22",
    verifiedDate: "2026-07-23",
    category: "Other",
    status: "Verified",
    studentName: "Maria Rodriguez",
    fileSize: "1.2 MB",
    relatedTo: "Student",
    relatedToName: "Maria Rodriguez",
  },
  {
    id: "DOC-010",
    fileName: "sponsorship_letter.docx",
    fileType: "DOCX",
    uploadedBy: "Nicole Lewis",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-19",
    verifiedDate: "2026-07-20",
    category: "Financial",
    status: "Verified",
    studentName: "James Robinson",
    fileSize: "1.5 MB",
    relatedTo: "Visa",
    relatedToName: "James Robinson - US Visa",
  },
  {
    id: "DOC-013",
    fileName: "language_certificate.pdf",
    fileType: "PDF",
    uploadedBy: "Patricia Hall",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-15",
    verifiedDate: "2026-07-16",
    category: "Academic",
    status: "Verified",
    studentName: "Sarah Johnson",
    fileSize: "2.8 MB",
    relatedTo: "Application",
    relatedToName: "Sarah Johnson - PhD Program",
  },
  {
    id: "DOC-014",
    fileName: "birth_certificate.pdf",
    fileType: "PDF",
    uploadedBy: "Mark Thompson",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-10",
    verifiedDate: "2026-07-11",
    category: "Passport",
    status: "Verified",
    studentName: "William Brown",
    fileSize: "1.9 MB",
    relatedTo: "Student",
    relatedToName: "William Brown",
  },
  {
    id: "DOC-015",
    fileName: "health_insurance.pdf",
    fileType: "PDF",
    uploadedBy: "Jennifer Davis",
    verifiedBy: "Admin User",
    uploadDate: "2026-07-08",
    verifiedDate: "2026-07-09",
    category: "Other",
    status: "Verified",
    studentName: "Elizabeth Miller",
    fileSize: "3.4 MB",
    relatedTo: "Visa",
    relatedToName: "Elizabeth Miller - UK Visa",
  },
];

const categoryColors: Record<string, string> = {
  Academic: "blue",
  Passport: "green",
  Financial: "orange",
  Visa: "purple",
  Other: "default",
};

const categoryOptions = [
  { value: "Academic", label: "Academic" },
  { value: "Passport", label: "Passport" },
  { value: "Financial", label: "Financial" },
  { value: "Visa", label: "Visa" },
  { value: "Other", label: "Other" },
];

export default function VerifiedDocumentsPage() {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      const matchesStatus = doc.status === "Verified";
      const matchesSearch =
        doc.fileName.toLowerCase().includes(searchText.toLowerCase()) ||
        doc.studentName.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = !categoryFilter || doc.category === categoryFilter;
      return matchesStatus && matchesSearch && matchesCategory;
    });
  }, [searchText, categoryFilter]);

  const totalVerified = mockDocuments.filter(
    (d) => d.status === "Verified"
  ).length;

  const thisMonthCount = mockDocuments.filter(
    (d) =>
      d.status === "Verified" &&
      dayjs(d.verifiedDate).isAfter(dayjs().startOf("month"))
  ).length;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    mockDocuments
      .filter((d) => d.status === "Verified")
      .forEach((d) => {
        counts[d.category] = (counts[d.category] || 0) + 1;
      });
    return counts;
  }, []);

  const mostCommonCategory = useMemo(() => {
    const entries = Object.entries(categoryCounts);
    if (entries.length === 0) return "N/A";
    return entries.sort((a, b) => b[1] - a[1])[0][0];
  }, [categoryCounts]);

  const verifiedByCount = useMemo(() => {
    const verifiers = new Set(
      mockDocuments
        .filter((d) => d.status === "Verified")
        .map((d) => d.verifiedBy)
    );
    return verifiers.size;
  }, []);

  const handleView = (record: Document) => {
    setSelectedDocument(record);
    setViewModalOpen(true);
  };

  const handleReset = () => {
    setSearchText("");
    setCategoryFilter(null);
  };

  const columns = [
    {
      title: "File Name",
      dataIndex: "fileName",
      key: "fileName",
      render: (text: string) => (
        <Space>
          <FileTextOutlined />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: "Student Name",
      dataIndex: "studentName",
      key: "studentName",
    },
    {
      title: "Related To",
      key: "relatedTo",
      render: (_: unknown, record: Document) => (
        <span>
          {record.relatedTo} - {record.relatedToName}
        </span>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (category: string) => (
        <Tag color={categoryColors[category]}>{category}</Tag>
      ),
    },
    {
      title: "Verified By",
      dataIndex: "verifiedBy",
      key: "verifiedBy",
    },
    {
      title: "Uploaded Date",
      dataIndex: "uploadDate",
      key: "uploadDate",
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Verified Date",
      dataIndex: "verifiedDate",
      key: "verifiedDate",
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_: unknown, record: Document) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            style={{ transition: "none" }}
          />
          <Button
            type="text"
            icon={<DownloadOutlined />}
            style={{ transition: "none" }}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Verified Documents</h1>
          <p className="text-sm text-gray-500 mt-1">
            Documents approved and verified
          </p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Verified"
          value={String(totalVerified)}
          icon={CheckCircle}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          label="This Month"
          value={String(thisMonthCount)}
          icon={Clock}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Most Common Category"
          value={mostCommonCategory}
          icon={FileText}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Verified By"
          value={`${verifiedByCount} verifier${verifiedByCount !== 1 ? "s" : ""}`}
          icon={CheckCircle}
          color="bg-teal-50 text-teal-600"
        />
      </StatCardGrid>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search by file name or student"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Category"
              options={categoryOptions}
              value={categoryFilter}
              onChange={setCategoryFilter}
              className="w-36"
              allowClear
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={handleReset}
            >
              Reset
            </Button>
          </div>

          <Table
            columns={columns}
            dataSource={filteredDocuments}
            rowKey="id"
            scroll={{ x: 1100 }}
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
        title="Document Details"
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button
            key="close"
            onClick={() => setViewModalOpen(false)}
            style={{ transition: "none" }}
          >
            Close
          </Button>,
          <Button
            key="download"
            type="primary"
            icon={<DownloadOutlined />}
            style={{ transition: "none" }}
          >
            Download
          </Button>,
        ]}
      >
        {selectedDocument && (
          <div>
            <p>
              <strong>File Name:</strong> {selectedDocument.fileName}
            </p>
            <p>
              <strong>Student:</strong> {selectedDocument.studentName}
            </p>
            <p>
              <strong>Related To:</strong> {selectedDocument.relatedTo} -{" "}
              {selectedDocument.relatedToName}
            </p>
            <p>
              <strong>Uploaded By:</strong> {selectedDocument.uploadedBy}
            </p>
            <p>
              <strong>Verified By:</strong> {selectedDocument.verifiedBy}
            </p>
            <p>
              <strong>Category:</strong>{" "}
              <Tag color={categoryColors[selectedDocument.category]}>
                {selectedDocument.category}
              </Tag>
            </p>
            <p>
              <strong>File Type:</strong> {selectedDocument.fileType}
            </p>
            <p>
              <strong>File Size:</strong> {selectedDocument.fileSize}
            </p>
            <p>
              <strong>Upload Date:</strong>{" "}
              {dayjs(selectedDocument.uploadDate).format("MMMM DD, YYYY")}
            </p>
            <p>
              <strong>Verified Date:</strong>{" "}
              {dayjs(selectedDocument.verifiedDate).format("MMMM DD, YYYY")}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <Tag color="success">{selectedDocument.status}</Tag>
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
