export interface DocumentRecord {
  id: string;
  fileName: string;
  relatedTo: "Student" | "Application" | "Visa";
  relatedId: string;
  relatedName: string;
  category: string;
  status: "Pending" | "Verified" | "Rejected";
  uploadedDate: string;
  rejectionReason?: string;
}

export interface DocumentChecklistItem {
  id: string;
  studentId: string;
  studentName: string;
  documentType: string;
  isUploaded: boolean;
  category: "Academic" | "Identity" | "Financial" | "Visa" | "Other";
  uploadDate?: string;
  documentId?: string;
}
