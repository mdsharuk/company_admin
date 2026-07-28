export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  university: string;
  course: string;
  intake: string;
  status: "Draft" | "Submitted" | "Under Review" | "Offer Received" | "Accepted" | "Rejected";
  submittedDate: string;
  documents: ApplicationDocument[];
}

export interface ApplicationDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  status: "Pending" | "Verified" | "Rejected";
}

export interface OfferLetter {
  id: string;
  applicationId: string;
  studentName: string;
  university: string;
  course: string;
  type: "Conditional" | "Unconditional";
  issueDate: string;
  deadline: string;
  conditions?: string[];
  documentName: string;
  status: "Pending" | "Downloaded" | "Accepted" | "Expired";
}

export interface AdmissionStatusEvent {
  id: string;
  applicationId: string;
  date: string;
  status: string;
  description: string;
  color: string;
}

export interface AdmissionChecklistItem {
  id: string;
  applicationId: string;
  task: string;
  isCompleted: boolean;
  category: "Document" | "Task" | "Payment";
}
