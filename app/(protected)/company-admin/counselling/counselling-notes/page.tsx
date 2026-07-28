"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { CounsellingNotes } from "@/modules/counselling";
import { mockCounsellingNotes } from "@/data/counselling.data";

export default function CounsellingNotesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CounsellingNotes data={mockCounsellingNotes} />
    </div>
  );
}
