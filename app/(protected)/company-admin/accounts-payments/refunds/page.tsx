"use client";

import React, { useState } from "react";
import { Modal } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import RefundsTable from "@/modules/accounts-payments/_components/refunds-table";
import ProcessRefundForm from "@/modules/accounts-payments/_components/process-refund-form";
import type { Refund } from "@/types/accounts-payments.types";

export default function AccountsPaymentsRefundsPage() {
  const [processingRefund, setProcessingRefund] = useState<Refund | null>(null);

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <RefundsTable onProcessRefund={(r) => setProcessingRefund(r)} />
      <Modal open={!!processingRefund} onCancel={() => setProcessingRefund(null)} footer={null} width={700} destroyOnClose>
        {processingRefund && (
          <ProcessRefundForm refund={processingRefund} onSubmit={() => setProcessingRefund(null)} onCancel={() => setProcessingRefund(null)} />
        )}
      </Modal>
    </div>
  );
}
