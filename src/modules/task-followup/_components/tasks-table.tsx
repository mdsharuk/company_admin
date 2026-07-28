"use client";

import React, { useState } from "react";
import { Button, Tag, message, Modal } from "antd";
import { Plus, Edit2, CheckCircle, Clock } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockTasks } from "@/data/task-followup.data";
import type { Task } from "@/types/task-followup.types";

const statusColors: Record<string, string> = {
  Pending: "bg-orange-100 text-orange-700",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Overdue: "bg-red-100 text-red-700",
};

const priorityColors: Record<string, string> = {
  Low: "bg-gray-100 text-gray-600",
  Medium: "bg-blue-100 text-blue-700",
  High: "bg-orange-100 text-orange-700",
  Urgent: "bg-red-100 text-red-700",
};

type Props = { filter?: "mine" | "team" | "overdue"; onAdd?: () => void; onEdit?: (task: Task) => void };

export default function TasksTable({ filter, onAdd, onEdit }: Props) {
  const [search] = useState("");
  const [statusFilter] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  let filtered = tasks;
  if (filter === "mine") filtered = tasks.filter((t) => t.assignedTo === "Sarah Khan");
  if (filter === "overdue") filtered = tasks.filter((t) => t.status === "Overdue");

  filtered = filtered.filter((t) => {
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.relatedName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleComplete = (task: Task) => {
    setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, status: "Completed" as const } : t));
    message.success("Task marked as completed");
  };

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "title", title: "Task" },
    {
      key: "relatedTo", title: "Related To",
      render: (_v, r) => { const t = r as unknown as Task; return <span className="text-xs">{t.relatedName} ({t.relatedTo})</span>; },
    },
    { key: "assignedTo", title: "Assigned To" },
    { key: "dueDate", title: "Due Date", render: (_v, r) => { const t = r as unknown as Task; return <span className="text-xs">{t.dueDate} {t.dueTime}</span>; } },
    { key: "priority", title: "Priority", render: (_v, r) => { const t = r as unknown as Task; return <Tag className={`${priorityColors[t.priority] || ""} border-0 rounded-full text-xs`}>{t.priority}</Tag>; } },
    { key: "status", title: "Status", render: (_v, r) => { const t = r as unknown as Task; return <Tag className={`${statusColors[t.status] || ""} border-0 rounded-full text-xs`}>{t.status}</Tag>; } },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const t = r as unknown as Task;
        return (
          <div className="flex items-center gap-1">
            {t.status !== "Completed" && (
              <Button size="small" icon={<CheckCircle size={12} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={() => handleComplete(t)}>Done</Button>
            )}
            <Button size="small" icon={<Edit2 size={12} />} className="border-gray-300" onClick={() => onEdit?.(t)}>Edit</Button>
          </div>
        );
      },
    },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Pending", value: "Pending" }, { label: "In Progress", value: "In Progress" }, { label: "Completed", value: "Completed" }, { label: "Overdue", value: "Overdue" }] },
  ];

  return (
    <CommonTable
      title={filter === "overdue" ? "Overdue Tasks" : filter === "mine" ? "My Tasks" : "Team Tasks"}
      description={filter === "overdue" ? "Tasks past their due date" : filter === "mine" ? "Tasks assigned to you" : "All team tasks"}
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search tasks..."
      onAdd={onAdd}
      addButtonLabel="Add Task"
      searchKey={(r: Record<string, unknown>, term: string) => { const t = r as unknown as Task; return t.title.toLowerCase().includes(term.toLowerCase()) || t.relatedName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
