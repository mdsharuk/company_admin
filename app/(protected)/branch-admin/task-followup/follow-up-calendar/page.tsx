"use client";

import { useState, useMemo } from "react";
import { Tag, Select, Button, Modal } from "antd";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Calendar, Clock, CheckCircle, AlertTriangle, ChevronLeft, ChevronRight, User, ArrowRight } from "lucide-react";
import dayjs from "dayjs";
import { branchFollowUps, branchStaff, DEMO_TODAY } from "@/data/branch-task-followup.data";
import type { BranchFollowUp } from "@/data/branch-task-followup.data";

const today = DEMO_TODAY;

const statusColorMap: Record<string, string> = {
  Scheduled: "blue", Completed: "green", Missed: "red", Rescheduled: "gold",
};
const statusBgMap: Record<string, string> = {
  Scheduled: "bg-blue-100 text-blue-700", Completed: "bg-green-100 text-green-700", Missed: "bg-red-100 text-red-700", Rescheduled: "bg-amber-100 text-amber-700",
};
const typeDotColor: Record<string, string> = {
  Lead: "#0891b2", Student: "#7c3aed", Application: "#2563eb",
};

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function FollowUpCalendarPage() {
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month");
  const [currentDate, setCurrentDate] = useState(dayjs(today));
  const [selectedDate, setSelectedDate] = useState<string>(today);
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [quickList, setQuickList] = useState<string>("");
  const [selectedEvent, setSelectedEvent] = useState<BranchFollowUp | null>(null);

  const filteredEvents = useMemo(() => {
    return branchFollowUps.filter((event) => {
      const matchesCounsellor = !counsellorFilter || event.assignedTo === counsellorFilter;
      return matchesCounsellor;
    });
  }, [counsellorFilter]);

  const quickListEvents = useMemo(() => {
    if (quickList === "today") return filteredEvents.filter((e) => e.date === today);
    if (quickList === "upcoming") return filteredEvents.filter((e) => e.date > today && e.status === "Scheduled");
    if (quickList === "missed") return filteredEvents.filter((e) => e.status === "Missed");
    return [];
  }, [quickList, filteredEvents]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, BranchFollowUp[]> = {};
    filteredEvents.forEach((event) => {
      if (!map[event.date]) map[event.date] = [];
      map[event.date].push(event);
    });
    return map;
  }, [filteredEvents]);

  const getEventsForDate = (date: string) => eventsByDate[date] || [];
  const selectedDayEvents = getEventsForDate(selectedDate);

  const daysInMonth = dayjs(`${currentDate.year()}-${String(currentDate.month() + 1).padStart(2, "0")}-01`).daysInMonth();
  const firstDay = dayjs(`${currentDate.year()}-${String(currentDate.month() + 1).padStart(2, "0")}-01`).day();
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const weekStart = currentDate.startOf("week");
  const weekDays = Array.from({ length: 7 }, (_, i) => weekStart.add(i, "day"));

  const navigate = (dir: number) => {
    if (viewMode === "month") setCurrentDate(currentDate.add(dir, "month"));
    else if (viewMode === "week") setCurrentDate(currentDate.add(dir, "week"));
    else setCurrentDate(currentDate.add(dir, "day"));
  };

  const todaysFollowUps = filteredEvents.filter((e) => e.date === today).length;
  const upcomingCount = filteredEvents.filter((e) => e.date > today && e.status === "Scheduled").length;
  const completedCount = filteredEvents.filter((e) => e.status === "Completed").length;
  const missedCount = filteredEvents.filter((e) => e.status === "Missed").length;

  const statCards = [
    { label: "Today's Follow-ups", value: String(todaysFollowUps), icon: Calendar, color: "bg-blue-50 text-blue-600" },
    { label: "Upcoming", value: String(upcomingCount), icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Completed", value: String(completedCount), icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Missed", value: String(missedCount), icon: AlertTriangle, color: "bg-red-50 text-red-600" },
  ];

  const renderMonthView = () => (
    <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
      {DAYS.map((day) => (
        <div key={day} className="bg-gray-50 p-2 text-center text-xs font-medium text-gray-500">{day}</div>
      ))}
      {calendarDays.map((day, index) => {
        if (day === null) return <div key={`empty-${index}`} className="bg-white p-2 min-h-[72px]" />;
        const dateStr = `${currentDate.year()}-${String(currentDate.month() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const dayEvents = getEventsForDate(dateStr);
        const isToday = dateStr === today;
        const isSelected = dateStr === selectedDate;

        return (
          <div
            key={dateStr}
            className={`bg-white p-2 min-h-[72px] cursor-pointer hover:bg-blue-50 transition-colors ${isSelected ? "ring-2 ring-blue-500 ring-inset" : ""} ${isToday ? "bg-blue-50/50" : ""}`}
            onClick={() => setSelectedDate(dateStr)}
          >
            <div className={`text-xs font-medium mb-1 ${isToday ? "text-blue-600 font-bold" : "text-gray-700"}`}>{day}</div>
            <div className="space-y-0.5">
              {dayEvents.slice(0, 3).map((event) => (
                <button key={event.id} type="button" onClick={(e) => { e.stopPropagation(); setSelectedEvent(event); }} className={`w-full text-left flex items-center gap-1 px-1 py-0.5 rounded border text-[10px] truncate cursor-pointer ${statusBgMap[event.status]}`}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: typeDotColor[event.relatedTo] }} />
                  <span className="truncate">{event.relatedName.split(" ")[0]}</span>
                </button>
              ))}
              {dayEvents.length > 3 && (
                <span className="text-[9px] text-gray-400">+{dayEvents.length - 3} more</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderWeekView = () => (
    <div className="grid grid-cols-7 gap-2">
      {weekDays.map((day) => {
        const dateStr = day.format("YYYY-MM-DD");
        const events = getEventsForDate(dateStr);
        const isToday = dateStr === today;
        return (
          <div key={dateStr} onClick={() => { setSelectedDate(dateStr); setViewMode("day"); setCurrentDate(day); }} className={`rounded-lg p-3 min-h-[150px] cursor-pointer hover:bg-gray-50 transition-colors ${isToday ? "bg-blue-50 ring-1 ring-blue-200" : "bg-gray-50"}`}>
            <p className={`text-xs font-medium mb-2 ${isToday ? "text-blue-600" : "text-gray-500"}`}>{day.format("ddd, MMM D")}</p>
            <div className="space-y-1">
              {events.map((ev) => (
                <button key={ev.id} type="button" onClick={(e) => { e.stopPropagation(); setSelectedEvent(ev); }} className={`w-full text-left text-[11px] px-2 py-1.5 rounded-md border cursor-pointer ${statusBgMap[ev.status]}`}>
                  <p className="font-medium">{ev.time}</p>
                  <p className="truncate">{ev.relatedName.split(" ")[0]}</p>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderDayView = () => (
    <div className="space-y-2">
      {selectedDayEvents.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-8">No follow-ups scheduled for this day</p>
      ) : (
        selectedDayEvents.map((ev) => (
          <div key={ev.id} onClick={() => setSelectedEvent(ev)} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
            <div className="text-center min-w-[70px]">
              <p className="text-sm font-semibold text-gray-900">{ev.time}</p>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{ev.relatedName}</p>
              <p className="text-xs text-gray-500">{ev.assignedTo} &middot; {ev.relatedTo}</p>
            </div>
            <span className={`text-[11px] font-medium px-2 py-1 rounded-full ${statusBgMap[ev.status]}`}>{ev.status}</span>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Follow-Up Calendar</h1>
        <p className="text-sm text-gray-500 mt-1">All branch follow-ups plotted as calendar events</p>
      </div>

      <StatCardGrid>
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </StatCardGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card>
            <CardPadding>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Button icon={<ChevronLeft size={16} />} onClick={() => navigate(-1)} style={{ transition: "none" }} />
                  <h3 className="text-sm font-semibold text-gray-900 min-w-[170px] text-center">
                    {viewMode === "month" && `${MONTHS[currentDate.month()]} ${currentDate.year()}`}
                    {viewMode === "week" && `${weekStart.format("MMM D")} — ${weekStart.add(6, "day").format("MMM D, YYYY")}`}
                    {viewMode === "day" && currentDate.format("MMMM D, YYYY")}
                  </h3>
                  <Button icon={<ChevronRight size={16} />} onClick={() => navigate(1)} style={{ transition: "none" }} />
                  <Button size="small" className="ml-1" style={{ transition: "none" }} onClick={() => { setCurrentDate(dayjs(today)); setSelectedDate(today); }}>Today</Button>
                </div>
                <div className="flex items-center gap-2">
                  <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-40" allowClear size="small" options={branchStaff.map((c) => ({ value: c, label: c }))} />
                  <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5">
                    {(["month", "week", "day"] as const).map((mode) => (
                      <button key={mode} onClick={() => setViewMode(mode)} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors capitalize ${viewMode === mode ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>{mode}</button>
                    ))}
                  </div>
                </div>
              </div>

              {viewMode === "month" && renderMonthView()}
              {viewMode === "week" && renderWeekView()}
              {viewMode === "day" && renderDayView()}

              <div className="flex items-center gap-4 mt-3">
                {Object.entries(typeDotColor).map(([type, color]) => (
                  <div key={type} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-xs text-gray-500">{type}</span>
                  </div>
                ))}
              </div>
            </CardPadding>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardPadding>
              <div className="flex flex-wrap gap-1 mb-3">
                {[
                  { key: "today", label: "Today's Follow-Up" },
                  { key: "upcoming", label: "Upcoming Follow-Up" },
                  { key: "missed", label: "Missed Follow-Up" },
                ].map((item) => (
                  <button key={item.key} onClick={() => setQuickList(item.key)} className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${quickList === item.key ? "bg-[#0B3A5D] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{item.label}</button>
                ))}
              </div>

              {!quickList ? (
                <div className="text-center py-8">
                  <Calendar size={32} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Select a quick list to view follow-ups</p>
                </div>
              ) : quickListEvents.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-sm text-gray-400">No follow-ups in this list</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {quickListEvents.map((event) => (
                    <div key={event.id} onClick={() => setSelectedEvent(event)} className="bg-gray-50 rounded-lg p-3 border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold" style={{ backgroundColor: getAvatarColor(event.relatedName) }}>{getInitials(event.relatedName)}</div>
                          <span className="text-sm font-medium text-gray-900">{event.relatedName}</span>
                        </div>
                        <Tag color={statusColorMap[event.status]} className="text-[10px]">{event.status}</Tag>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-1.5">
                        <span className="flex items-center gap-1"><Clock size={12} /> {event.time}</span>
                        <span>{dayjs(event.date).format("MMM D, YYYY")}</span>
                      </div>
                      <p className="text-xs text-gray-600 mb-1 truncate">{event.notes}</p>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1"><User size={10} /> {event.assignedTo}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardPadding>
          </Card>
        </div>
      </div>

      <Modal title="Follow-up Details" open={!!selectedEvent} onCancel={() => setSelectedEvent(null)} footer={null} width={520}>
        {selectedEvent && (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ backgroundColor: getAvatarColor(selectedEvent.relatedName) }}>{getInitials(selectedEvent.relatedName)}</div>
              <div>
                <p className="text-sm font-medium text-gray-900">{selectedEvent.relatedName}</p>
                <p className="text-xs text-gray-400 font-mono">{selectedEvent.id}</p>
              </div>
              <Tag color={statusColorMap[selectedEvent.status]} className="ml-auto">{selectedEvent.status}</Tag>
            </div>
            <h3 className="text-base font-semibold text-gray-900">{selectedEvent.title}</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="text-gray-400 block">Linked To</span><span className="font-medium text-gray-700">{selectedEvent.relatedTo}</span></div>
              <div><span className="text-gray-400 block">Assigned To</span><span className="font-medium text-gray-700">{selectedEvent.assignedTo}</span></div>
              <div><span className="text-gray-400 block">Date</span><span className="font-medium text-gray-700">{dayjs(selectedEvent.date).format("MMMM D, YYYY")}</span></div>
              <div><span className="text-gray-400 block">Time</span><span className="font-medium text-gray-700">{selectedEvent.time}</span></div>
            </div>
            <div>
              <span className="text-gray-400 text-sm block mb-1">Notes</span>
              <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{selectedEvent.notes}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm block mb-1 flex items-center gap-1"><ArrowRight size={12} /> Next Action</span>
              <p className="text-sm text-gray-700 bg-blue-50 rounded-lg p-3">{selectedEvent.nextAction}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
