"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { OfferLettersTable } from "@/modules/application-admission";
import { mockOfferLetters } from "@/data/application-admission.data";

export default function OfferLettersPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <OfferLettersTable data={mockOfferLetters} />
    </div>
  );
}
