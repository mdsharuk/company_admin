"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";

type HistoryNote = {
  id: string;
  date: string;
  counsellor: string;
  type: string;
  summary: string;
  actionItems: string;
};

const mockHistory: HistoryNote[] = [
  { id: "CS-8001", date: "2026-08-02T14:30:00", counsellor: "Ali Khan", type: "Video Call", summary: "Reviewed MBA application documents. Student has all required papers. Will submit application to University of Toronto by end of week.", actionItems: "Submit application by Friday" },
  { id: "CS-8005", date: "2026-07-31T15:00:00", counsellor: "Ali Khan", type: "Meeting", summary: "Visa application review. Checked all financial documents and sponsorship letters. Ready to submit to embassy.", actionItems: "Submit visa application next week" },
  { id: "CS-8008", date: "2026-07-30T11:00:00", counsellor: "Ali Khan", type: "Call", summary: "Document collection in progress. Student needs to provide updated bank statements and medical certificates.", actionItems: "Follow up on bank statements" },
  { id: "CS-8010", date: "2026-07-28T09:00:00", counsellor: "Sara Malik", type: "Meeting", summary: "Initial consultation. Discussed study options in Canada. Student interested in MBA programs.", actionItems: "Send program brochures" },
  { id: "CS-8012", date: "2026-07-25T16:00:00", counsellor: "Ali Khan", type: "Call", summary: "English proficiency test results received. IELTS 7.0 overall. Meets university requirements.", actionItems: "Proceed with application" },
  { id: "CS-8015", date: "2026-07-22T10:00:00", counsellor: "Hassan Ibrahim", type: "Email", summary: "Sent list of required documents via email. Student acknowledged receipt.", actionItems: "Wait for document submission" },
];

const typeColorMap: Record<string, string> = { Call: "blue", Meeting: "purple", "Video Call": "green", Email: "gold" };

export default function CounsellingHistoryPage() {
  const router = useRouter();
  const [selectedLead] = useState({ id: "CL-5001", name: "Mariam Saeed", counsellor: "Ali Khan", stage: "Application Submitted" });

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"><ArrowLeft size={18} className="text-gray-500" /></button>
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Counselling History</h1>
          <p className="text-sm text-gray-500 mt-1">Complete timeline of counselling notes for this student</p>
        </div>
      </div>

      <Card>
        <CardPadding>
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold shrink-0 bg-blue-600">MS</div>
            <div>
              <p className="text-sm font-medium text-gray-900">{selectedLead.name}</p>
              <p className="text-xs text-gray-500">{selectedLead.id} &middot; {selectedLead.counsellor} &middot; {selectedLead.stage}</p>
            </div>
          </div>
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <CardHeader title="Session Timeline" description={`${mockHistory.length} sessions recorded`} />
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
            <div className="space-y-6">
              {mockHistory.map((note, index) => (
                <div key={note.id} className="relative pl-10">
                  <div className={`absolute left-2.5 top-1 w-3 h-3 rounded-full border-2 border-white ${index === 0 ? "bg-blue-500" : "bg-gray-300"}`} />
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 font-mono">{note.id}</span>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${typeColorMap[note.type]} bg-opacity-10`} style={{ backgroundColor: `${typeColorMap[note.type] === "blue" ? "#eff6ff" : typeColorMap[note.type] === "purple" ? "#f5f3ff" : typeColorMap[note.type] === "green" ? "#ecfdf5" : "#fffbeb"}`, color: typeColorMap[note.type] === "blue" ? "#2563eb" : typeColorMap[note.type] === "purple" ? "#7c3aed" : typeColorMap[note.type] === "green" ? "#059669" : "#d97706" }}>{note.type}</span>
                      </div>
                      <span className="text-xs text-gray-400">{dayjs(note.date).format("MMM D, YYYY h:mm A")}</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{note.summary}</p>
                    {note.actionItems && (
                      <div className="bg-white rounded-md p-2 border border-gray-100">
                        <p className="text-[10px] font-medium text-gray-400 uppercase mb-0.5">Action Items</p>
                        <p className="text-xs text-gray-600">{note.actionItems}</p>
                      </div>
                    )}
                    <p className="text-[10px] text-gray-400 mt-2">by {note.counsellor}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
