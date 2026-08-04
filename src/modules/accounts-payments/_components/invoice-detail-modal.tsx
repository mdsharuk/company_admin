"use client";

import React from "react";
import { Tag, Button } from "antd";
import { X, Printer } from "lucide-react";
import type { Invoice } from "@/types/accounts-payments.types";

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Unpaid: "bg-orange-100 text-orange-700",
  Partial: "bg-blue-100 text-blue-700",
  Overdue: "bg-red-100 text-red-700",
  Refunded: "bg-purple-100 text-purple-700",
};

type Props = { invoice: Invoice; onClose: () => void };

export default function InvoiceDetailModal({ invoice, onClose }: Props) {
  const balance = invoice.totalAmount - invoice.paidAmount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 cursor-pointer" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-[600px] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Invoice Details</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {/* Invoice Number & Status */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">{invoice.invoiceNumber}</span>
            <Tag className={`${statusColors[invoice.status] || ""} border-0 rounded-full text-xs`}>{invoice.status}</Tag>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-500 block mb-0.5">Student</span>
              <span className="font-medium text-gray-900">{invoice.studentName}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-0.5">Student ID</span>
              <span className="font-medium text-gray-900">{invoice.studentId}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-0.5">Service / Package</span>
              <span className="font-medium text-gray-900">{invoice.serviceName || invoice.packageName || "—"}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-0.5">Created Date</span>
              <span className="font-medium text-gray-900">{invoice.createdAt}</span>
            </div>
            <div>
              <span className="text-gray-500 block mb-0.5">Due Date</span>
              <span className="font-medium text-gray-900">{invoice.dueDate}</span>
            </div>
          </div>

          {/* Amount Breakdown */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-medium">${invoice.amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax</span>
              <span className="font-medium">${invoice.tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-2 flex justify-between">
              <span className="text-gray-700 font-semibold">Total Amount</span>
              <span className="font-semibold">${invoice.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Paid</span>
              <span className="font-medium text-green-600">${invoice.paidAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">Balance Due</span>
              <span className={`font-semibold ${balance > 0 ? "text-red-600" : "text-green-600"}`}>${balance.toFixed(2)}</span>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div>
              <span className="text-gray-500 text-sm block mb-1">Notes</span>
              <div className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3" dangerouslySetInnerHTML={{ __html: invoice.notes }} />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-200">
          <Button onClick={onClose}>Close</Button>
          <Button icon={<Printer size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={() => window.print()}>Print Invoice</Button>
        </div>
      </div>
    </div>
  );
}
