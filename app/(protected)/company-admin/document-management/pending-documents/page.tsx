"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllDocumentsTable } from "@/modules/document-management";
import { mockDocuments } from "@/data/document-management.data";

export default function PendingDocumentsPage() {
  const handleVerify = (id: string) => { console.log("Verify:", id); };
  const handleReject = (id: string, reason: string) => { console.log("Reject:", id, reason); };

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllDocumentsTable data={mockDocuments} statusFilter="Pending" onVerify={handleVerify} onReject={handleReject} />
    </div>
  );
}
