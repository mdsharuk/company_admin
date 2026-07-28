export type CurrentPlan = {
  planName: string;
  price: number;
  billingCycle: string;
  renewalDate: string;
  features: string[];
};

export type UsageLimit = {
  users: { used: number; limit: number };
  branches: { used: number; limit: number };
  storage: { used: number; limit: number; unit: string };
  leadsStudents: { used: number; limit: number };
};

export type BillingHistoryRow = {
  id: string;
  invoiceNo: string;
  date: string;
  amount: number;
  status: string;
  downloadUrl: string;
};

export type PlanTier = {
  id: string;
  name: string;
  price: number;
  billingCycle: string;
  features: string[];
  highlighted: boolean;
};
