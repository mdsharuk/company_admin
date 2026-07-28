import type {
  Campaign, MarketingLead, LeadSource, MessageTemplate,
} from "@/types/marketing.types";

export const mockCampaigns: Campaign[] = [
  { id: "CMP001", name: "Fall 2026 Enrollment Drive", channel: "Email", status: "Active", budget: 2000, spent: 1200, leadsGenerated: 85, conversions: 22, startDate: "2026-06-01", endDate: "2026-08-31", target: "South Asia", createdAt: "2026-05-20" },
  { id: "CMP002", name: "Summer IELTS Promo", channel: "Google Ads", status: "Active", budget: 3000, spent: 1800, leadsGenerated: 120, conversions: 35, startDate: "2026-06-15", endDate: "2026-09-15", target: "Global", createdAt: "2026-06-01" },
  { id: "CMP003", name: "Canada Package Push", channel: "Facebook Ads", status: "Completed", budget: 1500, spent: 1500, leadsGenerated: 65, conversions: 18, startDate: "2026-04-01", endDate: "2026-06-30", target: "India", createdAt: "2026-03-15" },
  { id: "CMP004", name: "WhatsApp Follow-up Series", channel: "WhatsApp", status: "Active", budget: 500, spent: 200, leadsGenerated: 40, conversions: 12, startDate: "2026-07-01", endDate: "2026-10-01", target: "Middle East", createdAt: "2026-06-20" },
  { id: "CMP005", name: "UK Universities Webinar", channel: "Social Media", status: "Paused", budget: 800, spent: 400, leadsGenerated: 30, conversions: 5, startDate: "2026-05-01", endDate: "2026-07-31", target: "Europe", createdAt: "2026-04-15" },
  { id: "CMP006", name: "SMS Reminder Blast", channel: "SMS", status: "Draft", budget: 300, spent: 0, leadsGenerated: 0, conversions: 0, startDate: "2026-08-01", endDate: "2026-08-15", target: "All Leads", createdAt: "2026-07-20" },
  { id: "CMP007", name: "Africa Scholarship Outreach", channel: "Email", status: "Active", budget: 1200, spent: 600, leadsGenerated: 55, conversions: 15, startDate: "2026-06-10", endDate: "2026-09-10", target: "Africa", createdAt: "2026-06-05" },
  { id: "CMP008", name: "Agent Referral Program", channel: "WhatsApp", status: "Completed", budget: 700, spent: 700, leadsGenerated: 45, conversions: 20, startDate: "2026-03-01", endDate: "2026-05-31", target: "Agents", createdAt: "2026-02-15" },
];

export const mockLeadSources: LeadSource[] = [
  { id: "LS001", name: "Website Form", type: "Organic", totalLeads: 320, conversionRate: 18.5, status: "Active" },
  { id: "LS002", name: "Google Ads", type: "Paid", totalLeads: 210, conversionRate: 12.3, status: "Active" },
  { id: "LS003", name: "Facebook Ads", type: "Paid", totalLeads: 180, conversionRate: 10.8, status: "Active" },
  { id: "LS004", name: "Agent Referral", type: "Referral", totalLeads: 150, conversionRate: 28.5, status: "Active" },
  { id: "LS005", name: "Webinar Signups", type: "Event", totalLeads: 95, conversionRate: 15.2, status: "Active" },
  { id: "LS006", name: "Landing Page", type: "Organic", totalLeads: 140, conversionRate: 14.0, status: "Active" },
  { id: "LS007", name: "Cold Calling", type: "Outbound", totalLeads: 75, conversionRate: 8.2, status: "Inactive" },
  { id: "LS008", name: "Walk-in Inquiry", type: "Direct", totalLeads: 60, conversionRate: 35.0, status: "Active" },
];

export const mockLandingPageLeads: MarketingLead[] = [
  { id: "LPL001", leadName: "Aisha Patel", email: "aisha@email.com", phone: "+91 98765-10001", source: "Landing Page", campaignName: "Fall 2026 Enrollment Drive", status: "Converted", capturedAt: "2026-06-15" },
  { id: "LPL002", leadName: "James Wilson", email: "james@email.com", phone: "+44 7777-20001", source: "Landing Page", campaignName: "Summer IELTS Promo", status: "New", capturedAt: "2026-07-01" },
  { id: "LPL003", leadName: "Fatima Al-Hassan", email: "fatima@email.com", phone: "+971 55-300-0001", source: "Landing Page", campaignName: "Fall 2026 Enrollment Drive", status: "Contacted", capturedAt: "2026-06-20" },
  { id: "LPL004", leadName: "Raj Kumar", email: "raj@email.com", phone: "+91 98765-40001", source: "Landing Page", campaignName: "Canada Package Push", status: "Lost", capturedAt: "2026-05-10" },
  { id: "LPL005", leadName: "Maria Garcia", email: "maria@email.com", phone: "+34 612-345-678", source: "Landing Page", campaignName: "Summer IELTS Promo", status: "Converted", capturedAt: "2026-06-25" },
  { id: "LPL006", leadName: "Chen Wei", email: "chen@email.com", phone: "+86 138-1234-5678", source: "Landing Page", status: "New", capturedAt: "2026-07-10" },
  { id: "LPL007", leadName: "Omar Farooq", email: "omar@email.com", phone: "+971 55-500-0001", source: "Landing Page", campaignName: "WhatsApp Follow-up Series", status: "Contacted", capturedAt: "2026-07-05" },
  { id: "LPL008", leadName: "Priya Sharma", email: "priya@email.com", phone: "+91 98765-60001", source: "Landing Page", campaignName: "Fall 2026 Enrollment Drive", status: "Converted", capturedAt: "2026-06-30" },
];

export const mockEventLeads: MarketingLead[] = [
  { id: "EVT001", leadName: "David Kim", email: "david@email.com", phone: "+82 10-1234-5678", source: "Webinar", campaignName: "UK Universities Webinar", status: "Converted", capturedAt: "2026-05-15" },
  { id: "EVT002", leadName: "Lisa Thompson", email: "lisa@email.com", phone: "+1 555-70001", source: "Webinar", campaignName: "UK Universities Webinar", status: "New", capturedAt: "2026-05-20" },
  { id: "EVT003", leadName: "Ahmed Hassan", email: "ahmed@email.com", phone: "+20 100-123-4567", source: "Education Fair", status: "Contacted", capturedAt: "2026-04-10" },
  { id: "EVT004", leadName: "Sarah O'Connor", email: "sarah@email.com", phone: "+353 87-123-4567", source: "Webinar", campaignName: "UK Universities Webinar", status: "Converted", capturedAt: "2026-05-18" },
  { id: "EVT005", leadName: "Omar Farooq", email: "omar@email.com", phone: "+971 55-500-0001", source: "Education Fair", status: "Lost", capturedAt: "2026-04-12" },
  { id: "EVT006", leadName: "Yuki Tanaka", email: "yuki@email.com", phone: "+81 90-1234-5678", source: "Workshop", status: "New", capturedAt: "2026-06-01" },
];

export const mockMessageTemplates: MessageTemplate[] = [
  { id: "TPL001", name: "Enrollment Reminder", type: "Email", subject: "Complete Your Enrollment", body: "<p>Dear {{name}},</p><p>This is a reminder to complete your enrollment for the upcoming intake.</p><p>Best regards,<br>Study Abroad Team</p>", createdAt: "2026-06-01", updatedAt: "2026-06-15" },
  { id: "TPL002", name: "Payment Due Alert", type: "SMS", body: "Hi {{name}}, your payment of {{amount}} is due on {{date}}. Please complete it to avoid delays. -Study Abroad", createdAt: "2026-06-10", updatedAt: "2026-06-10" },
  { id: "TPL003", name: "Welcome Message", type: "WhatsApp", body: "Welcome to Study Abroad, {{name}}! 🎉 We're excited to help you achieve your study abroad dreams. Reply HELP for assistance.", createdAt: "2026-05-20", updatedAt: "2026-07-01" },
  { id: "TPL004", name: "Offer Letter Update", type: "Email", subject: "Your Offer Letter is Ready", body: "<p>Dear {{name}},</p><p>Great news! Your offer letter from {{university}} is ready. Please find the attached document.</p><p>Congratulations!</p>", createdAt: "2026-07-01", updatedAt: "2026-07-01" },
  { id: "TPL005", name: "Follow-up Reminder", type: "WhatsApp", body: "Hi {{name}}, just following up on our last conversation about {{course}}. Do you have any questions? 😊", createdAt: "2026-07-10", updatedAt: "2026-07-10" },
  { id: "TPL006", name: "SMS Verification", type: "SMS", body: "Your verification code is {{code}}. Valid for 10 minutes. Do not share this code.", createdAt: "2026-06-01", updatedAt: "2026-06-01" },
];
