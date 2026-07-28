export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  countryInterest: string;
  courseInterest: string;
  status: "Active" | "Inactive";
  assignedCounsellor: string;
  dateOfBirth: string;
  nationality: string;
  gender: string;
  passportNumber: string;
  passportExpiry: string;
  address: string;
  city: string;
  highestEducation: string;
  institution: string;
  gpa: string;
  graduationYear: string;
  englishTestType: string;
  englishScore: string;
  preferredIntake: string;
  createdAt: string;
}

export interface StudentTimelineEvent {
  id: string;
  studentId: string;
  date: string;
  type: "Lead" | "Counselling" | "Application" | "Document" | "Payment" | "Visa" | "Note";
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface StudentDocument {
  id: string;
  studentId: string;
  name: string;
  type: string;
  uploadDate: string;
  status: "Pending" | "Verified" | "Rejected";
}

export interface StudentApplication {
  id: string;
  studentId: string;
  university: string;
  program: string;
  status: "Draft" | "Submitted" | "Under Review" | "Offer Received" | "Accepted" | "Rejected";
  submittedDate: string;
}

export interface StudentPayment {
  id: string;
  studentId: string;
  description: string;
  amount: string;
  date: string;
  status: "Paid" | "Pending" | "Overdue" | "Refunded";
}
