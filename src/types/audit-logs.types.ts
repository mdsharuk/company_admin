export type UserActivityLog = {
  id: string;
  user: string;
  action: string;
  module: string;
  details: string;
  dateTime: string;
  ipAddress: string;
};

export type LeadActivityLog = {
  id: string;
  lead: string;
  action: string;
  performedBy: string;
  details: string;
  dateTime: string;
};

export type PaymentActivityLog = {
  id: string;
  invoicePayment: string;
  action: string;
  amount: string;
  performedBy: string;
  details: string;
  dateTime: string;
};

export type DocumentActivityLog = {
  id: string;
  document: string;
  action: "Upload" | "Verify" | "Reject" | "Delete";
  performedBy: string;
  details: string;
  dateTime: string;
};

export type ServicePackageActivityLog = {
  id: string;
  servicePackage: string;
  action: string;
  performedBy: string;
  details: string;
  dateTime: string;
};
