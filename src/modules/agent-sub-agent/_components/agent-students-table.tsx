"use client";

import React, { useState } from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockAgentStudents, mockAgents } from "@/data/agent-sub-agent.data";
import type { AgentStudent } from "@/types/agent-sub-agent.types";

type Props = { agentId?: string };

export default function AgentStudentsTable({ agentId }: Props) {
  const [search] = useState("");
  const [agentFilter] = useState<string>("");

  const filtered = mockAgentStudents.filter((s) => {
    const matchAgent = !agentId || s.agentId === agentId;
    const matchSearch = !search || s.studentName.toLowerCase().includes(search.toLowerCase());
    const matchAgentFilter = !agentFilter || s.agentId === agentFilter;
    return matchAgent && matchSearch && matchAgentFilter;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "studentName", title: "Student Name" },
    { key: "email", title: "Email" },
    { key: "phone", title: "Phone" },
    { key: "course", title: "Course" },
    { key: "country", title: "Country" },
    { key: "enrolledAt", title: "Enrolled Date" },
  ];

  const filters: CommonTableFilter[] = [];
  if (!agentId) {
    filters.push({ key: "agentId", label: "Agent", options: mockAgents.map((a) => ({ label: a.name, value: a.id })) });
  }

  return (
    <CommonTable
      title="Agent Students"
      description="Students converted by agents"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by student name..."
      searchKey={(r: Record<string, unknown>, term: string) => { const s = r as unknown as AgentStudent; return s.studentName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
