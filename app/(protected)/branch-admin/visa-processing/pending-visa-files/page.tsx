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
  Tabs,
  DatePicker,
  TimePicker,
  Checkbox,
  Progress,
  message,
} from "antd";
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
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
  Clock,
  FileText,
  AlertCircle,
  Timer,
  Calendar,
  CheckCircle,
  ClipboardCheck,
} from "lucide-react";

const { TabPane } = Tabs;
const { RangePicker } = DatePicker;

const statusColors: Record<string, string> = {
  pending: "warning",
  processing: "processing",
  completed: "success",
  missed: "error",
  scheduled: "blue",
};

const biometricStatusColors: Record<string, string> = {
  Scheduled: "blue",
  Completed: "success",
  Missed: "error",
};

const medicalStatusColors: Record<string, string> = {
  Scheduled: "blue",
  Completed: "success",
  Missed: "error",
};

interface VisaFile {
  key: string;
  student: string;
  destination: string;
  visaType: string;
  officer: string;
  daysPending: number;
  status: string;
  checklist: Record<string, boolean>;
}

interface BiometricEntry {
  key: string;
  student: string;
  destination: string;
  officer: string;
  biometricDate: string;
  biometricTime: string;
  status: string;
  notes: string;
}

interface MedicalEntry {
  key: string;
  student: string;
  destination: string;
  officer: string;
  medicalDate: string;
  medicalTime: string;
  status: string;
  notes: string;
}

const initialVisaFiles: VisaFile[] = [
  {
    key: "1",
    student: "Ahmad Khan",
    destination: "Canada",
    visaType: "Study Permit",
    officer: "Sarah Johnson",
    daysPending: 12,
    status: "pending",
    checklist: {
      passportCopy: true,
      academicTranscripts: true,
      financialProof: false,
      englishProficiency: true,
      statementOfPurpose: false,
      recommendationLetters: false,
      medicalCertificate: false,
      passportPhotos: true,
    },
  },
  {
    key: "2",
    student: "Fatima Al-Rashid",
    destination: "United Kingdom",
    visaType: "Tier 4 Student",
    officer: "Michael Chen",
    daysPending: 8,
    status: "processing",
    checklist: {
      passportCopy: true,
      academicTranscripts: true,
      financialProof: true,
      englishProficiency: true,
      statementOfPurpose: true,
      recommendationLetters: false,
      medicalCertificate: false,
      passportPhotos: false,
    },
  },
  {
    key: "3",
    student: "Omar Hassan",
    destination: "Australia",
    visaType: "Subclass 500",
    officer: "Emily Davis",
    daysPending: 20,
    status: "pending",
    checklist: {
      passportCopy: true,
      academicTranscripts: false,
      financialProof: false,
      englishProficiency: false,
      statementOfPurpose: false,
      recommendationLetters: false,
      medicalCertificate: false,
      passportPhotos: false,
    },
  },
  {
    key: "4",
    student: "Layla Ibrahim",
    destination: "Germany",
    visaType: "Student Visa",
    officer: "Sarah Johnson",
    daysPending: 5,
    status: "processing",
    checklist: {
      passportCopy: true,
      academicTranscripts: true,
      financialProof: true,
      englishProficiency: true,
      statementOfPurpose: true,
      recommendationLetters: true,
      medicalCertificate: false,
      passportPhotos: true,
    },
  },
  {
    key: "5",
    student: "Yusuf Ahmed",
    destination: "United States",
    visaType: "F-1 Student",
    officer: "Michael Chen",
    daysPending: 15,
    status: "pending",
    checklist: {
      passportCopy: true,
      academicTranscripts: true,
      financialProof: false,
      englishProficiency: true,
      statementOfPurpose: false,
      recommendationLetters: false,
      medicalCertificate: false,
      passportPhotos: false,
    },
  },
  {
    key: "6",
    student: "Amina Osman",
    destination: "Canada",
    visaType: "Study Permit",
    officer: "Emily Davis",
    daysPending: 3,
    status: "processing",
    checklist: {
      passportCopy: true,
      academicTranscripts: true,
      financialProof: true,
      englishProficiency: true,
      statementOfPurpose: true,
      recommendationLetters: true,
      medicalCertificate: true,
      passportPhotos: true,
    },
  },
];

const initialBiometrics: BiometricEntry[] = [
  {
    key: "1",
    student: "Ahmad Khan",
    destination: "Canada",
    officer: "Sarah Johnson",
    biometricDate: "2026-08-05",
    biometricTime: "09:00",
    status: "Scheduled",
    notes: "Bring original passport",
  },
  {
    key: "2",
    student: "Fatima Al-Rashid",
    destination: "United Kingdom",
    officer: "Michael Chen",
    biometricDate: "2026-08-06",
    biometricTime: "10:30",
    status: "Scheduled",
    notes: "UK Visa Application Centre",
  },
  {
    key: "3",
    student: "Omar Hassan",
    destination: "Australia",
    officer: "Emily Davis",
    biometricDate: "2026-08-04",
    biometricTime: "14:00",
    status: "Completed",
    notes: "Biometrics submitted successfully",
  },
  {
    key: "4",
    student: "Layla Ibrahim",
    destination: "Germany",
    officer: "Sarah Johnson",
    biometricDate: "2026-07-30",
    biometricTime: "11:00",
    status: "Missed",
    notes: "Student did not attend",
  },
  {
    key: "5",
    student: "Yusuf Ahmed",
    destination: "United States",
    officer: "Michael Chen",
    biometricDate: "2026-08-07",
    biometricTime: "08:30",
    status: "Scheduled",
    notes: "US Embassy appointment",
  },
];

const initialMedicals: MedicalEntry[] = [
  {
    key: "1",
    student: "Ahmad Khan",
    destination: "Canada",
    officer: "Sarah Johnson",
    medicalDate: "2026-08-08",
    medicalTime: "09:30",
    status: "Scheduled",
    notes: "Panel physician appointment",
  },
  {
    key: "2",
    student: "Fatima Al-Rashid",
    destination: "United Kingdom",
    officer: "Michael Chen",
    medicalDate: "2026-08-10",
    medicalTime: "11:00",
    status: "Scheduled",
    notes: "TB test required",
  },
  {
    key: "3",
    student: "Omar Hassan",
    destination: "Australia",
    officer: "Emily Davis",
    medicalDate: "2026-08-03",
    medicalTime: "10:00",
    status: "Completed",
    notes: "Medical cleared",
  },
  {
    key: "4",
    student: "Layla Ibrahim",
    destination: "Germany",
    officer: "Sarah Johnson",
    medicalDate: "2026-08-12",
    medicalTime: "13:30",
    status: "Scheduled",
    notes: "Full medical examination",
  },
  {
    key: "5",
    student: "Yusuf Ahmed",
    destination: "United States",
    officer: "Michael Chen",
    medicalDate: "2026-07-28",
    medicalTime: "09:00",
    status: "Missed",
    notes: "Reschedule needed",
  },
];

const checklistLabels: Record<string, string> = {
  passportCopy: "Passport Copy",
  academicTranscripts: "Academic Transcripts",
  financialProof: "Financial Proof",
  englishProficiency: "English Proficiency Certificate",
  statementOfPurpose: "Statement of Purpose",
  recommendationLetters: "Recommendation Letters",
  medicalCertificate: "Medical Certificate",
  passportPhotos: "Passport Photos",
};

const PendingVisaFilesPage: React.FC = () => {
  const [visaFiles, setVisaFiles] = useState<VisaFile[]>(initialVisaFiles);
  const [biometrics, setBiometrics] = useState<BiometricEntry[]>(initialBiometrics);
  const [medicalRecords, setMedicalRecords] = useState<MedicalEntry[]>(initialMedicals);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [destinationFilter, setDestinationFilter] = useState<string>("all");
  const [checklistModalVisible, setChecklistModalVisible] = useState(false);
  const [selectedFile, setSelectedFile] = useState<VisaFile | null>(null);
  const [activeTab, setActiveTab] = useState("visa-preparation");

  const filteredVisaFiles = useMemo(() => {
    return visaFiles.filter((file) => {
      const matchesSearch =
        file.student.toLowerCase().includes(searchText.toLowerCase()) ||
        file.visaType.toLowerCase().includes(searchText.toLowerCase()) ||
        file.officer.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || file.status === statusFilter;
      const matchesDestination =
        destinationFilter === "all" || file.destination === destinationFilter;
      return matchesSearch && matchesStatus && matchesDestination;
    });
  }, [visaFiles, searchText, statusFilter, destinationFilter]);

  const filteredBiometrics = useMemo(() => {
    return biometrics.filter((entry) => {
      const matchesSearch =
        entry.student.toLowerCase().includes(searchText.toLowerCase()) ||
        entry.officer.toLowerCase().includes(searchText.toLowerCase());
      return matchesSearch;
    });
  }, [biometrics, searchText]);

  const filteredMedicals = useMemo(() => {
    return medicalRecords.filter((entry) => {
      const matchesSearch =
        entry.student.toLowerCase().includes(searchText.toLowerCase()) ||
        entry.officer.toLowerCase().includes(searchText.toLowerCase());
      return matchesSearch;
    });
  }, [medicalRecords, searchText]);

  const totalPending = visaFiles.filter(
    (f) => f.status === "pending"
  ).length;
  const awaitingDocs = visaFiles.filter((f) => {
    const completed = Object.values(f.checklist).filter(Boolean).length;
    return completed < 8 && f.status !== "completed";
  }).length;
  const biometricsDone = biometrics.filter(
    (b) => b.status === "Completed"
  ).length;
  const medicalsDone = medicalRecords.filter(
    (m) => m.status === "Completed"
  ).length;

  const getCompletionPercentage = (checklist: Record<string, boolean>) => {
    const completed = Object.values(checklist).filter(Boolean).length;
    const total = Object.keys(checklist).length;
    return Math.round((completed / total) * 100);
  };

  const handleChecklistToggle = (fileKey: string, item: string) => {
    setVisaFiles((prev) =>
      prev.map((file) =>
        file.key === fileKey
          ? {
              ...file,
              checklist: {
                ...file.checklist,
                [item]: !file.checklist[item],
              },
            }
          : file
      )
    );
    setSelectedFile((prev) =>
      prev && prev.key === fileKey
        ? {
            ...prev,
            checklist: {
              ...prev.checklist,
              [item]: !prev.checklist[item],
            },
          }
        : prev
    );
  };

  const handleBiometricStatusChange = (
    key: string,
    newStatus: string
  ) => {
    setBiometrics((prev) =>
      prev.map((entry) =>
        entry.key === key ? { ...entry, status: newStatus } : entry
      )
    );
    message.success("Biometric status updated");
  };

  const handleMedicalStatusChange = (
    key: string,
    newStatus: string
  ) => {
    setMedicalRecords((prev) =>
      prev.map((entry) =>
        entry.key === key ? { ...entry, status: newStatus } : entry
      )
    );
    message.success("Medical status updated");
  };

  const openChecklistModal = (file: VisaFile) => {
    setSelectedFile(file);
    setChecklistModalVisible(true);
  };

  const visaFileColumns = [
    {
      title: "Student",
      dataIndex: "student",
      key: "student",
      width: 150,
      ellipsis: true,
      sorter: (a: VisaFile, b: VisaFile) =>
        a.student.localeCompare(b.student),
    },
    {
      title: "Destination",
      dataIndex: "destination",
      key: "destination",
      width: 140,
      ellipsis: true,
      filters: [
        { text: "Canada", value: "Canada" },
        { text: "United Kingdom", value: "United Kingdom" },
        { text: "Australia", value: "Australia" },
        { text: "Germany", value: "Germany" },
        { text: "United States", value: "United States" },
      ],
      onFilter: (value: any, record: VisaFile) =>
        record.destination === value,
    },
    {
      title: "Visa Type",
      dataIndex: "visaType",
      key: "visaType",
      width: 120,
      ellipsis: true,
    },
    {
      title: "Officer",
      dataIndex: "officer",
      key: "officer",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Days Pending",
      dataIndex: "daysPending",
      key: "daysPending",
      width: 110,
      sorter: (a: VisaFile, b: VisaFile) =>
        a.daysPending - b.daysPending,
      render: (days: number) => (
        <span
          className={
            days > 14
              ? "text-red-500 font-semibold"
              : days > 7
              ? "text-orange-500"
              : "text-green-600"
          }
        >
          {days} days
        </span>
      ),
    },
    {
      title: "Progress",
      key: "progress",
      width: 150,
      render: (_: any, record: VisaFile) => {
        const percentage = getCompletionPercentage(record.checklist);
        return (
          <Progress
            percent={percentage}
            size="small"
            status={percentage === 100 ? "success" : "active"}
          />
        );
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status: string) => (
        <Tag color={statusColors[status]}>{status.toUpperCase()}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right" as const,
      render: (_: any, record: VisaFile) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            style={{ transition: "none" }}
            onClick={() => openChecklistModal(record)}
          >
            Checklist
          </Button>
        </Space>
      ),
    },
  ];

  const biometricColumns = [
    {
      title: "Student",
      dataIndex: "student",
      key: "student",
      width: 150,
      ellipsis: true,
    },
    {
      title: "Destination",
      dataIndex: "destination",
      key: "destination",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Officer",
      dataIndex: "officer",
      key: "officer",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Biometric Date",
      dataIndex: "biometricDate",
      key: "biometricDate",
      width: 130,
      render: (date: string) => (
        <span>
          <CalendarOutlined className="mr-1" />
          {date}
        </span>
      ),
    },
    {
      title: "Biometric Time",
      dataIndex: "biometricTime",
      key: "biometricTime",
      width: 110,
      render: (time: string) => (
        <span>
          <ClockCircleOutlined className="mr-1" />
          {time}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status: string, record: BiometricEntry) => (
        <Select
          value={status}
          style={{ width: 120 }}
          onChange={(value) =>
            handleBiometricStatusChange(record.key, value)
          }
        >
          <Select.Option value="Scheduled">Scheduled</Select.Option>
          <Select.Option value="Completed">Completed</Select.Option>
          <Select.Option value="Missed">Missed</Select.Option>
        </Select>
      ),
    },
    {
      title: "Notes",
      dataIndex: "notes",
      key: "notes",
      width: 200,
      ellipsis: true,
    },
  ];

  const medicalColumns = [
    {
      title: "Student",
      dataIndex: "student",
      key: "student",
      width: 150,
      ellipsis: true,
    },
    {
      title: "Destination",
      dataIndex: "destination",
      key: "destination",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Officer",
      dataIndex: "officer",
      key: "officer",
      width: 140,
      ellipsis: true,
    },
    {
      title: "Medical Date",
      dataIndex: "medicalDate",
      key: "medicalDate",
      width: 130,
      render: (date: string) => (
        <span>
          <CalendarOutlined className="mr-1" />
          {date}
        </span>
      ),
    },
    {
      title: "Medical Time",
      dataIndex: "medicalTime",
      key: "medicalTime",
      width: 110,
      render: (time: string) => (
        <span>
          <ClockCircleOutlined className="mr-1" />
          {time}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status: string, record: MedicalEntry) => (
        <Select
          value={status}
          style={{ width: 120 }}
          onChange={(value) =>
            handleMedicalStatusChange(record.key, value)
          }
        >
          <Select.Option value="Scheduled">Scheduled</Select.Option>
          <Select.Option value="Completed">Completed</Select.Option>
          <Select.Option value="Missed">Missed</Select.Option>
        </Select>
      ),
    },
    {
      title: "Notes",
      dataIndex: "notes",
      key: "notes",
      width: 200,
      ellipsis: true,
    },
  ];

  const tabItems = [
    {
      key: "visa-preparation",
      label: (
        <span>
          <FileText className="inline mr-1" />
          Visa Preparation
        </span>
      ),
      children: (
        <Card>
          <CardPadding>
            <div className="flex flex-wrap gap-3 mb-4">
              <Input
                placeholder="Search students..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) =>
                  setSearchText(e.target.value)
                }
                className="max-w-xs"
              />
              <Select
                value={statusFilter}
                onChange={setStatusFilter}
                className="w-36"
              >
                <Select.Option value="all">
                  All Status
                </Select.Option>
                <Select.Option value="pending">
                  Pending
                </Select.Option>
                <Select.Option value="processing">
                  Processing
                </Select.Option>
                <Select.Option value="completed">
                  Completed
                </Select.Option>
              </Select>
              <Select
                value={destinationFilter}
                onChange={setDestinationFilter}
                className="w-44"
              >
                <Select.Option value="all">
                  All Destinations
                </Select.Option>
                <Select.Option value="Canada">
                  Canada
                </Select.Option>
                <Select.Option value="United Kingdom">
                  United Kingdom
                </Select.Option>
                <Select.Option value="Australia">
                  Australia
                </Select.Option>
                <Select.Option value="Germany">
                  Germany
                </Select.Option>
                <Select.Option value="United States">
                  United States
                </Select.Option>
              </Select>
              <Button
                icon={<ReloadOutlined />}
              >
                Refresh
              </Button>
            </div>
            <Table
              columns={visaFileColumns}
              dataSource={filteredVisaFiles}
              scroll={{ x: 1100 }}
              pagination={{
                defaultPageSize: 10,
                showSizeChanger: true,
                pageSizeOptions: ["10", "15", "20"],
                showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
              }}
              rowKey="key"
            />
          </CardPadding>
        </Card>
      ),
    },
    {
      key: "biometric-schedule",
      label: (
        <span>
          <ClipboardCheck className="inline mr-1" />
          Biometric Schedule
        </span>
      ),
      children: (
        <Card>
          <CardPadding>
            <div className="flex flex-wrap gap-3 mb-4">
              <Input
                placeholder="Search students..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) =>
                  setSearchText(e.target.value)
                }
                className="max-w-xs"
              />
              <Button
                icon={<ReloadOutlined />}
              >
                Refresh
              </Button>
            </div>
            <Table
              columns={biometricColumns}
              dataSource={filteredBiometrics}
              scroll={{ x: 1100 }}
              pagination={{
                defaultPageSize: 10,
                showSizeChanger: true,
                pageSizeOptions: ["10", "15", "20"],
                showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
              }}
              rowKey="key"
            />
          </CardPadding>
        </Card>
      ),
    },
    {
      key: "medical-schedule",
      label: (
        <span>
          <CheckCircle className="inline mr-1" />
          Medical Schedule
        </span>
      ),
      children: (
        <Card>
          <CardPadding>
            <div className="flex flex-wrap gap-3 mb-4">
              <Input
                placeholder="Search students..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) =>
                  setSearchText(e.target.value)
                }
                className="max-w-xs"
              />
              <Button
                icon={<ReloadOutlined />}
              >
                Refresh
              </Button>
            </div>
            <Table
              columns={medicalColumns}
              dataSource={filteredMedicals}
              scroll={{ x: 1100 }}
              pagination={{
                defaultPageSize: 10,
                showSizeChanger: true,
                pageSizeOptions: ["10", "15", "20"],
                showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
              }}
              rowKey="key"
            />
          </CardPadding>
        </Card>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Pending Visa Files</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track pending visa files, biometric and medical appointments
          </p>
        </div>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Pending"
          value={totalPending.toString()}
          icon={Clock}
          color="text-orange-500"
        />
        <StatCard
          label="Awaiting Documents"
          value={awaitingDocs.toString()}
          icon={FileText}
          color="text-blue-500"
        />
        <StatCard
          label="Biometrics Done"
          value={biometricsDone.toString()}
          icon={ClipboardCheck}
          color="text-green-500"
        />
        <StatCard
          label="Medical Done"
          value={medicalsDone.toString()}
          icon={CheckCircle}
          color="text-purple-500"
        />
      </StatCardGrid>

      <Card>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
        />
      </Card>

      <Modal
        title={
          <span>
            <ClipboardCheck className="inline mr-2" />
            Visa Checklist - {selectedFile?.student}
          </span>
        }
        open={checklistModalVisible}
        onCancel={() => {
          setChecklistModalVisible(false);
          setSelectedFile(null);
        }}
        footer={[
          <Button
            key="close"
            onClick={() => {
              setChecklistModalVisible(false);
              setSelectedFile(null);
            }}
            style={{ transition: "none" }}
          >
            Close
          </Button>,
        ]}
        width={600}
      >
        {selectedFile && (
          <div>
            <div className="mb-4">
              <p className="text-sm text-gray-500 mb-1">
                {selectedFile.destination} - {selectedFile.visaType}
              </p>
              <Progress
                percent={getCompletionPercentage(
                  selectedFile.checklist
                )}
                status={
                  getCompletionPercentage(selectedFile.checklist) ===
                  100
                    ? "success"
                    : "active"
                }
                className="mb-2"
              />
              <p className="text-xs text-gray-400">
                {Object.values(selectedFile.checklist).filter(Boolean).length}{" "}
                of {Object.keys(selectedFile.checklist).length}{" "}
                documents completed
              </p>
            </div>
            <div className="space-y-3">
              {Object.entries(checklistLabels).map(
                ([key, label]) => (
                  <div
                    key={key}
                    className="flex items-center p-2 rounded hover:bg-gray-50"
                  >
                    <Checkbox
                      checked={selectedFile.checklist[key]}
                      onChange={() =>
                        handleChecklistToggle(
                          selectedFile.key,
                          key
                        )
                      }
                    >
                      <span
                        className={
                          selectedFile.checklist[key]
                            ? "line-through text-gray-400"
                            : ""
                        }
                      >
                        {label}
                      </span>
                    </Checkbox>
                    {selectedFile.checklist[key] && (
                      <CheckOutlined className="ml-auto text-green-500" />
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PendingVisaFilesPage;
