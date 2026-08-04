"use client";

import React, { useState } from "react";
import { Button, message } from "antd";
import { Send, Users, Mail, MessageSquare, Smartphone } from "lucide-react";
import { mockMessageTemplates } from "@/data/marketing.data";
import type { TemplateType } from "@/types/marketing.types";

type Props = { onSubmit: (values: Record<string, unknown>) => void };

const channelOptions: { label: string; value: TemplateType; icon: React.ReactNode }[] = [
  { label: "Email", value: "Email", icon: <Mail size={14} /> },
  { label: "SMS", value: "SMS", icon: <Smartphone size={14} /> },
  { label: "WhatsApp", value: "WhatsApp", icon: <MessageSquare size={14} /> },
];

const audienceOptions = [
  { label: "All Leads", value: "all", count: 895 },
  { label: "New Leads", value: "new", count: 245 },
  { label: "Converted Leads", value: "converted", count: 380 },
  { label: "Unconverted Leads", value: "unconverted", count: 270 },
];

export default function BulkMessaging({ onSubmit }: Props) {
  const [channel, setChannel] = useState<TemplateType>("Email");
  const [templateId, setTemplateId] = useState("");
  const [audience, setAudience] = useState("all");
  const [schedule, setSchedule] = useState<"now" | "later">("now");
  const [scheduleDate, setScheduleDate] = useState("");

  const templates = mockMessageTemplates.filter((t) => t.type === channel);
  const selectedTemplate = mockMessageTemplates.find((t) => t.id === templateId);
  const selectedAudience = audienceOptions.find((a) => a.value === audience);

  const handleSubmit = () => {
    if (!templateId) { message.error("Please select a template"); return; }
    onSubmit({ channel, templateId, audience, schedule, scheduleDate });
    message.success(schedule === "now" ? "Messages sent successfully" : "Messages scheduled successfully");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <h3 className="text-sm font-semibold text-gray-900">Bulk Messaging</h3>

        {/* Channel */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Channel *</label>
          <div className="flex gap-3">
            {channelOptions.map((opt) => (
              <button key={opt.value} type="button" onClick={() => { setChannel(opt.value); setTemplateId(""); }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${channel === opt.value ? "border-[#0B3A5D] bg-[#0B3A5D]/5 text-[#0B3A5D]" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                {opt.icon} {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Template */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Template *</label>
          <select value={templateId} onChange={(e) => setTemplateId(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="">Select a template</option>
            {templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>

        {/* Preview */}
        {selectedTemplate && (
          <div className="bg-gray-50 rounded-lg p-4">
            <span className="text-xs font-medium text-gray-500 block mb-2">Preview</span>
            {selectedTemplate.subject && <p className="text-sm font-medium mb-1">Subject: {selectedTemplate.subject}</p>}
            <div className="text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: selectedTemplate.body }} />
          </div>
        )}

        {/* Audience */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Audience *</label>
          <select value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            {audienceOptions.map((a) => <option key={a.value} value={a.value}>{a.label} ({a.count} leads)</option>)}
          </select>
        </div>

        {/* Schedule */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Schedule</label>
          <div className="flex gap-3">
            <button type="button" onClick={() => setSchedule("now")} className={`px-4 py-2 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${schedule === "now" ? "border-[#0B3A5D] bg-[#0B3A5D]/5 text-[#0B3A5D]" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>Send Now</button>
            <button type="button" onClick={() => setSchedule("later")} className={`px-4 py-2 rounded-lg border text-sm font-medium cursor-pointer transition-colors ${schedule === "later" ? "border-[#0B3A5D] bg-[#0B3A5D]/5 text-[#0B3A5D]" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>Schedule for Later</button>
          </div>
          {schedule === "later" && (
            <input type="datetime-local" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} className="mt-2 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
          )}
        </div>

        {/* Summary */}
        <div className="bg-blue-50 rounded-lg p-4 flex items-center gap-3">
          <Users size={18} className="text-blue-600" />
          <div>
            <p className="text-sm font-medium text-gray-900">Sending to {selectedAudience?.count || 0} leads via {channel}</p>
            <p className="text-xs text-gray-500">{schedule === "now" ? "Messages will be sent immediately" : `Scheduled for ${scheduleDate || "—"}`}</p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <Button type="primary" icon={<Send size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={handleSubmit}>
            {schedule === "now" ? "Send Message" : "Schedule Message"}
          </Button>
        </div>
      </div>
    </div>
  );
}
