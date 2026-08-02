"use client";

import { useState, useMemo } from "react";
import { Table, Tag, Input, Select, Space, Button } from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { StatCard, StatCardGrid, Card, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Calendar, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import dayjs from "dayjs";

type FollowUpEvent = {
  id: string;
  studentName: string;
  type: "Call" | "Email" | "Meeting" | "WhatsApp";
  date: string;
  time: string;
  counsellor: string;
  status: "Scheduled" | "Completed" | "Missed" | "Rescheduled";
  notes: string;
};

const mockEvents: FollowUpEvent[] = [
  { id: "FU-6001", studentName: "Mariam Saeed", type: "Call", date: "2026-08-02", time: "10:00 AM", counsellor: "Ali Khan", status: "Scheduled", notes: "Confirm University of Toronto application status" },
  { id: "FU-6002", studentName: "Ahmed Al-Rashid", type: "Meeting", date: "2026-08-02", time: "02:00 PM", counsellor: "Sara Malik", status: "Scheduled", notes: "Discuss UK university options and tuition fees" },
  { id: "FU-6003", studentName: "Fatima Hassan", type: "Email", date: "2026-08-03", time: "09:00 AM", counsellor: "Ali Khan", status: "Scheduled", notes: "Send document checklist for Australian visa" },
  { id: "FU-6004", studentName: "Omar Khalil", type: "WhatsApp", date: "2026-08-04", time: "11:00 AM", counsellor: "Hassan Ibrahim", status: "Scheduled", notes: "Share offer letter details from University of Melbourne" },
  { id: "FU-6005", studentName: "Khalid Mansour", type: "Call", date: "2026-08-01", time: "03:00 PM", counsellor: "Ali Khan", status: "Completed", notes: "Visa application update - all documents verified" },
  { id: "FU-6006", studentName: "Nadia Farouk", type: "Meeting", date: "2026-08-01", time: "10:30 AM", counsellor: "Hassan Ibrahim", status: "Missed", notes: "Student did not attend scheduled meeting" },
  { id: "FU-6007", studentName: "Tariq Osman", type: "Email", date: "2026-08-05", time: "09:30 AM", counsellor: "Sara Malik", status: "Scheduled", notes: "Send acceptance form for University of Auckland" },
  { id: "FU-6008", studentName: "Lina Adel", type: "WhatsApp", date: "2026-07-31", time: "04:00 PM", counsellor: "Ali Khan", status: "Rescheduled", notes: "Original call missed, rescheduled to Aug 3" },
];

const counsellors = [...new Set(mockEvents.map((e) => e.counsellor))];
const types = [...new Set(mockEvents.map((e) => e.type))];

const statusColorMap: Record<string, string> = {
  Scheduled: "blue", Completed: "green", Missed: "red", Rescheduled: "gold",
};
const typeColorMap: Record<string, string> = {
  Call: "blue", Email: "purple", Meeting: "green", WhatsApp: "emerald",
};
const typeDotColor: Record<string, string> = {
  Call: "#3b82f6", Email: "#8b5cf6", Meeting: "#10b981", WhatsApp: "#059669",
};

const avatarColors = ["#06b6d4", "#14b8a6", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#f43f5e"];
const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const getInitials = (name: string) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

function getDaysInMonth(year: number, month: number) {
  return dayjs(`${year}-${String(month + 1).padStart(2, "0")}-01`).daysInMonth();
}

function getFirstDayOfMonth(year: number, month: number) {
  return dayjs(`${year}-${String(month + 1).padStart(2, "0")}-01`).day();
}

export default function FollowUpCalendarPage() {
  const today = dayjs();
  const [currentMonth, setCurrentMonth] = useState(today.month());
  const [currentYear, setCurrentYear] = useState(today.year());
  const [selectedDate, setSelectedDate] = useState<string>(today.format("YYYY-MM-DD"));
  const [counsellorFilter, setCounsellorFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      const matchesCounsellor = !counsellorFilter || event.counsellor === counsellorFilter;
      const matchesType = !typeFilter || event.type === typeFilter;
      return matchesCounsellor && matchesType;
    });
  }, [counsellorFilter, typeFilter]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, FollowUpEvent[]> = {};
    filteredEvents.forEach((event) => {
      if (!map[event.date]) map[event.date] = [];
      map[event.date].push(event);
    });
    return map;
  }, [filteredEvents]);

  const selectedDayEvents = eventsByDate[selectedDate] || [];

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else setCurrentMonth(currentMonth - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else setCurrentMonth(currentMonth + 1);
  };

  const todaysFollowUps = mockEvents.filter((e) => e.date === today.format("YYYY-MM-DD")).length;
  const thisWeekEvents = filteredEvents.filter((e) => {
    const eventDate = dayjs(e.date);
    return eventDate.isAfter(today.subtract(1, "day")) && eventDate.isBefore(today.add(7, "day"));
  }).length;
  const completedCount = filteredEvents.filter((e) => e.status === "Completed").length;
  const missedCount = filteredEvents.filter((e) => e.status === "Missed").length;

  const statCards = [
    { label: "Today's Follow-ups", value: String(todaysFollowUps), icon: Calendar, color: "bg-blue-50 text-blue-600" },
    { label: "This Week", value: String(thisWeekEvents), icon: Clock, color: "bg-amber-50 text-amber-600" },
    { label: "Completed", value: String(completedCount), icon: CheckCircle, color: "bg-emerald-50 text-emerald-600" },
    { label: "Missed", value: String(missedCount), icon: AlertTriangle, color: "bg-red-50 text-red-600" },
  ];

  const tableColumns = [
    { title: "ID", dataIndex: "id", width: 90, render: (id: string) => <span className="text-xs text-gray-500 font-mono">{id}</span> },
    {
      title: "Student", dataIndex: "studentName", width: 180, render: (name: string) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold shrink-0" style={{ backgroundColor: getAvatarColor(name) }}>{getInitials(name)}</div>
          <span className="text-sm font-medium text-gray-900">{name}</span>
        </div>
      ),
    },
    { title: "Type", dataIndex: "type", width: 110, render: (v: string) => <Tag color={typeColorMap[v]}>{v}</Tag> },
    { title: "Time", dataIndex: "time", width: 100, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Counsellor", dataIndex: "counsellor", width: 140, render: (v: string) => <span className="text-sm text-gray-600">{v}</span> },
    { title: "Status", dataIndex: "status", width: 120, render: (v: string) => <Tag color={statusColorMap[v]}>{v}</Tag> },
    { title: "Notes", dataIndex: "notes", width: 280, ellipsis: true, render: (v: string) => <span className="text-sm text-gray-500">{v}</span> },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Follow-Up Calendar</h1>
        <p className="text-sm text-gray-500 mt-1">Calendar view of scheduled follow-ups</p>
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
                <div className="flex items-center gap-3">
                  <Button onClick={prevMonth} style={{ transition: "none" }}>&larr;</Button>
                  <h3 className="text-base font-semibold text-gray-900 min-w-[160px] text-center">
                    {dayjs(`${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-01`).format("MMMM YYYY")}
                  </h3>
                  <Button onClick={nextMonth} style={{ transition: "none" }}>&rarr;</Button>
                </div>
                <div className="flex items-center gap-2">
                  <Select placeholder="Counsellor" value={counsellorFilter || undefined} onChange={(v) => setCounsellorFilter(v || "")} className="w-40" allowClear size="small" options={counsellors.map((c) => ({ value: c, label: c }))} />
                  <Select placeholder="Type" value={typeFilter || undefined} onChange={(v) => setTypeFilter(v || "")} className="w-32" allowClear size="small" options={types.map((t) => ({ value: t, label: t }))} />
                </div>
              </div>

              <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="bg-gray-50 p-2 text-center text-xs font-medium text-gray-500">{day}</div>
                ))}
                {calendarDays.map((day, index) => {
                  if (day === null) return <div key={`empty-${index}`} className="bg-white p-2 min-h-[72px]" />;
                  const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                  const dayEvents = eventsByDate[dateStr] || [];
                  const isToday = dateStr === today.format("YYYY-MM-DD");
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
                          <div key={event.id} className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: typeDotColor[event.type] }} />
                            <span className="text-[10px] text-gray-600 truncate">{event.studentName.split(" ")[0]}</span>
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <span className="text-[9px] text-gray-400">+{dayEvents.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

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

        <div className="lg:col-span-1">
          <Card>
            <CardPadding>

              {selectedDayEvents.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar size={32} className="text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">No follow-ups on this day</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDayEvents.map((event) => (
                    <div key={event.id} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-semibold" style={{ backgroundColor: getAvatarColor(event.studentName) }}>{getInitials(event.studentName)}</div>
                          <span className="text-sm font-medium text-gray-900">{event.studentName}</span>
                        </div>
                        <Tag color={statusColorMap[event.status]} className="text-[10px]">{event.status}</Tag>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-1.5">
                        <span>{event.time}</span>
                        <Tag color={typeColorMap[event.type]} className="text-[10px]">{event.type}</Tag>
                      </div>
                      <p className="text-xs text-gray-600 mb-1">{event.notes}</p>
                      <p className="text-[10px] text-gray-400">Counsellor: {event.counsellor}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardPadding>
          </Card>
        </div>
      </div>

      <Card>
        <CardPadding>

          <Table columns={tableColumns} dataSource={filteredEvents} rowKey="id" scroll={{ x: 1100 }} pagination={{ defaultPageSize: 10, showSizeChanger: true, pageSizeOptions: ["10", "15", "20"], showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries` }} />
        </CardPadding>
      </Card>
    </div>
  );
}
