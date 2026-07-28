"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { message } from "antd";
import Breadcrumb from "@/modules/@common/breadcrumb";
import AddExpenseForm from "@/modules/accounts-payments/_components/add-expense-form";

export default function AccountsPaymentsAddExpensePage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <AddExpenseForm onSubmit={() => { message.success("Expense added"); router.push("/company-admin/accounts-payments/expenses"); }} onCancel={() => router.back()} />
    </div>
  );
}
