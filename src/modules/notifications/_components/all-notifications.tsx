"use client";

import React, { useState, useMemo } from "react";
import { Button, Tag, Input } from "antd";
import { Mail, MessageSquare, Phone, Bell, Check, CheckCheck, Search } from "lucide-react";
import { mockNotifications } from "@/data/notifications.data";
import type { AppNotification } from "@/types/notifications.types";

const typeIcons: Record<string, React.ReactNode> = {
  email: <Mail size={14} />,
  sms: <Phone size={14} />,
  whatsapp: <MessageSquare size={14} />,
};

const typeColors: Record<string, string> = {
  email: "bg-blue-100 text-blue-600",
  sms: "bg-green-100 text-green-600",
  whatsapp: "bg-emerald-100 text-emerald-600",
};

const categoryColors: Record<string, string> = {
  system: "bg-gray-100 text-gray-600",
  task: "bg-blue-100 text-blue-600",
  payment: "bg-green-100 text-green-600",
  application: "bg-purple-100 text-purple-600",
  visa: "bg-orange-100 text-orange-600",
  "follow-up": "bg-yellow-100 text-yellow-700",
  marketing: "bg-pink-100 text-pink-600",
};

export default function AllNotifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const filtered = useMemo(() => {
    return notifications.filter((n) => {
      const matchSearch = !search || n.message.toLowerCase().includes(search.toLowerCase()) || n.relatedRecord.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === "all" || n.type === filterType;
      return matchSearch && matchType;
    });
  }, [notifications, search, filterType]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const formatTime = (ts: string) => {
    const d = new Date(ts);
    const now = new Date("2026-07-27T12:00:00");
    const diff = now.getTime() - d.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">All Notifications</h2>
          <p className="text-sm text-gray-500">{unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={markAllRead} disabled={unreadCount === 0} className="border-gray-300">
            <CheckCheck size={14} className="mr-1" /> Mark all read
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Input
          prefix={<Search size={14} className="text-gray-400" />}
          placeholder="Search notifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
          allowClear
        />
        <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5">
          {["all", "email", "sms", "whatsapp"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                filterType === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t === "all" ? "All" : t === "email" ? "Email" : t === "sms" ? "SMS" : "WhatsApp"}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-3 p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
              !n.read ? "bg-blue-50/50" : ""
            }`}
            onClick={() => markAsRead(n.id)}
          >
            <div className={`p-2 rounded-lg shrink-0 ${typeColors[n.type]}`}>
              {typeIcons[n.type]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm leading-relaxed ${!n.read ? "font-medium text-gray-900" : "text-gray-700"}`}>
                  {n.message}
                </p>
                {!n.read && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1.5" />}
              </div>
              <div className="flex items-center gap-3 mt-1.5">
                <Tag className={`text-[10px] border-0 rounded-full ${categoryColors[n.category]}`}>
                  {n.category}
                </Tag>
                <span className="text-xs text-gray-400">
                  {n.relatedRecordType}: {n.relatedRecord}
                </span>
                <span className="text-xs text-gray-400">{formatTime(n.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="p-8 text-center">
            <Bell size={32} className="mx-auto text-gray-300 mb-2" />
            <p className="text-sm text-gray-400">No notifications found</p>
          </div>
        )}
      </div>
    </div>
  );
}
