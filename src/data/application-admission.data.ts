import type { Application, OfferLetter, AdmissionStatusEvent, AdmissionChecklistItem } from "@/types/application-admission.types";

export const mockApplications: Application[] = [
  { id: "APP001", studentId: "STU001", studentName: "Aisha Patel", university: "University of Toronto", course: "MBA", intake: "Fall 2026", status: "Submitted", submittedDate: "2026-05-15", documents: [
    { id: "DOC001", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-05-10", status: "Verified" },
    { id: "DOC002", name: "SOP.pdf", type: "Statement of Purpose", uploadDate: "2026-05-12", status: "Verified" },
    { id: "DOC003", name: "LOR.pdf", type: "Letter of Recommendation", uploadDate: "2026-05-14", status: "Pending" },
  ]},
  { id: "APP002", studentId: "STU001", studentName: "Aisha Patel", university: "UBC Sauder", course: "MBA", intake: "Fall 2026", status: "Draft", submittedDate: "", documents: [
    { id: "DOC004", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-05-10", status: "Verified" },
  ]},
  { id: "APP003", studentId: "STU002", studentName: "James Wilson", university: "University of Melbourne", course: "MSc IT", intake: "Spring 2027", status: "Offer Received", submittedDate: "2026-04-20", documents: [
    { id: "DOC005", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-04-15", status: "Verified" },
    { id: "DOC006", name: "SOP.pdf", type: "Statement of Purpose", uploadDate: "2026-04-18", status: "Verified" },
    { id: "DOC007", name: "IELTS.pdf", type: "English Score", uploadDate: "2026-04-18", status: "Verified" },
    { id: "DOC008", name: "Passport.pdf", type: "Identity", uploadDate: "2026-04-19", status: "Verified" },
  ]},
  { id: "APP004", studentId: "STU003", studentName: "Fatima Al-Hassan", university: "University of Edinburgh", course: "MSc Nursing", intake: "Fall 2026", status: "Rejected", submittedDate: "2026-03-10", documents: [
    { id: "DOC009", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-03-05", status: "Verified" },
    { id: "DOC010", name: "SOP.pdf", type: "Statement of Purpose", uploadDate: "2026-03-08", status: "Verified" },
  ]},
  { id: "APP005", studentId: "STU004", studentName: "David Chen", university: "University of British Columbia", course: "MEng", intake: "Fall 2026", status: "Under Review", submittedDate: "2026-06-01", documents: [
    { id: "DOC011", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-05-28", status: "Verified" },
    { id: "DOC012", name: "SOP.pdf", type: "Statement of Purpose", uploadDate: "2026-05-30", status: "Pending" },
  ]},
  { id: "APP006", studentId: "STU005", studentName: "Priya Sharma", university: "University of Sydney", course: "MSc Computer Science", intake: "Spring 2027", status: "Submitted", submittedDate: "2026-06-10", documents: [
    { id: "DOC013", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-06-05", status: "Verified" },
    { id: "DOC014", name: "SOP.pdf", type: "Statement of Purpose", uploadDate: "2026-06-08", status: "Verified" },
    { id: "DOC015", name: "LOR.pdf", type: "Letter of Recommendation", uploadDate: "2026-06-09", status: "Verified" },
  ]},
  { id: "APP007", studentId: "STU006", studentName: "Omar Farouk", university: "University of Auckland", course: "MBA", intake: "Fall 2026", status: "Accepted", submittedDate: "2026-04-01", documents: [
    { id: "DOC016", name: "Transcript.pdf", type: "Academic", uploadDate: "2026-03-28", status: "Verified" },
    { id: "DOC017", name: "SOP.pdf", type: "Statement of Purpose", uploadDate: "2026-03-30", status: "Verified" },
    { id: "DOC018", name: "IELTS.pdf", type: "English Score", uploadDate: "2026-03-30", status: "Verified" },
    { id: "DOC019", name: "Passport.pdf", type: "Identity", uploadDate: "2026-03-31", status: "Verified" },
    { id: "DOC020", name: "Financial.pdf", type: "Financial", uploadDate: "2026-03-31", status: "Verified" },
  ]},
];

export const mockOfferLetters: OfferLetter[] = [
  { id: "OL001", applicationId: "APP003", studentName: "James Wilson", university: "University of Melbourne", course: "MSc IT", type: "Conditional", issueDate: "2026-05-20", deadline: "2026-06-30", conditions: ["Final transcript with GPA 3.0+", "IELTS overall 7.0"], documentName: "Conditional_Offer_James_Wilson.pdf", status: "Pending" },
  { id: "OL002", applicationId: "APP007", studentName: "Omar Farouk", university: "University of Auckland", course: "MBA", type: "Unconditional", issueDate: "2026-04-15", deadline: "2026-05-15", documentName: "Unconditional_Offer_Omar_Farouk.pdf", status: "Accepted" },
];

export const mockAdmissionStatusEvents: AdmissionStatusEvent[] = [
  { id: "AE001", applicationId: "APP001", date: "2026-05-15", status: "Submitted", description: "Application submitted to University of Toronto", color: "#3B82F6" },
  { id: "AE002", applicationId: "APP001", date: "2026-05-20", status: "Under Review", description: "Application is being reviewed by admissions team", color: "#F59E0B" },
  { id: "AE003", applicationId: "APP003", date: "2026-04-20", status: "Submitted", description: "Application submitted to University of Melbourne", color: "#3B82F6" },
  { id: "AE004", applicationId: "APP003", date: "2026-04-25", status: "Under Review", description: "Application under departmental review", color: "#F59E0B" },
  { id: "AE005", applicationId: "APP003", date: "2026-05-20", status: "Offer Received", description: "Conditional offer letter received", color: "#10B981" },
  { id: "AE006", applicationId: "APP004", date: "2026-03-10", status: "Submitted", description: "Application submitted to University of Edinburgh", color: "#3B82F6" },
  { id: "AE007", applicationId: "APP004", date: "2026-03-20", status: "Rejected", description: "Application did not meet entry requirements", color: "#EF4444" },
  { id: "AE008", applicationId: "APP005", date: "2026-06-01", status: "Submitted", description: "Application submitted to UBC", color: "#3B82F6" },
  { id: "AE009", applicationId: "APP005", date: "2026-06-05", status: "Under Review", description: "Documents verification in progress", color: "#F59E0B" },
];

export const mockAdmissionChecklist: AdmissionChecklistItem[] = [
  { id: "CL001", applicationId: "APP001", task: "Academic Transcripts", isCompleted: true, category: "Document" },
  { id: "CL002", applicationId: "APP001", task: "Statement of Purpose", isCompleted: true, category: "Document" },
  { id: "CL003", applicationId: "APP001", task: "Letters of Recommendation", isCompleted: false, category: "Document" },
  { id: "CL004", applicationId: "APP001", task: "English Proficiency Score", isCompleted: false, category: "Document" },
  { id: "CL005", applicationId: "APP001", task: "Passport Copy", isCompleted: false, category: "Document" },
  { id: "CL006", applicationId: "APP001", task: "Application Fee Paid", isCompleted: true, category: "Payment" },
  { id: "CL007", applicationId: "APP001", task: "University Application Submitted", isCompleted: true, category: "Task" },
  { id: "CL008", applicationId: "APP001", task: "Receive Offer Letter", isCompleted: false, category: "Task" },
  { id: "CL009", applicationId: "APP001", task: "Accept Offer & Pay Deposit", isCompleted: false, category: "Task" },
  { id: "CL010", applicationId: "APP001", task: "Apply for Student Visa", isCompleted: false, category: "Task" },
  { id: "CL011", applicationId: "APP003", task: "Academic Transcripts", isCompleted: true, category: "Document" },
  { id: "CL012", applicationId: "APP003", task: "Statement of Purpose", isCompleted: true, category: "Document" },
  { id: "CL013", applicationId: "APP003", task: "English Proficiency Score", isCompleted: true, category: "Document" },
  { id: "CL014", applicationId: "APP003", task: "Passport Copy", isCompleted: true, category: "Document" },
  { id: "CL015", applicationId: "APP003", task: "Application Fee Paid", isCompleted: true, category: "Payment" },
  { id: "CL016", applicationId: "APP003", task: "Receive Offer Letter", isCompleted: true, category: "Task" },
  { id: "CL017", applicationId: "APP003", task: "Accept Offer & Pay Deposit", isCompleted: false, category: "Task" },
  { id: "CL018", applicationId: "APP003", task: "Apply for Student Visa", isCompleted: false, category: "Task" },
];
