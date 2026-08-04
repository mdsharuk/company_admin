"use client";

import React, { useState, useMemo } from "react";
import { Button, Modal, Tag } from "antd";
import { ChevronLeft, ChevronRight, Clock, User } from "lucide-react";
import { mockFollowUps, mockTasks } from "@/data/task-followup.data";
import type { FollowUp, Task } from "@/types/task-followup.types";

type ViewMode = "month" | "week" | "day";

const statusColors: Record<string, string> = {
  Scheduled: "bg-blue-100 text-blue-700 border-blue-200",
  Completed: "bg-green-100 text-green-700 border-green-200",
  Missed: "bg-red-100 text-red-700 border-red-200",
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function FollowUpCalendar() {
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 27)); // July 27, 2026
  const [selectedEvent, setSelectedEvent] = useState<{ type: "followup" | "task"; data: FollowUp | Task } | null>(null);

  const today = new Date(2026, 6, 27);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const getWeekDates = (date: Date) => {
    const start = new Date(date);
    start.setDate(date.getDate() - date.getDay());
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  };

  const formatDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  const allEvents = useMemo(() => {
    const events: { date: string; type: "followup" | "task"; data: FollowUp | Task }[] = [];
    mockFollowUps.forEach((fu) => events.push({ date: fu.date, type: "followup", data: fu }));
    mockTasks.forEach((t) => events.push({ date: t.dueDate, type: "task", data: t }));
    return events;
  }, []);

  const getEventsForDate = (dateStr: string) => allEvents.filter((e) => e.date === dateStr);

  const navigate = (dir: number) => {
    const d = new Date(currentDate);
    if (viewMode === "month") d.setMonth(d.getMonth() + dir);
    else if (viewMode === "week") d.setDate(d.getDate() + dir * 7);
    else d.setDate(d.getDate() + dir);
    setCurrentDate(d);
  };

  const renderMonthView = () => {
    const { firstDay, daysInMonth } = getDaysInMonth(currentDate);
    const cells: React.ReactNode[] = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className="min-h-[100px] bg-gray-50/50" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const events = getEventsForDate(dateStr);
      const isToday = dateStr === formatDate(today);

      cells.push(
        <div key={day} className={`min-h-[100px] border border-gray-100 p-1.5 overflow-hidden min-w-0 ${isToday ? "bg-blue-50" : "bg-white"}`}>
          <span className={`text-xs font-medium ${isToday ? "text-blue-600" : "text-gray-700"}`}>{day}</span>
          <div className="mt-1 space-y-0.5">
            {events.slice(0, 3).map((ev, i) => (
              <button key={i} type="button" onClick={() => setSelectedEvent(ev)} className={`w-full text-left text-[10px] px-1.5 py-0.5 rounded border truncate cursor-pointer ${statusColors[ev.data.status] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
                {ev.type === "followup" ? (ev.data as FollowUp).title : (ev.data as Task).title}
              </button>
            ))}
            {events.length > 3 && <span className="text-[10px] text-gray-400">+{events.length - 3} more</span>}
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-7 w-full min-w-0">
        {DAYS.map((d) => <div key={d} className="text-center text-xs font-medium text-gray-500 py-2 border-b border-gray-200">{d}</div>)}
        {cells}
      </div>
    );
  };

  const renderWeekView = () => {
    const weekDates = getWeekDates(currentDate);
    return (
      <div className="grid grid-cols-7 gap-2 w-full min-w-0">
        {weekDates.map((d) => {
          const dateStr = formatDate(d);
          const events = getEventsForDate(dateStr);
          const isToday = dateStr === formatDate(today);
          return (
            <div key={dateStr} className={`rounded-lg border ${isToday ? "border-blue-300 bg-blue-50" : "border-gray-200 bg-white"} p-3 min-h-[200px]`}>
              <div className="text-center mb-2">
                <span className="text-xs text-gray-500">{DAYS[d.getDay()]}</span>
                <p className={`text-lg font-bold ${isToday ? "text-blue-600" : "text-gray-900"}`}>{d.getDate()}</p>
              </div>
              <div className="space-y-1">
                {events.map((ev, i) => (
                  <button key={i} type="button" onClick={() => setSelectedEvent(ev)} className={`w-full text-left text-xs px-2 py-1.5 rounded border truncate cursor-pointer ${statusColors[ev.data.status] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
                    {ev.type === "followup" ? (ev.data as FollowUp).title : (ev.data as Task).title}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderDayView = () => {
    const dateStr = formatDate(currentDate);
    const events = getEventsForDate(dateStr);
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">{MONTHS[currentDate.getMonth()]} {currentDate.getDate()}, {currentDate.getFullYear()}</h3>
        {events.length === 0 ? (
          <p className="text-sm text-gray-400">No events scheduled</p>
        ) : (
          <div className="space-y-2">
            {events.map((ev, i) => (
              <button key={i} type="button" onClick={() => setSelectedEvent(ev)} className={`w-full text-left p-3 rounded-lg border cursor-pointer ${statusColors[ev.data.status] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{ev.type === "followup" ? (ev.data as FollowUp).title : (ev.data as Task).title}</span>
                  <Tag className={`${statusColors[ev.data.status] || ""} border-0 rounded-full text-xs`}>{ev.data.status}</Tag>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Clock size={10} /> {ev.type === "followup" ? (ev.data as FollowUp).time : (ev.data as Task).dueTime}</span>
                  <span className="flex items-center gap-1"><User size={10} /> {ev.data.assignedTo}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button icon={<ChevronLeft size={16} />} onClick={() => navigate(-1)} className="border-gray-300" />
          <h3 className="text-sm font-semibold text-gray-900 min-w-[180px] text-center">
            {viewMode === "month" && `${MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`}
            {viewMode === "week" && `Week of ${MONTHS[getWeekDates(currentDate)[0].getMonth()]} ${getWeekDates(currentDate)[0].getDate()}`}
            {viewMode === "day" && `${MONTHS[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`}
          </h3>
          <Button icon={<ChevronRight size={16} />} onClick={() => navigate(1)} className="border-gray-300" />
          <Button size="small" className="border-gray-300 ml-2" onClick={() => setCurrentDate(new Date(2026, 6, 27))}>Today</Button>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5">
          {(["month", "week", "day"] as ViewMode[]).map((mode) => (
            <button key={mode} type="button" onClick={() => setViewMode(mode)} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${viewMode === mode ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Scheduled</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Completed</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Missed</span>
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {viewMode === "month" && renderMonthView()}
        {viewMode === "week" && renderWeekView()}
        {viewMode === "day" && renderDayView()}
      </div>

      {/* Event Detail Modal */}
      <Modal open={!!selectedEvent} onCancel={() => setSelectedEvent(null)} footer={null} width={500}>
        {selectedEvent && (
          <div className="space-y-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedEvent.type === "followup" ? (selectedEvent.data as FollowUp).title : (selectedEvent.data as Task).title}
              </h3>
              <Tag className={`mt-1 ${statusColors[selectedEvent.data.status] || ""} border-0 rounded-full text-xs`}>{selectedEvent.data.status}</Tag>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-500 block">Type</span><span className="font-medium capitalize">{selectedEvent.type === "followup" ? "Follow-up" : "Task"}</span></div>
              <div><span className="text-gray-500 block">Related To</span><span className="font-medium">{selectedEvent.data.relatedName} ({selectedEvent.data.relatedTo})</span></div>
              <div><span className="text-gray-500 block">Assigned To</span><span className="font-medium">{selectedEvent.data.assignedTo}</span></div>
              <div><span className="text-gray-500 block">Date</span><span className="font-medium">{selectedEvent.type === "followup" ? (selectedEvent.data as FollowUp).date : (selectedEvent.data as Task).dueDate}</span></div>
              <div><span className="text-gray-500 block">Time</span><span className="font-medium">{selectedEvent.type === "followup" ? (selectedEvent.data as FollowUp).time : (selectedEvent.data as Task).dueTime}</span></div>
              {selectedEvent.type === "task" && <div><span className="text-gray-500 block">Priority</span><span className="font-medium">{(selectedEvent.data as Task).priority}</span></div>}
            </div>
            {(selectedEvent.type === "followup" || selectedEvent.type === "task") && (
              <div>
                <span className="text-gray-500 text-sm block mb-1">{selectedEvent.type === "followup" ? "Notes" : "Description"}</span>
                <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                  {selectedEvent.type === "followup" ? (selectedEvent.data as FollowUp).notes : (selectedEvent.data as Task).description}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
