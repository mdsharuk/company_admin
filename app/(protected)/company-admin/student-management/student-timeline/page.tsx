"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { StudentTimeline } from "@/modules/student-management";
import {
  mockStudents,
  mockTimelineEvents,
  mockStudentDocuments,
  mockStudentApplications,
  mockStudentPayments,
} from "@/data/student-management.data";

export default function StudentTimelinePage() {
  const student = mockStudents[0];
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <StudentTimeline
        student={student}
        timeline={mockTimelineEvents}
        documents={mockStudentDocuments}
        applications={mockStudentApplications}
        payments={mockStudentPayments}
      />
    </div>
  );
}
