"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";

type TimelineEvent = {
  id: string;
  date: string;
  type: "lead_stage_change" | "counselling_note" | "document_upload" | "application" | "visa_update" | "payment" | "status_change" | "enrollment";
  title: string;
  description: string;
  actor: string;
  meta?: string;
};

const mockTimeline: TimelineEvent[] = [
  { id: "TL-001", date: "2026-08-02T14:30:00", type: "counselling_note", title: "Counselling Session Completed", description: "Reviewed MBA application documents. Student has all required papers. Will submit application to University of Toronto by end of week.", actor: "Ali Khan", meta: "Video Call - 45 min" },
  { id: "TL-002", date: "2026-08-01T10:00:00", type: "application", title: "Application Submitted", description: "Application submitted to University of Toronto for MBA program.", actor: "Ali Khan", meta: "APP-001" },
  { id: "TL-003", date: "2026-07-31T15:00:00", type: "counselling_note", title: "Visa Document Review", description: "Visa application review. Checked all financial documents and sponsorship letters. Ready to submit to embassy.", actor: "Ali Khan", meta: "Meeting - 50 min" },
  { id: "TL-004", date: "2026-07-30T11:00:00", type: "counselling_note", title: "Document Collection Update", description: "Document collection in progress. Student needs to provide updated bank statements and medical certificates.", actor: "Ali Khan", meta: "Call - 25 min" },
  { id: "TL-005", date: "2026-07-28T09:00:00", type: "document_upload", title: "Documents Uploaded", description: "Passport copy, transcripts, and IELTS score card uploaded to system.", actor: "System", meta: "3 files" },
  { id: "TL-006", date: "2026-07-25T16:00:00", type: "counselling_note", title: "English Proficiency Confirmed", description: "English proficiency test results received. IELTS 7.0 overall. Meets university requirements.", actor: "Ali Khan", meta: "Call - 15 min" },
  { id: "TL-007", date: "2026-07-22T11:00:00", type: "document_upload", title: "SOP Uploaded", description: "Statement of Purpose document uploaded for university application.", actor: "Mariam Saeed", meta: "1 file" },
  { id: "TL-008", date: "2026-07-20T10:00:00", type: "counselling_note", title: "Initial Consultation", description: "Initial meeting completed. Student wants to study MBA in Canada. Preferably Toronto or Vancouver.", actor: "Ali Khan", meta: "Meeting - 30 min" },
  { id: "TL-009", date: "2026-07-18T14:00:00", type: "lead_stage_change", title: "Lead Stage Updated", description: "Lead stage changed from Initial Consultation to Document Review.", actor: "Ali Khan", meta: "Document Review" },
  { id: "TL-010", date: "2026-07-15T09:00:00", type: "enrollment", title: "Student Enrolled", description: "Student officially enrolled in the system. Assigned to counsellor Ali Khan.", actor: "System", meta: "STU-001" },
  { id: "TL-011", date: "2026-07-15T09:30:00", type: "payment", title: "Consultation Fee Paid", description: "Consultation fee of AED 2,000 received.", actor: "System", meta: "INV-003 - AED 2,000" },
  { id: "TL-012", date: "2026-07-10T11:00:00", type: "lead_stage_change", title: "Lead Created", description: "Lead created from website inquiry. Interested in MBA programs in Canada.", actor: "System", meta: "New Lead" },
];

const typeConfig: Record<string, { color: string; bg: string; label: string }> = {
  lead_stage_change: { color: "#3b82f6", bg: "#eff6ff", label: "Stage Change" },
  counselling_note: { color: "#8b5cf6", bg: "#f5f3ff", label: "Counselling" },
  document_upload: { color: "#10b981", bg: "#ecfdf5", label: "Document" },
  application: { color: "#f59e0b", bg: "#fffbeb", label: "Application" },
  visa_update: { color: "#ef4444", bg: "#fef2f2", label: "Visa" },
  payment: { color: "#06b6d4", bg: "#ecfeff", label: "Payment" },
  status_change: { color: "#6366f1", bg: "#eef2ff", label: "Status" },
  enrollment: { color: "#059669", bg: "#ecfdf5", label: "Enrollment" },
};

export default function StudentTimelinePage() {
  const router = useRouter();
  const [typeFilter, setTypeFilter] = useState<string>("");

  const filteredTimeline = typeFilter
    ? mockTimeline.filter((e) => e.type === typeFilter)
    : mockTimeline;

  const groupedByDay = filteredTimeline.reduce<Record<string, TimelineEvent[]>>((acc, event) => {
    const day = dayjs(event.date).format("YYYY-MM-DD");
    if (!acc[day]) acc[day] = [];
    acc[day].push(event);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"><ArrowLeft size={18} className="text-gray-500" /></button>
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Student Timeline</h1>
          <p className="text-sm text-gray-500 mt-1">Complete event history for all students</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setTypeFilter("")} className="px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer" style={{ backgroundColor: !typeFilter ? "#1f2937" : "#f3f4f6", color: !typeFilter ? "#fff" : "#4b5563" }}>All</button>
        {Object.entries(typeConfig).map(([type, config]) => (
          <button key={type} onClick={() => setTypeFilter(type)} className="px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer" style={{ backgroundColor: typeFilter === type ? config.color : config.bg, color: typeFilter === type ? "#fff" : config.color }}>
            {config.label}
          </button>
        ))}
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Event Timeline" description={`${filteredTimeline.length} events`} />
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
            {Object.entries(groupedByDay).map(([day, events]) => (
              <div key={day} className="mb-6">
                <div className="relative pl-10 mb-3">
                  <div className="absolute left-2.5 -top-1 w-3 h-3 rounded-full bg-gray-400 border-2 border-white" />
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{dayjs(day).format("dddd, MMMM D, YYYY")}</p>
                </div>
                <div className="space-y-4">
                  {events.map((event) => {
                    const config = typeConfig[event.type];
                    return (
                      <div key={event.id} className="relative pl-10">
                        <div className="absolute left-2.5 top-2 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: config.color }} />
                        <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ backgroundColor: config.bg, color: config.color }}>{config.label}</span>
                              <span className="text-sm font-semibold text-gray-900">{event.title}</span>
                            </div>
                            <span className="text-[10px] text-gray-400">{dayjs(event.date).format("h:mm A")}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                          <div className="flex items-center gap-3 text-[10px] text-gray-400">
                            <span>by {event.actor}</span>
                            {event.meta && <span className="px-1.5 py-0.5 bg-gray-200 rounded">{event.meta}</span>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
