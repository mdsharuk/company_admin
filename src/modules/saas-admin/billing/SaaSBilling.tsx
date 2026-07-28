"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  CreditCard,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  DollarSign,
  Calendar,
  FileText,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

type SubscriptionRow = {
  id: number;
  company: string;
  plan: string;
  amount: number;
  status: string;
  startDate: string;
  endDate: string;
  nextBilling: string;
  [key: string]: unknown;
};

type InvoiceRow = {
  id: string;
  company: string;
  amount: number;
  status: string;
  date: string;
  dueDate: string;
  [key: string]: unknown;
};

const initialSubscriptions: SubscriptionRow[] = [
  { id: 1, company: "EduWorld Consultancy", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-15", endDate: "2025-01-15", nextBilling: "2024-02-15" },
  { id: 2, company: "Study Abroad Plus", plan: "Professional", amount: 499, status: "Active", startDate: "2024-02-20", endDate: "2025-02-20", nextBilling: "2024-03-20" },
  { id: 3, company: "Global Education Hub", plan: "Basic", amount: 199, status: "Trial", startDate: "2024-03-10", endDate: "2024-03-24", nextBilling: "N/A" },
  { id: 4, company: "Future Leaders Academy", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-05", endDate: "2025-01-05", nextBilling: "2024-02-05" },
  { id: 5, company: "International Student Services", plan: "Professional", amount: 499, status: "Expired", startDate: "2023-04-12", endDate: "2024-04-12", nextBilling: "N/A" },
  { id: 6, company: "Pacific Education Center", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-20", endDate: "2025-01-20", nextBilling: "2024-02-20" },
  { id: 7, company: "Bright Future Academy", plan: "Professional", amount: 499, status: "Active", startDate: "2024-03-15", endDate: "2025-03-15", nextBilling: "2024-04-15" },
  { id: 8, company: "Global Study Partners", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-10", endDate: "2025-01-10", nextBilling: "2024-02-10" },
  { id: 9, company: "Overseas Education Hub", plan: "Basic", amount: 199, status: "Active", startDate: "2024-06-05", endDate: "2025-06-05", nextBilling: "2024-07-05" },
  { id: 10, company: "Top Scholars International", plan: "Professional", amount: 499, status: "Active", startDate: "2024-02-12", endDate: "2025-02-12", nextBilling: "2024-03-12" },
  { id: 11, company: "Prestige Study Group", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-25", endDate: "2025-01-25", nextBilling: "2024-02-25" },
  { id: 12, company: "Campus Connect", plan: "Basic", amount: 199, status: "Trial", startDate: "2024-07-01", endDate: "2024-07-15", nextBilling: "N/A" },
  { id: 13, company: "Meridian Education Services", plan: "Professional", amount: 499, status: "Active", startDate: "2024-03-22", endDate: "2025-03-22", nextBilling: "2024-04-22" },
  { id: 14, company: "Academic Pathways Global", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-30", endDate: "2025-01-30", nextBilling: "2024-02-28" },
  { id: 15, company: "ScholarHub International", plan: "Basic", amount: 199, status: "Expired", startDate: "2023-10-18", endDate: "2024-04-18", nextBilling: "N/A" },
  { id: 16, company: "Edvisors Consulting", plan: "Professional", amount: 499, status: "Active", startDate: "2024-05-10", endDate: "2025-05-10", nextBilling: "2024-06-10" },
  { id: 17, company: "StudyNest Advisors", plan: "Basic", amount: 199, status: "Active", startDate: "2024-06-15", endDate: "2025-06-15", nextBilling: "2024-07-15" },
  { id: 18, company: "GlobalEdu Connect", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-02-05", endDate: "2025-02-05", nextBilling: "2024-03-05" },
  { id: 19, company: "ProStudy Consultancy", plan: "Professional", amount: 499, status: "Suspended", startDate: "2024-03-28", endDate: "2024-09-28", nextBilling: "N/A" },
  { id: 20, company: "Elite Education Group", plan: "Enterprise", amount: 999, status: "Active", startDate: "2024-01-08", endDate: "2025-01-08", nextBilling: "2024-02-08" },
  { id: 21, company: "FutureReady Academy", plan: "Basic", amount: 199, status: "Trial", startDate: "2024-07-10", endDate: "2024-07-24", nextBilling: "N/A" },
  { id: 22, company: "Worldwide Study Solutions", plan: "Professional", amount: 499, status: "Active", startDate: "2024-04-25", endDate: "2025-04-25", nextBilling: "2024-05-25" },
];

const initialInvoices: InvoiceRow[] = [
  { id: "INV-2024-001", company: "EduWorld Consultancy", amount: 999, status: "Paid", date: "2024-01-15", dueDate: "2024-01-30" },
  { id: "INV-2024-002", company: "Study Abroad Plus", amount: 499, status: "Paid", date: "2024-02-20", dueDate: "2024-03-05" },
  { id: "INV-2024-003", company: "Future Leaders Academy", amount: 999, status: "Pending", date: "2024-02-05", dueDate: "2024-02-20" },
  { id: "INV-2024-004", company: "International Student Services", amount: 499, status: "Overdue", date: "2024-01-12", dueDate: "2024-01-27" },
  { id: "INV-2024-005", company: "Dream Study Consultancy", amount: 199, status: "Paid", date: "2024-02-18", dueDate: "2024-03-04" },
  { id: "INV-2024-006", company: "Pacific Education Center", amount: 999, status: "Paid", date: "2024-01-20", dueDate: "2024-02-04" },
  { id: "INV-2024-007", company: "Bright Future Academy", amount: 499, status: "Paid", date: "2024-03-15", dueDate: "2024-03-30" },
  { id: "INV-2024-008", company: "Global Study Partners", amount: 999, status: "Paid", date: "2024-01-10", dueDate: "2024-01-25" },
  { id: "INV-2024-009", company: "Overseas Education Hub", amount: 199, status: "Paid", date: "2024-06-05", dueDate: "2024-06-20" },
  { id: "INV-2024-010", company: "Top Scholars International", amount: 499, status: "Paid", date: "2024-02-12", dueDate: "2024-02-27" },
  { id: "INV-2024-011", company: "Prestige Study Group", amount: 999, status: "Paid", date: "2024-01-25", dueDate: "2024-02-09" },
  { id: "INV-2024-012", company: "Campus Connect", amount: 199, status: "Pending", date: "2024-07-01", dueDate: "2024-07-16" },
  { id: "INV-2024-013", company: "Meridian Education Services", amount: 499, status: "Paid", date: "2024-03-22", dueDate: "2024-04-06" },
  { id: "INV-2024-014", company: "Academic Pathways Global", amount: 999, status: "Paid", date: "2024-01-30", dueDate: "2024-02-14" },
  { id: "INV-2024-015", company: "ScholarHub International", amount: 199, status: "Overdue", date: "2024-04-18", dueDate: "2024-05-03" },
  { id: "INV-2024-016", company: "Edvisors Consulting", amount: 499, status: "Paid", date: "2024-05-10", dueDate: "2024-05-25" },
  { id: "INV-2024-017", company: "StudyNest Advisors", amount: 199, status: "Paid", date: "2024-06-15", dueDate: "2024-06-30" },
  { id: "INV-2024-018", company: "GlobalEdu Connect", amount: 999, status: "Paid", date: "2024-02-05", dueDate: "2024-02-20" },
  { id: "INV-2024-019", company: "ProStudy Consultancy", amount: 499, status: "Overdue", date: "2024-03-28", dueDate: "2024-04-12" },
  { id: "INV-2024-020", company: "Elite Education Group", amount: 999, status: "Paid", date: "2024-01-08", dueDate: "2024-01-23" },
  { id: "INV-2024-021", company: "FutureReady Academy", amount: 199, status: "Pending", date: "2024-07-10", dueDate: "2024-07-25" },
  { id: "INV-2024-022", company: "Worldwide Study Solutions", amount: 499, status: "Paid", date: "2024-04-25", dueDate: "2024-05-10" },
];

export function SaaSBilling() {
  const [activeTab, setActiveTab] = useState<"subscriptions" | "invoices">(
    "subscriptions",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [subscriptions, setSubscriptions] =
    useState<SubscriptionRow[]>(initialSubscriptions);
  const [invoices, setInvoices] = useState<InvoiceRow[]>(initialInvoices);

  const getRowId = (item: Record<string, unknown>) =>
    item.id ?? item._id ?? item.key;

  const subscriptionColumns: CommonTableColumn<SubscriptionRow>[] = [
    {
      key: "company",
      title: "Company",
      render: (value: unknown) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {String(value).charAt(0)}
          </div>
          <span className="text-sm font-medium text-gray-900">
            {String(value)}
          </span>
        </div>
      ),
    },
    {
      key: "plan",
      title: "Plan",
      render: (value: unknown) => (
        <span className="text-sm text-gray-700">{String(value)} (Monthly)</span>
      ),
    },
    {
      key: "amount",
      title: "Amount",
      hideOnMobile: true,
      render: (value: unknown) => (
        <span className="text-sm font-semibold text-gray-900">
          ${String(value)}/mo
        </span>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (value: unknown) => (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            value === "Active"
              ? "bg-green-500 text-white"
              : value === "Trial"
                ? "bg-yellow-500 text-white"
                : "bg-red-500 text-white"
          }`}
        >
          {String(value)}
        </span>
      ),
    },
    {
      key: "startDate",
      title: "Start Date",
      hideOnMobile: true,
      render: (value: unknown) => (
        <span className="text-sm text-gray-600">{String(value)}</span>
      ),
    },
    {
      key: "nextBilling",
      title: "Next Billing",
      hideOnTablet: true,
      render: (value: unknown) => (
        <span className="text-sm text-gray-600">{String(value)}</span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: () => (
        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <Eye size={16} />
        </button>
      ),
    },
  ];

  const invoiceColumns: CommonTableColumn<InvoiceRow>[] = [
    {
      key: "id",
      title: "Invoice #",
      render: (value: unknown) => (
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-gray-400" />
          <span className="text-sm font-medium text-gray-900">
            {String(value)}
          </span>
        </div>
      ),
    },
    {
      key: "company",
      title: "Company",
      render: (value: unknown) => (
        <span className="text-sm text-gray-900">{String(value)}</span>
      ),
    },
    {
      key: "amount",
      title: "Amount",
      hideOnMobile: true,
      render: (value: unknown) => (
        <span className="text-sm font-semibold text-gray-900">
          ${String(value)}
        </span>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (value: unknown) => (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            value === "Paid"
              ? "bg-green-500 text-white"
              : value === "Pending"
                ? "bg-yellow-500 text-white"
                : "bg-red-500 text-white"
          }`}
        >
          {String(value)}
        </span>
      ),
    },
    {
      key: "date",
      title: "Date",
      hideOnMobile: true,
      render: (value: unknown) => (
        <span className="text-sm text-gray-600">{String(value)}</span>
      ),
    },
    {
      key: "dueDate",
      title: "Due Date",
      hideOnTablet: true,
      render: (value: unknown) => (
        <span className="text-sm text-gray-600">{String(value)}</span>
      ),
    },
    {
      key: "actions",
      title: "Actions",
      render: () => (
        <div className="flex items-center gap-2">
          <button className="cursor-pointer p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
            <Eye size={16} />
          </button>
          <button className="cursor-pointer p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
            <Download size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
            SaaS Billing
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage billing and invoices</p>
        </div>
        <button className="btn-action">
          <Download size={18} />
          Export
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$125,000</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500">
              <DollarSign size={24} className="text-white" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-2">+18% vs last month</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Pending Payments
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$23,500</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500">
              <Clock size={24} className="text-white" />
            </div>
          </div>
          <p className="text-sm text-yellow-600 mt-2">12 invoices pending</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Overdue Payments
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$8,200</p>
            </div>
            <div className="p-3 rounded-lg bg-red-500">
              <AlertCircle size={24} className="text-white" />
            </div>
          </div>
          <p className="text-sm text-red-600 mt-2">5 invoices overdue</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Active Subscriptions
              </p>
              <p className="text-2xl font-bold text-gray-900 mt-1">98</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500">
              <CreditCard size={24} className="text-white" />
            </div>
          </div>
          <p className="text-sm text-blue-600 mt-2">92% retention rate</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab("subscriptions")}
              className={`cursor-pointer px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "subscriptions"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Subscriptions
            </button>
            <button
              onClick={() => setActiveTab("invoices")}
              className={`cursor-pointer px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "invoices"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Invoices
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          {activeTab === "subscriptions" ? (
            <CommonTable
              title="Subscriptions"
              data={subscriptions}
              columns={subscriptionColumns}
              searchPlaceholder="Search subscriptions..."
              addButtonLabel="Add Subscription"
              editable
              onRowSave={(record) => {
                setSubscriptions((prev) =>
                  prev.map((r) =>
                    getRowId(r) === getRowId(record) ? record : r,
                  ),
                );
              }}
              onAddRow={(record) => {
                setSubscriptions((prev) => [...prev, record]);
              }}
              onDeleteRow={(record) => {
                setSubscriptions((prev) =>
                  prev.filter((r) => getRowId(r) !== getRowId(record)),
                );
              }}
              onTitleChange={() => {}}
              onDescriptionChange={() => {}}
            />
          ) : (
            <CommonTable
              title="Invoices"
              data={invoices}
              columns={invoiceColumns}
              searchPlaceholder="Search invoices..."
              addButtonLabel="Add Invoice"
              editable
              onRowSave={(record) => {
                setInvoices((prev) =>
                  prev.map((r) =>
                    getRowId(r) === getRowId(record) ? record : r,
                  ),
                );
              }}
              onAddRow={(record) => {
                setInvoices((prev) => [...prev, record]);
              }}
              onDeleteRow={(record) => {
                setInvoices((prev) =>
                  prev.filter((r) => getRowId(r) !== getRowId(record)),
                );
              }}
              onTitleChange={() => {}}
              onDescriptionChange={() => {}}
            />
          )}
        </div>
      </div>
    </div>
  );
}
