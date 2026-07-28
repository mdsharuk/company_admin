"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Select, Button, message } from "antd";
import { XCircle, AlertTriangle } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import type { VisaFile } from "@/types/visa-processing.types";

type VisaRefusedViewProps = { data: VisaFile[] };

export function VisaRefusedView({ data }: VisaRefusedViewProps) {
  const refusedFiles = data.filter((v) => v.status === "Refused");
  const [selectedId, setSelectedId] = useState(refusedFiles[0]?.id || "");
  const [reason, setReason] = useState(refusedFiles[0]?.refusalReason || "");

  const selected = refusedFiles.find((v) => v.id === selectedId);

  const handleSave = () => {
    message.success("Refusal reason updated");
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-red-50"><XCircle size={20} className="text-red-600" /></div>
            <div><h2 className="text-lg font-semibold text-gray-900">Visa Refused</h2><p className="text-sm text-gray-500">Review refused visa applications and refusal reasons</p></div>
          </div>
          <Select
            value={selectedId}
            onChange={(v) => { setSelectedId(v); const f = refusedFiles.find((x) => x.id === v); setReason(f?.refusalReason || ""); }}
            className="w-80"
            placeholder="Select refused file"
            showSearch
            optionFilterProp="label"
            options={refusedFiles.map((v) => ({ label: `${v.id} — ${v.studentName} (${v.country})`, value: v.id }))}
          />
        </div>

        {selected ? (
          <div className="space-y-4">
            <div className="p-4 bg-red-50 rounded-xl border border-red-200">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={16} className="text-red-600" />
                <h3 className="text-sm font-semibold text-red-800">Visa Refused</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div><span className="text-red-600">Student:</span> <span className="font-medium text-red-900">{selected.studentName}</span></div>
                <div><span className="text-red-600">Country:</span> <span className="font-medium text-red-900">{selected.country}</span></div>
                <div><span className="text-red-600">Visa Type:</span> <span className="font-medium text-red-900">{selected.visaType}</span></div>
                <div><span className="text-red-600">Submitted:</span> <span className="font-medium text-red-900">{selected.submissionDate || "N/A"}</span></div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Refusal Reason</label>
              <EditorTiny value={reason} onChange={setReason} placeholder="Enter the refusal reason..." />
            </div>

            <div className="flex items-center gap-3">
              <Button type="primary" onClick={handleSave} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Reason</Button>
              <Button>Cancel</Button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">No refused visa files found</p>
        )}
      </div>
    </Card>
  );
}
