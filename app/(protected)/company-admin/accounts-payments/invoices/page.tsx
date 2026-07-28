"use client";

import React, { useState } from "react";
import { Modal } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AllInvoicesTable from "@/modules/accounts-payments/_components/all-invoices-table";
import CreateInvoiceForm from "@/modules/accounts-payments/_components/create-invoice-form";
import InvoiceDetailModal from "@/modules/accounts-payments/_components/invoice-detail-modal";
import type { Invoice } from "@/types/accounts-payments.types";

export default function AccountsPaymentsInvoicesPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AllInvoicesTable onAdd={() => setShowCreate(true)} onView={(inv) => setViewingInvoice(inv)} />
      <Modal open={showCreate} onCancel={() => setShowCreate(false)} footer={null} width={800} destroyOnClose>
        <CreateInvoiceForm onSubmit={() => setShowCreate(false)} onCancel={() => setShowCreate(false)} />
      </Modal>
      {viewingInvoice && <InvoiceDetailModal invoice={viewingInvoice} onClose={() => setViewingInvoice(null)} />}
    </div>
  );
}
