"use client";

import React, { useState } from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AllInvoicesTable from "@/modules/accounts-payments/_components/all-invoices-table";
import InvoiceDetailModal from "@/modules/accounts-payments/_components/invoice-detail-modal";
import type { Invoice } from "@/types/accounts-payments.types";

export default function AccountsPaymentsStudentPaymentsPage() {
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllInvoicesTable onView={(inv) => setViewingInvoice(inv)} />
      {viewingInvoice && <InvoiceDetailModal invoice={viewingInvoice} onClose={() => setViewingInvoice(null)} />}
    </div>
  );
}
