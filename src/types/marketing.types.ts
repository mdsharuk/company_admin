export type CampaignStatus = "Active" | "Paused" | "Completed" | "Draft";
export type Channel = "Email" | "SMS" | "WhatsApp" | "Social Media" | "Google Ads" | "Facebook Ads";
export type TemplateType = "Email" | "SMS" | "WhatsApp";
export type LeadSource = {
  id: string;
  name: string;
  type: string;
  totalLeads: number;
  conversionRate: number;
  status: "Active" | "Inactive";
};

export type Campaign = {
  id: string;
  name: string;
  channel: Channel;
  status: CampaignStatus;
  budget: number;
  spent: number;
  leadsGenerated: number;
  conversions: number;
  startDate: string;
  endDate: string;
  target: string;
  createdAt: string;
};

export type MarketingLead = {
  id: string;
  leadName: string;
  email: string;
  phone: string;
  source: string;
  campaignName?: string;
  status: "New" | "Contacted" | "Converted" | "Lost";
  capturedAt: string;
};

export type MessageTemplate = {
  id: string;
  name: string;
  type: TemplateType;
  subject?: string;
  body: string;
  createdAt: string;
  updatedAt: string;
};
