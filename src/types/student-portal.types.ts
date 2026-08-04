export type PortalSectionKey =
  | "application-overview"
  | "visa-overview"
  | "payment-summary"
  | "pending-tasks"
  | "personal-information"
  | "contact-information"
  | "academic-information"
  | "passport-information"
  | "purchased-services"
  | "assigned-packages"
  | "package-details"
  | "service-status"
  | "application-list"
  | "university-details"
  | "course-details"
  | "application-status"
  | "conditional-offer"
  | "unconditional-offer"
  | "offer-letter-download"
  | "visa-checklist"
  | "visa-progress"
  | "medical-status"
  | "biometric-status"
  | "visa-result"
  | "upload-documents"
  | "required-documents"
  | "verified-documents"
  | "rejected-documents"
  | "invoice-list"
  | "package-invoice"
  | "payment-history"
  | "due-payments"
  | "receipt-download"
  | "pending-tasks"
  | "completed-tasks"
  | "missing-document-requests"
  | "counsellor-messages"
  | "admission-messages"
  | "visa-messages"
  | "support-messages"
  | "all-notifications"
  | "create-support-request"
  | "request-history"
  | "change-password"
  | "logout";

export type StudentProfile = {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  address: string;
  emergencyContact: string;
  guardianName: string;
  guardianPhone: string;
  highSchool: string;
  gpa: string;
  englishTest: string;
  englishScore: string;
  preferredCountries: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  passportCountry: string;
  counsellorName: string;
  branchName: string;
};

export type StudentApplication = {
  id: string;
  university: string;
  country: string;
  course: string;
  intake: string;
  level: string;
  appliedDate: string;
  status: "Draft" | "Submitted" | "Pending" | "Offer Received" | "Rejected";
};

export type StudentOffer = {
  id: string;
  university: string;
  course: string;
  type: "Conditional" | "Unconditional";
  issuedDate: string;
  deadline: string;
  condition: string;
  status: "Pending" | "Accepted" | "Declined";
  downloadable: boolean;
};

export type StudentVisaStatus = {
  overallProgress: number;
  stage: string;
  checklist: { item: string; status: "Completed" | "Pending" | "Required" }[];
  medical: { status: string; date: string; notes: string };
  biometric: { status: string; date: string; location: string };
  result: { status: string; date: string; remarks: string };
};

export type StudentDocument = {
  id: string;
  name: string;
  category: string;
  status: "Verified" | "Pending" | "Rejected" | "Required";
  uploadedDate?: string;
  size?: string;
  remark?: string;
};

export type StudentInvoice = {
  id: string;
  title: string;
  issuedDate: string;
  dueDate: string;
  amount: number;
  paidAmount: number;
  status: "Paid" | "Partial" | "Unpaid";
};

export type StudentPayment = {
  id: string;
  invoiceId: string;
  date: string;
  method: string;
  amount: number;
  reference: string;
};

export type StudentTask = {
  id: string;
  title: string;
  relatedTo: string;
  dueDate: string;
  status: "Pending" | "Completed" | "Overdue";
};

export type StudentMessage = {
  id: string;
  category: "Counsellor" | "Admission" | "Visa" | "Support";
  from: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
};

export type StudentNotification = {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
};

export type StudentSupportRequest = {
  id: string;
  subject: string;
  category: string;
  date: string;
  status: "Open" | "In Progress" | "Resolved";
};

export type StudentService = {
  id: string;
  name: string;
  category: string;
  status: "Active" | "In Progress" | "Completed";
  purchasedDate: string;
  assignedStaff: string;
};

export type StudentPackage = {
  id: string;
  name: string;
  price: number;
  status: "Active" | "Completed";
  purchasedDate: string;
};
