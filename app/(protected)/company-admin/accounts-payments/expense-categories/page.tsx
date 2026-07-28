"use client";

import React from "react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import ExpenseCategories from "@/modules/accounts-payments/_components/expense-categories";

export default function AccountsPaymentsExpenseCategoriesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ExpenseCategories />
    </div>
  );
}
