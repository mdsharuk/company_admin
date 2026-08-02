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
  message,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  CheckOutlined,
  CloseOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Clock, FileText, AlertCircle } from "lucide-react";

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
  relatedTo: "Student" | "Application" | "Visa";
  relatedToName: string;
}

const mockDocuments: Document[] = [
  {
    id: "DOC-002",
    fileName: "academic_transcript.pdf",
    fileType: "PDF",
    uploadedBy: "Sarah Wilson",
    uploadDate: "2026-07-27",
    category: "Academic",
    status: "Pending",
    studentName: "Jane Smith",
    fileSize: "1.8 MB",
    relatedTo: "Student",
    relatedToName: "Jane Smith",
  },
  {
    id: "DOC-004",
    fileName: "visa_application.docx",
    fileType: "DOCX",
    uploadedBy: "Lisa Anderson",
    uploadDate: "2026-07-25",
    category: "Visa",
    status: "Pending",
    studentName: "Robert Wilson",
    fileSize: "856 KB",
    relatedTo: "Visa",
    relatedToName: "Robert Wilson - Student Visa",
  },
  {
    id: "DOC-006",
    fileName: "bank_statement.pdf",
    fileType: "PDF",
    uploadedBy: "Amanda Garcia",
    uploadDate: "2026-07-23",
    category: "Financial",
    status: "Pending",
    studentName: "Christopher Lee",
    fileSize: "5.6 MB",
    relatedTo: "Student",
    relatedToName: "Christopher Lee",
  },
  {
    id: "DOC-009",
    fileName: "recommendation_letter.pdf",
    fileType: "PDF",
    uploadedBy: "Thomas Clark",
    uploadDate: "2026-07-20",
    category: "Academic",
    status: "Pending",
    studentName: "Sophia Nguyen",
    fileSize: "945 KB",
    relatedTo: "Application",
    relatedToName: "Sophia Nguyen - Masters Application",
  },
  {
    id: "DOC-011",
    fileName: "medical_certificate.pdf",
    fileType: "PDF",
    uploadedBy: "Karen Mitchell",
    uploadDate: "2026-07-18",
    category: "Other",
    status: "Pending",
    studentName: "Andrew Chen",
    fileSize: "2.3 MB",
    relatedTo: "Student",
    relatedToName: "Andrew Chen",
  },
  {
    id: "DOC-012",
    fileName: "sponsorship_letter.pdf",
    fileType: "PDF",
    uploadedBy: "Brian Taylor",
    uploadDate: "2026-07-17",
    category: "Financial",
    status: "Pending",
    studentName: "Olivia Martin",
    fileSize: "1.1 MB",
    relatedTo: "Application",
    relatedToName: "Olivia Martin - PhD Application",
  },
];

const categoryColors: Record<string, string> = {
  Academic: "blue",
  Financial: "orange",
  Visa: "purple",
  Other: "default",
};

const categoryOptions = [
  { value: "Academic", label: "Academic" },
  { value: "Financial", label: "Financial" },
  { value: "Visa", label: "Visa" },
  { value: "Other", label: "Other" },
];

export default function PendingDocumentsPage() {
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [verifyModalOpen, setVerifyModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      const matchesStatus = doc.status === "Pending";
      const matchesSearch =
        doc.fileName.toLowerCase().includes(searchText.toLowerCase()) ||
        doc.studentName.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = !categoryFilter || doc.category === categoryFilter;
      return matchesStatus && matchesSearch && matchesCategory;
    });
  }, [searchText, categoryFilter]);

  const totalPending = mockDocuments.filter(
    (d) => d.status === "Pending"
  ).length;
  const academicCount = mockDocuments.filter(
    (d) => d.status === "Pending" && d.category === "Academic"
  ).length;
  const financialCount = mockDocuments.filter(
    (d) => d.status === "Pending" && d.category === "Financial"
  ).length;
  const visaCount = mockDocuments.filter(
    (d) => d.status === "Pending" && d.category === "Visa"
  ).length;

  const handleVerifyClick = (record: Document) => {
    setSelectedDocument(record);
    setVerifyModalOpen(true);
  };

  const handleVerifyConfirm = () => {
    if (selectedDocument) {
      message.success(`Document ${selectedDocument.fileName} verified successfully`);
    }
    setVerifyModalOpen(false);
    setSelectedDocument(null);
  };

  const handleRejectClick = (record: Document) => {
    setSelectedDocument(record);
    setRejectionReason("");
    setRejectModalOpen(true);
  };

  const handleRejectConfirm = () => {
    if (!rejectionReason.trim()) {
      message.error("Please provide a rejection reason");
      return;
    }
    if (selectedDocument) {
      message.error(`Document ${selectedDocument.fileName} rejected`);
    }
    setRejectModalOpen(false);
    setSelectedDocument(null);
    setRejectionReason("");
  };

  const handleRejectCancel = () => {
    setRejectModalOpen(false);
    setSelectedDocument(null);
    setRejectionReason("");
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
      title: "Related To",
      key: "relatedTo",
      render: (_: unknown, record: Document) => (
        <span>{record.relatedTo} - {record.relatedToName}</span>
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
      title: "Uploaded By",
      dataIndex: "uploadedBy",
      key: "uploadedBy",
    },
    {
      title: "Uploaded Date",
      dataIndex: "uploadDate",
      key: "uploadDate",
      render: (date: string) => {
        const d = new Date(date);
        return d.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "2-digit",
        });
      },
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_: unknown, record: Document) => (
        <Space>
          <Button
            type="text"
            icon={<CheckOutlined />}
            onClick={() => handleVerifyClick(record)}
            style={{ color: "#52c41a", transition: "none" }}
          />
          <Button
            type="text"
            icon={<CloseOutlined />}
            onClick={() => handleRejectClick(record)}
            style={{ color: "#ff4d4f", transition: "none" }}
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
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Pending Documents</h1>
          <p className="text-sm text-gray-500 mt-1">
            Documents awaiting verification
          </p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Pending"
          value={String(totalPending)}
          icon={Clock}
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard
          label="Academic"
          value={String(academicCount)}
          icon={FileText}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Financial"
          value={String(financialCount)}
          icon={AlertCircle}
          color="bg-orange-50 text-orange-600"
        />
        <StatCard
          label="Visa Documents"
          value={String(visaCount)}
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
        title="Verify Document"
        open={verifyModalOpen}
        onOk={handleVerifyConfirm}
        onCancel={() => setVerifyModalOpen(false)}
        okText="Verify"
        okButtonProps={{ style: { transition: "none" } }}
        cancelButtonProps={{ style: { transition: "none" } }}
      >
        <p>Are you sure you want to verify {selectedDocument?.fileName}?</p>
      </Modal>

      <Modal
        title="Reject Document"
        open={rejectModalOpen}
        onOk={handleRejectConfirm}
        onCancel={handleRejectCancel}
        okText="Reject"
        okButtonProps={{ danger: true, style: { transition: "none" } }}
        cancelButtonProps={{ style: { transition: "none" } }}
      >
        <div style={{ marginBottom: 12 }}>
          <p style={{ marginBottom: 8 }}>Rejection Reason <span style={{ color: "#ff4d4f" }}>*</span></p>
          <Input.TextArea
            rows={4}
            placeholder="Enter rejection reason"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
}
