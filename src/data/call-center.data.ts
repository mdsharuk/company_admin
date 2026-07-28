import type {
  CallQueueItem,
  CallLog,
  CallbackItem,
  CallOutcome,
  AgentPerformance,
} from "@/types/call-center.types";

export const mockCallQueue: CallQueueItem[] = [
  { id: "CQ001", leadName: "Aisha Patel", phone: "+1 555-0101", priority: "High", lastCallStatus: "No Answer", assignedAgent: "Sarah Khan", waitTime: "5 min" },
  { id: "CQ002", leadName: "James Wilson", phone: "+1 555-0102", priority: "Medium", lastCallStatus: "Callback Requested", assignedAgent: "Mike Johnson", waitTime: "8 min" },
  { id: "CQ003", leadName: "Fatima Al-Hassan", phone: "+1 555-0103", priority: "High", lastCallStatus: "New Lead", assignedAgent: "Sarah Khan", waitTime: "2 min" },
  { id: "CQ004", leadName: "David Chen", phone: "+1 555-0104", priority: "Low", lastCallStatus: "Interested", assignedAgent: "Emily Brown", waitTime: "12 min" },
  { id: "CQ005", leadName: "Priya Sharma", phone: "+1 555-0105", priority: "Medium", lastCallStatus: "Follow-up Needed", assignedAgent: "Mike Johnson", waitTime: "6 min" },
  { id: "CQ006", leadName: "Omar Farouk", phone: "+1 555-0106", priority: "High", lastCallStatus: "New Lead", assignedAgent: "Sarah Khan", waitTime: "1 min" },
  { id: "CQ007", leadName: "Lisa Martinez", phone: "+1 555-0107", priority: "Low", lastCallStatus: "Not Interested", assignedAgent: "Emily Brown", waitTime: "15 min" },
  { id: "CQ008", leadName: "Ahmed Khan", phone: "+1 555-0108", priority: "Medium", lastCallStatus: "Callback Requested", assignedAgent: "Mike Johnson", waitTime: "4 min" },
];

export const mockCallLogs: CallLog[] = [
  { id: "CL001", leadName: "Aisha Patel", agent: "Sarah Khan", callType: "Outbound", duration: "4:32", outcome: "Interested", dateTime: "2026-07-27 09:15", notes: "Discussed program details" },
  { id: "CL002", leadName: "James Wilson", agent: "Mike Johnson", callType: "Inbound", duration: "2:10", outcome: "Callback", dateTime: "2026-07-27 09:30", notes: "Requested callback tomorrow" },
  { id: "CL003", leadName: "Fatima Al-Hassan", agent: "Sarah Khan", callType: "Outbound", duration: "0:45", outcome: "No Answer", dateTime: "2026-07-27 09:45" },
  { id: "CL004", leadName: "David Chen", agent: "Emily Brown", callType: "Inbound", duration: "6:20", outcome: "Interested", dateTime: "2026-07-27 10:00", notes: "Asked about scholarship options" },
  { id: "CL005", leadName: "Priya Sharma", agent: "Mike Johnson", callType: "Outbound", duration: "3:15", outcome: "Not Interested", dateTime: "2026-07-27 10:15" },
  { id: "CL006", leadName: "Omar Farouk", agent: "Sarah Khan", callType: "Outbound", duration: "1:30", outcome: "Wrong Number", dateTime: "2026-07-27 10:30" },
  { id: "CL007", leadName: "Lisa Martinez", agent: "Emily Brown", callType: "Inbound", duration: "5:45", outcome: "Interested", dateTime: "2026-07-27 10:45", notes: "Very interested in MBA program" },
  { id: "CL008", leadName: "Ahmed Khan", agent: "Mike Johnson", callType: "Outbound", duration: "2:50", outcome: "Callback", dateTime: "2026-07-27 11:00", notes: "Will call back in 2 hours" },
  { id: "CL009", leadName: "Aisha Patel", agent: "Sarah Khan", callType: "Inbound", duration: "7:10", outcome: "Interested", dateTime: "2026-07-26 14:20", notes: "Ready to proceed with application" },
  { id: "CL010", leadName: "James Wilson", agent: "Mike Johnson", callType: "Outbound", duration: "1:55", outcome: "No Answer", dateTime: "2026-07-26 15:30" },
];

export const mockCallbackList: CallbackItem[] = [
  { id: "CB001", leadName: "James Wilson", phone: "+1 555-0102", requestedTime: "2026-07-27 14:00", assignedAgent: "Mike Johnson", reason: "Discuss admission requirements", status: "Pending" },
  { id: "CB002", leadName: "Ahmed Khan", phone: "+1 555-0108", requestedTime: "2026-07-27 15:30", assignedAgent: "Mike Johnson", reason: "Follow-up on course details", status: "Pending" },
  { id: "CB003", leadName: "Priya Sharma", phone: "+1 555-0105", requestedTime: "2026-07-27 11:00", assignedAgent: "Emily Brown", reason: "Scholarship inquiry", status: "Completed" },
  { id: "CB004", leadName: "Fatima Al-Hassan", phone: "+1 555-0103", requestedTime: "2026-07-27 16:00", assignedAgent: "Sarah Khan", reason: "Visa process questions", status: "Pending" },
  { id: "CB005", leadName: "David Chen", phone: "+1 555-0104", requestedTime: "2026-07-26 10:00", assignedAgent: "Emily Brown", reason: "Package pricing discussion", status: "Missed" },
];

export const mockCallOutcomes: CallOutcome[] = [
  { id: "CO001", name: "Interested", description: "Lead showed interest in services/packages", isActive: true, color: "#10B981" },
  { id: "CO002", name: "Not Interested", description: "Lead is not interested at this time", isActive: true, color: "#EF4444" },
  { id: "CO003", name: "No Answer", description: "Call was not answered", isActive: true, color: "#F59E0B" },
  { id: "CO004", name: "Callback", description: "Lead requested a callback", isActive: true, color: "#3B82F6" },
  { id: "CO005", name: "Wrong Number", description: "Dialed wrong number or wrong contact", isActive: true, color: "#8B5CF6" },
  { id: "CO006", name: "Voicemail", description: "Left a voicemail message", isActive: true, color: "#6B7280" },
  { id: "CO007", name: "Busy", description: "Line was busy", isActive: true, color: "#F97316" },
];

export const mockAgentPerformance: AgentPerformance[] = [
  { id: "AP001", agentName: "Sarah Khan", totalCalls: 45, connected: 38, missed: 7, avgDuration: "4:20", conversionRate: 32 },
  { id: "AP002", agentName: "Mike Johnson", totalCalls: 38, connected: 30, missed: 8, avgDuration: "3:45", conversionRate: 25 },
  { id: "AP003", agentName: "Emily Brown", totalCalls: 42, connected: 36, missed: 6, avgDuration: "5:10", conversionRate: 35 },
  { id: "AP004", agentName: "Alex Turner", totalCalls: 30, connected: 24, missed: 6, avgDuration: "3:00", conversionRate: 20 },
];
