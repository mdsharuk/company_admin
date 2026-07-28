"use client";

import React, { useState } from "react";
import { Button, message } from "antd";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import type { Task } from "@/types/task-followup.types";

type Props = { task?: Task | null; onSubmit: (values: Record<string, unknown>) => void; onCancel: () => void };

export default function AddTaskForm({ task, onSubmit, onCancel }: Props) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [relatedTo, setRelatedTo] = useState<string>(task?.relatedTo || "Student");
  const [relatedName, setRelatedName] = useState(task?.relatedName || "");
  const [assignedTo, setAssignedTo] = useState(task?.assignedTo || "");
  const [dueDate, setDueDate] = useState(task?.dueDate || "");
  const [dueTime, setDueTime] = useState(task?.dueTime || "");
  const [priority, setPriority] = useState<string>(task?.priority || "Medium");

  const handleSubmit = () => {
    if (!title.trim() || !relatedName.trim() || !assignedTo || !dueDate) {
      message.error("Please fill required fields");
      return;
    }
    onSubmit({ title, description, relatedTo, relatedName, assignedTo, dueDate, dueTime, priority });
    message.success(task ? "Task updated" : "Task created");
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">{task ? "Edit Task" : "Add New Task"}</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Task Title *</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Related To *</label>
          <select value={relatedTo} onChange={(e) => setRelatedTo(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="Lead">Lead</option>
            <option value="Student">Student</option>
            <option value="Application">Application</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Related Name *</label>
          <input value={relatedName} onChange={(e) => setRelatedName(e.target.value)} placeholder="e.g. Aisha Patel" className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To *</label>
          <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="">Select assignee</option>
            <option value="Sarah Khan">Sarah Khan</option>
            <option value="Mike Johnson">Mike Johnson</option>
            <option value="Emily Brown">Emily Brown</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]">
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Time</label>
          <input type="time" value={dueTime} onChange={(e) => setDueTime(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0B3A5D]/20 focus:border-[#0B3A5D]" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <EditorTiny value={description} onChange={setDescription} placeholder="Task description..." minHeight={100} />
      </div>

      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={handleSubmit}>{task ? "Update Task" : "Create Task"}</Button>
      </div>
    </div>
  );
}
