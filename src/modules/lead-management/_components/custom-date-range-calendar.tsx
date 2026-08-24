"use client";

import { useState } from "react";
import dayjs from "dayjs";

type CustomDateRangeCalendarProps = {
  value: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null;
  onChange: (range: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null) => void;
  onClose: () => void;
};

const presets = [
  { label: "Today", value: [dayjs(), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs] },
  {
    label: "Yesterday",
    value: [dayjs().subtract(1, "day"), dayjs().subtract(1, "day")] as [
      dayjs.Dayjs,
      dayjs.Dayjs,
    ],
  },
  {
    label: "Last 7 Days",
    value: [dayjs().subtract(7, "day"), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs],
  },
  {
    label: "Last 30 Days",
    value: [dayjs().subtract(30, "day"), dayjs()] as [dayjs.Dayjs, dayjs.Dayjs],
  },
  {
    label: "This Month",
    value: [dayjs().startOf("month"), dayjs().endOf("month")] as [
      dayjs.Dayjs,
      dayjs.Dayjs,
    ],
  },
  {
    label: "Last Month",
    value: [
      dayjs().subtract(1, "month").startOf("month"),
      dayjs().subtract(1, "month").endOf("month"),
    ] as [dayjs.Dayjs, dayjs.Dayjs],
  },
];

function getWeeksForMonth(month: dayjs.Dayjs) {
  const startDay = month.startOf("month").startOf("week");
  const endDay = month.endOf("month").endOf("week");
  const weeks: dayjs.Dayjs[][] = [];
  let current = startDay;
  while (current.isBefore(endDay) || current.isSame(endDay, "day")) {
    const week: dayjs.Dayjs[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(current);
      current = current.add(1, "day");
    }
    weeks.push(week);
  }
  return weeks;
}

function MonthGrid({
  month,
  value,
  hoveredDate,
  onHover,
  onClick,
}: {
  month: dayjs.Dayjs;
  value: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null;
  hoveredDate: dayjs.Dayjs | null;
  onHover: (date: dayjs.Dayjs | null) => void;
  onClick: (date: dayjs.Dayjs) => void;
}) {
  const weeks = getWeeksForMonth(month);
  const dayHeaders = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const isInRange = (date: dayjs.Dayjs) => {
    const start = value?.[0];
    const end = value?.[1];
    if (!start || !end) {
      if (start && hoveredDate) {
        const s = start.isBefore(hoveredDate) ? start : hoveredDate;
        const e = start.isBefore(hoveredDate) ? hoveredDate : start;
        return date.isAfter(s.startOf("day")) && date.isBefore(e.endOf("day"));
      }
      return false;
    }
    return (
      date.isAfter(start.startOf("day")) && date.isBefore(end.endOf("day"))
    );
  };

  const isRangeStart = (date: dayjs.Dayjs) =>
    value?.[0] ? date.isSame(value[0], "day") : false;
  const isRangeEnd = (date: dayjs.Dayjs) =>
    value?.[1] ? date.isSame(value[1], "day") : false;

  return (
    <div className="w-[230px]">
      <div className="text-center text-sm font-medium mb-2">
        {month.format("MMM YYYY")}
      </div>
      <div className="grid grid-cols-7">
        {dayHeaders.map((d) => (
          <div
            key={d}
            className="text-center text-[11px] text-gray-500 py-1 font-medium"
          >
            {d}
          </div>
        ))}
      </div>
      {weeks.map((week, wi) => (
        <div key={wi} className="grid grid-cols-7">
          {week.map((date, di) => {
            const isCurrentMonth = date.month() === month.month();
            const inRange = isInRange(date);
            const isStart = isRangeStart(date);
            const isEnd = isRangeEnd(date);
            const isSelected = isStart || isEnd;
            return (
              <div
                key={di}
                className={`text-center text-[12px] py-[5px] cursor-pointer relative
                  ${!isCurrentMonth ? "text-gray-300" : "text-gray-700"}
                  ${isSelected ? "bg-[#0B3A5D] text-white rounded-md" : ""}
                  ${inRange && !isSelected ? "bg-blue-50" : ""}
                  ${isCurrentMonth ? "hover:bg-blue-100" : ""}
                  transition-colors`}
                onClick={() => isCurrentMonth && onClick(date)}
                onMouseEnter={() => isCurrentMonth && onHover(date)}
                onMouseLeave={() => onHover(null)}
              >
                {date.date()}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function CustomDateRangeCalendar({
  value,
  onChange,
  onClose,
}: CustomDateRangeCalendarProps) {
  const [hoveredDate, setHoveredDate] = useState<dayjs.Dayjs | null>(null);
  const [leftMonth, setLeftMonth] = useState(() => {
    if (value && value[0]) return value[0].startOf("month");
    return dayjs().startOf("month");
  });

  const rightMonth = leftMonth.add(1, "month");

  const handleDateClick = (date: dayjs.Dayjs) => {
    if (!value || !value[0] || (value[0] && value[1])) {
      onChange([date, null]);
    } else {
      const start = value[0];
      if (date.isBefore(start)) {
        onChange([date, start]);
      } else {
        onChange([start, date]);
      }
    }
  };

  return (
    <div className="flex rounded-lg shadow-lg border border-gray-200 bg-white">
      <div className="w-[120px] border-r border-gray-100 py-2">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => onChange(preset.value)}
            className={`block w-full text-left px-4 py-1.5 text-sm hover:bg-blue-50 transition-colors
              ${value && value[0] && value[1] && value[0].isSame(preset.value[0], "day") && value[1].isSame(preset.value[1], "day") ? "bg-blue-50 text-[#0B3A5D] font-medium" : "text-gray-700"}`}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <div className="p-3">
        <div className="flex gap-4">
          <MonthGrid
            month={leftMonth}
            value={value}
            hoveredDate={hoveredDate}
            onHover={setHoveredDate}
            onClick={handleDateClick}
          />
          <div className="w-px bg-gray-100" />
          <MonthGrid
            month={rightMonth}
            value={value}
            hoveredDate={hoveredDate}
            onHover={setHoveredDate}
            onClick={handleDateClick}
          />
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-400">
            {value && value[0] && value[1]
              ? `${value[0].format("YYYY-MM-DD")} ~ ${value[1].format("YYYY-MM-DD")}`
              : value && value[0]
                ? `${value[0].format("YYYY-MM-DD")} ~`
                : ""}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => {
                onChange(null);
                onClose();
              }}
              className="px-4 py-1.5 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded-md transition-colors"
            >
              Clear
            </button>
            <button
              onClick={() => onClose()}
              style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }}
              className="px-4 py-1.5 text-sm font-medium rounded-md cursor-pointer"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
