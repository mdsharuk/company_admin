"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import type {
  Student,
  StudentTimelineEvent,
  StudentDocument,
  StudentApplication,
  StudentPayment,
} from "@/types/student-management.types";
import {
  User, BookOpen, FolderOpen, FileText, Plane, CreditCard, Clock,
  MessagesSquare, CheckCircle, XCircle, AlertCircle,
} from "lucide-react";

type StudentTimelineProps = {
  student: Student;
  timeline: StudentTimelineEvent[];
  documents: StudentDocument[];
  applications: StudentApplication[];
  payments: StudentPayment[];
};

const tabs = [
  { key: "timeline", label: "Timeline", icon: Clock },
  { key: "profile", label: "Profile", icon: User },
  { key: "academic", label: "Academic", icon: BookOpen },
  { key: "documents", label: "Documents", icon: FolderOpen },
  { key: "applications", label: "Applications", icon: FileText },
  { key: "visa", label: "Visa", icon: Plane },
  { key: "payments", label: "Payments", icon: CreditCard },
];

const docStatusColor: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-600",
  Verified: "bg-emerald-50 text-emerald-600",
  Rejected: "bg-red-50 text-red-600",
};

const appStatusColor: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-600",
  Submitted: "bg-blue-50 text-blue-600",
  "Under Review": "bg-amber-50 text-amber-600",
  "Offer Received": "bg-emerald-50 text-emerald-600",
  Accepted: "bg-emerald-100 text-emerald-700",
  Rejected: "bg-red-50 text-red-600",
};

const payStatusColor: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-600",
  Pending: "bg-amber-50 text-amber-600",
  Overdue: "bg-red-50 text-red-600",
  Refunded: "bg-gray-100 text-gray-600",
};

export function StudentTimeline({
  student,
  timeline,
  documents,
  applications,
  payments,
}: StudentTimelineProps) {
  const [activeTab, setActiveTab] = useState("timeline");

  return (
    <Card>
      <div className="p-6">
        {/* Student Header */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="w-14 h-14 rounded-full bg-[#0B3A5D] flex items-center justify-center text-white text-xl font-bold">
            {student.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900">{student.name}</h2>
            <p className="text-sm text-gray-500">
              {student.id} · {student.countryInterest} · {student.courseInterest}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              student.status === "Active"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {student.status}
          </span>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-2 border-b border-gray-100">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={activeTab === tab.key ? { backgroundColor: "#0B3A5D", color: "#fff" } : undefined}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === tab.key
                    ? ""
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon size={14} style={activeTab === tab.key ? { color: "#fff" } : undefined} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "timeline" && (
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-4">
              {timeline.map((event) => (
                <div key={event.id} className="relative pl-10">
                  <div className={`absolute left-2.5 w-4 h-4 rounded-full bg-white flex items-center justify-center ring-4 ring-white`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${event.color.replace("text-", "bg-")}`} />
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {event.type}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">{event.date}</span>
                    </div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">
                      {event.title}
                    </p>
                    <p className="text-sm text-gray-600">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Personal</h3>
              <InfoRow label="Full Name" value={student.name} />
              <InfoRow label="Email" value={student.email} />
              <InfoRow label="Phone" value={student.phone} />
              <InfoRow label="Date of Birth" value={student.dateOfBirth} />
              <InfoRow label="Gender" value={student.gender} />
              <InfoRow label="Nationality" value={student.nationality} />
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Contact</h3>
              <InfoRow label="Address" value={student.address} />
              <InfoRow label="City" value={student.city} />
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mt-6">Passport</h3>
              <InfoRow label="Passport Number" value={student.passportNumber} />
              <InfoRow label="Expiry Date" value={student.passportExpiry} />
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mt-6">Assignment</h3>
              <InfoRow label="Assigned Counsellor" value={student.assignedCounsellor} />
              <InfoRow label="Enrolled Date" value={student.createdAt} />
            </div>
          </div>
        )}

        {activeTab === "academic" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Education</h3>
              <InfoRow label="Highest Education" value={student.highestEducation} />
              <InfoRow label="Institution" value={student.institution} />
              <InfoRow label="Field of Study" value={student.courseInterest} />
              <InfoRow label="GPA / Percentage" value={student.gpa} />
              <InfoRow label="Graduation Year" value={student.graduationYear} />
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">English Proficiency</h3>
              <InfoRow label="Test Type" value={student.englishTestType} />
              <InfoRow label="Overall Score" value={student.englishScore} />
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mt-6">Preferences</h3>
              <InfoRow label="Preferred Country" value={student.countryInterest} />
              <InfoRow label="Preferred Course" value={student.courseInterest} />
              <InfoRow label="Preferred Intake" value={student.preferredIntake} />
            </div>
          </div>
        )}

        {activeTab === "documents" && (
          <div className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-50">
                    <FolderOpen size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.type} · Uploaded {doc.uploadDate}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${docStatusColor[doc.status]}`}>
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "applications" && (
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-shadow">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{app.university}</p>
                  <p className="text-xs text-gray-500">{app.program} {app.submittedDate ? `· Submitted ${app.submittedDate}` : ""}</p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${appStatusColor[app.status]}`}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "visa" && (
          <div className="text-center py-12">
            <Plane size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500 font-medium">No visa information yet</p>
            <p className="text-xs text-gray-400">Visa details will appear here once application is submitted</p>
          </div>
        )}

        {activeTab === "payments" && (
          <div className="space-y-3">
            {payments.map((pay) => (
              <div key={pay.id} className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-50">
                    <CreditCard size={16} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{pay.description}</p>
                    <p className="text-xs text-gray-500">{pay.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 text-sm">{pay.amount}</p>
                  <span className={`text-xs font-medium ${payStatusColor[pay.status]}`}>{pay.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-50">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value || "-"}</span>
    </div>
  );
}
