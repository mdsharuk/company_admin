export interface CounsellingLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  stage: "New" | "Contacted" | "Assessment" | "Shortlisting" | "Application" | "Converted" | "Lost";
  lastContact: string;
  nextFollowUp: string;
  assignedCounsellor: string;
  source: string;
  priority: "High" | "Medium" | "Low";
}

export interface StudentConversion {
  leadId: string;
  leadName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
  highestEducation: string;
  institution: string;
  gpa: string;
  graduationYear: string;
  englishTestType: string;
  englishScore: string;
  preferredCountry: string;
  preferredProgram: string;
  notes: string;
}

export interface CounsellingNote {
  id: string;
  studentName: string;
  studentId: string;
  counsellor: string;
  date: string;
  content: string;
  type: "General" | "Follow-up" | "Academic" | "Visa" | "Important";
}

export interface FollowUp {
  id: string;
  leadOrStudent: string;
  type: "Call" | "Meeting" | "Email" | "WhatsApp";
  date: string;
  time: string;
  status: "Pending" | "Completed" | "Missed" | "Cancelled";
  counsellor: string;
  notes: string;
}

export interface EligibilityAssessment {
  id: string;
  studentName: string;
  highestEducation: string;
  gpa: string;
  englishTestType: string;
  englishScore: string;
  targetCountry: string;
  targetProgram: string;
  minGpaRequired: string;
  minEnglishRequired: string;
  isEligible: boolean;
  remarks: string;
}

export interface ShortlistItem {
  id: string;
  studentName: string;
  type: "Country" | "University" | "Course";
  name: string;
  ranking?: string;
  location?: string;
  duration?: string;
  tuitionFee?: string;
  notes: string;
}

export interface CounsellorPerformanceStat {
  id: string;
  counsellorName: string;
  totalLeads: number;
  converted: number;
  conversionRate: number;
  followUpsCompleted: number;
  followUpsPending: number;
  avgResponseTime: string;
  rating: number;
}
