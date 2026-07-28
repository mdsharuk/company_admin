export interface CallQueueItem {
  id: string;
  leadName: string;
  phone: string;
  priority: "High" | "Medium" | "Low";
  lastCallStatus: string;
  assignedAgent: string;
  waitTime: string;
}

export interface CallLog {
  id: string;
  leadName: string;
  agent: string;
  callType: "Inbound" | "Outbound";
  duration: string;
  outcome: string;
  dateTime: string;
  notes?: string;
}

export interface CallbackItem {
  id: string;
  leadName: string;
  phone: string;
  requestedTime: string;
  assignedAgent: string;
  reason: string;
  status: "Pending" | "Completed" | "Missed";
}

export interface CallOutcome {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  color: string;
}

export interface AgentPerformance {
  id: string;
  agentName: string;
  totalCalls: number;
  connected: number;
  missed: number;
  avgDuration: string;
  conversionRate: number;
}
