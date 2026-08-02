"use client";

import React, { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  Table,
  Tag,
  Tabs,
  Modal,
  message,
  Timeline,
  Radio,
} from "antd";
import {
  ArrowLeft,
  Save,
  Plus,
  Upload as UploadIcon,
  Trash2,
  Download,
} from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────────

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  counsellor: string;
  university: string;
  program: string;
  country: string;
  avatar: string;
}

interface AcademicRecord {
  key: string;
  degree: string;
  institution: string;
  year: string;
  gpa: string;
}

interface EnglishTest {
  key: string;
  testName: string;
  score: string;
  date: string;
  expiry: string;
}

interface DocumentRecord {
  key: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
}

interface Application {
  key: string;
  university: string;
  program: string;
  status: string;
  date: string;
  decision: string;
}

interface VisaRecord {
  key: string;
  visaType: string;
  status: string;
  country: string;
  appliedDate: string;
  expiry: string;
}

interface Invoice {
  key: string;
  description: string;
  amount: string;
  status: string;
  date: string;
}

interface Note {
  key: string;
  author: string;
  date: string;
  content: string;
}

// ─── Mock Data ──────────────────────────────────────────────────────────────────

const studentData: Student = {
  id: "STU-001",
  name: "Mariam Saeed",
  email: "mariam.saeed@email.com",
  phone: "+971 50 123 4567",
  status: "Active",
  counsellor: "Ali Khan",
  university: "University of Toronto",
  program: "MBA",
  country: "Canada",
  avatar: "MS",
};

const academicRecords: AcademicRecord[] = [
  {
    key: "1",
    degree: "Bachelor of Science",
    institution: "American University of Sharjah",
    year: "2018 - 2022",
    gpa: "3.6 / 4.0",
  },
  {
    key: "2",
    degree: "High School Diploma",
    institution: "Dubai International Academy",
    year: "2016 - 2018",
    gpa: "92%",
  },
];

const englishTests: EnglishTest[] = [
  {
    key: "1",
    testName: "IELTS",
    score: "7.0",
    date: "2024-09-15",
    expiry: "2026-09-15",
  },
];

const documents: DocumentRecord[] = [
  { key: "1", name: "Passport Copy", type: "PDF", uploadDate: "2025-01-10", size: "1.2 MB" },
  { key: "2", name: "Transcript", type: "PDF", uploadDate: "2025-01-12", size: "2.4 MB" },
  { key: "3", name: "IELTS Certificate", type: "PDF", uploadDate: "2025-01-15", size: "890 KB" },
  { key: "4", name: "SOP Draft", type: "DOCX", uploadDate: "2025-02-01", size: "156 KB" },
];

const applications: Application[] = [
  {
    key: "1",
    university: "University of Toronto",
    program: "MBA",
    status: "Under Review",
    date: "2025-02-10",
    decision: "Pending",
  },
  {
    key: "2",
    university: "McGill University",
    program: "MBA",
    status: "Submitted",
    date: "2025-02-15",
    decision: "Pending",
  },
];

const visaRecords: VisaRecord[] = [
  {
    key: "1",
    visaType: "Student Visa",
    status: "Applied",
    country: "Canada",
    appliedDate: "2025-03-01",
    expiry: "—",
  },
];

const invoices: Invoice[] = [
  { key: "1", description: "Consultation Fee", amount: "AED 2,000", status: "Paid", date: "2025-01-05" },
  { key: "2", description: "University Application Fee", amount: "AED 3,500", status: "Paid", date: "2025-02-10" },
  { key: "3", description: "Visa Processing Fee", amount: "AED 4,000", status: "Pending", date: "2025-03-01" },
  { key: "4", description: "Service Package - Premium", amount: "AED 8,000", status: "Pending", date: "2025-03-15" },
];

const notes: Note[] = [
  {
    key: "1",
    author: "Ali Khan",
    date: "2025-02-10",
    content: "Student is very keen on University of Toronto MBA program. Discussed scholarship options.",
  },
  {
    key: "2",
    author: "Sara Ahmed",
    date: "2025-03-01",
    content: "Visa application submitted. Awaiting biometrics appointment confirmation.",
  },
];

// ─── Status Colors ──────────────────────────────────────────────────────────────

const statusColorMap: Record<string, string> = {
  Active: "green",
  Completed: "blue",
  Cancelled: "red",
  Inactive: "default",
  "Under Review": "processing",
  Submitted: "cyan",
  Pending: "orange",
  Paid: "green",
  Applied: "processing",
  Approved: "green",
  Rejected: "red",
};

// ─── Helper ─────────────────────────────────────────────────────────────────────

function sectionCardStyle(): React.CSSProperties {
  return { backgroundColor: "#f9fafb", borderRadius: 8, padding: 16 };
}

function labelStyle(): React.CSSProperties {
  return { fontSize: 12, color: "#6b7280", marginBottom: 2, fontWeight: 500 };
}

function valueStyle(): React.CSSProperties {
  return { fontSize: 14, fontWeight: 500, color: "#111827", marginTop: 2 };
}

// ─── Page Component ─────────────────────────────────────────────────────────────

export default function StudentProfilePage() {
  const router = useRouter();
  const params = useParams();
  const studentId = params?.id as string;

  // Local editable state
  const [editPersonal, setEditPersonal] = useState(false);
  const [editContact, setEditContact] = useState(false);
  const [editPreferences, setEditPreferences] = useState(false);

  const [personalInfo, setPersonalInfo] = useState({
    dob: "1998-05-20",
    gender: "Female",
    nationality: "Emirati",
    maritalStatus: "Single",
  });

  const [contactInfo, setContactInfo] = useState({
    phone: studentData.phone,
    email: studentData.email,
    address: "Al Nahda, Villa 14",
    city: "Dubai",
    postalCode: "12345",
  });

  const [preferences, setPreferences] = useState({
    preferredCountry: "Canada",
    course: "MBA",
    intake: "Fall 2025",
    budget: "CAD 60,000 - 80,000",
  });

  // Modal visibility states
  const [academicModal, setAcademicModal] = useState(false);
  const [testModal, setTestModal] = useState(false);
  const [applicationModal, setApplicationModal] = useState(false);
  const [visaModal, setVisaModal] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [statusModal, setStatusModal] = useState(false);

  const [currentStatus, setCurrentStatus] = useState("Active");
  const [newStatus, setNewStatus] = useState("Active");
  const [noteText, setNoteText] = useState("");
  const [academicRecordsList, setAcademicRecordsList] = useState(academicRecords);
  const [englishTestList, setEnglishTestList] = useState(englishTests);
  const [applicationsList, setApplicationsList] = useState(applications);
  const [visaList, setVisaList] = useState(visaRecords);
  const [notesList, setNotesList] = useState<Note[]>(notes);
  const [documentsList] = useState(documents);

  // ── Modal form states ───────────────────────────────────────────────────────
  const [newAcademic, setNewAcademic] = useState({
    degree: "",
    institution: "",
    year: "",
    gpa: "",
  });
  const [newTest, setNewTest] = useState({
    testName: "IELTS",
    score: "",
    date: "",
    expiry: "",
  });
  const [newApplication, setNewApplication] = useState({
    university: "",
    program: "",
    status: "Submitted",
    date: "",
    decision: "Pending",
  });
  const [newVisa, setNewVisa] = useState({
    visaType: "Student Visa",
    status: "Applied",
    country: "",
    appliedDate: "",
    expiry: "",
  });

  // ── Delete handlers ─────────────────────────────────────────────────────────
  const handleDeleteAcademic = (key: string) => {
    setAcademicRecordsList((prev) => prev.filter((r) => r.key !== key));
    message.success("Academic record removed");
  };

  const handleDeleteTest = (key: string) => {
    setEnglishTestList((prev) => prev.filter((t) => t.key !== key));
    message.success("Test record removed");
  };

  const handleDeleteApplication = (key: string) => {
    setApplicationsList((prev) => prev.filter((a) => a.key !== key));
    message.success("Application removed");
  };

  const handleDeleteVisa = (key: string) => {
    setVisaList((prev) => prev.filter((v) => v.key !== key));
    message.success("Visa record removed");
  };

  const handleDeleteDocument = (_key: string) => {
    message.success("Document deleted");
  };

  const handleDownloadDocument = (name: string) => {
    message.info(`Downloading ${name}...`);
  };

  // ── Add handlers ────────────────────────────────────────────────────────────
  const handleAddAcademic = () => {
    if (!newAcademic.degree || !newAcademic.institution) {
      message.warning("Please fill in required fields");
      return;
    }
    setAcademicRecordsList((prev) => [
      ...prev,
      { ...newAcademic, key: Date.now().toString() },
    ]);
    setNewAcademic({ degree: "", institution: "", year: "", gpa: "" });
    setAcademicModal(false);
    message.success("Academic record added");
  };

  const handleAddTest = () => {
    if (!newTest.score || !newTest.date) {
      message.warning("Please fill in required fields");
      return;
    }
    setEnglishTestList((prev) => [
      ...prev,
      { ...newTest, key: Date.now().toString() },
    ]);
    setNewTest({ testName: "IELTS", score: "", date: "", expiry: "" });
    setTestModal(false);
    message.success("Test result added");
  };

  const handleAddApplication = () => {
    if (!newApplication.university || !newApplication.program) {
      message.warning("Please fill in required fields");
      return;
    }
    setApplicationsList((prev) => [
      ...prev,
      { ...newApplication, key: Date.now().toString() },
    ]);
    setNewApplication({
      university: "",
      program: "",
      status: "Submitted",
      date: "",
      decision: "Pending",
    });
    setApplicationModal(false);
    message.success("Application added");
  };

  const handleAddVisa = () => {
    if (!newVisa.country || !newVisa.appliedDate) {
      message.warning("Please fill in required fields");
      return;
    }
    setVisaList((prev) => [
      ...prev,
      { ...newVisa, key: Date.now().toString() },
    ]);
    setNewVisa({
      visaType: "Student Visa",
      status: "Applied",
      country: "",
      appliedDate: "",
      expiry: "",
    });
    setVisaModal(false);
    message.success("Visa record added");
  };

  const handleAddNote = () => {
    if (!noteText.trim()) {
      message.warning("Please enter a note");
      return;
    }
    setNotesList((prev) => [
      {
        key: Date.now().toString(),
        author: "Current User",
        date: new Date().toISOString().split("T")[0],
        content: noteText,
      },
      ...prev,
    ]);
    setNoteText("");
    setNoteModal(false);
    message.success("Note added");
  };

  const handleStatusChange = () => {
    setCurrentStatus(newStatus);
    setStatusModal(false);
    message.success(`Status changed to ${newStatus}`);
  };

  // ── Inline input style ──────────────────────────────────────────────────────
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "6px 10px",
    border: "1px solid #d1d5db",
    borderRadius: 6,
    fontSize: 14,
    outline: "none",
  };

  // ── Academic Table Columns ──────────────────────────────────────────────────
  const academicColumns = [
    { title: "Degree", dataIndex: "degree", key: "degree" },
    { title: "Institution", dataIndex: "institution", key: "institution" },
    { title: "Year", dataIndex: "year", key: "year" },
    { title: "GPA / Score", dataIndex: "gpa", key: "gpa" },
    {
      title: "Action",
      key: "action",
      width: 80,
      render: (_: unknown, record: AcademicRecord) => (
        <button
          onClick={() => handleDeleteAcademic(record.key)}
          style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer" }}
        >
          <Trash2 size={16} />
        </button>
      ),
    },
  ];

  // ── English Test Columns ────────────────────────────────────────────────────
  const testColumns = [
    { title: "Test Name", dataIndex: "testName", key: "testName" },
    { title: "Score", dataIndex: "score", key: "score" },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Expiry", dataIndex: "expiry", key: "expiry" },
    {
      title: "Action",
      key: "action",
      width: 80,
      render: (_: unknown, record: EnglishTest) => (
        <button
          onClick={() => handleDeleteTest(record.key)}
          style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer" }}
        >
          <Trash2 size={16} />
        </button>
      ),
    },
  ];

  // ── Document Columns ────────────────────────────────────────────────────────
  const documentColumns = [
    { title: "Document Name", dataIndex: "name", key: "name" },
    { title: "Type", dataIndex: "type", key: "type", width: 100 },
    { title: "Upload Date", dataIndex: "uploadDate", key: "uploadDate", width: 130 },
    { title: "Size", dataIndex: "size", key: "size", width: 100 },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_: unknown, record: DocumentRecord) => (
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => handleDownloadDocument(record.name)}
            style={{ color: "#0B3A5D", background: "none", border: "none", cursor: "pointer" }}
            title="Download"
          >
            <Download size={16} />
          </button>
          <button
            onClick={() => handleDeleteDocument(record.key)}
            style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer" }}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // ── Application Columns ─────────────────────────────────────────────────────
  const applicationColumns = [
    { title: "University", dataIndex: "university", key: "university" },
    { title: "Program", dataIndex: "program", key: "program" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={statusColorMap[status] || "default"}>{status}</Tag>
      ),
    },
    { title: "Applied Date", dataIndex: "date", key: "date" },
    { title: "Decision", dataIndex: "decision", key: "decision" },
    {
      title: "Action",
      key: "action",
      width: 80,
      render: (_: unknown, record: Application) => (
        <button
          onClick={() => handleDeleteApplication(record.key)}
          style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer" }}
        >
          <Trash2 size={16} />
        </button>
      ),
    },
  ];

  // ── Visa Columns ────────────────────────────────────────────────────────────
  const visaColumns = [
    { title: "Visa Type", dataIndex: "visaType", key: "visaType" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={statusColorMap[status] || "default"}>{status}</Tag>
      ),
    },
    { title: "Country", dataIndex: "country", key: "country" },
    { title: "Applied Date", dataIndex: "appliedDate", key: "appliedDate" },
    { title: "Expiry", dataIndex: "expiry", key: "expiry" },
    {
      title: "Action",
      key: "action",
      width: 80,
      render: (_: unknown, record: VisaRecord) => (
        <button
          onClick={() => handleDeleteVisa(record.key)}
          style={{ color: "#ef4444", background: "none", border: "none", cursor: "pointer" }}
        >
          <Trash2 size={16} />
        </button>
      ),
    },
  ];

  // ── Invoice Columns ─────────────────────────────────────────────────────────
  const invoiceColumns = [
    { title: "Description", dataIndex: "description", key: "description" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={statusColorMap[status] || "default"}>{status}</Tag>
      ),
    },
    { title: "Date", dataIndex: "date", key: "date" },
  ];

  // ── Primary Button Style ────────────────────────────────────────────────────
  const primaryBtn: React.CSSProperties = {
    backgroundColor: "#0B3A5D",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "6px 14px",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  };

  const secondaryBtn: React.CSSProperties = {
    backgroundColor: "#fff",
    color: "#0B3A5D",
    border: "1px solid #0B3A5D",
    borderRadius: 6,
    padding: "6px 14px",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  };

  // ─── Tab Content Panels ──────────────────────────────────────────────────────

  const tabItems = [
    // ─── 1. Personal Info ─────────────────────────────────────────────────────
    {
      key: "personal",
      label: "Personal Info",
      children: (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Summary Card */}
          <div style={sectionCardStyle()}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  backgroundColor: "#0B3A5D",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {studentData.avatar}
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>
                  {studentData.name}
                </div>
                <div style={{ fontSize: 13, color: "#6b7280" }}>
                  {studentData.id} &middot; {studentData.program} &middot; {studentData.university}
                </div>
                <div style={{ marginTop: 4 }}>
                  <Tag color={statusColorMap[currentStatus] || "default"}>{currentStatus}</Tag>
                </div>
              </div>
            </div>
          </div>

          {/* Editable Fields */}
          <div style={sectionCardStyle()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 15, fontWeight: 600 }}>Personal Details</span>
              <button
                onClick={() => setEditPersonal(!editPersonal)}
                style={editPersonal ? secondaryBtn : primaryBtn}
              >
                {editPersonal ? "Cancel" : "Edit"}
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              <div>
                <div style={labelStyle()}>Date of Birth</div>
                {editPersonal ? (
                  <input
                    type="date"
                    value={personalInfo.dob}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, dob: e.target.value })}
                    style={inputStyle}
                  />
                ) : (
                  <div style={valueStyle()}>{personalInfo.dob}</div>
                )}
              </div>
              <div>
                <div style={labelStyle()}>Gender</div>
                {editPersonal ? (
                  <select
                    value={personalInfo.gender}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, gender: e.target.value })}
                    style={inputStyle}
                  >
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                  </select>
                ) : (
                  <div style={valueStyle()}>{personalInfo.gender}</div>
                )}
              </div>
              <div>
                <div style={labelStyle()}>Nationality</div>
                {editPersonal ? (
                  <input
                    value={personalInfo.nationality}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, nationality: e.target.value })}
                    style={inputStyle}
                  />
                ) : (
                  <div style={valueStyle()}>{personalInfo.nationality}</div>
                )}
              </div>
              <div>
                <div style={labelStyle()}>Marital Status</div>
                {editPersonal ? (
                  <select
                    value={personalInfo.maritalStatus}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, maritalStatus: e.target.value })}
                    style={inputStyle}
                  >
                    <option>Single</option>
                    <option>Married</option>
                    <option>Other</option>
                  </select>
                ) : (
                  <div style={valueStyle()}>{personalInfo.maritalStatus}</div>
                )}
              </div>
            </div>
            {editPersonal && (
              <div style={{ marginTop: 16, textAlign: "right" }}>
                <button
                  onClick={() => {
                    setEditPersonal(false);
                    message.success("Personal info saved");
                  }}
                  style={primaryBtn}
                >
                  <Save size={14} /> Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      ),
    },

    // ─── 2. Contact Info ──────────────────────────────────────────────────────
    {
      key: "contact",
      label: "Contact Info",
      children: (
        <div style={sectionCardStyle()}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>Contact Details</span>
            <button
              onClick={() => setEditContact(!editContact)}
              style={editContact ? secondaryBtn : primaryBtn}
            >
              {editContact ? "Cancel" : "Edit"}
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            <div>
              <div style={labelStyle()}>Phone</div>
              {editContact ? (
                <input
                  value={contactInfo.phone}
                  onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{contactInfo.phone}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>Email</div>
              {editContact ? (
                <input
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{contactInfo.email}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>Address</div>
              {editContact ? (
                <input
                  value={contactInfo.address}
                  onChange={(e) => setContactInfo({ ...contactInfo, address: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{contactInfo.address}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>City</div>
              {editContact ? (
                <input
                  value={contactInfo.city}
                  onChange={(e) => setContactInfo({ ...contactInfo, city: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{contactInfo.city}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>Postal Code</div>
              {editContact ? (
                <input
                  value={contactInfo.postalCode}
                  onChange={(e) => setContactInfo({ ...contactInfo, postalCode: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{contactInfo.postalCode}</div>
              )}
            </div>
          </div>
          {editContact && (
            <div style={{ marginTop: 16, textAlign: "right" }}>
              <button
                onClick={() => {
                  setEditContact(false);
                  message.success("Contact info saved");
                }}
                style={primaryBtn}
              >
                <Save size={14} /> Save Changes
              </button>
            </div>
          )}
        </div>
      ),
    },

    // ─── 3. Academic Record ───────────────────────────────────────────────────
    {
      key: "academic",
      label: "Academic Record",
      children: (
        <div>
          <div style={{ marginBottom: 12, textAlign: "right" }}>
            <button onClick={() => setAcademicModal(true)} style={primaryBtn}>
              <Plus size={14} /> Add Academic Record
            </button>
          </div>
          <Table columns={academicColumns} dataSource={academicRecordsList} pagination={false} size="middle" />
        </div>
      ),
    },

    // ─── 4. English Test Record ───────────────────────────────────────────────
    {
      key: "english",
      label: "English Test Record",
      children: (
        <div>
          <div style={{ marginBottom: 12, textAlign: "right" }}>
            <button onClick={() => setTestModal(true)} style={primaryBtn}>
              <Plus size={14} /> Add Test Result
            </button>
          </div>
          <Table columns={testColumns} dataSource={englishTestList} pagination={false} size="middle" />
        </div>
      ),
    },

    // ─── 5. Passport ──────────────────────────────────────────────────────────
    {
      key: "passport",
      label: "Passport",
      children: (
        <div style={sectionCardStyle()}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, marginBottom: 16 }}>
            <div>
              <div style={labelStyle()}>Passport Number</div>
              <div style={valueStyle()}>AE1234567</div>
            </div>
            <div>
              <div style={labelStyle()}>Issue Date</div>
              <div style={valueStyle()}>2020-03-15</div>
            </div>
            <div>
              <div style={labelStyle()}>Expiry Date</div>
              <div style={valueStyle()}>2030-03-15</div>
            </div>
            <div>
              <div style={labelStyle()}>Nationality</div>
              <div style={valueStyle()}>Emirati</div>
            </div>
          </div>
          <button style={primaryBtn}>
            <UploadIcon size={14} /> Upload Passport Copy
          </button>
        </div>
      ),
    },

    // ─── 6. Preferences ───────────────────────────────────────────────────────
    {
      key: "preferences",
      label: "Preferences",
      children: (
        <div style={sectionCardStyle()}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>Study Preferences</span>
            <button
              onClick={() => setEditPreferences(!editPreferences)}
              style={editPreferences ? secondaryBtn : primaryBtn}
            >
              {editPreferences ? "Cancel" : "Edit"}
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            <div>
              <div style={labelStyle()}>Preferred Country</div>
              {editPreferences ? (
                <input
                  value={preferences.preferredCountry}
                  onChange={(e) => setPreferences({ ...preferences, preferredCountry: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{preferences.preferredCountry}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>Course</div>
              {editPreferences ? (
                <input
                  value={preferences.course}
                  onChange={(e) => setPreferences({ ...preferences, course: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{preferences.course}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>Intake</div>
              {editPreferences ? (
                <input
                  value={preferences.intake}
                  onChange={(e) => setPreferences({ ...preferences, intake: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{preferences.intake}</div>
              )}
            </div>
            <div>
              <div style={labelStyle()}>Budget</div>
              {editPreferences ? (
                <input
                  value={preferences.budget}
                  onChange={(e) => setPreferences({ ...preferences, budget: e.target.value })}
                  style={inputStyle}
                />
              ) : (
                <div style={valueStyle()}>{preferences.budget}</div>
              )}
            </div>
          </div>
          {editPreferences && (
            <div style={{ marginTop: 16, textAlign: "right" }}>
              <button
                onClick={() => {
                  setEditPreferences(false);
                  message.success("Preferences saved");
                }}
                style={primaryBtn}
              >
                <Save size={14} /> Save Changes
              </button>
            </div>
          )}
        </div>
      ),
    },

    // ─── 7. Documents ─────────────────────────────────────────────────────────
    {
      key: "documents",
      label: "Documents",
      children: (
        <div>
          <div style={{ marginBottom: 12, textAlign: "right" }}>
            <button style={primaryBtn}>
              <UploadIcon size={14} /> Upload Document
            </button>
          </div>
          <Table columns={documentColumns} dataSource={documentsList} pagination={false} size="middle" />
        </div>
      ),
    },

    // ─── 8. Applications ──────────────────────────────────────────────────────
    {
      key: "applications",
      label: "Applications",
      children: (
        <div>
          <div style={{ marginBottom: 12, textAlign: "right" }}>
            <button onClick={() => setApplicationModal(true)} style={primaryBtn}>
              <Plus size={14} /> Add Application
            </button>
          </div>
          <Table columns={applicationColumns} dataSource={applicationsList} pagination={false} size="middle" />
        </div>
      ),
    },

    // ─── 9. Visa ──────────────────────────────────────────────────────────────
    {
      key: "visa",
      label: "Visa",
      children: (
        <div>
          <div style={{ marginBottom: 12, textAlign: "right" }}>
            <button onClick={() => setVisaModal(true)} style={primaryBtn}>
              <Plus size={14} /> Add Visa Record
            </button>
          </div>
          <Table columns={visaColumns} dataSource={visaList} pagination={false} size="middle" />
        </div>
      ),
    },

    // ─── 10. Invoices & Payments ──────────────────────────────────────────────
    {
      key: "invoices",
      label: "Invoices & Payments",
      children: (
        <div>
          <Table columns={invoiceColumns} dataSource={invoices} pagination={false} size="middle" />
        </div>
      ),
    },

    // ─── 11. Notes ────────────────────────────────────────────────────────────
    {
      key: "notes",
      label: "Notes",
      children: (
        <div>
          <div style={{ marginBottom: 12, textAlign: "right" }}>
            <button onClick={() => setNoteModal(true)} style={primaryBtn}>
              <Plus size={14} /> Add Note
            </button>
          </div>
          <Timeline
            items={notesList.map((note) => ({
              color: "#0B3A5D",
              children: (
                <div style={sectionCardStyle()}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{note.author}</span>
                    <span style={{ color: "#9ca3af", fontSize: 12 }}>{note.date}</span>
                  </div>
                  <div style={{ fontSize: 14, color: "#374151" }}>{note.content}</div>
                </div>
              ),
            }))}
          />
        </div>
      ),
    },

    // ─── 12. Status ───────────────────────────────────────────────────────────
    {
      key: "status",
      label: "Status",
      children: (
        <div style={sectionCardStyle()}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>Current Status</span>
            <Tag color={statusColorMap[currentStatus] || "default"} style={{ fontSize: 14, padding: "2px 12px" }}>
              {currentStatus}
            </Tag>
          </div>
          <button onClick={() => { setNewStatus(currentStatus); setStatusModal(true); }} style={primaryBtn}>
            Change Status
          </button>
        </div>
      ),
    },
  ];

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button
          onClick={() => router.back()}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#374151",
            padding: 4,
            display: "flex",
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, color: "#111827" }}>
            Student Profile
          </h1>
          <p style={{ fontSize: 13, color: "#6b7280", margin: 0 }}>
            {studentData.id} &middot; {studentData.name}
          </p>
        </div>
      </div>

      {/* Student Header Card */}
      <div
        style={{
          ...sectionCardStyle(),
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: "50%",
              backgroundColor: "#0B3A5D",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {studentData.avatar}
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{studentData.name}</div>
            <div style={{ fontSize: 13, color: "#6b7280" }}>
              {studentData.id} &middot; {studentData.program}, {studentData.university} &middot; {studentData.country}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#6b7280" }}>Counsellor</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{studentData.counsellor}</div>
          </div>
          <Tag color={statusColorMap[currentStatus] || "default"} style={{ fontSize: 14, padding: "4px 14px" }}>
            {currentStatus}
          </Tag>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: 8,
          border: "1px solid #e5e7eb",
          padding: 16,
        }}
      >
        <Tabs defaultActiveKey="personal" items={tabItems} />
      </div>

      {/* ─── Modals ─────────────────────────────────────────────────────────── */}

      {/* Add Academic Record Modal */}
      <Modal
        title="Add Academic Record"
        open={academicModal}
        onCancel={() => setAcademicModal(false)}
        onOk={handleAddAcademic}
        okButtonProps={{ style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Degree *</div>
            <input
              value={newAcademic.degree}
              onChange={(e) => setNewAcademic({ ...newAcademic, degree: e.target.value })}
              placeholder="e.g. Bachelor of Science"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Institution *</div>
            <input
              value={newAcademic.institution}
              onChange={(e) => setNewAcademic({ ...newAcademic, institution: e.target.value })}
              placeholder="e.g. American University"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Year</div>
            <input
              value={newAcademic.year}
              onChange={(e) => setNewAcademic({ ...newAcademic, year: e.target.value })}
              placeholder="e.g. 2018 - 2022"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>GPA / Score</div>
            <input
              value={newAcademic.gpa}
              onChange={(e) => setNewAcademic({ ...newAcademic, gpa: e.target.value })}
              placeholder="e.g. 3.6 / 4.0"
              style={inputStyle}
            />
          </div>
        </div>
      </Modal>

      {/* Add English Test Modal */}
      <Modal
        title="Add Test Result"
        open={testModal}
        onCancel={() => setTestModal(false)}
        onOk={handleAddTest}
        okButtonProps={{ style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Test Name</div>
            <select
              value={newTest.testName}
              onChange={(e) => setNewTest({ ...newTest, testName: e.target.value })}
              style={inputStyle}
            >
              <option>IELTS</option>
              <option>PTE</option>
              <option>TOEFL</option>
              <option>Duolingo</option>
            </select>
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Score *</div>
            <input
              value={newTest.score}
              onChange={(e) => setNewTest({ ...newTest, score: e.target.value })}
              placeholder="e.g. 7.0"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Test Date *</div>
            <input
              type="date"
              value={newTest.date}
              onChange={(e) => setNewTest({ ...newTest, date: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Expiry Date</div>
            <input
              type="date"
              value={newTest.expiry}
              onChange={(e) => setNewTest({ ...newTest, expiry: e.target.value })}
              style={inputStyle}
            />
          </div>
        </div>
      </Modal>

      {/* Add Application Modal */}
      <Modal
        title="Add Application"
        open={applicationModal}
        onCancel={() => setApplicationModal(false)}
        onOk={handleAddApplication}
        okButtonProps={{ style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>University *</div>
            <input
              value={newApplication.university}
              onChange={(e) => setNewApplication({ ...newApplication, university: e.target.value })}
              placeholder="e.g. University of Toronto"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Program *</div>
            <input
              value={newApplication.program}
              onChange={(e) => setNewApplication({ ...newApplication, program: e.target.value })}
              placeholder="e.g. MBA"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Status</div>
            <select
              value={newApplication.status}
              onChange={(e) => setNewApplication({ ...newApplication, status: e.target.value })}
              style={inputStyle}
            >
              <option>Submitted</option>
              <option>Under Review</option>
              <option>Accepted</option>
              <option>Rejected</option>
            </select>
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Applied Date</div>
            <input
              type="date"
              value={newApplication.date}
              onChange={(e) => setNewApplication({ ...newApplication, date: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Decision</div>
            <select
              value={newApplication.decision}
              onChange={(e) => setNewApplication({ ...newApplication, decision: e.target.value })}
              style={inputStyle}
            >
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
              <option>Waitlisted</option>
            </select>
          </div>
        </div>
      </Modal>

      {/* Add Visa Record Modal */}
      <Modal
        title="Add Visa Record"
        open={visaModal}
        onCancel={() => setVisaModal(false)}
        onOk={handleAddVisa}
        okButtonProps={{ style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Visa Type</div>
            <select
              value={newVisa.visaType}
              onChange={(e) => setNewVisa({ ...newVisa, visaType: e.target.value })}
              style={inputStyle}
            >
              <option>Student Visa</option>
              <option>Tourist Visa</option>
              <option>Work Visa</option>
            </select>
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Status</div>
            <select
              value={newVisa.status}
              onChange={(e) => setNewVisa({ ...newVisa, status: e.target.value })}
              style={inputStyle}
            >
              <option>Applied</option>
              <option>Approved</option>
              <option>Rejected</option>
              <option>Expired</option>
            </select>
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Country *</div>
            <input
              value={newVisa.country}
              onChange={(e) => setNewVisa({ ...newVisa, country: e.target.value })}
              placeholder="e.g. Canada"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Applied Date *</div>
            <input
              type="date"
              value={newVisa.appliedDate}
              onChange={(e) => setNewVisa({ ...newVisa, appliedDate: e.target.value })}
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Expiry Date</div>
            <input
              type="date"
              value={newVisa.expiry}
              onChange={(e) => setNewVisa({ ...newVisa, expiry: e.target.value })}
              style={inputStyle}
            />
          </div>
        </div>
      </Modal>

      {/* Add Note Modal */}
      <Modal
        title="Add Note"
        open={noteModal}
        onCancel={() => setNoteModal(false)}
        onOk={handleAddNote}
        okButtonProps={{ style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        <div>
          <div style={{ marginBottom: 4, fontWeight: 500, fontSize: 13 }}>Note Content</div>
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Type your note here..."
            rows={5}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>
      </Modal>

      {/* Change Status Modal */}
      <Modal
        title="Change Status"
        open={statusModal}
        onCancel={() => setStatusModal(false)}
        onOk={handleStatusChange}
        okButtonProps={{ style: { backgroundColor: "#0B3A5D", borderColor: "#0B3A5D" } }}
      >
        <Radio.Group
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value as string)}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          <Radio value="Active">Active</Radio>
          <Radio value="Completed">Completed</Radio>
          <Radio value="Cancelled">Cancelled</Radio>
          <Radio value="Inactive">Inactive</Radio>
        </Radio.Group>
      </Modal>
    </div>
  );
}
