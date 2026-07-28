"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Select, Button, message } from "antd";
import { ClipboardList, CheckCircle, Upload, FileText } from "lucide-react";
import type { DocumentChecklistItem } from "@/types/document-management.types";

type DocumentChecklistProps = { data: DocumentChecklistItem[] };

const categoryIcons: Record<string, React.ElementType> = {
  Academic: FileText,
  Identity: FileText,
  Financial: FileText,
  Visa: FileText,
  Other: FileText,
};

const categoryColors: Record<string, string> = {
  Academic: "bg-blue-50 text-blue-600",
  Identity: "bg-purple-50 text-purple-600",
  Financial: "bg-emerald-50 text-emerald-600",
  Visa: "bg-amber-50 text-amber-600",
  Other: "bg-gray-50 text-gray-600",
};

export function DocumentChecklist({ data }: DocumentChecklistProps) {
  const students = [...new Set(data.map((d) => d.studentName))];
  const [selectedStudent, setSelectedStudent] = useState(data[0]?.studentName || "");

  const studentDocs = data.filter((d) => d.studentName === selectedStudent);
  const uploadedCount = studentDocs.filter((d) => d.isUploaded).length;
  const totalCount = studentDocs.length;
  const progress = totalCount > 0 ? Math.round((uploadedCount / totalCount) * 100) : 0;

  const grouped = studentDocs.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, DocumentChecklistItem[]>);

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-teal-50"><ClipboardList size={20} className="text-teal-600" /></div>
            <div><h2 className="text-lg font-semibold text-gray-900">Document Checklist</h2><p className="text-sm text-gray-500">Required vs. uploaded documents per student</p></div>
          </div>
          <Select
            value={selectedStudent}
            onChange={setSelectedStudent}
            className="w-64"
            placeholder="Select student"
            showSearch
            optionFilterProp="label"
            options={students.map((s) => ({ label: s, value: s }))}
          />
        </div>

        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">{uploadedCount}/{totalCount} documents uploaded</span>
          <span className="text-xs font-medium text-gray-700">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: progress === 100 ? "#10B981" : "#3B82F6" }}></div>
        </div>

        {studentDocs.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No documents found for this student</p>
        ) : (
          <div className="space-y-4">
            {Object.entries(grouped).map(([category, items]) => {
              const CatIcon = categoryIcons[category] || FileText;
              return (
                <div key={category}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-1 rounded ${categoryColors[category]}`}><CatIcon size={12} /></div>
                    <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">{category}</span>
                    <span className="text-xs text-gray-400">({items.filter((i) => i.isUploaded).length}/{items.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {items.map((item) => (
                      <div key={item.id} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${item.isUploaded ? "bg-emerald-50 border border-emerald-100" : "bg-white border border-gray-100 hover:border-gray-200"}`}>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${item.isUploaded ? "bg-emerald-500 text-white" : "border-2 border-gray-300"}`}>
                          {item.isUploaded && <CheckCircle size={12} />}
                        </div>
                        <span className={`text-sm flex-1 ${item.isUploaded ? "text-gray-500" : "text-gray-700"}`}>{item.documentType}</span>
                        {item.isUploaded ? (
                          <span className="text-xs text-gray-400">{item.uploadDate}</span>
                        ) : (
                          <button className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-dashed border-blue-300 text-xs font-medium text-blue-600 hover:bg-blue-50 cursor-pointer">
                            <Upload size={12} />Upload
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
}
