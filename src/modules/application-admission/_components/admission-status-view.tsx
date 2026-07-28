"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Select, Button } from "antd";
import { Clock, CheckCircle, Circle, FileText, CreditCard, ListChecks, ChevronRight } from "lucide-react";
import type { Application, AdmissionStatusEvent, AdmissionChecklistItem } from "@/types/application-admission.types";

type AdmissionStatusViewProps = {
  applications: Application[];
  events: AdmissionStatusEvent[];
  checklist: AdmissionChecklistItem[];
};

const categoryIcons: Record<string, React.ElementType> = {
  Document: FileText,
  Task: ListChecks,
  Payment: CreditCard,
};

const categoryColors: Record<string, string> = {
  Document: "bg-blue-50 text-blue-600",
  Task: "bg-amber-50 text-amber-600",
  Payment: "bg-emerald-50 text-emerald-600",
};

export function AdmissionStatusView({ applications, events, checklist }: AdmissionStatusViewProps) {
  const [selectedAppId, setSelectedAppId] = useState(applications[0]?.id || "");

  const appEvents = events.filter((e) => e.applicationId === selectedAppId).sort((a, b) => b.date.localeCompare(a.date));
  const appChecklist = checklist.filter((c) => c.applicationId === selectedAppId);
  const completedCount = appChecklist.filter((c) => c.isCompleted).length;
  const totalCount = appChecklist.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const groupedChecklist = appChecklist.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, AdmissionChecklistItem[]>);

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-cyan-50"><Clock size={20} className="text-cyan-600" /></div>
            <div><h2 className="text-lg font-semibold text-gray-900">Admission Status</h2><p className="text-sm text-gray-500">Track application status and required tasks</p></div>
          </div>
          <Select
            value={selectedAppId}
            onChange={setSelectedAppId}
            className="w-72"
            placeholder="Select application"
            showSearch
            optionFilterProp="label"
            options={applications.map((a) => ({ label: `${a.id} — ${a.studentName} (${a.university})`, value: a.id }))}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Timeline */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Status Timeline</h3>
            {appEvents.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No status events for this application</p>
            ) : (
              <div className="relative pl-6">
                <div className="absolute left-2.5 top-2 bottom-2 w-px bg-gray-200"></div>
                <div className="space-y-4">
                  {appEvents.map((event, idx) => (
                    <div key={event.id} className="relative">
                      <div className="absolute -left-3.5 top-1 w-3 h-3 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: event.color }}></div>
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-gray-500">{event.date}</span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium" style={{ backgroundColor: event.color + "20", color: event.color }}>{event.status}</span>
                        </div>
                        <p className="text-sm text-gray-700">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Checklist */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">Required Tasks & Documents</h3>
              <span className="text-xs text-gray-500">{completedCount}/{totalCount} completed ({progress}%)</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: progress === 100 ? "#10B981" : "#3B82F6" }}></div>
            </div>

            {appChecklist.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No tasks for this application</p>
            ) : (
              <div className="space-y-4">
                {Object.entries(groupedChecklist).map(([category, items]) => {
                  const CatIcon = categoryIcons[category] || Circle;
                  return (
                    <div key={category}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-1 rounded ${categoryColors[category]}`}><CatIcon size={12} /></div>
                        <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">{category}</span>
                        <span className="text-xs text-gray-400">({items.filter((i) => i.isCompleted).length}/{items.length})</span>
                      </div>
                      <div className="space-y-1.5">
                        {items.map((item) => (
                          <div key={item.id} className={`flex items-center gap-3 p-2.5 rounded-lg transition-all ${item.isCompleted ? "bg-emerald-50 border border-emerald-100" : "bg-white border border-gray-100 hover:border-gray-200"}`}>
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${item.isCompleted ? "bg-emerald-500 text-white" : "border-2 border-gray-300"}`}>
                              {item.isCompleted && <CheckCircle size={12} />}
                            </div>
                            <span className={`text-sm flex-1 ${item.isCompleted ? "text-gray-500 line-through" : "text-gray-700"}`}>{item.task}</span>
                            <ChevronRight size={14} className="text-gray-300 shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
