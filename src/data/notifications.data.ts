import type { AppNotification, ChannelNotification } from "@/types/notifications.types";

export const mockNotifications: AppNotification[] = [
  { id: "NTF001", type: "email", category: "task", message: "Task assigned: Follow up on IELTS score for Aisha Patel", relatedRecord: "TSK001", relatedRecordType: "Task", timestamp: "2026-07-27T09:00:00", read: false },
  { id: "NTF002", type: "whatsapp", category: "follow-up", message: "Follow-up missed: Document submission reminder for Fatima Al-Hassan", relatedRecord: "FU003", relatedRecordType: "Follow-up", timestamp: "2026-07-27T08:45:00", read: false },
  { id: "NTF003", type: "email", category: "payment", message: "Payment received: $2,500 from Ahmed Hassan for Invoice INV-2026-010", relatedRecord: "INV-2026-010", relatedRecordType: "Invoice", timestamp: "2026-07-27T08:30:00", read: false },
  { id: "NTF004", type: "sms", category: "application", message: "Application status updated: James Wilson - MSc CS application submitted", relatedRecord: "APP-2026-004", relatedRecordType: "Application", timestamp: "2026-07-27T08:15:00", read: true },
  { id: "NTF005", type: "whatsapp", category: "visa", message: "Visa decision received: Chen Wei - Canada Student Visa Approved", relatedRecord: "VIS-2026-006", relatedRecordType: "Visa", timestamp: "2026-07-26T17:30:00", read: true },
  { id: "NTF006", type: "email", category: "system", message: "System backup completed successfully for July 26, 2026", relatedRecord: "SYS-BKP-0726", relatedRecordType: "System", timestamp: "2026-07-26T03:00:00", read: true },
  { id: "NTF007", type: "sms", category: "follow-up", message: "Reminder: Package pricing discussion with Maria Garcia at 15:00 today", relatedRecord: "FU004", relatedRecordType: "Follow-up", timestamp: "2026-07-27T07:00:00", read: false },
  { id: "NTF008", type: "email", category: "marketing", message: "Campaign report: UK Universities Webinar - 45 leads generated", relatedRecord: "CMP-2026-003", relatedRecordType: "Campaign", timestamp: "2026-07-26T18:00:00", read: true },
  { id: "NTF009", type: "whatsapp", category: "task", message: "Task overdue: Verify passport copy for Chen Wei - was due July 26", relatedRecord: "TSK006", relatedRecordType: "Task", timestamp: "2026-07-27T06:00:00", read: false },
  { id: "NTF010", type: "email", category: "application", message: "Offer letter received: Sarah O'Connor - University of Melbourne", relatedRecord: "APP-2026-007", relatedRecordType: "Application", timestamp: "2026-07-26T14:20:00", read: true },
  { id: "NTF011", type: "sms", category: "payment", message: "Payment reminder: Raj Kumar - $1,800 due for Visa Processing Fee", relatedRecord: "INV-2026-012", relatedRecordType: "Invoice", timestamp: "2026-07-26T10:00:00", read: true },
  { id: "NTF012", type: "whatsapp", category: "follow-up", message: "Webinar lead check-in missed: Lisa Thompson - no response", relatedRecord: "FU008", relatedRecordType: "Follow-up", timestamp: "2026-07-26T09:30:00", read: true },
];

export const mockEmailNotifications: ChannelNotification[] = [
  { id: "EM001", recipient: "aisha.patel@email.com", subject: "Task Assignment: IELTS Score Follow-up", preview: "You have been assigned a new task to follow up on IELTS score for student Aisha Patel...", sentDate: "2026-07-27T09:00:00", deliveryStatus: "Delivered", relatedRecord: "TSK001" },
  { id: "EM002", recipient: "ahmed.hassan@email.com", subject: "Payment Confirmation - Invoice INV-2026-010", preview: "Dear Ahmed, we have received your payment of $2,500 for Invoice INV-2026-010...", sentDate: "2026-07-27T08:30:00", deliveryStatus: "Delivered", relatedRecord: "INV-2026-010" },
  { id: "EM003", recipient: "james.wilson@email.com", subject: "Application Submitted - MSc Computer Science", preview: "Your application for MSc Computer Science at University of Edinburgh has been submitted...", sentDate: "2026-07-27T08:15:00", deliveryStatus: "Sent", relatedRecord: "APP-2026-004" },
  { id: "EM004", recipient: "system@studyabroad.com", subject: "System Backup Report - July 26", preview: "Automated system backup completed. Total records: 12,450. Size: 2.3GB...", sentDate: "2026-07-26T03:00:00", deliveryStatus: "Delivered", relatedRecord: "SYS-BKP-0726" },
  { id: "EM005", recipient: "marketing@studyabroad.com", subject: "Campaign Performance: UK Universities Webinar", preview: "Campaign CMP-2026-003 results: 45 leads generated, 12 converted, 33 pending...", sentDate: "2026-07-26T18:00:00", deliveryStatus: "Delivered", relatedRecord: "CMP-2026-003" },
  { id: "EM006", recipient: "sarah.oconnor@email.com", subject: "Offer Letter - University of Melbourne", preview: "Congratulations! You have received an offer letter from University of Melbourne for...", sentDate: "2026-07-26T14:20:00", deliveryStatus: "Failed", relatedRecord: "APP-2026-007" },
  { id: "EM007", recipient: "raj.kumar@email.com", subject: "Payment Reminder - Visa Processing Fee", preview: "This is a reminder that your payment of $1,800 for Invoice INV-2026-012 is due...", sentDate: "2026-07-26T10:00:00", deliveryStatus: "Delivered", relatedRecord: "INV-2026-012" },
  { id: "EM008", recipient: "mike.johnson@studyabroad.com", subject: "Task Overdue: Verify Passport Copy", preview: "The task to verify passport copy for Chen Wei is overdue since July 26...", sentDate: "2026-07-27T06:00:00", deliveryStatus: "Sent", relatedRecord: "TSK006" },
  { id: "EM009", recipient: "chen.wei@email.com", subject: "Visa Approved - Canada Student Visa", preview: "Great news! Your Canada Student Visa application has been approved...", sentDate: "2026-07-26T17:35:00", deliveryStatus: "Failed", relatedRecord: "VIS-2026-006" },
  { id: "EM010", recipient: "david.kim@email.com", subject: "Application Review Update", preview: "Your MSc CS application is currently under review. We will update you within 3 business days...", sentDate: "2026-07-25T11:00:00", deliveryStatus: "Delivered", relatedRecord: "APP-2026-011" },
];

export const mockSMSNotifications: ChannelNotification[] = [
  { id: "SM001", recipient: "+1-555-0101", subject: "Task Assignment", preview: "Hi Aisha, you have a new task: Follow up on IELTS score. Due: Jul 28.", sentDate: "2026-07-27T09:00:00", deliveryStatus: "Delivered", relatedRecord: "TSK001" },
  { id: "SM002", recipient: "+1-555-0102", subject: "Application Status", preview: "Hi James, your MSc CS application has been submitted successfully.", sentDate: "2026-07-27T08:15:00", deliveryStatus: "Sent", relatedRecord: "APP-2026-004" },
  { id: "SM003", recipient: "+1-555-0103", subject: "Payment Reminder", preview: "Hi Raj, payment of $1,800 for Invoice INV-2026-012 is due. Please pay at your earliest.", sentDate: "2026-07-26T10:00:00", deliveryStatus: "Delivered", relatedRecord: "INV-2026-012" },
  { id: "SM004", recipient: "+1-555-0104", subject: "Follow-up Reminder", preview: "Reminder: Package pricing discussion with Maria Garcia at 15:00 today.", sentDate: "2026-07-27T07:00:00", deliveryStatus: "Failed", relatedRecord: "FU004" },
  { id: "SM005", recipient: "+1-555-0105", subject: "Overdue Task", preview: "Task overdue: Verify passport copy for Chen Wei was due Jul 26.", sentDate: "2026-07-27T06:00:00", deliveryStatus: "Sent", relatedRecord: "TSK006" },
  { id: "SM006", recipient: "+1-555-0106", subject: "Visa Update", preview: "Hi Chen, your Canada Student Visa has been approved! Please collect your documents.", sentDate: "2026-07-26T17:35:00", deliveryStatus: "Delivered", relatedRecord: "VIS-2026-006" },
  { id: "SM007", recipient: "+1-555-0107", subject: "Appointment Confirmed", preview: "Hi Fatima, your document submission appointment has been confirmed for Jul 28.", sentDate: "2026-07-25T14:00:00", deliveryStatus: "Failed", relatedRecord: "FU003" },
  { id: "SM008", recipient: "+1-555-0108", subject: "Payment Received", preview: "Dear Ahmed, payment of $2,500 received for Invoice INV-2026-010. Thank you.", sentDate: "2026-07-27T08:35:00", deliveryStatus: "Delivered", relatedRecord: "INV-2026-010" },
];

export const mockWhatsAppNotifications: ChannelNotification[] = [
  { id: "WA001", recipient: "+1-555-0201", subject: "Follow-up Missed", preview: "Follow-up missed: Document submission reminder for Fatima Al-Hassan on Jul 25.", sentDate: "2026-07-27T08:45:00", deliveryStatus: "Delivered", relatedRecord: "FU003" },
  { id: "WA002", recipient: "+1-555-0202", subject: "Visa Approved", preview: "Great news! Chen Wei's Canada Student Visa has been approved.", sentDate: "2026-07-26T17:30:00", deliveryStatus: "Delivered", relatedRecord: "VIS-2026-006" },
  { id: "WA003", recipient: "+1-555-0203", subject: "Task Overdue Alert", preview: "Task overdue: Verify passport copy for Chen Wei was due Jul 26. Priority: Urgent.", sentDate: "2026-07-27T06:00:00", deliveryStatus: "Sent", relatedRecord: "TSK006" },
  { id: "WA004", recipient: "+1-555-0204", subject: "Webinar Lead Check-in", preview: "Hi Lisa, we noticed you attended our UK Universities webinar. Any questions?", sentDate: "2026-07-26T09:30:00", deliveryStatus: "Failed", relatedRecord: "FU008" },
  { id: "WA005", recipient: "+1-555-0205", subject: "Offer Letter Received", preview: "Congratulations Sarah! You have received an offer from University of Melbourne.", sentDate: "2026-07-26T14:25:00", deliveryStatus: "Delivered", relatedRecord: "APP-2026-007" },
  { id: "WA006", recipient: "+1-555-0206", subject: "Payment Confirmation", preview: "Dear Ahmed, we confirm receipt of $2,500 for Invoice INV-2026-010.", sentDate: "2026-07-27T08:30:00", deliveryStatus: "Delivered", relatedRecord: "INV-2026-010" },
  { id: "WA007", recipient: "+1-555-0207", subject: "Scholarship Reminder", preview: "Hi Raj, reminder to submit your scholarship application before the deadline.", sentDate: "2026-07-26T11:00:00", deliveryStatus: "Sent", relatedRecord: "TSK012" },
  { id: "WA008", recipient: "+1-555-0208", subject: "Follow-up Scheduled", preview: "Hi Maria, your package pricing discussion is scheduled for Jul 27 at 15:00.", sentDate: "2026-07-25T16:00:00", deliveryStatus: "Failed", relatedRecord: "FU004" },
];
