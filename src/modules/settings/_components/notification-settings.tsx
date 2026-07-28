"use client";

import React, { useState } from "react";
import { Button, Switch } from "antd";
import { Save, Bell } from "lucide-react";
import { mockNotificationSettings } from "@/data/settings.data";
import type { NotificationSettings } from "@/types/settings.types";

export default function NotificationSettingsComponent() {
  const [settings, setSettings] = useState<NotificationSettings>(mockNotificationSettings);

  const toggleEvent = (eventId: string, channel: "email" | "sms" | "whatsapp") => {
    setSettings((prev) => ({
      ...prev,
      events: prev.events.map((e) => (e.id === eventId ? { ...e, [channel]: !e[channel] } : e)),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <Bell size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Notification Preferences</h3>
            <p className="text-xs text-gray-500">Toggle which events trigger email, SMS, or WhatsApp alerts</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">Event</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500">Email</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500">SMS</th>
                <th className="text-center py-3 px-4 text-xs font-medium text-gray-500">WhatsApp</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500">Recipients</th>
              </tr>
            </thead>
            <tbody>
              {settings.events.map((ev) => (
                <tr key={ev.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{ev.event}</td>
                  <td className="py-3 px-4 text-center">
                    <Switch checked={ev.email} onChange={() => toggleEvent(ev.id, "email")} size="small" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Switch checked={ev.sms} onChange={() => toggleEvent(ev.id, "sms")} size="small" />
                  </td>
                  <td className="py-3 px-4 text-center">
                    <Switch checked={ev.whatsapp} onChange={() => toggleEvent(ev.id, "whatsapp")} size="small" />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {ev.recipients.map((r) => (
                        <span key={r} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{r}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-end">
        <Button icon={<Save size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Changes</Button>
      </div>
    </div>
  );
}
