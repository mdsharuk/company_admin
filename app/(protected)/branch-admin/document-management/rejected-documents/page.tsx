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
  Tooltip,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import {
  FileText,
  Clock,
  AlertCircle,
  XCircle,
} from "lucide-react";
import dayjs from "dayjs";

interface Document {
  id: string;
  fileName: string;
  fileType: string;
  uploadedBy: string;
  uploadDate: string;
  category: string;
  status: string;
  studentName: string;
  fileSize: string;
  relatedTo: string;
  relatedToName: string;
  rejectedDate: string;
  rejectionReason: string;
  reuploadRequired: boolean;
}

const mockDocuments: Document[] = [
  {
    id: "DOC-003",
    fileName: "financial_statement.pdf",
    fileType: "PDF",
    uploadedBy: "Michael Brown",
    uploadDate: "2026-07-26",
    category: "Financial",
    status: "Rejected",
    studentName: "Emily Davis",
    fileSize: "3.1 MB",
    relatedTo: "Student",
    relatedToName: "Emily Davis",
    rejectedDate: "2026-07-27",
    rejectionReason:
      "Document is blurry and cannot be read clearly. Please rescan and upload a higher quality version.",
    reuploadRequired: true,
  },
  {
    id: "DOC-008",
    fileName: "i20_document.pdf",
    fileType: "PDF",
    uploadedBy: "Rachel Adams",
    uploadDate: "2026-07-21",
    category: "Visa",
    status: "Rejected",
    studentName: "Daniel Kim",
    fileSize: "2.0 MB",
    relatedTo: "Visa",
    relatedToName: "Daniel Kim",
    rejectedDate: "2026-07-22",
    rejectionReason:
      "I-20 form has expired. Please provide a current and valid I-20 document.",
    reuploadRequired: true,
  },
  {
    id: "DOC-016",
    fileName: "old_passport_scan.jpg",
    fileType: "Image",
    uploadedBy: "Susan Clark",
    uploadDate: "2026-07-14",
    category: "Passport",
    status: "Rejected",
    studentName: "Robert Anderson",
    fileSize: "1.7 MB",
    relatedTo: "Student",
    relatedToName: "Robert Anderson",
    rejectedDate: "2026-07-15",
    rejectionReason:
      "Passport copy shows expired document. Please upload a valid passport with at least 6 months validity.",
    reuploadRequired: true,
  },
  {
    id: "DOC-017",
    fileName: "transcript_incomplete.pdf",
    fileType: "PDF",
    uploadedBy: "Christopher Moore",
    uploadDate: "2026-07-12",
    category: "Academic",
    status: "Rejected",
    studentName: "Amanda Jackson",
    fileSize: "980 KB",
    relatedTo: "Application",
    relatedToName: "Amanda Jackson",
    rejectedDate: "2026-07-13",
    rejectionReason:
      "Transcript is incomplete. Missing final semester grades. Please upload the complete transcript.",
    reuploadRequired: true,
  },
  {
    id: "DOC-018",
    fileName: "sponsorship_letter_wrong_name.docx",
    fileType: "DOCX",
    uploadedBy: "George White",
    uploadDate: "2026-07-05",
    category: "Financial",
    status: "Rejected",
    studentName: "Patricia Harris",
    fileSize: "1.3 MB",
    relatedTo: "Application",
    relatedToName: "Patricia Harris",
    rejectedDate: "2026-07-06",
    rejectionReason:
      "Sponsorship letter name does not match student name. Please ensure the document matches the student's information.",
    reuploadRequired: false,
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

export default function RejectedDocumentsPage() {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      const matchesSearch =
        doc.fileName.toLowerCase().includes(searchText.toLowerCase()) ||
        doc.studentName.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = !categoryFilter || doc.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchText, categoryFilter]);

  const totalRejected = mockDocuments.length;
  const thisMonthCount = mockDocuments.filter((d) =>
    dayjs(d.rejectedDate).isAfter(dayjs().startOf("month"))
  ).length;

  const rejectionReasons = useMemo(() => {
    const reasons: Record<string, number> = {};
    mockDocuments.forEach((d) => {
      const shortReason = d.rejectionReason.split(".")[0];
      reasons[shortReason] = (reasons[shortReason] || 0) + 1;
    });
    return reasons;
  }, []);

  const mostCommonReason = useMemo(() => {
    const entries = Object.entries(rejectionReasons);
    if (entries.length === 0) return "N/A";
    return entries.sort((a, b) => b[1] - a[1])[0][0];
  }, [rejectionReasons]);

  const reuploadRequiredCount = mockDocuments.filter(
    (d) => d.reuploadRequired
  ).length;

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
      dataIndex: "relatedTo",
      key: "relatedTo",
      render: (_: string, record: Document) => (
        <span>
          {record.relatedTo} — {record.relatedToName}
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
      title: "Uploaded Date",
      dataIndex: "uploadDate",
      key: "uploadDate",
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Rejected Date",
      dataIndex: "rejectedDate",
      key: "rejectedDate",
      render: (date: string) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Rejection Reason",
      dataIndex: "rejectionReason",
      key: "rejectionReason",
      width: 250,
      render: (reason: string) => (
        <Tooltip title={reason}>
          <span
            style={{
              display: "inline-block",
              maxWidth: 200,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              color: "#ff4d4f",
              cursor: "default",
            }}
          >
            {reason}
          </span>
        </Tooltip>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_: unknown, record: Document) => (
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => handleView(record)}
          style={{ transition: "none" }}
        />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Rejected Documents</h1>
          <p className="text-sm text-gray-500 mt-1">
            Documents that failed verification
          </p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Rejected"
          value={String(totalRejected)}
          icon={XCircle}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          label="This Month"
          value={String(thisMonthCount)}
          icon={Clock}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          label="Most Common Reason"
          value={mostCommonReason}
          icon={AlertCircle}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          label="Re-upload Required"
          value={String(reuploadRequiredCount)}
          icon={FileText}
          color="bg-purple-50 text-purple-600"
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
              <strong>Related To:</strong> {selectedDocument.relatedTo} —{" "}
              {selectedDocument.relatedToName}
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
              <strong>Uploaded Date:</strong>{" "}
              {dayjs(selectedDocument.uploadDate).format("MMMM DD, YYYY")}
            </p>
            <p>
              <strong>Rejected Date:</strong>{" "}
              {dayjs(selectedDocument.rejectedDate).format("MMMM DD, YYYY")}
            </p>
            <p>
              <strong>Re-upload Required:</strong>{" "}
              <Tag
                color={selectedDocument.reuploadRequired ? "error" : "default"}
              >
                {selectedDocument.reuploadRequired ? "Yes" : "No"}
              </Tag>
            </p>
            <div
              style={{
                marginTop: 16,
                padding: 12,
                backgroundColor: "#fff2f0",
                border: "1px solid #ffccc7",
                borderRadius: 6,
              }}
            >
              <p style={{ margin: 0, color: "#ff4d4f", fontWeight: 500 }}>
                Rejection Reason:
              </p>
              <p style={{ margin: "8px 0 0 0", color: "#595959" }}>
                {selectedDocument.rejectionReason}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
