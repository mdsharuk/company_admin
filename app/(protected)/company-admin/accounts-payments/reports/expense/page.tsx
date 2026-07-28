"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ExpenseReport from "@/modules/accounts-payments/_components/expense-report";

export default function AccountsPaymentsExpenseReportPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ExpenseReport />
    </div>
  );
}
