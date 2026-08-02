"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Clock, Hash, Bell, UserCheck, Save } from "lucide-react";

const defaultSettings = {
  workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  openTime: "09:00",
  closeTime: "18:00",
  branchPrefix: "DXB",
  notificationNewLead: true,
  notificationApplication: true,
  notificationVisaUpdate: true,
  notificationPayment: true,
  notificationFollowUp: true,
  leadAssignmentRule: "round-robin",
};

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function BranchSettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleDay = (day: string) => {
    setSettings((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter((d) => d !== day)
        : [...prev.workingDays, day],
    }));
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Configure branch-specific settings</p>
        </div>
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors"
          style={{ color: "#fff", backgroundColor: "#0B3A5D" }}
        >
          <Save size={14} />
          {saved ? "Saved!" : "Save Settings"}
        </button>
      </div>

      {/* Working Hours */}
      <Card>
        <CardPadding>
          <CardHeader title="Working Hours" description="Set branch operating hours and working days" />
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">Working Days</label>
              <div className="flex flex-wrap gap-2">
                {daysOfWeek.map((day) => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      settings.workingDays.includes(day)
                        ? "bg-blue-50 border-blue-200 text-blue-700"
                        : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Opening Time</label>
                <input
                  type="time"
                  value={settings.openTime}
                  onChange={(e) => setSettings({ ...settings, openTime: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Closing Time</label>
                <input
                  type="time"
                  value={settings.closeTime}
                  onChange={(e) => setSettings({ ...settings, closeTime: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Branch Prefix */}
      <Card>
        <CardPadding>
          <CardHeader title="Branch Prefix" description="Code prefix for Lead IDs and Invoice numbers generated from this branch" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Prefix Code</label>
              <input
                value={settings.branchPrefix}
                onChange={(e) => setSettings({ ...settings, branchPrefix: e.target.value.toUpperCase() })}
                maxLength={4}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Preview</label>
              <div className="px-3 py-2 text-sm bg-gray-50 rounded-lg border border-gray-200">
                <span className="font-mono text-gray-700">{settings.branchPrefix}-LEAD-0001</span>
                <span className="text-gray-400 ml-2">/ {settings.branchPrefix}-INV-0001</span>
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardPadding>
          <CardHeader title="Notification Settings" description="Choose which branch events trigger alerts" />
          <div className="space-y-3">
            {[
              { key: "notificationNewLead", label: "New Lead Assigned", desc: "Alert when a new lead is assigned to this branch" },
              { key: "notificationApplication", label: "Application Submitted", desc: "Alert when an application is submitted by branch staff" },
              { key: "notificationVisaUpdate", label: "Visa Status Update", desc: "Alert when visa status changes for branch students" },
              { key: "notificationPayment", label: "Payment Received", desc: "Alert when a payment is recorded for branch students" },
              { key: "notificationFollowUp", label: "Follow-up Reminder", desc: "Alert for upcoming follow-up tasks across the team" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(settings as any)[key]}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            ))}
          </div>
        </CardPadding>
      </Card>

      {/* Default Lead Assignment Rule */}
      <Card>
        <CardPadding>
          <CardHeader title="Default Lead Assignment Rule" description="How new leads are assigned to branch counsellors" />
          <div className="space-y-3">
            {[
              { value: "round-robin", label: "Round Robin", desc: "Leads are distributed evenly among branch counsellors in rotation" },
              { value: "manual", label: "Manual Assignment Only", desc: "Branch Admin manually assigns each lead to a counsellor" },
              { value: "least-load", label: "Least Load", desc: "Lead goes to the counsellor with the fewest active leads" },
              { value: "skill-based", label: "Skill-Based", desc: "Leads are matched to counsellors based on specialization (country/program)" },
            ].map(({ value, label, desc }) => (
              <label
                key={value}
                className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  settings.leadAssignmentRule === value
                    ? "bg-blue-50 border-blue-200"
                    : "bg-white border-gray-200 hover:bg-gray-50"
                }`}
              >
                <input
                  type="radio"
                  name="leadAssignment"
                  value={value}
                  checked={settings.leadAssignmentRule === value}
                  onChange={(e) => setSettings({ ...settings, leadAssignmentRule: e.target.value })}
                  className="mt-0.5"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </label>
            ))}
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
