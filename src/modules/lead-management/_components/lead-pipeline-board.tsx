"use client";

import React, { useState } from "react";
import type { Lead, LeadStatus } from "@/types/lead.types";

type LeadPipelineBoardProps = {
  leads: Lead[];
  onStatusChange?: (leadId: string, newStatus: LeadStatus) => void;
  onLeadClick?: (leadId: string) => void;
};

const stages: { key: LeadStatus; label: string; color: string; bgColor: string }[] = [
  { key: "New", label: "New", color: "#3B82F6", bgColor: "#EFF6FF" },
  { key: "Contacted", label: "Contacted", color: "#EAB308", bgColor: "#FEFCE8" },
  { key: "Qualified", label: "Qualified", color: "#8B5CF6", bgColor: "#F5F3FF" },
  { key: "Proposal", label: "Proposal", color: "#6366F1", bgColor: "#EEF2FF" },
  { key: "Negotiation", label: "Negotiation", color: "#F97316", bgColor: "#FFF7ED" },
  { key: "Converted", label: "Converted", color: "#10B981", bgColor: "#ECFDF5" },
  { key: "Lost", label: "Lost", color: "#EF4444", bgColor: "#FEF2F2" },
];

const priorityColor: Record<string, string> = {
  Hot: "bg-red-100 text-red-700",
  Warm: "bg-orange-100 text-orange-700",
  Cold: "bg-blue-100 text-blue-700",
};

export function LeadPipelineBoard({ leads, onStatusChange, onLeadClick }: LeadPipelineBoardProps) {
  const [draggedLead, setDraggedLead] = useState<string | null>(null);

  const handleDragStart = (leadId: string) => {
    setDraggedLead(leadId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: LeadStatus) => {
    e.preventDefault();
    if (draggedLead) {
      onStatusChange?.(draggedLead, targetStatus);
      setDraggedLead(null);
    }
  };

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-4 min-w-max pb-4">
        {stages.map((stage) => {
          const stageLeads = leads.filter((l) => l.status === stage.key);
          return (
            <div
              key={stage.key}
              className="w-72 flex-shrink-0"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, stage.key)}
            >
              <div
                className="rounded-t-lg px-4 py-3 border-b-2"
                style={{ backgroundColor: stage.bgColor, borderBottomColor: stage.color }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold" style={{ color: stage.color }}>
                    {stage.label}
                  </span>
                  <span
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: stage.color }}
                  >
                    {stageLeads.length}
                  </span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-b-lg p-2 space-y-2 min-h-[200px]">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={() => handleDragStart(lead.id)}
                    onClick={() => onLeadClick?.(lead.id)}
                    className="bg-white rounded-lg p-3 border border-gray-200 hover:border-blue-300 hover:shadow-sm cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-1">
                      <span className="font-semibold text-sm text-gray-900">{lead.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${priorityColor[lead.priority] || "bg-gray-100 text-gray-600"}`}>
                        {lead.priority}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-1">{lead.email}</p>
                    <p className="text-xs text-gray-400">{lead.source}</p>
                    {lead.assignedTo && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-[10px] text-gray-400">Assigned to <span className="text-gray-600 font-medium">{lead.assignedTo}</span></p>
                      </div>
                    )}
                    {lead.followUpDate && (
                      <div className="mt-1">
                        <p className="text-[10px] text-gray-400">Follow-up: <span className="text-gray-600">{new Date(lead.followUpDate).toLocaleDateString()}</span></p>
                      </div>
                    )}
                  </div>
                ))}
                {stageLeads.length === 0 && (
                  <div className="text-center py-8 text-xs text-gray-400">
                    No leads in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
