"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import FollowUpCalendar from "@/modules/task-followup/_components/follow-up-calendar";

export default function TaskFollowupCalendarPage() {
  return (
    <div className="space-y-6 overflow-hidden">
      <Breadcrumb />
      <FollowUpCalendar />
    </div>
  );
}
