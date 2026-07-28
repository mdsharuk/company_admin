import type { VisaFile, VisaChecklistItem, VisaStatusEvent } from "@/types/visa-processing.types";

export const mockVisaFiles: VisaFile[] = [
  { id: "VF001", studentId: "STU001", studentName: "Aisha Patel", country: "Canada", visaType: "Study Permit", status: "Submitted", submissionDate: "2026-05-20", biometricDate: "2026-05-25", biometricTime: "09:00", medicalDate: "2026-05-28", medicalTime: "10:30" },
  { id: "VF002", studentId: "STU002", studentName: "James Wilson", country: "Australia", visaType: "Student Visa (500)", status: "Approved", submissionDate: "2026-04-25", biometricDate: "2026-04-28", biometricTime: "11:00", medicalDate: "2026-04-30", medicalTime: "14:00" },
  { id: "VF003", studentId: "STU003", studentName: "Fatima Al-Hassan", country: "UK", visaType: "Student Visa", status: "Refused", submissionDate: "2026-03-15", refusalReason: "Insufficient financial evidence. Bank statements did not show the required 28-day maintenance period." },
  { id: "VF004", studentId: "STU004", studentName: "David Chen", country: "Canada", visaType: "Study Permit", status: "Pending", submissionDate: "", biometricDate: "2026-06-15", biometricTime: "09:30" },
  { id: "VF005", studentId: "STU005", studentName: "Priya Sharma", country: "Australia", visaType: "Student Visa (500)", status: "Submitted", submissionDate: "2026-06-12", medicalDate: "2026-06-18", medicalTime: "11:00" },
  { id: "VF006", studentId: "STU006", studentName: "Omar Farouk", country: "New Zealand", visaType: "Student Visa", status: "Draft", submissionDate: "" },
];

export const mockVisaChecklist: VisaChecklistItem[] = [
  { id: "VC001", visaFileId: "VF001", task: "Passport Copy (valid 6+ months)", isCompleted: true, category: "Document" },
  { id: "VC002", visaFileId: "VF001", task: "University Offer Letter", isCompleted: true, category: "Document" },
  { id: "VC003", visaFileId: "VF001", task: "Financial Proof (GIC / Bank Statement)", isCompleted: true, category: "Document" },
  { id: "VC004", visaFileId: "VF001", task: "English Proficiency Score (IELTS/TOEFL)", isCompleted: true, category: "Document" },
  { id: "VC005", visaFileId: "VF001", task: "Digital Photograph", isCompleted: true, category: "Document" },
  { id: "VC006", visaFileId: "VF001", task: "Biometric Appointment", isCompleted: true, category: "Appointment" },
  { id: "VC007", visaFileId: "VF001", task: "Medical Examination", isCompleted: false, category: "Appointment" },
  { id: "VC008", visaFileId: "VF001", task: "Pay Visa Application Fee", isCompleted: true, category: "Task" },
  { id: "VC009", visaFileId: "VF001", task: "Submit Online Application", isCompleted: true, category: "Task" },
  { id: "VC010", visaFileId: "VF001", task: "Upload All Documents to Portal", isCompleted: false, category: "Task" },
  { id: "VC011", visaFileId: "VF002", task: "Passport Copy", isCompleted: true, category: "Document" },
  { id: "VC012", visaFileId: "VF002", task: "CoE (Confirmation of Enrolment)", isCompleted: true, category: "Document" },
  { id: "VC013", visaFileId: "VF002", task: "OSHC (Health Insurance)", isCompleted: true, category: "Document" },
  { id: "VC014", visaFileId: "VF002", task: "GTE Statement", isCompleted: true, category: "Document" },
  { id: "VC015", visaFileId: "VF002", task: "Biometric Appointment", isCompleted: true, category: "Appointment" },
  { id: "VC016", visaFileId: "VF002", task: "Medical Examination", isCompleted: true, category: "Appointment" },
  { id: "VC017", visaFileId: "VF002", task: "Pay Visa Application Fee", isCompleted: true, category: "Task" },
  { id: "VC018", visaFileId: "VF002", task: "Submit Application", isCompleted: true, category: "Task" },
  { id: "VC019", visaFileId: "VF003", task: "Passport Copy", isCompleted: true, category: "Document" },
  { id: "VC020", visaFileId: "VF003", task: "CAS Statement", isCompleted: true, category: "Document" },
  { id: "VC021", visaFileId: "VF003", task: "Financial Evidence (28-day maintenance)", isCompleted: false, category: "Document" },
  { id: "VC022", visaFileId: "VF003", task: "TB Test Certificate", isCompleted: true, category: "Document" },
  { id: "VC023", visaFileId: "VF003", task: "Pay IHS Fee", isCompleted: true, category: "Task" },
  { id: "VC024", visaFileId: "VF003", task: "Submit Application", isCompleted: true, category: "Task" },
];

export const mockVisaStatusEvents: VisaStatusEvent[] = [
  { id: "VE001", visaFileId: "VF001", date: "2026-05-18", status: "Draft", description: "Visa application file created", color: "#6B7280" },
  { id: "VE002", visaFileId: "VF001", date: "2026-05-20", status: "Submitted", description: "Application submitted to IRCC", color: "#3B82F6" },
  { id: "VE003", visaFileId: "VF002", date: "2026-04-20", status: "Draft", description: "Visa application file created", color: "#6B7280" },
  { id: "VE004", visaFileId: "VF002", date: "2026-04-25", status: "Submitted", description: "Application submitted to Australian Home Affairs", color: "#3B82F6" },
  { id: "VE005", visaFileId: "VF002", date: "2026-05-15", status: "Approved", description: "Visa granted. Student Visa 500 approved.", color: "#10B981" },
  { id: "VE006", visaFileId: "VF003", date: "2026-03-10", status: "Draft", description: "Visa application file created", color: "#6B7280" },
  { id: "VE007", visaFileId: "VF003", date: "2026-03-15", status: "Submitted", description: "Application submitted to UKVI", color: "#3B82F6" },
  { id: "VE008", visaFileId: "VF003", date: "2026-04-10", status: "Refused", description: "Visa refused — insufficient financial evidence", color: "#EF4444" },
  { id: "VE009", visaFileId: "VF004", date: "2026-06-01", status: "Draft", description: "Visa application file created", color: "#6B7280" },
  { id: "VE010", visaFileId: "VF005", date: "2026-06-10", status: "Draft", description: "Visa application file created", color: "#6B7280" },
  { id: "VE011", visaFileId: "VF005", date: "2026-06-12", status: "Submitted", description: "Application submitted to Australian Home Affairs", color: "#3B82F6" },
];
