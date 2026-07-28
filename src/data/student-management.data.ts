import type {
  Student,
  StudentTimelineEvent,
  StudentDocument,
  StudentApplication,
  StudentPayment,
} from "@/types/student-management.types";

export const mockStudents: Student[] = [
  {
    id: "STU001", name: "Aisha Patel", email: "aisha@email.com", phone: "+1 555-0101",
    countryInterest: "Canada", courseInterest: "MBA", status: "Active",
    assignedCounsellor: "Sarah Khan", dateOfBirth: "1998-05-12", nationality: "Indian",
    gender: "Female", passportNumber: "T1234567", passportExpiry: "2030-08-15",
    address: "123 MG Road", city: "Mumbai", highestEducation: "Bachelor's in Commerce",
    institution: "University of Mumbai", gpa: "3.5", graduationYear: "2020",
    englishTestType: "IELTS", englishScore: "7.0", preferredIntake: "Fall 2026", createdAt: "2026-06-15",
  },
  {
    id: "STU002", name: "James Wilson", email: "james@email.com", phone: "+1 555-0102",
    countryInterest: "Australia", courseInterest: "MSc IT", status: "Active",
    assignedCounsellor: "Mike Johnson", dateOfBirth: "1997-03-22", nationality: "British",
    gender: "Male", passportNumber: "G9876543", passportExpiry: "2029-12-01",
    address: "45 Oxford St", city: "London", highestEducation: "Bachelor's in IT",
    institution: "University of Manchester", gpa: "3.2", graduationYear: "2021",
    englishTestType: "TOEFL", englishScore: "85", preferredIntake: "Spring 2027", createdAt: "2026-05-20",
  },
  {
    id: "STU003", name: "Fatima Al-Hassan", email: "fatima@email.com", phone: "+1 555-0103",
    countryInterest: "UK", courseInterest: "MSc Nursing", status: "Inactive",
    assignedCounsellor: "Sarah Khan", dateOfBirth: "1999-08-05", nationality: "Egyptian",
    gender: "Female", passportNumber: "A1122334", passportExpiry: "2031-03-20",
    address: "78 Nile St", city: "Cairo", highestEducation: "Bachelor's in Nursing",
    institution: "Cairo University", gpa: "3.8", graduationYear: "2022",
    englishTestType: "IELTS", englishScore: "6.0", preferredIntake: "Fall 2026", createdAt: "2026-04-10",
  },
  {
    id: "STU004", name: "David Chen", email: "david@email.com", phone: "+1 555-0104",
    countryInterest: "Canada", courseInterest: "MEng", status: "Active",
    assignedCounsellor: "Emily Brown", dateOfBirth: "1996-11-18", nationality: "Chinese",
    gender: "Male", passportNumber: "E5566778", passportExpiry: "2028-07-10",
    address: "12 Beijing Road", city: "Shanghai", highestEducation: "Bachelor's in Engineering",
    institution: "Tsinghua University", gpa: "3.6", graduationYear: "2019",
    englishTestType: "IELTS", englishScore: "7.5", preferredIntake: "Fall 2026", createdAt: "2026-03-05",
  },
  {
    id: "STU005", name: "Priya Sharma", email: "priya@email.com", phone: "+1 555-0105",
    countryInterest: "Australia", courseInterest: "MSc Computer Science", status: "Active",
    assignedCounsellor: "Mike Johnson", dateOfBirth: "1998-02-28", nationality: "Indian",
    gender: "Female", passportNumber: "Z8899001", passportExpiry: "2032-01-25",
    address: "45 Brigade Road", city: "Bangalore", highestEducation: "Bachelor's in CS",
    institution: "IIT Bangalore", gpa: "3.9", graduationYear: "2021",
    englishTestType: "PTE", englishScore: "72", preferredIntake: "Spring 2027", createdAt: "2026-06-01",
  },
  {
    id: "STU006", name: "Omar Farouk", email: "omar@email.com", phone: "+1 555-0106",
    countryInterest: "New Zealand", courseInterest: "MBA", status: "Inactive",
    assignedCounsellor: "Sarah Khan", dateOfBirth: "1995-07-14", nationality: "Pakistani",
    gender: "Male", passportNumber: "P2233445", passportExpiry: "2027-09-30",
    address: "90 Mall Road", city: "Lahore", highestEducation: "Bachelor's in Business",
    institution: "Lahore University", gpa: "3.3", graduationYear: "2018",
    englishTestType: "IELTS", englishScore: "6.5", preferredIntake: "Fall 2026", createdAt: "2026-02-18",
  },
];

export const mockTimelineEvents: StudentTimelineEvent[] = [
  { id: "TE001", studentId: "STU001", date: "2026-07-27 10:30", type: "Counselling", title: "Counselling Session", description: "Discussed MBA program options at University of Toronto. Student is very interested in the 2-year program.", icon: "MessagesSquare", color: "text-purple-600" },
  { id: "TE002", studentId: "STU001", date: "2026-07-26 14:15", type: "Note", title: "Follow-up Note", description: "Need to verify IELTS score. Student will send scanned copy by tomorrow.", icon: "FileText", color: "text-gray-600" },
  { id: "TE003", studentId: "STU001", date: "2026-07-25 09:00", type: "Document", title: "Document Uploaded", description: "Passport copy and bachelor's degree transcript uploaded.", icon: "FolderOpen", color: "text-blue-600" },
  { id: "TE004", studentId: "STU001", date: "2026-07-23 11:45", type: "Application", title: "Application Started", description: "Application for University of Toronto MBA program initiated.", icon: "FileText", color: "text-orange-600" },
  { id: "TE005", studentId: "STU001", date: "2026-07-20 16:00", type: "Payment", title: "Application Fee Paid", description: "CAD 150 application fee paid for University of Toronto.", icon: "CreditCard", color: "text-emerald-600" },
  { id: "TE006", studentId: "STU001", date: "2026-07-15 10:00", type: "Lead", title: "Lead Converted", description: "Lead successfully converted to student record from counselling pipeline.", icon: "UserCheck", color: "text-violet-600" },
  { id: "TE007", studentId: "STU001", date: "2026-07-10 08:30", type: "Counselling", title: "Initial Consultation", description: "First consultation completed. Student has 3.5 GPA in B.Com. Prefers Canada or UK.", icon: "MessagesSquare", color: "text-purple-600" },
];

export const mockStudentDocuments: StudentDocument[] = [
  { id: "SD001", studentId: "STU001", name: "Passport Copy", type: "Identity", uploadDate: "2026-07-25", status: "Verified" },
  { id: "SD002", studentId: "STU001", name: "Bachelor's Transcript", type: "Academic", uploadDate: "2026-07-25", status: "Verified" },
  { id: "SD003", studentId: "STU001", name: "IELTS Score Card", type: "English Test", uploadDate: "2026-07-26", status: "Pending" },
  { id: "SD004", studentId: "STU001", name: "Statement of Purpose", type: "Other", uploadDate: "2026-07-27", status: "Pending" },
  { id: "SD005", studentId: "STU001", name: "Recommendation Letter", type: "Other", uploadDate: "2026-07-20", status: "Verified" },
];

export const mockStudentApplications: StudentApplication[] = [
  { id: "SA001", studentId: "STU001", university: "University of Toronto", program: "MBA", status: "Submitted", submittedDate: "2026-07-24" },
  { id: "SA002", studentId: "STU001", university: "UBC Sauder", program: "MBA", status: "Draft", submittedDate: "" },
];

export const mockStudentPayments: StudentPayment[] = [
  { id: "SP001", studentId: "STU001", description: "Application Fee - UofT", amount: "CAD 150", date: "2026-07-20", status: "Paid" },
  { id: "SP002", studentId: "STU001", description: "Service Package Fee", amount: "USD 2,500", date: "2026-07-15", status: "Paid" },
  { id: "SP003", studentId: "STU001", description: "Visa Processing Fee", amount: "CAD 250", date: "2026-08-01", status: "Pending" },
];
