import type { CurrentPlan, UsageLimit, BillingHistoryRow, PlanTier } from "@/types/subscription.types";

export const mockCurrentPlan: CurrentPlan = {
  planName: "Professional",
  price: 149,
  billingCycle: "Monthly",
  renewalDate: "2026-08-27",
  features: [
    "Up to 50 Users",
    "Up to 5 Branches",
    "10GB Storage",
    "Unlimited Leads & Students",
    "All Modules Access",
    "Priority Support",
    "Custom Reports",
    "API Access",
  ],
};

export const mockUsageLimit: UsageLimit = {
  users: { used: 12, limit: 50 },
  branches: { used: 3, limit: 5 },
  storage: { used: 4.2, limit: 10, unit: "GB" },
  leadsStudents: { used: 245, limit: 500 },
};

export const mockBillingHistory: BillingHistoryRow[] = [
  { id: "BH001", invoiceNo: "SUB-2026-007", date: "2026-07-27", amount: 149, status: "Paid", downloadUrl: "#" },
  { id: "BH002", invoiceNo: "SUB-2026-006", date: "2026-06-27", amount: 149, status: "Paid", downloadUrl: "#" },
  { id: "BH003", invoiceNo: "SUB-2026-005", date: "2026-05-27", amount: 149, status: "Paid", downloadUrl: "#" },
  { id: "BH004", invoiceNo: "SUB-2026-004", date: "2026-04-27", amount: 149, status: "Paid", downloadUrl: "#" },
  { id: "BH005", invoiceNo: "SUB-2026-003", date: "2026-03-27", amount: 149, status: "Paid", downloadUrl: "#" },
  { id: "BH006", invoiceNo: "SUB-2026-002", date: "2026-02-27", amount: 149, status: "Paid", downloadUrl: "#" },
  { id: "BH007", invoiceNo: "SUB-2026-001", date: "2026-01-27", amount: 99, status: "Paid", downloadUrl: "#" },
];

export const mockPlanTiers: PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: 49,
    billingCycle: "Monthly",
    features: ["Up to 10 Users", "1 Branch", "2GB Storage", "Up to 100 Leads", "Core Modules", "Email Support"],
    highlighted: false,
  },
  {
    id: "professional",
    name: "Professional",
    price: 149,
    billingCycle: "Monthly",
    features: ["Up to 50 Users", "5 Branches", "10GB Storage", "Unlimited Leads", "All Modules", "Priority Support", "Custom Reports", "API Access"],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 399,
    billingCycle: "Monthly",
    features: ["Unlimited Users", "Unlimited Branches", "100GB Storage", "Unlimited Leads", "All Modules", "24/7 Dedicated Support", "Advanced Analytics", "Custom Integrations", "White Label Option", "SLA Guarantee"],
    highlighted: false,
  },
];
