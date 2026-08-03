import type { RelatedTo } from "@/types/task-followup.types";

export type BranchTask = {
  id: string;
  title: string;
  description: string;
  relatedTo: RelatedTo;
  relatedName: string;
  assignedTo: string;
  assignedBy: string;
  priority: "High" | "Medium" | "Low";
  status: "Pending" | "In Progress" | "Completed" | "Overdue";
  dueDate: string;
  createdAt: string;
  category: "Follow-up" | "Document" | "Call" | "Meeting" | "Other";
};

export type BranchFollowUp = {
  id: string;
  title: string;
  relatedTo: RelatedTo;
  relatedName: string;
  assignedTo: string;
  date: string;
  time: string;
  notes: string;
  nextAction: string;
  status: "Scheduled" | "Completed" | "Missed" | "Rescheduled";
};

export const DEMO_TODAY = "2026-08-03";

export const branchId = "BR-001";

export const branchStaff = ["Ali Khan", "Sara Malik", "Hassan Ibrahim"];

export const branchTasks: BranchTask[] = [
  { id: "TK-3001", title: "Follow up with Mariam Saeed", description: "Check application status for University of Toronto", relatedTo: "Student", relatedName: "Mariam Saeed", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "High", status: "Pending", dueDate: "2026-08-03", createdAt: "2026-07-28", category: "Follow-up" },
  { id: "TK-3002", title: "Collect documents from Ahmed Al-Rashid", description: "Gather passport copies and transcripts for UK application", relatedTo: "Application", relatedName: "Ahmed Al-Rashid", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "High", status: "In Progress", dueDate: "2026-08-04", createdAt: "2026-07-29", category: "Document" },
  { id: "TK-3003", title: "Call Fatima Hassan regarding IELTS scores", description: "Confirm IELTS results and update student profile", relatedTo: "Student", relatedName: "Fatima Hassan", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Medium", status: "Completed", dueDate: "2026-08-01", createdAt: "2026-07-27", category: "Call" },
  { id: "TK-3004", title: "Schedule meeting with Omar Khalil", description: "Discuss offer letter from University of Melbourne", relatedTo: "Lead", relatedName: "Omar Khalil", assignedTo: "Hassan Ibrahim", assignedBy: "Sara Malik", priority: "Medium", status: "Pending", dueDate: "2026-08-05", createdAt: "2026-07-30", category: "Meeting" },
  { id: "TK-3005", title: "Update visa file for Khalid Mansour", description: "Add financial documents to the visa application file", relatedTo: "Application", relatedName: "Khalid Mansour", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "High", status: "Overdue", dueDate: "2026-07-30", createdAt: "2026-07-25", category: "Document" },
  { id: "TK-3006", title: "Follow up with Nadia Farouk", description: "Check nursing program admission status in Australia", relatedTo: "Lead", relatedName: "Nadia Farouk", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "Low", status: "Pending", dueDate: "2026-08-07", createdAt: "2026-08-01", category: "Follow-up" },
  { id: "TK-3007", title: "Call Tariq Osman about offer letter", description: "University of Auckland offer received, confirm acceptance", relatedTo: "Student", relatedName: "Tariq Osman", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "Medium", status: "In Progress", dueDate: "2026-08-03", createdAt: "2026-07-30", category: "Call" },
  { id: "TK-3008", title: "Send application reminder to Lina Adel", description: "Remind student to submit pending bank statements", relatedTo: "Application", relatedName: "Lina Adel", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Low", status: "Overdue", dueDate: "2026-07-29", createdAt: "2026-07-26", category: "Follow-up" },
  { id: "TK-3009", title: "Review visa application for Rami Saleh", description: "Verify all documents before embassy submission", relatedTo: "Student", relatedName: "Rami Saleh", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "High", status: "Pending", dueDate: "2026-08-06", createdAt: "2026-08-01", category: "Other" },
  { id: "TK-3010", title: "Schedule follow-up with Yasmin Nasser", description: "Post-enrolment check-in and orientation planning", relatedTo: "Lead", relatedName: "Yasmin Nasser", assignedTo: "Sara Malik", assignedBy: "Branch Manager", priority: "Low", status: "Completed", dueDate: "2026-08-02", createdAt: "2026-07-31", category: "Meeting" },
  { id: "TK-3011", title: "Confirm enrolment documents for Amira Youssef", description: "Verify enrolment package before sending to university", relatedTo: "Student", relatedName: "Amira Youssef", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Medium", status: "Pending", dueDate: "2026-08-08", createdAt: "2026-08-02", category: "Document" },
  { id: "TK-3012", title: "Call Zaid Farhan about accommodation", description: "Confirm student accommodation booking for September intake", relatedTo: "Lead", relatedName: "Zaid Farhan", assignedTo: "Sara Malik", assignedBy: "Ali Khan", priority: "Low", status: "Pending", dueDate: "2026-08-09", createdAt: "2026-08-02", category: "Call" },
  { id: "TK-3013", title: "Complete visa checklist for Noor Al-Amin", description: "Finalize medical and financial documents checklist", relatedTo: "Application", relatedName: "Noor Al-Amin", assignedTo: "Hassan Ibrahim", assignedBy: "Branch Manager", priority: "High", status: "In Progress", dueDate: "2026-08-03", createdAt: "2026-07-31", category: "Document" },
  { id: "TK-3014", title: "Follow up with Huda Mahmoud", description: "Student enquired about scholarship options for Canada", relatedTo: "Lead", relatedName: "Huda Mahmoud", assignedTo: "Ali Khan", assignedBy: "Branch Manager", priority: "Medium", status: "Completed", dueDate: "2026-08-03", createdAt: "2026-08-01", category: "Follow-up" },
];

export const branchFollowUps: BranchFollowUp[] = [
  { id: "FU-6001", title: "Mariam Saeed application check", relatedTo: "Student", relatedName: "Mariam Saeed", assignedTo: "Ali Khan", date: "2026-08-03", time: "10:00 AM", notes: "Confirm University of Toronto application status with student", nextAction: "Share university portal update with student", status: "Scheduled" },
  { id: "FU-6002", title: "UK university options discussion", relatedTo: "Lead", relatedName: "Ahmed Al-Rashid", assignedTo: "Sara Malik", date: "2026-08-02", time: "02:00 PM", notes: "Discuss UK university options and tuition fees", nextAction: "Send shortlist of UK universities and fee breakdown", status: "Completed" },
  { id: "FU-6003", title: "Visa document checklist email", relatedTo: "Application", relatedName: "Fatima Hassan", assignedTo: "Ali Khan", date: "2026-08-03", time: "09:00 AM", notes: "Send document checklist for Australian visa", nextAction: "Follow up on missing documents after 2 days", status: "Scheduled" },
  { id: "FU-6004", title: "Offer letter details share", relatedTo: "Student", relatedName: "Omar Khalil", assignedTo: "Hassan Ibrahim", date: "2026-08-04", time: "11:00 AM", notes: "Share offer letter details from University of Melbourne", nextAction: "Confirm acceptance deadline with student", status: "Scheduled" },
  { id: "FU-6005", title: "Visa file update call", relatedTo: "Application", relatedName: "Khalid Mansour", assignedTo: "Ali Khan", date: "2026-08-01", time: "03:00 PM", notes: "Visa application update - all documents verified", nextAction: "Schedule embassy submission appointment", status: "Completed" },
  { id: "FU-6006", title: "Nursing program admission check", relatedTo: "Lead", relatedName: "Nadia Farouk", assignedTo: "Hassan Ibrahim", date: "2026-08-01", time: "10:30 AM", notes: "Check nursing program admission status in Australia", nextAction: "Call student to review admission options", status: "Missed" },
  { id: "FU-6007", title: "Acceptance form email", relatedTo: "Student", relatedName: "Tariq Osman", assignedTo: "Sara Malik", date: "2026-08-05", time: "09:30 AM", notes: "Send acceptance form for University of Auckland", nextAction: "Remind student to return signed form by Friday", status: "Scheduled" },
  { id: "FU-6008", title: "Bank statements reminder", relatedTo: "Application", relatedName: "Lina Adel", assignedTo: "Ali Khan", date: "2026-07-31", time: "04:00 PM", notes: "Original call missed, rescheduled to Aug 3", nextAction: "Follow up on pending bank statements submission", status: "Rescheduled" },
  { id: "FU-6009", title: "Visa documents verification", relatedTo: "Student", relatedName: "Rami Saleh", assignedTo: "Hassan Ibrahim", date: "2026-08-06", time: "11:00 AM", notes: "Verify all visa documents before embassy submission", nextAction: "Compile checklist and send for review", status: "Scheduled" },
  { id: "FU-6010", title: "Enrolment check-in", relatedTo: "Lead", relatedName: "Yasmin Nasser", assignedTo: "Sara Malik", date: "2026-08-02", time: "05:00 PM", notes: "Post-enrolment check-in and orientation planning", nextAction: "Share orientation schedule with student", status: "Completed" },
  { id: "FU-6011", title: "Scholarship options follow-up", relatedTo: "Lead", relatedName: "Huda Mahmoud", assignedTo: "Ali Khan", date: "2026-08-03", time: "02:00 PM", notes: "Discuss scholarship options for Canadian universities", nextAction: "Prepare scholarship eligibility summary", status: "Scheduled" },
  { id: "FU-6012", title: "Accommodation booking confirmation", relatedTo: "Student", relatedName: "Zaid Farhan", assignedTo: "Sara Malik", date: "2026-08-07", time: "10:00 AM", notes: "Confirm student accommodation booking for September", nextAction: "Follow up with accommodation provider", status: "Scheduled" },
];
