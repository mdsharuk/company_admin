"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Select } from "antd";
import { Clock } from "lucide-react";
import type { VisaFile, VisaStatusEvent } from "@/types/visa-processing.types";

type VisaStatusTimelineProps = {
  visaFiles: VisaFile[];
  events: VisaStatusEvent[];
};

export function VisaStatusTimeline({ visaFiles, events }: VisaStatusTimelineProps) {
  const [selectedFileId, setSelectedFileId] = useState(visaFiles[0]?.id || "");

  const fileEvents = events.filter((e) => e.visaFileId === selectedFileId).sort((a, b) => b.date.localeCompare(a.date));
  const selectedFile = visaFiles.find((v) => v.id === selectedFileId);

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-orange-50"><Clock size={20} className="text-orange-600" /></div>
            <div><h2 className="text-lg font-semibold text-gray-900">Visa Status History</h2><p className="text-sm text-gray-500">Timeline of status changes for visa applications</p></div>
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
            <span className="text-sm text-gray-600">Status: <span className="font-medium text-gray-900">{selectedFile.status}</span></span>
          </div>
        )}

        {fileEvents.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No status events for this visa file</p>
        ) : (
          <div className="relative pl-6">
            <div className="absolute left-2.5 top-2 bottom-2 w-px bg-gray-200"></div>
            <div className="space-y-4">
              {fileEvents.map((event) => (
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
    </Card>
  );
}
