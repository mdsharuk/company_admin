"use client";

import React, { useState } from "react";
import { Tabs, Input, Button, Timeline, Tag, Divider, message } from "antd";
import type { Lead, LeadTimelineEntry, LeadNote, LeadDocument } from "@/types/lead.types";

type LeadDetailPanelProps = {
  lead: Lead;
  timeline?: LeadTimelineEntry[];
  notes?: LeadNote[];
  documents?: LeadDocument[];
  onAddNote?: (content: string) => void;
  onStatusChange?: (status: string) => void;
  onAssign?: (counsellorId: string) => void;
};

const statusColorMap: Record<string, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-yellow-100 text-yellow-700",
  Qualified: "bg-purple-100 text-purple-700",
  Proposal: "bg-indigo-100 text-indigo-700",
  Negotiation: "bg-orange-100 text-orange-700",
  Converted: "bg-emerald-100 text-emerald-700",
  Lost: "bg-red-100 text-red-700",
};

const priorityColorMap: Record<string, string> = {
  Hot: "bg-red-100 text-red-600",
  Warm: "bg-orange-100 text-orange-600",
  Cold: "bg-blue-100 text-blue-600",
};

export function LeadDetailPanel({ lead, timeline = [], notes = [], documents = [], onAddNote }: LeadDetailPanelProps) {
  const [newNote, setNewNote] = useState("");

  const handleAddNote = () => {
    if (!newNote.trim()) {
      message.warning("Please enter a note");
      return;
    }
    onAddNote?.(newNote);
    setNewNote("");
    message.success("Note added successfully");
  };

  const infoItems = [
    { label: "Email", value: lead.email },
    { label: "Phone", value: lead.phone },
    { label: "Secondary Phone", value: lead.secondaryPhone || "-" },
    { label: "Source", value: lead.source },
    { label: "Country", value: lead.country },
    { label: "Program", value: lead.program },
    { label: "Nationality", value: lead.nationality || "-" },
    { label: "Branch", value: lead.branchName },
    { label: "Assigned To", value: lead.assignedTo || "Unassigned" },
    { label: "Created", value: new Date(lead.createdAt).toLocaleString() },
    { label: "Updated", value: new Date(lead.updatedAt).toLocaleString() },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{lead.name}</h2>
          <p className="text-sm text-gray-500">{lead.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColorMap[lead.status] || "bg-gray-100 text-gray-600"}`}>
            {lead.status}
          </span>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${priorityColorMap[lead.priority] || "bg-gray-100 text-gray-600"}`}>
            {lead.priority}
          </span>
        </div>
      </div>

      <Tabs
        defaultActiveKey="info"
        items={[
          {
            key: "info",
            label: "Information",
            children: (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {infoItems.map((item) => (
                  <div key={item.label}>
                    <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                    <p className="text-sm font-medium text-gray-900">{item.value}</p>
                  </div>
                ))}
                {lead.notes && (
                  <div className="col-span-full">
                    <p className="text-xs text-gray-400 mb-1">Notes</p>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{lead.notes}</p>
                  </div>
                )}
              </div>
            ),
          },
          {
            key: "timeline",
            label: `Timeline (${timeline.length})`,
            children: (
              <Timeline
                items={timeline.map((entry) => ({
                  children: (
                    <div>
                      <p className="text-sm font-medium text-gray-900">{entry.action}</p>
                      <p className="text-xs text-gray-500">{entry.description}</p>
                      <p className="text-[10px] text-gray-400 mt-1">
                        {entry.performedBy} &middot; {new Date(entry.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ),
                  color: entry.action === "Converted" ? "green" : entry.action === "Status Changed" ? "blue" : "gray",
                }))}
              />
            ),
          },
          {
            key: "notes",
            label: `Notes (${notes.length})`,
            children: (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input.TextArea
                    rows={2}
                    placeholder="Add a note..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                  />
                  <Button type="primary" className="!bg-blue-600 !border-blue-600 self-end" onClick={handleAddNote}>
                    Add
                  </Button>
                </div>
                <Divider className="!my-3" />
                <div className="space-y-3">
                  {notes.map((note) => (
                    <div key={note.id} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm text-gray-700">{note.content}</p>
                      <p className="text-[10px] text-gray-400 mt-2">
                        {note.createdBy} &middot; {new Date(note.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ),
          },
          {
            key: "documents",
            label: `Documents (${documents.length})`,
            children: (
              <div className="space-y-2">
                {documents.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <span className="text-xs font-bold text-blue-600">{doc.fileType}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{doc.fileName}</p>
                        <p className="text-xs text-gray-400">{doc.fileSize} &middot; Uploaded by {doc.uploadedBy}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                  </div>
                ))}
                {documents.length === 0 && (
                  <p className="text-sm text-gray-400 text-center py-8">No documents uploaded yet</p>
                )}
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
