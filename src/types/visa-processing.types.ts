export interface VisaFile {
  id: string;
  studentId: string;
  studentName: string;
  country: string;
  visaType: string;
  status: "Draft" | "Pending" | "Submitted" | "Approved" | "Refused";
  submissionDate: string;
  refusalReason?: string;
  biometricDate?: string;
  biometricTime?: string;
  medicalDate?: string;
  medicalTime?: string;
}

export interface VisaChecklistItem {
  id: string;
  visaFileId: string;
  task: string;
  isCompleted: boolean;
  category: "Document" | "Task" | "Appointment";
}

export interface VisaStatusEvent {
  id: string;
  visaFileId: string;
  date: string;
  status: string;
  description: string;
  color: string;
}
