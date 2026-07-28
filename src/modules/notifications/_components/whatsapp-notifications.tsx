"use client";

import React, { useState, useMemo } from "react";
import { Button, Tag, Input, Select } from "antd";
import { Search, RotateCcw, MessageSquare } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockWhatsAppNotifications } from "@/data/notifications.data";
import type { ChannelNotification } from "@/types/notifications.types";

const statusColor: Record<string, string> = {
  Sent: "bg-blue-100 text-blue-600",
  Delivered: "bg-green-100 text-green-600",
  Failed: "bg-red-100 text-red-600",
  Pending: "bg-yellow-100 text-yellow-700",
};

export default function WhatsAppNotifications() {
  const [data] = useState<ChannelNotification[]>(mockWhatsAppNotifications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return data.filter((n) => {
      const matchSearch = !search || n.recipient.toLowerCase().includes(search.toLowerCase()) || n.subject.toLowerCase().includes(search.toLowerCase()) || n.preview.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || n.deliveryStatus === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [data, search, statusFilter]);

  const filters: CommonTableFilter[] = [
    {
      key: "deliveryStatus",
      label: "Status",
      options: [
        { label: "All", value: "all" },
        { label: "Sent", value: "Sent" },
        { label: "Delivered", value: "Delivered" },
        { label: "Failed", value: "Failed" },
        { label: "Pending", value: "Pending" },
      ],
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "recipient",
      title: "Recipient",
      render: (_: unknown, r: Record<string, unknown>) => (
        <div>
          <p className="text-sm font-medium text-gray-900">{String(r.recipient)}</p>
        </div>
      ),
    },
    {
      key: "subject",
      title: "Subject",
      render: (_: unknown, r: Record<string, unknown>) => (
        <span className="text-sm font-medium text-gray-900">{String(r.subject)}</span>
      ),
    },
    {
      key: "relatedRecord",
      title: "Related Record",
      render: (_: unknown, r: Record<string, unknown>) => (
        <span className="text-sm text-gray-700">{String(r.relatedRecord)}</span>
      ),
    },
    {
      key: "sentDate",
      title: "Sent Date",
      render: (_: unknown, r: Record<string, unknown>) => {
        const d = new Date(String(r.sentDate));
        return <span className="text-sm text-gray-900">{d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>;
      },
    },
    {
      key: "deliveryStatus",
      title: "Status",
      render: (_: unknown, r: Record<string, unknown>) => {
        const s = String(r.deliveryStatus);
        return <Tag className={`text-xs border-0 rounded-full ${statusColor[s] || ""}`}>{s}</Tag>;
      },
    },
    {
      key: "actions",
      title: "Action",
      render: (_: unknown, r: Record<string, unknown>) => (
        <Button
          size="small"
          icon={<RotateCcw size={12} />}
          style={{ color: "#fff" }}
          className="!bg-[#0B3A5D] !border-[#0B3A5D]"
          disabled={String(r.deliveryStatus) !== "Failed"}
          onClick={() => {}}
        >
          Resend
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
            <MessageSquare size={18} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">WhatsApp Notifications</h2>
            <p className="text-sm text-gray-500">{filtered.length} messages logged</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Input
            prefix={<Search size={14} className="text-gray-400" />}
            placeholder="Search WhatsApp..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
            allowClear
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            className="w-32"
            options={[
              { label: "All Status", value: "all" },
              { label: "Sent", value: "Sent" },
              { label: "Delivered", value: "Delivered" },
              { label: "Failed", value: "Failed" },
              { label: "Pending", value: "Pending" },
            ]}
          />
        </div>
      </div>

      <div className="notifications-compact">
        <CommonTable
          title="WhatsApp Log"
          description="Track all WhatsApp messages sent from the system"
          columns={columns}
          data={filtered as Record<string, unknown>[]}
          filters={filters}
          searchKey={(r: Record<string, unknown>, term: string) =>
            String(r.recipient).toLowerCase().includes(term) ||
            String(r.subject).toLowerCase().includes(term)
          }
        />
      </div>
    </div>
  );
}
