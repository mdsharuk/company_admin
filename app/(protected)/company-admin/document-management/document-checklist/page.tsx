"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { DocumentChecklist } from "@/modules/document-management";
import { mockDocumentChecklist } from "@/data/document-management.data";

export default function DocumentChecklistPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <DocumentChecklist data={mockDocumentChecklist} />
    </div>
  );
}
