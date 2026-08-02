"use client"

import { useState, useMemo } from "react"
import {
  Table,
  Tag,
  Input,
  Select,
  Space,
  Button,
  Modal,
  Tabs,
} from "antd"
import {
  SearchOutlined,
  ReloadOutlined,
  EyeOutlined,
  FileTextOutlined,
} from "@ant-design/icons"
import {
  StatCard,
  StatCardGrid,
  Card,
  CardPadding,
} from "@/modules/@common"
import Breadcrumb from "@/modules/@common/breadcrumb"
import {
  CheckCircle,
  XCircle,
  BarChart3,
  Trophy,
  Calendar,
  AlertCircle,
} from "lucide-react"
import dayjs from "dayjs"

type VisaType = "Student" | "Visitor" | "Work"

interface ApprovedVisa {
  id: string
  studentName: string
  nationality: string
  destinationCountry: string
  visaType: VisaType
  approvalDate: string
  visaDuration: string
  embassy: string
  agent: string
  submissionDate: string
  passportNumber: string
  applicationNumber: string
}

interface RefusedVisa {
  id: string
  studentName: string
  nationality: string
  destinationCountry: string
  visaType: VisaType
  refusalDate: string
  refusalReason: string
  embassy: string
  agent: string
  submissionDate: string
  passportNumber: string
  applicationNumber: string
  reapplyEligible: boolean
}

const mockApprovedVisas: ApprovedVisa[] = [
  {
    id: "VA-001",
    studentName: "Ahmed Al-Rashid",
    nationality: "Saudi Arabia",
    destinationCountry: "United Kingdom",
    visaType: "Student",
    approvalDate: "2026-04-15",
    visaDuration: "3 years",
    embassy: "British Embassy, Riyadh",
    agent: "Sarah Johnson",
    submissionDate: "2026-03-10",
    passportNumber: "A12345678",
    applicationNumber: "UK-2026-001",
  },
  {
    id: "VA-002",
    studentName: "Nadia Suleiman",
    nationality: "Sudan",
    destinationCountry: "France",
    visaType: "Student",
    approvalDate: "2026-04-10",
    visaDuration: "2 years",
    embassy: "French Embassy, Cairo",
    agent: "Emily Davis",
    submissionDate: "2026-03-15",
    passportNumber: "F45678901",
    applicationNumber: "FR-2026-027",
  },
  {
    id: "VA-003",
    studentName: "Mona Hatoum",
    nationality: "Lebanon",
    destinationCountry: "Germany",
    visaType: "Work",
    approvalDate: "2026-04-05",
    visaDuration: "2 years",
    embassy: "German Embassy, Beirut",
    agent: "Sarah Johnson",
    submissionDate: "2026-02-28",
    passportNumber: "L12345678",
    applicationNumber: "DE-2026-018",
  },
  {
    id: "VA-004",
    studentName: "Huda Al-Zahrani",
    nationality: "Saudi Arabia",
    destinationCountry: "Australia",
    visaType: "Student",
    approvalDate: "2026-04-18",
    visaDuration: "3 years",
    embassy: "Australian Embassy, Riyadh",
    agent: "Emily Davis",
    submissionDate: "2026-03-20",
    passportNumber: "N34567890",
    applicationNumber: "AU-2026-041",
  },
  {
    id: "VA-005",
    studentName: "Yasmin Qassem",
    nationality: "Jordan",
    destinationCountry: "United Kingdom",
    visaType: "Work",
    approvalDate: "2026-04-12",
    visaDuration: "5 years",
    embassy: "British Embassy, Amman",
    agent: "Michael Chen",
    submissionDate: "2026-03-08",
    passportNumber: "P56789012",
    applicationNumber: "UK-2026-038",
  },
]

const mockRefusedVisas: RefusedVisa[] = [
  {
    id: "VR-001",
    studentName: "Yusuf Abed",
    nationality: "Palestine",
    destinationCountry: "United States",
    visaType: "Visitor",
    refusalDate: "2026-03-25",
    refusalReason: "Insufficient financial documentation to support visit. The applicant did not provide adequate bank statements or proof of income for the last 6 months as required.",
    embassy: "US Embassy, Amman",
    agent: "Michael Chen",
    submissionDate: "2026-02-20",
    passportNumber: "E34567890",
    applicationNumber: "US-2026-103",
    reapplyEligible: true,
  },
  {
    id: "VR-002",
    studentName: "Rami George",
    nationality: "Lebanon",
    destinationCountry: "Canada",
    visaType: "Student",
    refusalDate: "2026-04-08",
    refusalReason: "Institution not designated as a learning institution. The university listed in the application is not on the Designated Learning Institutions (DLI) list.",
    embassy: "Canadian Embassy, Beirut",
    agent: "Michael Chen",
    submissionDate: "2026-03-05",
    passportNumber: "M23456789",
    applicationNumber: "CA-2026-019",
    reapplyEligible: true,
  },
  {
    id: "VR-003",
    studentName: "Ali Darwish",
    nationality: "Egypt",
    destinationCountry: "Turkey",
    visaType: "Visitor",
    refusalDate: "2026-04-20",
    refusalReason: "Insufficient justification for visit purpose. The stated purpose of tourism was not supported by hotel bookings or itinerary details.",
    embassy: "Turkish Consulate, Cairo",
    agent: "Sarah Johnson",
    submissionDate: "2026-03-25",
    passportNumber: "O45678901",
    applicationNumber: "TR-2026-031",
    reapplyEligible: false,
  },
]

export default function VisaResultsPage() {
  const [activeTab, setActiveTab] = useState("approved")
  const [searchText, setSearchText] = useState("")
  const [visaTypeFilter, setVisaTypeFilter] = useState<VisaType | "">("")
  const [detailsVisible, setDetailsVisible] = useState(false)
  const [selectedVisa, setSelectedVisa] = useState<ApprovedVisa | RefusedVisa | null>(null)
  const [reasonModalVisible, setReasonModalVisible] = useState(false)
  const [editingRefusal, setEditingRefusal] = useState<RefusedVisa | null>(null)
  const [editingReason, setEditingReason] = useState("")

  const filteredApproved = useMemo(() => {
    return mockApprovedVisas.filter((visa) => {
      const matchesSearch =
        !searchText ||
        visa.studentName.toLowerCase().includes(searchText.toLowerCase())
      const matchesType = !visaTypeFilter || visa.visaType === visaTypeFilter
      return matchesSearch && matchesType
    })
  }, [searchText, visaTypeFilter])

  const filteredRefused = useMemo(() => {
    return mockRefusedVisas.filter((visa) => {
      const matchesSearch =
        !searchText ||
        visa.studentName.toLowerCase().includes(searchText.toLowerCase())
      const matchesType = !visaTypeFilter || visa.visaType === visaTypeFilter
      return matchesSearch && matchesType
    })
  }, [searchText, visaTypeFilter])

  const approvedThisMonth = mockApprovedVisas.filter((v) =>
    dayjs(v.approvalDate).isSame(dayjs(), "month")
  ).length

  const avgProcessingDays = useMemo(() => {
    const days = mockApprovedVisas.map((v) =>
      dayjs(v.approvalDate).diff(dayjs(v.submissionDate), "day")
    )
    return days.length > 0 ? Math.round(days.reduce((a, b) => a + b, 0) / days.length) : 0
  }, [])

  const topDestination = useMemo(() => {
    const counts: Record<string, number> = {}
    mockApprovedVisas.forEach((v) => {
      counts[v.destinationCountry] = (counts[v.destinationCountry] || 0) + 1
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "-"
  }, [])

  const mostCommonReason = useMemo(() => {
    const reasons: Record<string, number> = {}
    mockRefusedVisas.forEach((v) => {
      const key = v.refusalReason.split(".")[0]
      reasons[key] = (reasons[key] || 0) + 1
    })
    const sorted = Object.entries(reasons).sort((a, b) => b[1] - a[1])
    return sorted.length > 0 ? sorted[0][0] : "-"
  }, [])

  const reapplyEligibleCount = mockRefusedVisas.filter((v) => v.reapplyEligible).length

  const handleViewDetails = (record: ApprovedVisa | RefusedVisa) => {
    setSelectedVisa(record)
    setDetailsVisible(true)
  }

  const handleOpenReason = (record: RefusedVisa) => {
    setEditingRefusal(record)
    setEditingReason(record.refusalReason)
    setReasonModalVisible(true)
  }

  const handleSaveReason = () => {
    const index = mockRefusedVisas.findIndex((v) => v.id === editingRefusal?.id)
    if (index !== -1) {
      mockRefusedVisas[index].refusalReason = editingReason
    }
    setReasonModalVisible(false)
    setEditingRefusal(null)
  }

  const approvedColumns = [
    {
      title: "Student",
      dataIndex: "studentName",
      key: "studentName",
      width: 180,
    },
    {
      title: "Country",
      dataIndex: "destinationCountry",
      key: "destinationCountry",
      width: 140,
    },
    {
      title: "Approval Date",
      dataIndex: "approvalDate",
      key: "approvalDate",
      width: 130,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
    },
    {
      title: "Visa Type",
      dataIndex: "visaType",
      key: "visaType",
      width: 110,
    },
    {
      title: "Duration",
      dataIndex: "visaDuration",
      key: "visaDuration",
      width: 100,
    },
    {
      title: "Embassy",
      dataIndex: "embassy",
      key: "embassy",
      width: 200,
    },
    {
      title: "Agent",
      dataIndex: "agent",
      key: "agent",
      width: 140,
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_: unknown, record: ApprovedVisa) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetails(record)}
          style={{ transition: "none" }}
        >
          View
        </Button>
      ),
    },
  ]

  const refusedColumns = [
    {
      title: "Student",
      dataIndex: "studentName",
      key: "studentName",
      width: 180,
    },
    {
      title: "Country",
      dataIndex: "destinationCountry",
      key: "destinationCountry",
      width: 140,
    },
    {
      title: "Refusal Date",
      dataIndex: "refusalDate",
      key: "refusalDate",
      width: 130,
      render: (date: string) => dayjs(date).format("DD MMM YYYY"),
    },
    {
      title: "Refusal Reason",
      dataIndex: "refusalReason",
      key: "refusalReason",
      width: 250,
      render: (reason: string, record: RefusedVisa) => (
        <Button
          type="link"
          icon={<FileTextOutlined />}
          onClick={() => handleOpenReason(record)}
          style={{ transition: "none", textAlign: "left" }}
        >
          {reason.length > 40 ? `${reason.substring(0, 40)}...` : reason}
        </Button>
      ),
    },
    {
      title: "Visa Type",
      dataIndex: "visaType",
      key: "visaType",
      width: 110,
    },
    {
      title: "Embassy",
      dataIndex: "embassy",
      key: "embassy",
      width: 200,
    },
    {
      title: "Agent",
      dataIndex: "agent",
      key: "agent",
      width: 140,
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_: unknown, record: RefusedVisa) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetails(record)}
          style={{ transition: "none" }}
        >
          View
        </Button>
      ),
    },
  ]

  const resetFilters = () => {
    setSearchText("")
    setVisaTypeFilter("")
  }

  const tabItems = [
    {
      key: "approved",
      label: (
        <span>
          <CheckCircle style={{ marginRight: 6 }} />
          Visa Approved
        </span>
      ),
      children: (
        <>
          <StatCardGrid>
            <StatCard
              label="Total Approved"
              value={String(mockApprovedVisas.length)}
              icon={CheckCircle}
              color="bg-green-50 text-green-600"
            />
            <StatCard
              label="This Month"
              value={String(approvedThisMonth)}
              icon={Calendar}
              color="bg-blue-50 text-blue-600"
            />
            <StatCard
              label="Avg Processing Time"
              value={`${avgProcessingDays} days`}
              icon={BarChart3}
              color="bg-purple-50 text-purple-600"
            />
            <StatCard
              label="Top Destination"
              value={topDestination}
              icon={Trophy}
              color="bg-yellow-50 text-yellow-600"
            />
          </StatCardGrid>

          <Card>
            <CardPadding>
              <Table
                columns={approvedColumns}
                dataSource={filteredApproved}
                rowKey="id"
                scroll={{ x: 1100 }}
                pagination={{
                  defaultPageSize: 10,
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "15", "20"],
                  showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                }}
              />
            </CardPadding>
          </Card>
        </>
      ),
    },
    {
      key: "refused",
      label: (
        <span>
          <XCircle style={{ marginRight: 6 }} />
          Visa Refused
        </span>
      ),
      children: (
        <>
          <StatCardGrid>
            <StatCard
              label="Total Refused"
              value={String(mockRefusedVisas.length)}
              icon={XCircle}
              color="bg-red-50 text-red-600"
            />
            <StatCard
              label="Most Common Reason"
              value={mostCommonReason.length > 20 ? `${mostCommonReason.substring(0, 20)}...` : mostCommonReason}
              icon={AlertCircle}
              color="bg-orange-50 text-orange-600"
            />
            <StatCard
              label="Reapply Eligible"
              value={String(reapplyEligibleCount)}
              icon={CheckCircle}
              color="bg-green-50 text-green-600"
            />
          </StatCardGrid>

          <Card>
            <CardPadding>
              <Table
                columns={refusedColumns}
                dataSource={filteredRefused}
                rowKey="id"
                scroll={{ x: 1100 }}
                pagination={{
                  defaultPageSize: 10,
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "15", "20"],
                  showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                }}
              />
            </CardPadding>
          </Card>
        </>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Visa Results</h1>
          <p className="text-sm text-gray-500 mt-1">
            Approved and refused visa applications
          </p>
        </div>
      </div>

      <Card>
        <CardPadding>
          <div className="flex flex-wrap gap-3 mb-4">
            <Input
              placeholder="Search by student name"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="max-w-xs"
              allowClear
            />
            <Select
              placeholder="Visa Type"
              value={visaTypeFilter || undefined}
              onChange={(val) => setVisaTypeFilter(val || "")}
              className="w-40"
              allowClear
              options={[
                { label: "Student", value: "Student" },
                { label: "Visitor", value: "Visitor" },
                { label: "Work", value: "Work" },
              ]}
            />
            <Button
              icon={<ReloadOutlined />}
              onClick={resetFilters}
            >
              Reset
            </Button>
          </div>

          <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />
        </CardPadding>
      </Card>

      <Modal
        title={`Visa Details - ${selectedVisa?.id}`}
        open={detailsVisible}
        onCancel={() => setDetailsVisible(false)}
        footer={[
          <Button
            key="close"
            onClick={() => setDetailsVisible(false)}
            style={{ transition: "none" }}
          >
            Close
          </Button>,
        ]}
        width={640}
      >
        {selectedVisa && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Visa ID</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.id}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Application No.</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.applicationNumber}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Student Name</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.studentName}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Passport No.</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.passportNumber}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Nationality</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.nationality}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Destination</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.destinationCountry}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Visa Type</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.visaType}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Embassy</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.embassy}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Agent</p>
              <p style={{ fontWeight: 500 }}>{selectedVisa.agent}</p>
            </div>
            <div>
              <p style={{ color: "#999", marginBottom: 4 }}>Submitted</p>
              <p style={{ fontWeight: 500 }}>
                {dayjs(selectedVisa.submissionDate).format("DD MMM YYYY")}
              </p>
            </div>
            {"approvalDate" in selectedVisa && (
              <div>
                <p style={{ color: "#999", marginBottom: 4 }}>Approval Date</p>
                <p style={{ fontWeight: 500 }}>
                  {dayjs(selectedVisa.approvalDate).format("DD MMM YYYY")}
                </p>
              </div>
            )}
            {"visaDuration" in selectedVisa && selectedVisa.visaDuration && (
              <div>
                <p style={{ color: "#999", marginBottom: 4 }}>Visa Duration</p>
                <p style={{ fontWeight: 500 }}>{selectedVisa.visaDuration}</p>
              </div>
            )}
            {"refusalDate" in selectedVisa && (
              <div>
                <p style={{ color: "#999", marginBottom: 4 }}>Refusal Date</p>
                <p style={{ fontWeight: 500 }}>
                  {dayjs(selectedVisa.refusalDate).format("DD MMM YYYY")}
                </p>
              </div>
            )}
            {"refusalReason" in selectedVisa && (
              <div style={{ gridColumn: "1 / -1" }}>
                <p style={{ color: "#999", marginBottom: 4 }}>Refusal Reason</p>
                <p style={{ fontWeight: 500, color: "#ff4d4f" }}>
                  {selectedVisa.refusalReason}
                </p>
              </div>
            )}
            {"reapplyEligible" in selectedVisa && (
              <div>
                <p style={{ color: "#999", marginBottom: 4 }}>Reapply Eligible</p>
                <Tag color={(selectedVisa as RefusedVisa).reapplyEligible ? "green" : "red"}>
                  {(selectedVisa as RefusedVisa).reapplyEligible ? "Yes" : "No"}
                </Tag>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        title="Refusal Reason"
        open={reasonModalVisible}
        onCancel={() => setReasonModalVisible(false)}
        onOk={handleSaveReason}
        okText="Save"
        cancelText="Cancel"
        width={600}
      >
        <div style={{ marginBottom: 12 }}>
          <p style={{ color: "#999", marginBottom: 4 }}>Student</p>
          <p style={{ fontWeight: 500 }}>{editingRefusal?.studentName}</p>
        </div>
        <div style={{ marginBottom: 12 }}>
          <p style={{ color: "#999", marginBottom: 4 }}>Application No.</p>
          <p style={{ fontWeight: 500 }}>{editingRefusal?.applicationNumber}</p>
        </div>
        <div>
          <p style={{ color: "#999", marginBottom: 4 }}>Refusal Reason</p>
          <Input.TextArea
            value={editingReason}
            onChange={(e) => setEditingReason(e.target.value)}
            rows={4}
            style={{ resize: "none" }}
          />
        </div>
      </Modal>
    </div>
  )
}
