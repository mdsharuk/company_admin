"use client";

import { useState } from "react";
import { Select, DatePicker, TimePicker, Input, message } from "antd";
import dayjs from "dayjs";

type AddTaskDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const taskTypeOptions = [
  { label: "Call", value: "call" },
  { label: "Meeting", value: "meeting" },
  { label: "Follow Up", value: "follow_up" },
  { label: "Email", value: "email" },
  { label: "Other", value: "other" },
];

const outcomeOptions = [
  { label: "Connected", value: "connected" },
  { label: "Not Connected", value: "not_connected" },
  { label: "Busy", value: "busy" },
  { label: "No Answer", value: "no_answer" },
  { label: "Left Voicemail", value: "left_voicemail" },
  { label: "Rescheduled", value: "rescheduled" },
];

export function AddTaskDrawer({ open, onClose }: AddTaskDrawerProps) {
  const [formData, setFormData] = useState({
    isCompleted: false,
    title: "",
    description: "",
    taskType: "",
    dueDate: null as dayjs.Dayjs | null,
    time: null as dayjs.Dayjs | null,
    outcome: "",
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    if (!formData.title.trim()) {
      message.error("Title is required");
      return;
    }
    if (!formData.description.trim()) {
      message.error("Description is required");
      return;
    }
    message.success("Task added successfully");
    setFormData({
      isCompleted: false,
      title: "",
      description: "",
      taskType: "",
      dueDate: null,
      time: null,
      outcome: "",
    });
    onClose();
  };

  const handleClose = () => {
    setFormData({
      isCompleted: false,
      title: "",
      description: "",
      taskType: "",
      dueDate: null,
      time: null,
      outcome: "",
    });
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 transition-opacity"
          onClick={handleClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[520px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Add Task</h2>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
            {/* Make as completed */}
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <input
                type="checkbox"
                checked={formData.isCompleted}
                onChange={(e) => handleInputChange("isCompleted", e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label className="text-sm font-medium text-gray-700">Make as completed</label>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Start typing the details about the task"
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Task type, Due date, Time */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Task type <span className="text-red-500">*</span>
                </label>
                <Select
                  placeholder="select.."
                  className="w-full"
                  value={formData.taskType || undefined}
                  onChange={(v) => handleInputChange("taskType", v)}
                  options={taskTypeOptions}
                  allowClear
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Due date <span className="text-red-500">*</span>
                </label>
                <DatePicker
                  className="w-full"
                  placeholder="YYYY-MM-DD"
                  value={formData.dueDate}
                  onChange={(date) => handleInputChange("dueDate", date)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time <span className="text-red-500">*</span>
                </label>
                <TimePicker
                  className="w-full"
                  format="h:mm A"
                  value={formData.time}
                  onChange={(time) => handleInputChange("time", time)}
                />
              </div>
            </div>

            {/* Outcome */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Outcome</label>
              <Select
                placeholder="select.."
                className="w-full"
                value={formData.outcome || undefined}
                onChange={(v) => handleInputChange("outcome", v)}
                options={outcomeOptions}
                allowClear
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-200">
            <button
              onClick={handleClose}
              style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }}
              className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }}
              className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
