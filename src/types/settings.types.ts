export type CompanySettings = {
  companyName: string;
  legalName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  timezone: string;
  currency: string;
  website: string;
  logo: string;
  workingHours: { day: string; open: string; close: string; closed: boolean }[];
};

export type WorkflowStage = {
  id: string;
  name: string;
  order: number;
  color: string;
};

export type WorkflowSettings = {
  leadPipeline: WorkflowStage[];
  applicationPipeline: WorkflowStage[];
  visaPipeline: WorkflowStage[];
};

export type StatusLabel = {
  id: string;
  label: string;
  color: string;
  category: string;
};

export type StatusSettings = {
  leadStatuses: StatusLabel[];
  applicationStatuses: StatusLabel[];
  visaStatuses: StatusLabel[];
  paymentStatuses: StatusLabel[];
};

export type NotificationEvent = {
  id: string;
  event: string;
  email: boolean;
  sms: boolean;
  whatsapp: boolean;
  recipients: string[];
};

export type NotificationSettings = {
  events: NotificationEvent[];
};

export type InvoiceSettings = {
  prefix: string;
  nextNumber: number;
  defaultTax: number;
  taxType: "percentage" | "fixed";
  paymentTerms: string;
  footerNotes: string;
  currency: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  serviceCount: number;
};

export type PricingRule = {
  id: string;
  name: string;
  type: string;
  value: number;
  appliesTo: string;
  active: boolean;
};

export type ServiceSettings = {
  categories: ServiceCategory[];
  pricingRules: PricingRule[];
};
