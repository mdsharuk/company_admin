"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import {
  X,
  Eye,
  Trash2,
  Download,
  AlertCircle,
  DollarSign,
  FileText,
  CreditCard,
  Clock,
  RefreshCw,
  RotateCcw,
  Send,
  Plus,
  CheckCircle,
  AlertTriangle,
  Upload,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

// ─── Shared Modal ─────────────────────────────────────────────
type ModalField = { label: string; value: string; color?: string };

function ViewModal({
  open,
  onClose,
  title,
  fields,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  fields?: ModalField[];
  children?: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 sticky top-0 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-5">
          {fields && (
            <div className="space-y-4">
              {fields.map((field, i) => (
                <div
                  key={i}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 py-2 border-b border-gray-50 last:border-0"
                >
                  <span className="text-sm text-gray-500">{field.label}</span>
                  <span className={`text-sm font-medium ${field.color || "text-gray-900"}`}>
                    {field.value}
                  </span>
                </div>
              ))}
            </div>
          )}
          {children}
        </div>
        <div className="flex justify-end p-5 border-t border-gray-100">
          <button
            onClick={onClose}
            className="cursor-pointer px-5 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Record Manual Payment Modal ──────────────────────────────
function RecordPaymentModal({
  open,
  onClose,
  onRecord,
}: {
  open: boolean;
  onClose: () => void;
  onRecord: (payment: {
    company: string;
    amount: number;
    method: string;
    date: string;
    reference: string;
  }) => void;
}) {
  const [company, setCompany] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Bank Transfer");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [reference, setReference] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (!company || !amount) return;
    onRecord({
      company,
      amount: parseFloat(amount),
      method,
      date,
      reference,
    });
    setCompany("");
    setAmount("");
    setReference("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Record Manual Payment</h2>
          <button
            onClick={onClose}
            className="cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="">Select company</option>
              <option>EduWorld Consultancy</option>
              <option>Study Abroad Plus</option>
              <option>Future Leaders Academy</option>
              <option>Global Education Hub</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (USD) *</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={0}
              placeholder="0.00"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option>Bank Transfer</option>
              <option>Credit Card</option>
              <option>PayPal</option>
              <option>Cash</option>
              <option>Check</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reference Note</label>
            <input
              type="text"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g. Invoice #, transaction ID"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Proof of Payment (optional)</label>
            <label className="flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload size={16} className="text-gray-400" />
              <span className="text-sm text-gray-500">Upload file</span>
              <input type="file" className="hidden" accept="image/*,.pdf" />
            </label>
          </div>
        </div>
        <div className="flex justify-end gap-3 p-5 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!company || !amount}
            className="btn-action disabled:opacity-50"
          >
            Record Payment
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Invoices ─────────────────────────────────────────────────
function Invoices() {
  type Row = {
    id: string;
    company: string;
    amount: number;
    status: string;
    date: string;
    dueDate: string;
    lineItems?: { description: string; amount: number }[];
    [key: string]: unknown;
  };
  const [data] = useState<Row[]>([
    {
      id: "INV-2026-001", company: "EduWorld Consultancy", amount: 999, status: "Paid", date: "2026-06-15", dueDate: "2026-06-30",
      lineItems: [
        { description: "Enterprise Plan - Monthly (Jul 2026)", amount: 999 },
      ],
    },
    {
      id: "INV-2026-002", company: "Study Abroad Plus", amount: 499, status: "Paid", date: "2026-06-20", dueDate: "2026-07-05",
      lineItems: [
        { description: "Professional Plan - Monthly (Jul 2026)", amount: 499 },
      ],
    },
    {
      id: "INV-2026-003", company: "Future Leaders Academy", amount: 999, status: "Unpaid", date: "2026-07-05", dueDate: "2026-07-20",
      lineItems: [
        { description: "Enterprise Plan - Monthly (Aug 2026)", amount: 999 },
      ],
    },
    {
      id: "INV-2026-004", company: "International Student Services", amount: 499, status: "Overdue", date: "2026-06-12", dueDate: "2026-06-27",
      lineItems: [
        { description: "Professional Plan - Monthly (Jul 2026)", amount: 499 },
      ],
    },
    {
      id: "INV-2026-005", company: "Pacific Education Center", amount: 4500, status: "Paid", date: "2026-06-18", dueDate: "2026-07-03",
      lineItems: [
        { description: "Business Plan - Monthly (Jul 2026)", amount: 4500 },
      ],
    },
  ]);
  const [viewRow, setViewRow] = useState<Row | null>(null);

  const columns: CommonTableColumn<Row>[] = [
    {
      key: "id", title: "Invoice #",
      render: (_v, r) => (
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-gray-400" />
          <span className="font-medium text-gray-900">{r.id}</span>
        </div>
      ),
    },
    { key: "company", title: "Company", render: (v) => <span className="text-gray-900">{String(v)}</span> },
    { key: "amount", title: "Amount", render: (v) => <span className="font-medium text-gray-900">${Number(v).toLocaleString()}</span> },
    {
      key: "status", title: "Status",
      render: (v) => {
        const s = String(v);
        const c = s === "Paid" ? "bg-green-100 text-green-700" : s === "Unpaid" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700";
        return <span className={`px-3 py-1 text-xs font-medium rounded-full ${c}`}>{s}</span>;
      },
    },
    { key: "date", title: "Issue Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    { key: "dueDate", title: "Due Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    {
      key: "_actions", title: "Actions",
      render: (_v, r) => (
        <div className="flex items-center gap-1">
          <button type="button" title="View Details" onClick={() => setViewRow(r)} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
          <button type="button" title="Download" className="cursor-pointer p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"><Download size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Invoices</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track all invoices</p>
        </div>
        <button className="btn-action">
        </button>
      </div>
      <CommonTable<Row> title="All Invoices" description="Invoices issued to companies" data={data} columns={columns} searchPlaceholder="Search invoices..." searchKey={(r, t) => `${r.id} ${r.company}`.toLowerCase().includes(t)} />

      {/* Invoice Details Modal */}
      <ViewModal open={!!viewRow} onClose={() => setViewRow(null)} title={`Invoice ${viewRow?.id || ""}`}>
        {viewRow && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-xs text-gray-500">Invoice #</p><p className="text-sm font-medium">{viewRow.id}</p></div>
              <div><p className="text-xs text-gray-500">Company</p><p className="text-sm font-medium">{viewRow.company}</p></div>
              <div><p className="text-xs text-gray-500">Issue Date</p><p className="text-sm font-medium">{viewRow.date}</p></div>
              <div><p className="text-xs text-gray-500">Due Date</p><p className="text-sm font-medium">{viewRow.dueDate}</p></div>
            </div>
            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs text-gray-500 mb-2">Line Items</p>
              <div className="bg-gray-50 rounded-lg p-3">
                {viewRow.lineItems?.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-sm text-gray-700">{item.description}</span>
                    <span className="text-sm font-medium">${item.amount.toLocaleString()}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2 font-semibold">
                  <span className="text-sm">Total</span>
                  <span className="text-sm">${viewRow.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </ViewModal>
    </div>
  );
}

// ─── Payments ─────────────────────────────────────────────────
function Payments() {
  type Row = {
    id: number;
    company: string;
    invoiceNo: string;
    amount: number;
    method: string;
    status: string;
    date: string;
    recordedBy: string;
    [key: string]: unknown;
  };
  const [data, setData] = useState<Row[]>([
    { id: 1, company: "EduWorld Consultancy", invoiceNo: "INV-2026-001", amount: 999, method: "Credit Card", status: "Completed", date: "2026-06-15", recordedBy: "System" },
    { id: 2, company: "Study Abroad Plus", invoiceNo: "INV-2026-002", amount: 499, method: "Bank Transfer", status: "Completed", date: "2026-06-20", recordedBy: "System" },
    { id: 3, company: "Pacific Education Center", invoiceNo: "INV-2026-005", amount: 4500, method: "Bank Transfer", status: "Completed", date: "2026-06-18", recordedBy: "Admin" },
  ]);
  const [viewRow, setViewRow] = useState<Row | null>(null);
  const [showRecordModal, setShowRecordModal] = useState(false);

  const handleRecordPayment = (payment: { company: string; amount: number; method: string; date: string; reference: string }) => {
    setData((prev) => [
      {
        id: Date.now(),
        company: payment.company,
        invoiceNo: payment.reference || "N/A",
        amount: payment.amount,
        method: payment.method,
        status: "Completed",
        date: payment.date,
        recordedBy: "Admin",
      },
      ...prev,
    ]);
  };

  const columns: CommonTableColumn<Row>[] = [
    {
      key: "id", title: "Payment ID",
      render: (_v, r) => <span className="font-medium text-gray-900">PAY-{r.id.toString().padStart(3, "0")}</span>,
    },
    { key: "company", title: "Company", render: (v) => <span className="text-gray-900">{String(v)}</span> },
    { key: "invoiceNo", title: "Invoice #", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    { key: "amount", title: "Amount", render: (v) => <span className="font-medium text-gray-900">${Number(v).toLocaleString()}</span> },
    { key: "method", title: "Method", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    {
      key: "status", title: "Status",
      render: (v) => <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">{String(v)}</span>,
    },
    { key: "date", title: "Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    { key: "recordedBy", title: "Recorded By", render: (v) => <span className="text-gray-500 text-sm">{String(v)}</span> },
    {
      key: "_actions", title: "Actions",
      render: (_v, r) => (
        <div className="flex items-center gap-1">
          <button type="button" title="View" onClick={() => setViewRow(r)} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Record and track all payments</p>
        </div>
        <button
          onClick={() => setShowRecordModal(true)}
          className="btn-action"
        >
          <Plus size={18} /> Record Manual Payment
        </button>
      </div>
      <CommonTable<Row> title="All Payments" description="Recorded payments from companies" data={data} columns={columns} searchPlaceholder="Search payments..." searchKey={(r, t) => `${r.company} ${r.invoiceNo}`.toLowerCase().includes(t)} />

      <ViewModal open={!!viewRow} onClose={() => setViewRow(null)} title={`Payment PAY-${viewRow?.id.toString().padStart(3, "0") || ""}`} fields={[
        { label: "Payment ID", value: `PAY-${viewRow?.id.toString().padStart(3, "0") || ""}` },
        { label: "Company", value: viewRow?.company || "" },
        { label: "Invoice #", value: viewRow?.invoiceNo || "" },
        { label: "Amount", value: `$${viewRow?.amount || 0}` },
        { label: "Method", value: viewRow?.method || "" },
        { label: "Status", value: viewRow?.status || "", color: "text-green-600" },
        { label: "Date", value: viewRow?.date || "" },
        { label: "Recorded By", value: viewRow?.recordedBy || "" },
      ]} />

      <RecordPaymentModal open={showRecordModal} onClose={() => setShowRecordModal(false)} onRecord={handleRecordPayment} />
    </div>
  );
}

// ─── Due Payments ─────────────────────────────────────────────
function DuePayments() {
  type Row = { id: number; company: string; invoiceNo: string; amount: number; dueDate: string; daysOverdue: number; [key: string]: unknown };
  const [data, setData] = useState<Row[]>([
    { id: 1, company: "International Student Services", invoiceNo: "INV-2026-004", amount: 499, dueDate: "2026-06-27", daysOverdue: 22 },
    { id: 2, company: "Future Leaders Academy", invoiceNo: "INV-2026-003", amount: 999, dueDate: "2026-07-20", daysOverdue: 0 },
  ]);
  const [viewRow, setViewRow] = useState<Row | null>(null);

  const handleSendReminder = (company: string) => {
    alert(`Reminder sent to ${company}`);
  };

  const columns: CommonTableColumn<Row>[] = [
    { key: "company", title: "Company", render: (v) => <span className="font-medium text-gray-900">{String(v)}</span> },
    { key: "invoiceNo", title: "Invoice #", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    { key: "amount", title: "Amount", render: (v) => <span className="font-medium text-gray-900">${Number(v).toLocaleString()}</span> },
    { key: "dueDate", title: "Due Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    {
      key: "daysOverdue", title: "Status",
      render: (v) => {
        const days = Number(v);
        return days > 0
          ? <span className="px-3 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">{days} days overdue</span>
          : <span className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">Due soon</span>;
      },
    },
    {
      key: "_actions", title: "Actions",
      render: (_v, r) => (
        <div className="flex items-center gap-1">
          <button type="button" title="View" onClick={() => setViewRow(r)} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
          <button type="button" title="Send Reminder" onClick={() => handleSendReminder(r.company)} className="cursor-pointer p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"><Send size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Due Payments</h1>
        <p className="text-sm text-gray-500 mt-1">Unpaid and overdue subscription payments, sorted by most overdue first</p>
      </div>
      <CommonTable<Row> title="Due Payments" description="Payments requiring attention" data={data} columns={columns} searchPlaceholder="Search due payments..." searchKey={(r, t) => String(r.company).toLowerCase().includes(t)} />
      <ViewModal open={!!viewRow} onClose={() => setViewRow(null)} title="Due Payment Details" fields={[
        { label: "Company", value: viewRow?.company || "" },
        { label: "Invoice #", value: viewRow?.invoiceNo || "" },
        { label: "Amount", value: `$${viewRow?.amount || 0}` },
        { label: "Due Date", value: viewRow?.dueDate || "" },
        { label: "Days Overdue", value: `${viewRow?.daysOverdue || 0} days`, color: "text-red-600" },
      ]} />
    </div>
  );
}

// ─── Renewals ─────────────────────────────────────────────────
function Renewals() {
  type Row = { id: number; company: string; plan: string; amount: number; renewalDate: string; status: string; [key: string]: unknown };
  const [data, setData] = useState<Row[]>([
    { id: 1, company: "EduWorld Consultancy", plan: "Enterprise", amount: 999, renewalDate: "2026-07-15", status: "Upcoming" },
    { id: 2, company: "Study Abroad Plus", plan: "Professional", amount: 499, renewalDate: "2026-07-20", status: "Upcoming" },
    { id: 3, company: "Pacific Education Center", plan: "Business", amount: 4500, renewalDate: "2026-07-18", status: "Upcoming" },
  ]);
  const [viewRow, setViewRow] = useState<Row | null>(null);

  const handleRenew = (company: string) => {
    if (window.confirm(`Renew subscription for ${company}? This will extend the end date and create the next invoice.`)) {
      setData((prev) => prev.filter((r) => r.company !== company));
      alert(`Subscription renewed for ${company}`);
    }
  };

  const columns: CommonTableColumn<Row>[] = [
    { key: "company", title: "Company", render: (v) => <span className="font-medium text-gray-900">{String(v)}</span> },
    { key: "plan", title: "Plan", render: (v) => <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">{String(v)}</span> },
    { key: "amount", title: "Amount", render: (v) => <span className="font-medium text-gray-900">${Number(v).toLocaleString()}/mo</span> },
    { key: "renewalDate", title: "Renewal Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    { key: "status", title: "Status", render: (v) => <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">{String(v)}</span> },
    {
      key: "_actions", title: "Actions",
      render: (_v, r) => (
        <div className="flex items-center gap-1">
          <button type="button" title="View" onClick={() => setViewRow(r)} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
          <button type="button" title="Renew" onClick={() => handleRenew(r.company)} className="cursor-pointer p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"><RefreshCw size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Renewals</h1>
        <p className="text-sm text-gray-500 mt-1">Subscriptions coming up for renewal — renew to extend end date and generate next invoice</p>
      </div>
      <CommonTable<Row> title="Upcoming Renewals" data={data} columns={columns} searchPlaceholder="Search renewals..." searchKey={(r, t) => String(r.company).toLowerCase().includes(t)} />
      <ViewModal open={!!viewRow} onClose={() => setViewRow(null)} title="Renewal Details" fields={[
        { label: "Company", value: viewRow?.company || "" },
        { label: "Plan", value: viewRow?.plan || "" },
        { label: "Amount", value: `$${viewRow?.amount || 0}/mo` },
        { label: "Renewal Date", value: viewRow?.renewalDate || "" },
        { label: "Status", value: viewRow?.status || "", color: "text-blue-600" },
      ]} />
    </div>
  );
}

// ─── Failed Payments ──────────────────────────────────────────
function FailedPayments() {
  type Row = {
    id: number;
    company: string;
    amount: number;
    method: string;
    date: string;
    failureReason: string;
    [key: string]: unknown;
  };
  const [data, setData] = useState<Row[]>([
    { id: 1, company: "International Student Services", amount: 499, method: "Credit Card", date: "2026-06-12", failureReason: "Card declined — insufficient funds" },
    { id: 2, company: "Global Education Hub", amount: 199, method: "Credit Card", date: "2026-06-25", failureReason: "Card expired" },
    { id: 3, company: "Bright Future Academy", amount: 1500, method: "Bank Transfer", date: "2026-07-01", failureReason: "Transaction rejected by bank — risk check failed" },
  ]);
  const [viewRow, setViewRow] = useState<Row | null>(null);

  const handleRetry = (company: string) => {
    alert(`Retrying payment for ${company}...`);
  };

  const columns: CommonTableColumn<Row>[] = [
    { key: "company", title: "Company", render: (v) => <span className="font-medium text-gray-900">{String(v)}</span> },
    { key: "amount", title: "Amount", render: (v) => <span className="font-medium text-gray-900">${Number(v).toLocaleString()}</span> },
    { key: "method", title: "Method", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    { key: "date", title: "Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    {
      key: "failureReason", title: "Failure Reason",
      render: (v) => <span className="text-sm text-red-600">{String(v)}</span>,
    },
    {
      key: "_actions", title: "Actions",
      render: (_v, r) => (
        <div className="flex items-center gap-1">
          <button type="button" title="View" onClick={() => setViewRow(r)} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
          <button type="button" title="Retry Payment" onClick={() => handleRetry(r.company)} className="cursor-pointer p-1.5 text-gray-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"><RefreshCw size={16} /></button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Failed Payments</h1>
        <p className="text-sm text-gray-500 mt-1">Payment attempts that failed — review failure reasons and retry</p>
      </div>
      <CommonTable<Row> title="Failed Payments" data={data} columns={columns} searchPlaceholder="Search failed payments..." searchKey={(r, t) => String(r.company).toLowerCase().includes(t)} />
      <ViewModal open={!!viewRow} onClose={() => setViewRow(null)} title="Failed Payment Details" fields={[
        { label: "Company", value: viewRow?.company || "" },
        { label: "Amount", value: `$${viewRow?.amount || 0}` },
        { label: "Method", value: viewRow?.method || "" },
        { label: "Date", value: viewRow?.date || "" },
        { label: "Failure Reason", value: viewRow?.failureReason || "", color: "text-red-600" },
      ]} />
    </div>
  );
}

// ─── Refunds ──────────────────────────────────────────────────
function Refunds() {
  type Row = {
    id: number;
    originalPayment: string;
    company: string;
    refundAmount: number;
    reason: string;
    status: string;
    approver: string;
    date: string;
    [key: string]: unknown;
  };
  const [data] = useState<Row[]>([
    { id: 1, originalPayment: "PAY-004", company: "International Student Services", refundAmount: 499, reason: "Duplicate charge — billing error", status: "Approved", approver: "Admin Ahmad", date: "2026-06-20" },
    { id: 2, originalPayment: "PAY-012", company: "Global Education Hub", refundAmount: 199, reason: "Company cancelled within 7-day window", status: "Pending", approver: "—", date: "2026-07-10" },
    { id: 3, originalPayment: "PAY-008", company: "Bright Future Academy", refundAmount: 1500, reason: "Service not delivered as per agreement", status: "Rejected", approver: "Admin Ahmad", date: "2026-07-05" },
  ]);
  const [viewRow, setViewRow] = useState<Row | null>(null);

  const columns: CommonTableColumn<Row>[] = [
    {
      key: "originalPayment", title: "Original Payment",
      render: (v) => <span className="font-medium text-gray-900">{String(v)}</span>,
    },
    { key: "company", title: "Company", render: (v) => <span className="text-gray-900">{String(v)}</span> },
    { key: "refundAmount", title: "Refund Amount", render: (v) => <span className="font-medium text-red-600">${Number(v).toLocaleString()}</span> },
    { key: "reason", title: "Reason", render: (v) => <span className="text-sm text-gray-600 max-w-[200px] truncate">{String(v)}</span> },
    {
      key: "status", title: "Status",
      render: (v) => {
        const s = String(v);
        const c = s === "Approved" ? "bg-green-100 text-green-700" : s === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700";
        return <span className={`px-3 py-1 text-xs font-medium rounded-full ${c}`}>{s}</span>;
      },
    },
    { key: "approver", title: "Approver", render: (v) => <span className="text-gray-500 text-sm">{String(v)}</span> },
    { key: "date", title: "Date", render: (v) => <span className="text-gray-700">{String(v)}</span> },
    {
      key: "_actions", title: "Actions",
      render: (_v, r) => (
        <button type="button" title="View" onClick={() => setViewRow(r)} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Eye size={16} /></button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Refunds</h1>
        <p className="text-sm text-gray-500 mt-1">Refund requests and records against past payments</p>
      </div>
      <CommonTable<Row> title="Refund Records" data={data} columns={columns} searchPlaceholder="Search refunds..." searchKey={(r, t) => `${r.company} ${r.originalPayment}`.toLowerCase().includes(t)} />
      <ViewModal open={!!viewRow} onClose={() => setViewRow(null)} title="Refund Details" fields={[
        { label: "Original Payment", value: viewRow?.originalPayment || "" },
        { label: "Company", value: viewRow?.company || "" },
        { label: "Refund Amount", value: `$${viewRow?.refundAmount || 0}`, color: "text-red-600" },
        { label: "Reason", value: viewRow?.reason || "" },
        { label: "Status", value: viewRow?.status || "", color: viewRow?.status === "Approved" ? "text-green-600" : viewRow?.status === "Pending" ? "text-yellow-600" : "text-red-600" },
        { label: "Approver", value: viewRow?.approver || "" },
        { label: "Date", value: viewRow?.date || "" },
      ]} />
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function SaaSBillingSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];
  const currentPage = slug?.[0] || "invoices";
  const pages: Record<string, React.ReactNode> = {
    "invoices": <Invoices />,
    "payments": <Payments />,
    "due-payments": <DuePayments />,
    "renewals": <Renewals />,
    "failed-payments": <FailedPayments />,
    "refunds": <Refunds />,
  };
  return pages[currentPage] || <Invoices />;
}
