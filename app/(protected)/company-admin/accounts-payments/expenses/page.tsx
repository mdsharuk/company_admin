"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ExpensesTable from "@/modules/accounts-payments/_components/expenses-table";

export default function AccountsPaymentsExpensesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ExpensesTable />
    </div>
  );
}
