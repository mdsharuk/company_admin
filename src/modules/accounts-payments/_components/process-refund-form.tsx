"use client";

import React, { useState } from "react";
import { Button, message } from "antd";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import type { Refund } from "@/types/accounts-payments.types";

type Props = { refund: Refund; onSubmit: (values: Record<string, unknown>) => void; onCancel: () => void };

export default function ProcessRefundForm({ refund, onSubmit, onCancel }: Props) {
  const [refundAmount, setRefundAmount] = useState(refund.refundAmount);
  const [reason, setReason] = useState(refund.reason);
  const [status, setStatus] = useState<"Approved" | "Rejected">("Approved");

  const handleSubmit = () => {
    onSubmit({ refundAmount, reason, status });
    message.success(`Refund ${status.toLowerCase()} successfully`);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">Process Refund</h3>

      <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
        <div className="flex justify-between"><span className="text-gray-500">Student</span><span className="font-medium">{refund.studentName}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Invoice #</span><span className="font-medium">{refund.invoiceNumber}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Original Amount</span><span className="font-medium">${refund.originalAmount.toFixed(2)}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Requested Refund</span><span className="font-medium">${refund.refundAmount.toFixed(2)}</span></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Refund Amount ($)</label>
          <input type="number" value={refundAmount} onChange={(e) => setRefundAmount(Number(e.target.value))} max={refund.originalAmount} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as "Approved" | "Rejected")} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
        <EditorTiny value={reason} onChange={setReason} placeholder="Refund reason..." minHeight={100} />
      </div>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={handleSubmit}>Process Refund</Button>
      </div>
    </div>
  );
}
