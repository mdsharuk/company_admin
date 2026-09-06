"use client";

import { Tag, Modal } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Lead } from "@/types/lead.types";
import { Trash2, Edit3, Eye, MoreVertical } from "lucide-react";

const avatarColors = [
  "#06b6d4",
  "#14b8a6",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#ec4899",
  "#f43f5e",
];

const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

const leadStatusColorMap: Record<string, string> = {
  New: "blue",
  Contacted: "gold",
  Qualified: "purple",
  Proposal: "geekblue",
  Negotiation: "orange",
  Converted: "green",
  Lost: "red",
};
const callStatusColorMap: Record<string, string> = {
  Connected: "green",
  "Switched off": "orange",
  RNR: "gold",
  "No Answer": "red",
  Busy: "volcano",
};
const leadTypeColorMap: Record<string, string> = {
  Hot: "red",
  Warm: "orange",
  "N/A": "default",
};

export function getAllLeadsColumns(
  onViewLead: (id: string) => void,
): ColumnsType<Lead> {
  return [
    {
      title: "ID",
      dataIndex: "id",
      width: 80,
      fixed: "left",
      render: (id: string) => (
        <span className="text-xs text-gray-500 font-mono">{id}</span>
      ),
    },
    {
      title: "Student Name",
      dataIndex: "name",
      width: 200,
      fixed: "left",
      render: (name: string) => (
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0"
            style={{ backgroundColor: getAvatarColor(name) }}
          >
            {getInitials(name)}
          </div>
          <span className="text-sm font-medium text-gray-900 truncate">
            {name}
          </span>
        </div>
      ),
    },
    {
      title: "Mobile",
      dataIndex: "phone",
      width: 150,
      ellipsis: true,
      render: (phone: string) => (
        <span className="text-sm text-gray-600 whitespace-nowrap">{phone}</span>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      width: 250,
      ellipsis: true,
      responsive: ["md"],
      render: (email: string) => (
        <span className="text-sm text-gray-600">{email}</span>
      ),
    },
    {
      title: "Lead Owner",
      dataIndex: "assignedTo",
      width: 120,
      responsive: ["md"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Lead Status",
      dataIndex: "status",
      width: 120,
      render: (status: string) => (
        <Tag color={leadStatusColorMap[status] || "default"}>{status}</Tag>
      ),
    },
    {
      title: "Call Status",
      dataIndex: "callStatus",
      width: 120,
      responsive: ["md"],
      render: (cs: string) => (
        <Tag color={callStatusColorMap[cs] || "default"}>{cs || "-"}</Tag>
      ),
    },
    {
      title: "Lead Type",
      dataIndex: "leadType",
      width: 100,
      responsive: ["lg"],
      render: (lt: string) => (
        <Tag color={leadTypeColorMap[lt] || "default"}>{lt || "N/A"}</Tag>
      ),
    },
    {
      title: "Is English Tested",
      dataIndex: "isEnglishTested",
      width: 130,
      responsive: ["lg"],
      render: (v: boolean) => (
        <span className="text-sm text-gray-600">{v ? "Yes" : "No"}</span>
      ),
    },
    {
      title: "Is Walking",
      dataIndex: "isWalking",
      width: 100,
      responsive: ["lg"],
      render: (v: boolean) => (
        <span className="text-sm text-gray-600">{v ? "Yes" : "No"}</span>
      ),
    },
    {
      title: "Course Level",
      dataIndex: "courseLevel",
      width: 120,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Country Preference",
      dataIndex: "countryPreference",
      width: 160,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Intake",
      dataIndex: "intake",
      width: 110,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Department",
      dataIndex: "department",
      width: 130,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Specialization",
      dataIndex: "specialization",
      width: 150,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Education",
      dataIndex: "education",
      width: 110,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "English Proficiencies",
      dataIndex: "englishProficiencies",
      width: 160,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Lead Source",
      dataIndex: "source",
      width: 120,
      responsive: ["lg"],
      render: (v: string) => <span className="text-sm text-gray-600">{v}</span>,
    },
    {
      title: "Country",
      dataIndex: "country",
      width: 110,
      responsive: ["lg"],
      render: (v: string) => <span className="text-sm text-gray-600">{v}</span>,
    },
    {
      title: "State",
      dataIndex: "state",
      width: 110,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "City",
      dataIndex: "city",
      width: 110,
      responsive: ["xl"],
      render: (v: string) => (
        <span className="text-sm text-gray-600">{v || "-"}</span>
      ),
    },
    {
      title: "Actions",
      dataIndex: "actions",
      width: 80,
      fixed: "right",
      render: (_: unknown, record: Lead) => (
        <ActionsDropdown record={record} onViewLead={onViewLead} />
      ),
    },
  ];
}

function ActionsDropdown({
  record,
  onViewLead,
}: {
  record: Lead;
  onViewLead: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const handleView = () => {
    window.open(
      `/company-admin/lead-management/view-lead/${record.id}`,
      "_blank",
    );
    setOpen(false);
  };

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={() => setOpen(!open)}
        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
      >
        <MoreVertical size={18} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 z-20 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
            <button
              onClick={handleView}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Eye size={14} className="text-green-500" /> View
            </button>
            <button
              onClick={() => {
                window.open(
                  `/company-admin/lead-management/view-lead/${record.id}`,
                  "_blank",
                );
                setOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <Edit3 size={14} className="text-blue-500" /> Edit
            </button>
            <button
              onClick={() => {
                console.log("Delete", record.id);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function LeadDetailModal({
  lead,
  open,
  onClose,
}: {
  lead: Lead | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!lead) return null;

  return (
    <Modal
      title={
        <div className="flex items-center gap-4 pb-2 border-b border-gray-100 -mx-6 px-6 pt-1">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white text-base font-bold shadow-sm"
            style={{ backgroundColor: getAvatarColor(lead.name) }}
          >
            {getInitials(lead.name)}
          </div>
          <div className="flex flex-col">
            <p className="text-lg font-bold text-gray-900 leading-tight">
              {lead.name}
            </p>
            <p className="text-xs text-gray-500 font-mono mt-0.5">{lead.id}</p>
          </div>
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={960}
      className="lead-detail-modal"
      styles={{ body: { padding: "0 24px 24px" } }}
    >
      <div className="max-h-[75vh] overflow-y-auto pr-2 -mr-2 space-y-6 pt-4">
        {/* Status Tags */}
        <div className="flex gap-2 flex-wrap">
          <Tag
            color={leadStatusColorMap[lead.status] || "default"}
            className="text-xs"
          >
            {lead.status}
          </Tag>
          <Tag
            color={callStatusColorMap[lead.callStatus || ""] || "default"}
            className="text-xs"
          >
            {lead.callStatus || "No Call"}
          </Tag>
          <Tag
            color={leadTypeColorMap[lead.leadType || ""] || "default"}
            className="text-xs"
          >
            {lead.leadType || "N/A"}
          </Tag>
        </div>

        {/* BASIC INFORMATION */}
        <Section title="Basic Information (Profile)">
          <div className="grid grid-cols-3 gap-x-8 gap-y-1">
            <DetailRow label="First Name" value={lead.firstName} />
            <DetailRow label="Middle Name" value={lead.middleName} />
            <DetailRow label="Last Name" value={lead.lastName} />
            <DetailRow label="Email" value={lead.email} />
            <DetailRow label="Mobile" value={lead.phone} />
            <DetailRow label="Date of Birth" value={lead.dateOfBirth} />
            <DetailRow label="Gender" value={lead.gender} />
            <DetailRow label="Marital Status" value={lead.maritalStatus} />
            <DetailRow label="Country" value={lead.country} />
            <DetailRow label="State" value={lead.state} />
            <DetailRow label="City" value={lead.city} />
            <DetailRow label="Address" value={lead.address} />
            <DetailRow label="Zipcode" value={lead.zipcode} />
            <DetailRow label="Funding" value={lead.funding} />
            <DetailRow label="Subject" value={lead.subject} />
            <DetailRow label="Lead Source" value={lead.source} />
            <DetailRow label="Referral Source" value={lead.referralSource} />
          </div>
        </Section>

        {/* STUDY PREFERENCE */}
        <Section title="Study Preference">
          <div className="grid grid-cols-3 gap-x-8 gap-y-1">
            <div className="col-span-3">
              <DetailRow
                label="Preference Countries"
                value={
                  lead.preferenceCountries?.length
                    ? lead.preferenceCountries.join(", ")
                    : lead.countryPreference
                }
              />
            </div>
            <DetailRow
              label="Target Course Level"
              value={lead.targetCourseLevel || lead.courseLevel}
            />
            <DetailRow
              label="Course Preference"
              value={lead.coursePreference || lead.program}
            />
            <DetailRow
              label="Specializations"
              value={
                lead.specializations?.length
                  ? lead.specializations.join(", ")
                  : lead.specialization
              }
            />
            <DetailRow
              label="Intakes"
              value={
                lead.intakes?.length ? lead.intakes.join(", ") : lead.intake
              }
            />
            <DetailRow label="Objective" value={lead.objective} />
            <DetailRow label="Budget" value={lead.budget} />
            <DetailRow label="Assigned Counsellor" value={lead.assignedTo} />
          </div>
        </Section>

        {/* ENGLISH PROFICIENCY */}
        <Section title="English Proficiency Test">
          {lead.englishTests && lead.englishTests.length > 0 ? (
            <div className="space-y-3">
              {lead.englishTests.map((t, i) => (
                <div
                  key={i}
                  className="flex items-center gap-6 bg-gray-50 rounded-lg px-4 py-2.5"
                >
                  <span className="text-xs font-semibold text-gray-500 uppercase">
                    Test {i + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">
                      {t.test || "-"}
                    </span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-700">
                      {t.marks || "-"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">
              No English proficiency tests recorded
            </p>
          )}
        </Section>

        {/* EDUCATION SUMMARY */}
        <Section title="Education Summary">
          <div className="grid grid-cols-3 gap-x-8 gap-y-1">
            <DetailRow
              label="Level of Education"
              value={lead.levelOfEducation || lead.education}
            />
            <DetailRow label="Name of Course" value={lead.nameOfCourse} />
            <DetailRow label="Name of Institute" value={lead.nameOfInstitute} />
            <DetailRow label="Primary Language" value={lead.primaryLanguage} />
            <DetailRow label="Grading System" value={lead.gradingSystem} />
            <DetailRow label="Grades Achieved" value={lead.gradesAchieved} />
            <DetailRow label="Attended From" value={lead.attendedFrom} />
            <DetailRow label="Attended To" value={lead.attendedTo} />
            <DetailRow
              label="Graduated"
              value={
                lead.hasGraduated !== undefined
                  ? lead.hasGraduated
                    ? "Yes"
                    : "No"
                  : undefined
              }
            />
            <DetailRow
              label="Country of Institution"
              value={lead.countryOfInstitution}
            />
            <DetailRow label="City/Town" value={lead.cityTown} />
            <DetailRow label="State" value={lead.institutionState} />
            <DetailRow
              label="Postal/Zip Code"
              value={lead.institutionZipCode}
            />
          </div>
        </Section>

        {/* NOTES */}
        {lead.notes && (
          <Section title="Notes">
            <div
              className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed"
              dangerouslySetInnerHTML={{ __html: lead.notes }}
            />
          </Section>
        )}
      </div>
    </Modal>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50">
      <h4 className="text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-4 pb-2 border-b border-gray-200">
        {title}
      </h4>
      {children}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  return (
    <div className="py-2">
      <p className="text-[11px] text-gray-500 font-medium uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm text-gray-900 font-semibold mt-0.5">
        {value || "-"}
      </p>
    </div>
  );
}

import { useState } from "react";
