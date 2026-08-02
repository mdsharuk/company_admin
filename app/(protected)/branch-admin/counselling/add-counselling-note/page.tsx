"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Save, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const branchLeads = [
  { id: "CL-5001", name: "Mariam Saeed", counsellor: "Ali Khan" },
  { id: "CL-5002", name: "Ahmed Al-Rashid", counsellor: "Sara Malik" },
  { id: "CL-5003", name: "Fatima Hassan", counsellor: "Ali Khan" },
  { id: "CL-5004", name: "Omar Khalil", counsellor: "Hassan Ibrahim" },
  { id: "CL-5005", name: "Yasmin Nasser", counsellor: "Sara Malik" },
  { id: "CL-5006", name: "Khalid Mansour", counsellor: "Ali Khan" },
  { id: "CL-5007", name: "Nadia Farouk", counsellor: "Hassan Ibrahim" },
  { id: "CL-5008", name: "Tariq Osman", counsellor: "Sara Malik" },
  { id: "CL-5009", name: "Lina Adel", counsellor: "Ali Khan" },
  { id: "CL-5010", name: "Rami Saleh", counsellor: "Hassan Ibrahim" },
];

export default function AddCounsellingNotePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    leadId: "", sessionType: "Call", summary: "", actionItems: "", followUpDate: "", priority: "Normal",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedLead = branchLeads.find((l) => l.id === form.leadId);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.leadId) e.leadId = "Select a student/lead";
    if (!form.summary.trim()) e.summary = "Summary is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Saving counselling note:", { ...form, leadName: selectedLead?.name });
      router.push("/branch-admin/counselling/counselling-sessions");
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"><ArrowLeft size={18} className="text-gray-500" /></button>
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Add Counselling Note</h1>
          <p className="text-sm text-gray-500 mt-1">Log a counselling session or note for a student/lead</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardPadding>
            <CardHeader title="Session Details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Student/Lead *</label>
                <select value={form.leadId} onChange={(e) => setForm({ ...form, leadId: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.leadId ? "border-red-300" : "border-gray-200"}`}>
                  <option value="">Select student/lead</option>
                  {branchLeads.map((l) => <option key={l.id} value={l.id}>{l.name} ({l.id})</option>)}
                </select>
                {errors.leadId && <p className="text-xs text-red-500 mt-1">{errors.leadId}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Counsellor</label>
                <input value={selectedLead?.counsellor || ""} disabled className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 text-gray-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Session Type</label>
                <select value={form.sessionType} onChange={(e) => setForm({ ...form, sessionType: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="Call">Call</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Video Call">Video Call</option>
                  <option value="Email">Email</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Priority</label>
                <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="Low">Low</option>
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Session Summary *</label>
                <textarea value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={4} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${errors.summary ? "border-red-300" : "border-gray-200"}`} placeholder="Describe the counselling session, key discussion points, decisions made..." />
                {errors.summary && <p className="text-xs text-red-500 mt-1">{errors.summary}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Action Items</label>
                <textarea value={form.actionItems} onChange={(e) => setForm({ ...form, actionItems: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="List any follow-up actions required..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Follow-up Date</label>
                <input type="date" value={form.followUpDate} onChange={(e) => setForm({ ...form, followUpDate: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
          </CardPadding>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <button type="button" onClick={() => router.back()} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
          <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 transition-colors cursor-pointer" style={{ backgroundColor: "#0B3A5D" }}>
            <Save size={14} /> Save Note
          </button>
        </div>
      </form>
    </div>
  );
}
