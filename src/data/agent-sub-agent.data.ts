import type {
  Agent, SubAgent, AgentLead, AgentStudent, AgentCommission,
} from "@/types/agent-sub-agent.types";

export const mockAgents: Agent[] = [
  { id: "AGT001", name: "Global Edu Partners", company: "Global Education Holdings", email: "contact@globaledu.com", phone: "+1 555-1001", commissionRate: 10, assignedRegion: "South Asia", totalLeads: 45, totalStudents: 28, commissionEarned: 4200, status: "Active", createdAt: "2025-11-15" },
  { id: "AGT002", name: "Study Abroad Inc", company: "SAB Global Ltd", email: "info@studyabroad.com", phone: "+1 555-1002", commissionRate: 12, assignedRegion: "Europe", totalLeads: 32, totalStudents: 18, commissionEarned: 3150, status: "Active", createdAt: "2026-01-10" },
  { id: "AGT003", name: "International Students Ltd", company: "ISL Corp", email: "support@intlstudents.com", phone: "+1 555-1003", commissionRate: 8, assignedRegion: "Middle East", totalLeads: 28, totalStudents: 15, commissionEarned: 2400, status: "Active", createdAt: "2026-02-05" },
  { id: "AGT004", name: "EduVisa Consultancy", company: "EduVisa Group", email: "hello@eduvisa.com", phone: "+1 555-1004", commissionRate: 10, assignedRegion: "Africa", totalLeads: 18, totalStudents: 8, commissionEarned: 1200, status: "Active", createdAt: "2026-03-01" },
  { id: "AGT005", name: "Pacific Study Hub", company: "PSH LLC", email: "info@pacificstudy.com", phone: "+1 555-1005", commissionRate: 15, assignedRegion: "East Asia", totalLeads: 22, totalStudents: 12, commissionEarned: 2800, status: "Inactive", createdAt: "2025-09-20" },
  { id: "AGT006", name: "BrightFuture Agency", company: "BrightFuture Inc", email: "contact@brightfuture.com", phone: "+1 555-1006", commissionRate: 9, assignedRegion: "Latin America", totalLeads: 15, totalStudents: 7, commissionEarned: 980, status: "Suspended", createdAt: "2026-04-15" },
];

export const mockSubAgents: SubAgent[] = [
  { id: "SAG001", agentId: "AGT001", agentName: "Global Edu Partners", name: "Ravi Kumar", email: "ravi@globaledu.com", phone: "+91 98765-43210", commissionRate: 5, totalLeads: 18, totalStudents: 10, commissionEarned: 1500, status: "Active", createdAt: "2026-01-15" },
  { id: "SAG002", agentId: "AGT001", agentName: "Global Edu Partners", name: "Anjali Sharma", email: "anjali@globaledu.com", phone: "+91 98765-43211", commissionRate: 4, totalLeads: 12, totalStudents: 7, commissionEarned: 980, status: "Active", createdAt: "2026-02-20" },
  { id: "SAG003", agentId: "AGT002", agentName: "Study Abroad Inc", name: "Mark Peters", email: "mark@studyabroad.com", phone: "+44 7890-123456", commissionRate: 6, totalLeads: 15, totalStudents: 9, commissionEarned: 1620, status: "Active", createdAt: "2026-02-10" },
  { id: "SAG004", agentId: "AGT003", agentName: "International Students Ltd", name: "Fatima Al-Rashid", email: "fatima@intlstudents.com", phone: "+971 50-123-4567", commissionRate: 4, totalLeads: 10, totalStudents: 5, commissionEarned: 600, status: "Active", createdAt: "2026-03-05" },
  { id: "SAG005", agentId: "AGT002", agentName: "Study Abroad Inc", name: "Sophie Laurent", email: "sophie@studyabroad.com", phone: "+33 6-1234-5678", commissionRate: 5, totalLeads: 8, totalStudents: 4, commissionEarned: 520, status: "Inactive", createdAt: "2026-04-01" },
];

export const mockAgentLeads: AgentLead[] = [
  { id: "AL001", agentId: "AGT001", agentName: "Global Edu Partners", leadName: "Aarav Mehta", email: "aarav@email.com", phone: "+91 98765-11111", country: "Canada", course: "MBA", status: "Converted", submittedAt: "2026-06-10" },
  { id: "AL002", agentId: "AGT001", agentName: "Global Edu Partners", leadName: "Neha Gupta", email: "neha@email.com", phone: "+91 98765-22222", country: "Australia", course: "MSc IT", status: "New", submittedAt: "2026-07-01" },
  { id: "AL003", agentId: "AGT001", agentName: "Global Edu Partners", leadName: "Sanjay Patel", email: "sanjay@email.com", phone: "+91 98765-33333", country: "UK", course: "MSc Nursing", status: "Contacted", submittedAt: "2026-06-25" },
  { id: "AL004", agentId: "AGT002", agentName: "Study Abroad Inc", leadName: "Emma Wilson", email: "emma@email.com", phone: "+44 7777-111111", country: "Canada", course: "BBA", status: "Converted", submittedAt: "2026-05-20" },
  { id: "AL005", agentId: "AGT002", agentName: "Study Abroad Inc", leadName: "Lucas Brown", email: "lucas@email.com", phone: "+44 7777-222222", country: "Australia", course: "MBA", status: "New", submittedAt: "2026-07-05" },
  { id: "AL006", agentId: "AGT002", agentName: "Study Abroad Inc", leadName: "Olivia Taylor", email: "olivia@email.com", phone: "+44 7777-333333", country: "UK", course: "MSc CS", status: "Lost", submittedAt: "2026-06-15" },
  { id: "AL007", agentId: "AGT003", agentName: "International Students Ltd", leadName: "Omar Hassan", email: "omar@email.com", phone: "+971 55-333-4444", country: "Canada", course: "Engineering", status: "Converted", submittedAt: "2026-05-10" },
  { id: "AL008", agentId: "AGT003", agentName: "International Students Ltd", leadName: "Layla Mahmoud", email: "layla@email.com", phone: "+971 55-555-6666", country: "UK", course: "MBA", status: "Contacted", submittedAt: "2026-06-30" },
  { id: "AL009", agentId: "AGT004", agentName: "EduVisa Consultancy", leadName: "Chidi Okafor", email: "chidi@email.com", phone: "+234 801-234-5678", country: "Australia", course: "MSc Engineering", status: "New", submittedAt: "2026-07-10" },
  { id: "AL010", agentId: "AGT004", agentName: "EduVisa Consultancy", leadName: "Amina Diallo", email: "amina@email.com", phone: "+221 77-123-4567", country: "Canada", course: "BBA", status: "Converted", submittedAt: "2026-04-15" },
  { id: "AL011", agentId: "AGT005", agentName: "Pacific Study Hub", leadName: "Yuki Tanaka", email: "yuki@email.com", phone: "+81 90-1234-5678", country: "Canada", course: "MBA", status: "Contacted", submittedAt: "2026-06-20" },
  { id: "AL012", agentId: "AGT005", agentName: "Pacific Study Hub", leadName: "Wei Zhang", email: "wei@email.com", phone: "+86 138-1234-5678", country: "Australia", course: "MSc IT", status: "New", submittedAt: "2026-07-12" },
];

export const mockAgentStudents: AgentStudent[] = [
  { id: "AS001", agentId: "AGT001", agentName: "Global Edu Partners", studentName: "Aarav Mehta", email: "aarav@email.com", phone: "+91 98765-11111", course: "MBA", country: "Canada", enrolledAt: "2026-06-20" },
  { id: "AS002", agentId: "AGT001", agentName: "Global Edu Partners", studentName: "Priya Singh", email: "priya@email.com", phone: "+91 98765-44444", course: "MSc IT", country: "Australia", enrolledAt: "2026-05-15" },
  { id: "AS003", agentId: "AGT002", agentName: "Study Abroad Inc", studentName: "Emma Wilson", email: "emma@email.com", phone: "+44 7777-111111", course: "BBA", country: "Canada", enrolledAt: "2026-06-01" },
  { id: "AS004", agentId: "AGT002", agentName: "Study Abroad Inc", studentName: "James Carter", email: "james@email.com", phone: "+44 7777-444444", course: "MBA", country: "Australia", enrolledAt: "2026-05-25" },
  { id: "AS005", agentId: "AGT003", agentName: "International Students Ltd", studentName: "Omar Hassan", email: "omar@email.com", phone: "+971 55-333-4444", course: "Engineering", country: "Canada", enrolledAt: "2026-05-20" },
  { id: "AS006", agentId: "AGT003", agentName: "International Students Ltd", studentName: "Noor Al-Sayed", email: "noor@email.com", phone: "+971 55-777-8888", course: "MSc Nursing", country: "UK", enrolledAt: "2026-06-10" },
  { id: "AS007", agentId: "AGT004", agentName: "EduVisa Consultancy", studentName: "Amina Diallo", email: "amina@email.com", phone: "+221 77-123-4567", course: "BBA", country: "Canada", enrolledAt: "2026-05-01" },
  { id: "AS008", agentId: "AGT005", agentName: "Pacific Study Hub", studentName: "Kenji Nakamura", email: "kenji@email.com", phone: "+81 80-8765-4321", course: "MSc CS", country: "UK", enrolledAt: "2026-04-15" },
];

export const mockAgentCommissions: AgentCommission[] = [
  { id: "AC001", agentId: "AGT001", agentName: "Global Edu Partners", studentName: "Aarav Mehta", invoiceNumber: "INV-2026-001", commissionAmount: 275, status: "Paid", createdAt: "2026-06-15", approvedAt: "2026-06-17", paidAt: "2026-06-20" },
  { id: "AC002", agentId: "AGT001", agentName: "Global Edu Partners", studentName: "Priya Singh", invoiceNumber: "INV-2026-006", commissionAmount: 550, status: "Approved", createdAt: "2026-07-01", approvedAt: "2026-07-03" },
  { id: "AC003", agentId: "AGT002", agentName: "Study Abroad Inc", studentName: "Emma Wilson", invoiceNumber: "INV-2026-005", commissionAmount: 1045, status: "Paid", createdAt: "2026-06-25", approvedAt: "2026-06-27", paidAt: "2026-06-30" },
  { id: "AC004", agentId: "AGT002", agentName: "Study Abroad Inc", studentName: "James Carter", invoiceNumber: "INV-2026-012", commissionAmount: 330, status: "Pending", createdAt: "2026-07-10" },
  { id: "AC005", agentId: "AGT003", agentName: "International Students Ltd", studentName: "Omar Hassan", invoiceNumber: "INV-2026-010", commissionAmount: 275, status: "Paid", createdAt: "2026-06-28", approvedAt: "2026-06-30", paidAt: "2026-07-03" },
  { id: "AC006", agentId: "AGT003", agentName: "International Students Ltd", studentName: "Noor Al-Sayed", invoiceNumber: "INV-2026-018", commissionAmount: 550, status: "Pending", createdAt: "2026-07-12" },
  { id: "AC007", agentId: "AGT004", agentName: "EduVisa Consultancy", studentName: "Amina Diallo", invoiceNumber: "INV-2026-016", commissionAmount: 100, status: "Approved", createdAt: "2026-06-22", approvedAt: "2026-06-24" },
  { id: "AC008", agentId: "AGT005", agentName: "Pacific Study Hub", studentName: "Kenji Nakamura", invoiceNumber: "INV-2026-020", commissionAmount: 150, status: "Rejected", createdAt: "2026-07-30" },
  { id: "AC009", agentId: "AGT001", agentName: "Global Edu Partners", studentName: "Sanjay Patel", invoiceNumber: "INV-2026-014", commissionAmount: 880, status: "Pending", createdAt: "2026-07-20" },
  { id: "AC010", agentId: "AGT002", agentName: "Study Abroad Inc", studentName: "Lucas Brown", invoiceNumber: "INV-2026-017", commissionAmount: 1320, status: "Pending", createdAt: "2026-08-01" },
];

export const mockAgentPerformanceStats = {
  totalAgents: 6,
  activeAgents: 4,
  totalLeads: 160,
  totalStudents: 88,
  totalCommission: 14730,
  avgConversionRate: 55,
};
