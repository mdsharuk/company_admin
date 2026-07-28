"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Select } from "antd";
import { ListChecks, FileText, ListChecks as TaskIcon, Calendar } from "lucide-react";
import type { VisaFile, VisaChecklistItem } from "@/types/visa-processing.types";

type VisaChecklistProps = {
  visaFiles: VisaFile[];
  checklist: VisaChecklistItem[];
};

const categoryIcons: Record<string, React.ElementType> = {
  Document: FileText,
  Task: TaskIcon,
  Appointment: Calendar,
};

const categoryColors: Record<string, string> = {
  Document: "bg-blue-50 text-blue-600",
  Task: "bg-amber-50 text-amber-600",
  Appointment: "bg-emerald-50 text-emerald-600",
};

export function VisaChecklist({ visaFiles, checklist }: VisaChecklistProps) {
  const [selectedFileId, setSelectedFileId] = useState(visaFiles[0]?.id || "");

  const fileChecklist = checklist.filter((c) => c.visaFileId === selectedFileId);
  const completedCount = fileChecklist.filter((c) => c.isCompleted).length;
  const totalCount = fileChecklist.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const grouped = fileChecklist.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, VisaChecklistItem[]>);

  const selectedFile = visaFiles.find((v) => v.id === selectedFileId);

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-violet-50"><ListChecks size={20} className="text-violet-600" /></div>
            <div><h2 className="text-lg font-semibold text-gray-900">Visa Checklist</h2><p className="text-sm text-gray-500">Required documents and steps per visa file</p></div>
          </div>
          <Select
            value={selectedFileId}
            onChange={setSelectedFileId}
            className="w-80"
            placeholder="Select visa file"
            showSearch
            optionFilterProp="label"
            options={visaFiles.map((v) => ({ label: `${v.id} — ${v.studentName} (${v.country})`, value: v.id }))}
          />
        </div>

        {selectedFile && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-4">
            <span className="text-sm text-gray-600">Student: <span className="font-medium text-gray-900">{selectedFile.studentName}</span></span>
            <span className="text-sm text-gray-600">Country: <span className="font-medium text-gray-900">{selectedFile.country}</span></span>
            <span className="text-sm text-gray-600">Visa Type: <span className="font-medium text-gray-900">{selectedFile.visaType}</span></span>
          </div>
        )}

        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500">{completedCount}/{totalCount} completed</span>
          <span className="text-xs font-medium text-gray-700">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
          <div className="h-full rounded-full bg-blue-500 transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>

        {fileChecklist.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No checklist items for this visa file</p>
        ) : (
          <div className="space-y-4">
            {Object.entries(grouped).map(([category, items]) => {
              const CatIcon = categoryIcons[category] || FileText;
              return (
                <div key={category}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-1 rounded ${categoryColors[category]}`}><CatIcon size={12} /></div>
                    <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">{category}</span>
                    <span className="text-xs text-gray-400">({items.filter((i) => i.isCompleted).length}/{items.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {items.map((item) => (
                      <div key={item.id} className={`flex items-center gap-3 p-3 rounded-lg transition-all ${item.isCompleted ? "bg-emerald-50 border border-emerald-100" : "bg-white border border-gray-100 hover:border-gray-200"}`}>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${item.isCompleted ? "bg-emerald-500 text-white" : "border-2 border-gray-300"}`}>
                          {item.isCompleted && <span className="text-[10px]">&#10003;</span>}
                        </div>
                        <span className={`text-sm flex-1 ${item.isCompleted ? "text-gray-500 line-through" : "text-gray-700"}`}>{item.task}</span>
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
