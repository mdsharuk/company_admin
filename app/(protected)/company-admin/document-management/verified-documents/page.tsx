"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { AllDocumentsTable } from "@/modules/document-management";
import { mockDocuments } from "@/data/document-management.data";

export default function VerifiedDocumentsPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllDocumentsTable data={mockDocuments} statusFilter="Verified" />
    </div>
  );
}
