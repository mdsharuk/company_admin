import type {
  CounsellingLead,
  CounsellingNote,
  FollowUp,
  EligibilityAssessment,
  ShortlistItem,
  CounsellorPerformanceStat,
} from "@/types/counselling.types";

export const mockCounsellingLeads: CounsellingLead[] = [
  { id: "CL001", name: "Aisha Patel", email: "aisha@email.com", phone: "+1 555-0101", stage: "Assessment", lastContact: "2026-07-26", nextFollowUp: "2026-07-28", assignedCounsellor: "Sarah Khan", source: "Website", priority: "High" },
  { id: "CL002", name: "James Wilson", email: "james@email.com", phone: "+1 555-0102", stage: "Shortlisting", lastContact: "2026-07-25", nextFollowUp: "2026-07-27", assignedCounsellor: "Mike Johnson", source: "Facebook", priority: "Medium" },
  { id: "CL003", name: "Fatima Al-Hassan", email: "fatima@email.com", phone: "+1 555-0103", stage: "New", lastContact: "2026-07-27", nextFollowUp: "2026-07-29", assignedCounsellor: "Sarah Khan", source: "Google Ads", priority: "High" },
  { id: "CL004", name: "David Chen", email: "david@email.com", phone: "+1 555-0104", stage: "Contacted", lastContact: "2026-07-24", nextFollowUp: "2026-07-27", assignedCounsellor: "Emily Brown", source: "Referral", priority: "Low" },
  { id: "CL005", name: "Priya Sharma", email: "priya@email.com", phone: "+1 555-0105", stage: "Application", lastContact: "2026-07-23", nextFollowUp: "2026-07-28", assignedCounsellor: "Mike Johnson", source: "Walk-in", priority: "Medium" },
  { id: "CL006", name: "Omar Farouk", email: "omar@email.com", phone: "+1 555-0106", stage: "Converted", lastContact: "2026-07-20", nextFollowUp: "-", assignedCounsellor: "Sarah Khan", source: "Website", priority: "Low" },
  { id: "CL007", name: "Lisa Martinez", email: "lisa@email.com", phone: "+1 555-0107", stage: "New", lastContact: "2026-07-27", nextFollowUp: "2026-07-30", assignedCounsellor: "Emily Brown", source: "Instagram", priority: "Medium" },
  { id: "CL008", name: "Ahmed Khan", email: "ahmed@email.com", phone: "+1 555-0108", stage: "Lost", lastContact: "2026-07-18", nextFollowUp: "-", assignedCounsellor: "Mike Johnson", source: "Facebook", priority: "Low" },
];

export const mockCounsellingNotes: CounsellingNote[] = [
  { id: "CN001", studentName: "Aisha Patel", studentId: "STU001", counsellor: "Sarah Khan", date: "2026-07-27 10:30", content: "Discussed MBA program options at University of Toronto. Student is very interested in the 2-year program. Need to verify IELTS score.", type: "Academic" },
  { id: "CN002", studentName: "Aisha Patel", studentId: "STU001", counsellor: "Sarah Khan", date: "2026-07-26 14:15", content: "Initial consultation completed. Student has 3.5 GPA in B.Com. Prefers Canada or UK. Budget is $30K-40K per year.", type: "General" },
  { id: "CN003", studentName: "James Wilson", studentId: "STU002", counsellor: "Mike Johnson", date: "2026-07-25 09:00", content: "Sent shortlist of 5 universities in Australia. Student will review and confirm top 3 choices by end of week.", type: "Follow-up" },
  { id: "CN004", studentName: "Priya Sharma", studentId: "STU003", counsellor: "Mike Johnson", date: "2026-07-23 11:45", content: "Application submitted to University of Melbourne for MSc Computer Science. Waiting for offer letter. Expected timeline: 4-6 weeks.", type: "Important" },
  { id: "CN005", studentName: "David Chen", studentId: "STU004", counsellor: "Emily Brown", date: "2026-07-24 16:00", content: "Student asked about scholarship opportunities. Compiled list of merit-based scholarships at target universities.", type: "Academic" },
  { id: "CN006", studentName: "Fatima Al-Hassan", studentId: "STU005", counsellor: "Sarah Khan", date: "2026-07-27 08:30", content: "New lead from Google Ads. Interested in nursing programs in UK. Scheduled first consultation for tomorrow.", type: "General" },
];

export const mockFollowUps: FollowUp[] = [
  { id: "FU001", leadOrStudent: "Aisha Patel", type: "Call", date: "2026-07-28", time: "10:00", status: "Pending", counsellor: "Sarah Khan", notes: "Follow up on IELTS score submission" },
  { id: "FU002", leadOrStudent: "James Wilson", type: "Meeting", date: "2026-07-27", time: "14:00", status: "Pending", counsellor: "Mike Johnson", notes: "University shortlist review meeting" },
  { id: "FU003", leadOrStudent: "David Chen", type: "Call", date: "2026-07-27", time: "11:30", status: "Completed", counsellor: "Emily Brown", notes: "Scholarship list discussion" },
  { id: "FU004", leadOrStudent: "Priya Sharma", type: "Email", date: "2026-07-23", time: "09:00", status: "Completed", counsellor: "Mike Johnson", notes: "Application confirmation email" },
  { id: "FU005", leadOrStudent: "Fatima Al-Hassan", type: "WhatsApp", date: "2026-07-29", time: "15:00", status: "Pending", counsellor: "Sarah Khan", notes: "Send program brochure" },
  { id: "FU006", leadOrStudent: "Lisa Martinez", type: "Call", date: "2026-07-26", time: "10:00", status: "Missed", counsellor: "Emily Brown", notes: "Attempted initial contact" },
  { id: "FU007", leadOrStudent: "Ahmed Khan", type: "Meeting", date: "2026-07-18", time: "14:00", status: "Cancelled", counsellor: "Mike Johnson", notes: "Student decided not to proceed" },
];

export const mockEligibilityAssessments: EligibilityAssessment[] = [
  { id: "EA001", studentName: "Aisha Patel", highestEducation: "Bachelor's in Commerce", gpa: "3.5", englishTestType: "IELTS", englishScore: "7.0", targetCountry: "Canada", targetProgram: "MBA", minGpaRequired: "3.0", minEnglishRequired: "6.5", isEligible: true, remarks: "Meets all requirements" },
  { id: "EA002", studentName: "James Wilson", highestEducation: "Bachelor's in IT", gpa: "3.2", englishTestType: "TOEFL", englishScore: "85", targetCountry: "Australia", targetProgram: "MSc IT", minGpaRequired: "3.0", minEnglishRequired: "79", isEligible: true, remarks: "Eligible for most universities" },
  { id: "EA003", studentName: "Fatima Al-Hassan", highestEducation: "Bachelor's in Nursing", gpa: "3.8", englishTestType: "IELTS", englishScore: "6.0", targetCountry: "UK", targetProgram: "MSc Nursing", minGpaRequired: "3.0", minEnglishRequired: "7.0", isEligible: false, remarks: "IELTS score below requirement. Need 7.0 minimum." },
  { id: "EA004", studentName: "David Chen", highestEducation: "Bachelor's in Engineering", gpa: "3.6", englishTestType: "IELTS", englishScore: "7.5", targetCountry: "Canada", targetProgram: "MEng", minGpaRequired: "3.0", minEnglishRequired: "6.5", isEligible: true, remarks: "Strong profile" },
  { id: "EA005", studentName: "Priya Sharma", highestEducation: "Bachelor's in CS", gpa: "3.9", englishTestType: "PTE", englishScore: "72", targetCountry: "Australia", targetProgram: "MSc CS", minGpaRequired: "3.5", minEnglishRequired: "65", isEligible: true, remarks: "Excellent profile" },
];

export const mockShortlistItems: ShortlistItem[] = [
  { id: "SH001", studentName: "Aisha Patel", type: "Country", name: "Canada", notes: "Preferred for PR opportunities" },
  { id: "SH002", studentName: "Aisha Patel", type: "University", name: "University of Toronto", ranking: "Top 20", location: "Toronto, Ontario", notes: "Strong MBA program" },
  { id: "SH003", studentName: "Aisha Patel", type: "Course", name: "MBA", duration: "2 years", tuitionFee: "$45,000/year", notes: "With co-op option" },
  { id: "SH004", studentName: "James Wilson", type: "Country", name: "Australia", notes: "Post-study work visa available" },
  { id: "SH005", studentName: "James Wilson", type: "University", name: "University of Melbourne", ranking: "Top 30", location: "Melbourne, Victoria", notes: "Good IT faculty" },
  { id: "SH006", studentName: "James Wilson", type: "Course", name: "MSc Information Technology", duration: "2 years", tuitionFee: "AUD 42,000/year", notes: "Industry placement included" },
  { id: "SH007", studentName: "Priya Sharma", type: "Country", name: "Australia", notes: "Strong tech industry" },
  { id: "SH008", studentName: "Priya Sharma", type: "University", name: "University of Melbourne", ranking: "Top 30", location: "Melbourne, Victoria", notes: "Top CS department" },
  { id: "SH009", studentName: "Priya Sharma", type: "Course", name: "MSc Computer Science", duration: "2 years", tuitionFee: "AUD 44,000/year", notes: "AI/ML specialization available" },
];

export const mockCounsellorPerformance: CounsellorPerformanceStat[] = [
  { id: "CP001", counsellorName: "Sarah Khan", totalLeads: 45, converted: 18, conversionRate: 40, followUpsCompleted: 82, followUpsPending: 12, avgResponseTime: "1.5 hrs", rating: 4.8 },
  { id: "CP002", counsellorName: "Mike Johnson", totalLeads: 38, converted: 12, conversionRate: 32, followUpsCompleted: 65, followUpsPending: 18, avgResponseTime: "2.0 hrs", rating: 4.5 },
  { id: "CP003", counsellorName: "Emily Brown", totalLeads: 42, converted: 15, conversionRate: 36, followUpsCompleted: 74, followUpsPending: 10, avgResponseTime: "1.2 hrs", rating: 4.7 },
];
