"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { ClockCircleOutlined, CalendarOutlined } from "@ant-design/icons";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs } from "antd";
import dayjs from "dayjs";

type FollowUpEvent = {
  id: string;
  leadName: string;
  counsellor: string;
  date: string;
  time: string;
  type: "Call" | "Meeting" | "Video Call" | "Email";
  stage: string;
  status: "Pending" | "Completed" | "Missed";
};

const mockFollowUps: FollowUpEvent[] = [
  { id: "FU-6001", leadName: "Mariam Saeed", counsellor: "Ali Khan", date: "2026-08-03", time: "10:00", type: "Call", stage: "Application Submitted", status: "Pending" },
  { id: "FU-6002", leadName: "Ahmed Al-Rashid", counsellor: "Sara Malik", date: "2026-08-02", time: "15:00", type: "Meeting", stage: "Initial Consultation", status: "Completed" },
  { id: "FU-6003", leadName: "Fatima Hassan", counsellor: "Ali Khan", date: "2026-08-04", time: "11:00", type: "Video Call", stage: "Document Review", status: "Pending" },
  { id: "FU-6004", leadName: "Omar Khalil", counsellor: "Hassan Ibrahim", date: "2026-08-05", time: "14:00", type: "Call", stage: "Offer Received", status: "Pending" },
  { id: "FU-6005", leadName: "Khalid Mansour", counsellor: "Ali Khan", date: "2026-08-03", time: "09:00", type: "Meeting", stage: "Visa Processing", status: "Pending" },
  { id: "FU-6006", leadName: "Nadia Farouk", counsellor: "Hassan Ibrahim", date: "2026-08-03", time: "14:00", type: "Call", stage: "Initial Consultation", status: "Pending" },
  { id: "FU-6007", leadName: "Tariq Osman", counsellor: "Sara Malik", date: "2026-08-06", time: "10:00", type: "Email", stage: "Application Submitted", status: "Pending" },
  { id: "FU-6008", leadName: "Lina Adel", counsellor: "Ali Khan", date: "2026-08-04", time: "16:00", type: "Call", stage: "Document Review", status: "Pending" },
  { id: "FU-6009", leadName: "Rami Saleh", counsellor: "Hassan Ibrahim", date: "2026-08-03", time: "11:00", type: "Meeting", stage: "Offer Received", status: "Pending" },
  { id: "FU-6010", leadName: "Sara Al-Farsi", counsellor: "Sara Malik", date: "2026-08-02", time: "09:30", type: "Call", stage: "Enrolled", status: "Completed" },
  { id: "FU-6011", leadName: "Mohanad Al-Hassan", counsellor: "Ali Khan", date: "2026-08-07", time: "10:00", type: "Video Call", stage: "Visa Processing", status: "Pending" },
  { id: "FU-6012", leadName: "Leila Abbas", counsellor: "Hassan Ibrahim", date: "2026-08-08", time: "15:00", type: "Meeting", stage: "Initial Consultation", status: "Pending" },
];

const typeColorMap: Record<string, string> = { Call: "#3b82f6", Meeting: "#8b5cf6", "Video Call": "#10b981", Email: "#f59e0b" };
const typeBgMap: Record<string, string> = { Call: "bg-blue-100 text-blue-700", Meeting: "bg-purple-100 text-purple-700", "Video Call": "bg-emerald-100 text-emerald-700", Email: "bg-amber-100 text-amber-700" };
const statusColorMap: Record<string, string> = { Pending: "gold", Completed: "green", Missed: "red" };

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function FollowUpsPage() {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState<string>(dayjs().format("YYYY-MM-DD"));
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month");
  const [activeTab, setActiveTab] = useState("calendar");

  const today = dayjs();
  const year = currentDate.year();
  const month = currentDate.month();
  const firstDayOfMonth = dayjs(`${year}-${month + 1}-01`);
  const startDay = firstDayOfMonth.day();
  const daysInMonth = firstDayOfMonth.daysInMonth();

  const calendarDays: (string | null)[] = [];
  for (let i = 0; i < startDay; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(`${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(2, "0")}`);

  const getEventsForDate = (date: string) => mockFollowUps.filter((fu) => fu.date === date);
  const selectedEvents = getEventsForDate(selectedDate);
  const todayEvents = getEventsForDate(today.format("YYYY-MM-DD"));
  const weekStart = currentDate.startOf("week");
  const weekDays = Array.from({ length: 7 }, (_, i) => weekStart.add(i, "day"));
  const dayEvents = getEventsForDate(currentDate.format("YYYY-MM-DD"));

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Follow-ups</h1>
        <p className="text-sm text-gray-500 mt-1">Manage counselling follow-ups across the branch</p>
      </div>

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
        { key: "calendar", label: "Calendar View" },
        { key: "today", label: `Today's Follow-ups (${todayEvents.length})` },
      ]} />

      {activeTab === "calendar" && (
        <>
          <div className="flex items-center justify-between">
            <div />
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {(["month", "week", "day"] as const).map((mode) => (
                <button key={mode} onClick={() => setViewMode(mode)} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer capitalize ${viewMode === mode ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>{mode}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-3">
              <Card>
                <CardPadding>
                  <div className="flex items-center justify-between mb-4">
                    <button onClick={() => setCurrentDate(viewMode === "month" ? currentDate.subtract(1, "month") : viewMode === "week" ? currentDate.subtract(1, "week") : currentDate.subtract(1, "day"))} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer"><ChevronLeft size={18} /></button>
                    <h2 className="text-sm font-semibold text-gray-900">
                      {viewMode === "month" ? `${MONTHS[month]} ${year}` : viewMode === "week" ? `${weekStart.format("MMM D")} — ${weekStart.add(6, "day").format("MMM D, YYYY")}` : currentDate.format("MMMM D, YYYY")}
                    </h2>
                    <button onClick={() => setCurrentDate(viewMode === "month" ? currentDate.add(1, "month") : viewMode === "week" ? currentDate.add(1, "week") : currentDate.add(1, "day"))} className="p-1.5 hover:bg-gray-100 rounded-lg cursor-pointer"><ChevronRight size={18} /></button>
                  </div>

                  {viewMode === "month" && (
                    <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
                      {DAYS.map((d) => (
                        <div key={d} className="bg-gray-50 p-2 text-center text-xs font-medium text-gray-500">{d}</div>
                      ))}
                      {calendarDays.map((date, i) => {
                        if (!date) return <div key={`empty-${i}`} className="bg-white min-h-[80px]" />;
                        const events = getEventsForDate(date);
                        const isToday = date === today.format("YYYY-MM-DD");
                        const isSelected = date === selectedDate;
                        return (
                          <div key={date} onClick={() => setSelectedDate(date)} className={`bg-white min-h-[80px] p-1.5 cursor-pointer hover:bg-gray-50 transition-colors ${isSelected ? "ring-2 ring-blue-500 ring-inset" : ""}`}>
                            <p className={`text-xs font-medium mb-1 ${isToday ? "bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center" : "text-gray-700"}`}>{dayjs(date).date()}</p>
                            <div className="space-y-0.5">
                              {events.slice(0, 3).map((ev) => (
                                <div key={ev.id} className="text-[10px] leading-tight truncate px-1 py-0.5 rounded" style={{ backgroundColor: `${typeColorMap[ev.type]}20`, color: typeColorMap[ev.type] }}>
                                  {ev.time} {ev.leadName.split(" ")[0]}
                                </div>
                              ))}
                              {events.length > 3 && <p className="text-[10px] text-gray-400">+{events.length - 3} more</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {viewMode === "week" && (
                    <div className="grid grid-cols-7 gap-2">
                      {weekDays.map((day) => {
                        const dateStr = day.format("YYYY-MM-DD");
                        const events = getEventsForDate(dateStr);
                        const isToday = dateStr === today.format("YYYY-MM-DD");
                        return (
                          <div key={dateStr} onClick={() => { setSelectedDate(dateStr); setViewMode("day"); setCurrentDate(day); }} className={`rounded-lg p-3 min-h-[120px] cursor-pointer hover:bg-gray-50 transition-colors ${isToday ? "bg-blue-50 ring-1 ring-blue-200" : "bg-gray-50"}`}>
                            <p className={`text-xs font-medium mb-2 ${isToday ? "text-blue-600" : "text-gray-500"}`}>{day.format("ddd, MMM D")}</p>
                            <div className="space-y-1">
                              {events.map((ev) => (
                                <div key={ev.id} className="text-[11px] p-1.5 rounded-md" style={{ backgroundColor: `${typeColorMap[ev.type]}15`, color: typeColorMap[ev.type] }}>
                                  <p className="font-medium">{ev.time}</p>
                                  <p className="truncate">{ev.leadName.split(" ")[0]}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {viewMode === "day" && (
                    <div className="space-y-2">
                      {dayEvents.length === 0 ? (
                        <p className="text-sm text-gray-400 text-center py-8">No follow-ups scheduled for this day</p>
                      ) : (
                        dayEvents.map((ev) => (
                          <div key={ev.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                            <div className="text-center min-w-[50px]">
                              <p className="text-sm font-semibold text-gray-900">{ev.time}</p>
                            </div>
                            <div className="w-px h-10 bg-gray-200" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-900">{ev.leadName}</p>
                              <p className="text-xs text-gray-500">{ev.counsellor} &middot; {ev.stage}</p>
                            </div>
                            <span className={`text-[11px] font-medium px-2 py-1 rounded-full ${typeBgMap[ev.type]}`}>{ev.type}</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </CardPadding>
              </Card>
            </div>

            <div>
              <Card>
                <CardPadding>
                  <CardHeader title="Selected Day" description={dayjs(selectedDate).format("MMMM D, YYYY")} />
                  {selectedEvents.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-6">No events</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedEvents.map((ev) => (
                        <div key={ev.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-medium text-gray-900">{ev.leadName}</p>
                            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${typeBgMap[ev.type]}`}>{ev.type}</span>
                          </div>
                          <p className="text-xs text-gray-500">{ev.time} &middot; {ev.counsellor}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{ev.stage}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardPadding>
              </Card>

              <Card>
                <CardPadding>
                  <CardHeader title="Legend" />
                  <div className="space-y-2">
                    {Object.entries(typeColorMap).map(([type, color]) => (
                      <div key={type} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                        <span className="text-xs text-gray-600">{type}</span>
                      </div>
                    ))}
                  </div>
                </CardPadding>
              </Card>
            </div>
          </div>
        </>
      )}

      {activeTab === "today" && (
        <Card>
          <CardPadding>
            <CardHeader title="Today's Follow-ups" description={`${dayEvents.length} scheduled for ${today.format("MMMM D, YYYY")}`} />
            {dayEvents.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">No follow-ups scheduled for today</p>
            ) : (
              <div className="space-y-3">
                {dayEvents.map((ev) => (
                  <div key={ev.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-center min-w-[60px]">
                      <p className="text-lg font-bold text-gray-900">{ev.time}</p>
                    </div>
                    <div className="w-px h-12 bg-gray-200" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">{ev.leadName}</p>
                      <p className="text-xs text-gray-500">{ev.counsellor} &middot; {ev.stage}</p>
                    </div>
                    <span className={`text-[11px] font-medium px-2 py-1 rounded-full ${typeBgMap[ev.type]}`}>{ev.type}</span>
                    <span className={`text-[11px] font-medium px-2 py-1 rounded-full bg-${statusColorMap[ev.status]}-100 text-${statusColorMap[ev.status]}-700`}>{ev.status}</span>
                  </div>
                ))}
              </div>
            )}
          </CardPadding>
        </Card>
      )}
    </div>
  );
}
