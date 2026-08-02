"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Save, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { message, DatePicker } from "antd";
import dayjs from "dayjs";

const branchStudents = [
  { id: "STU-001", name: "Mariam Saeed", counsellor: "Ali Khan" },
  { id: "STU-002", name: "Yasmin Nasser", counsellor: "Sara Malik" },
  { id: "STU-003", name: "Omar Khalil", counsellor: "Hassan Ibrahim" },
  { id: "STU-004", name: "Khalid Mansour", counsellor: "Ali Khan" },
  { id: "STU-005", name: "Sara Al-Farsi", counsellor: "Sara Malik" },
];

const packages = [
  { id: "PKG-001", name: "Basic Counselling Package", price: "AED 1,200" },
  { id: "PKG-002", name: "Standard Admission Package", price: "AED 2,800" },
  { id: "PKG-003", name: "Premium Visa Package", price: "AED 4,500" },
  { id: "PKG-004", name: "Scholarship Package", price: "AED 1,800" },
  { id: "PKG-005", name: "Document Support Package", price: "AED 800" },
  { id: "PKG-006", name: "Complete Study Abroad Package", price: "AED 6,500" },
];

export default function AssignPackagePage() {
  const router = useRouter();
  const [form, setForm] = useState({ studentId: "", packageId: "", dueDate: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedStudent = branchStudents.find((s) => s.id === form.studentId);
  const selectedPackage = packages.find((p) => p.id === form.packageId);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.studentId) e.studentId = "Select a student";
    if (!form.packageId) e.packageId = "Select a package";
    if (!form.dueDate) e.dueDate = "Set a due date";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Assigning package:", { ...form, studentName: selectedStudent?.name, packageName: selectedPackage?.name, price: selectedPackage?.price });
      message.success(`Package "${selectedPackage?.name}" assigned to ${selectedStudent?.name}`);
      router.push("/branch-admin/services-packages/branch-package-history");
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"><ArrowLeft size={18} className="text-gray-500" /></button>
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Assign Package to Student</h1>
          <p className="text-sm text-gray-500 mt-1">Assign an existing package to a branch student</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardPadding>
            <CardHeader title="Assignment Details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Student *</label>
                <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.studentId ? "border-red-300" : "border-gray-200"}`}>
                  <option value="">Select student</option>
                  {branchStudents.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
                </select>
                {errors.studentId && <p className="text-xs text-red-500 mt-1">{errors.studentId}</p>}
                {selectedStudent && <p className="text-xs text-gray-400 mt-1">Counsellor: {selectedStudent.counsellor}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Package *</label>
                <select value={form.packageId} onChange={(e) => setForm({ ...form, packageId: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.packageId ? "border-red-300" : "border-gray-200"}`}>
                  <option value="">Select package</option>
                  {packages.map((p) => <option key={p.id} value={p.id}>{p.name} ({p.price})</option>)}
                </select>
                {errors.packageId && <p className="text-xs text-red-500 mt-1">{errors.packageId}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Due Date *</label>
                <DatePicker
                  value={form.dueDate ? dayjs(form.dueDate) : null}
                  onChange={(date) => setForm({ ...form, dueDate: date ? date.format("YYYY-MM-DD") : "" })}
                  className="w-full"
                  size="large"
                  placeholder="Select due date"
                />
                {errors.dueDate && <p className="text-xs text-red-500 mt-1">{errors.dueDate}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
                <EditorTiny value={form.notes} onChange={(val) => setForm({ ...form, notes: val })} placeholder="Additional notes..." minHeight={120} />
              </div>
            </div>
          </CardPadding>
        </Card>

        {selectedPackage && (
          <Card>
            <CardPadding>
              <CardHeader title="Package Summary" />
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-gray-900">{selectedPackage.name}</p>
                  <p className="text-lg font-bold text-blue-600">{selectedPackage.price}</p>
                </div>
                <p className="text-xs text-gray-500">Package ID: {selectedPackage.id}</p>
              </div>
            </CardPadding>
          </Card>
        )}

        <div className="flex items-center justify-end gap-3">
          <button type="button" onClick={() => router.back()} className="px-4 py-2 text-sm font-medium bg-white border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer" style={{ color: "#374151", transition: "none" }}>Cancel</button>
          <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-lg hover:opacity-90 cursor-pointer" style={{ backgroundColor: "#0B3A5D", color: "#fff", transition: "none" }}>
            <Save size={14} /> Assign Package
          </button>
        </div>
      </form>
    </div>
  );
}
