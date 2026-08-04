import type {
  StudentProfile,
  StudentApplication,
  StudentOffer,
  StudentVisaStatus,
  StudentDocument,
  StudentInvoice,
  StudentPayment,
  StudentTask,
  StudentMessage,
  StudentNotification,
  StudentSupportRequest,
  StudentService,
  StudentPackage,
} from "@/types/student-portal.types";

export const portalStudent: StudentProfile = {
  name: "Ahmed Al-Rashid",
  email: "student@company.com",
  phone: "+92 300 1234567",
  dateOfBirth: "14 May 2003",
  gender: "Male",
  nationality: "Pakistan",
  address: "House 42, Street 7, Gulberg III, Lahore, Pakistan",
  emergencyContact: "+92 300 9876543",
  guardianName: "Khalid Al-Rashid (Father)",
  guardianPhone: "+92 301 5551234",
  highSchool: "Lahore Grammar School",
  gpa: "3.7 / 4.0",
  englishTest: "IELTS Academic",
  englishScore: "7.0 (L:7.5 R:7.0 W:6.5 S:6.5)",
  preferredCountries: "United Kingdom, Australia",
  passportNumber: "KP1234567",
  passportIssueDate: "12 Jan 2024",
  passportExpiryDate: "12 Jan 2034",
  passportCountry: "Pakistan",
  counsellorName: "Ali Khan",
  branchName: "Lahore Branch",
};

export const studentApplications: StudentApplication[] = [
  {
    id: "APP-1001",
    university: "University of Manchester",
    country: "United Kingdom",
    course: "MSc Data Science",
    intake: "September 2026",
    level: "Postgraduate",
    appliedDate: "10 Mar 2026",
    status: "Offer Received",
  },
  {
    id: "APP-1002",
    university: "University of Melbourne",
    country: "Australia",
    course: "Master of IT",
    intake: "February 2027",
    level: "Postgraduate",
    appliedDate: "22 Mar 2026",
    status: "Pending",
  },
  {
    id: "APP-1003",
    university: "Coventry University",
    country: "United Kingdom",
    course: "BSc Computer Science",
    intake: "September 2026",
    level: "Undergraduate",
    appliedDate: "05 Apr 2026",
    status: "Submitted",
  },
];

export const studentOffers: StudentOffer[] = [
  {
    id: "OFF-2001",
    university: "University of Manchester",
    course: "MSc Data Science",
    type: "Conditional",
    issuedDate: "18 May 2026",
    deadline: "30 Jun 2026",
    condition: "Achieve final degree average of 60%+ and provide final transcript.",
    status: "Pending",
    downloadable: true,
  },
  {
    id: "OFF-2002",
    university: "Coventry University",
    course: "BSc Computer Science",
    type: "Unconditional",
    issuedDate: "25 May 2026",
    deadline: "15 Jul 2026",
    condition: "None",
    status: "Pending",
    downloadable: true,
  },
];

export const studentVisa: StudentVisaStatus = {
  overallProgress: 65,
  stage: "Biometric Appointment",
  checklist: [
    { item: "Passport (valid 6+ months)", status: "Completed" },
    { item: "Confirmation of Acceptance (CAS)", status: "Completed" },
    { item: "Financial evidence", status: "Completed" },
    { item: "English language certificate", status: "Completed" },
    { item: "Medical certificate", status: "Pending" },
    { item: "Biometric appointment", status: "Required" },
  ],
  medical: {
    status: "Submitted",
    date: "02 Jun 2026",
    notes: "Certificate uploaded to profile. Panel clinic awaiting visa office confirmation.",
  },
  biometric: {
    status: "Booked",
    date: "18 Jun 2026",
    location: "UK Visa Application Centre, Karachi",
  },
  result: {
    status: "In Process",
    date: "—",
    remarks: "Decision expected within 3 weeks of biometric submission.",
  },
};

export const studentDocuments: StudentDocument[] = [
  {
    id: "DOC-01",
    name: "Passport Copy",
    category: "Identity",
    status: "Verified",
    uploadedDate: "02 Feb 2026",
    size: "1.2 MB",
  },
  {
    id: "DOC-02",
    name: "IELTS Results",
    category: "Academic",
    status: "Verified",
    uploadedDate: "15 Feb 2026",
    size: "840 KB",
  },
  {
    id: "DOC-03",
    name: "Transcripts (Semester 1-6)",
    category: "Academic",
    status: "Verified",
    uploadedDate: "20 Feb 2026",
    size: "2.1 MB",
  },
  {
    id: "DOC-04",
    name: "Bank Statement (Last 6 months)",
    category: "Financial",
    status: "Pending",
    uploadedDate: "10 Mar 2026",
    size: "1.6 MB",
  },
  {
    id: "DOC-05",
    name: "Medical Certificate",
    category: "Medical",
    status: "Pending",
    uploadedDate: "02 Jun 2026",
    size: "980 KB",
  },
  {
    id: "DOC-06",
    name: "Old Passport Scans",
    category: "Identity",
    status: "Rejected",
    uploadedDate: "28 Jan 2026",
    size: "1.1 MB",
    remark: "Scans too faint. Please upload a clearer colour copy.",
  },
  {
    id: "DOC-07",
    name: "Letter of Recommendation",
    category: "Academic",
    status: "Required",
  },
];

export const studentInvoices: StudentInvoice[] = [
  {
    id: "INV-3001",
    title: "Premium Consultancy Package (Full)",
    issuedDate: "01 Feb 2026",
    dueDate: "15 Feb 2026",
    amount: 1800,
    paidAmount: 1800,
    status: "Paid",
  },
  {
    id: "INV-3002",
    title: "University Application Fee - Manchester",
    issuedDate: "05 Mar 2026",
    dueDate: "20 Mar 2026",
    amount: 120,
    paidAmount: 120,
    status: "Paid",
  },
  {
    id: "INV-3003",
    title: "University Application Fee - Melbourne",
    issuedDate: "10 Mar 2026",
    dueDate: "25 Mar 2026",
    amount: 140,
    paidAmount: 140,
    status: "Paid",
  },
  {
    id: "INV-3004",
    title: "Visa Processing Service",
    issuedDate: "01 Jun 2026",
    dueDate: "15 Jun 2026",
    amount: 500,
    paidAmount: 250,
    status: "Partial",
  },
  {
    id: "INV-3005",
    title: "Biometric Appointment Booking",
    issuedDate: "05 Jun 2026",
    dueDate: "12 Jun 2026",
    amount: 80,
    paidAmount: 0,
    status: "Unpaid",
  },
];

export const studentPayments: StudentPayment[] = [
  {
    id: "PAY-9001",
    invoiceId: "INV-3001",
    date: "02 Feb 2026",
    method: "Bank Transfer",
    amount: 1800,
    reference: "BTR-5521",
  },
  {
    id: "PAY-9002",
    invoiceId: "INV-3002",
    date: "12 Mar 2026",
    method: "Credit Card",
    amount: 120,
    reference: "CC-8823",
  },
  {
    id: "PAY-9003",
    invoiceId: "INV-3003",
    date: "18 Mar 2026",
    method: "Credit Card",
    amount: 140,
    reference: "CC-8831",
  },
  {
    id: "PAY-9004",
    invoiceId: "INV-3004",
    date: "03 Jun 2026",
    method: "Bank Transfer",
    amount: 250,
    reference: "BTR-5590",
  },
];

export const studentTasks: StudentTask[] = [
  {
    id: "TSK-7001",
    title: "Upload clear passport copy",
    relatedTo: "Documents",
    dueDate: "12 Jun 2026",
    status: "Pending",
  },
  {
    id: "TSK-7002",
    title: "Pay biometric booking fee",
    relatedTo: "Visa",
    dueDate: "12 Jun 2026",
    status: "Pending",
  },
  {
    id: "TSK-7003",
    title: "Attend biometric appointment (Karachi)",
    relatedTo: "Visa",
    dueDate: "18 Jun 2026",
    status: "Pending",
  },
  {
    id: "TSK-7004",
    title: "Accept Manchester offer",
    relatedTo: "Applications",
    dueDate: "30 Jun 2026",
    status: "Pending",
  },
  {
    id: "TSK-7005",
    title: "Submit medical certificate",
    relatedTo: "Documents",
    dueDate: "28 May 2026",
    status: "Completed",
  },
];

export const studentMessages: StudentMessage[] = [
  {
    id: "MSG-4001",
    category: "Counsellor",
    from: "Ali Khan (Counsellor)",
    subject: "Offer acceptance guidance",
    message:
      "Ahmed, you have until 30 Jun to accept the Manchester offer. Let me know if you want to go over the conditions before accepting.",
    date: "02 Jun 2026",
    read: false,
  },
  {
    id: "MSG-4002",
    category: "Admission",
    from: "Manchester Admissions Office",
    subject: "Conditional offer issued",
    message:
      "Your conditional offer has been issued. Please ensure final transcript is submitted before the deadline.",
    date: "18 May 2026",
    read: true,
  },
  {
    id: "MSG-4003",
    category: "Visa",
    from: "Visa Team",
    subject: "Biometric appointment booked",
    message:
      "Your biometric appointment is confirmed for 18 Jun at the UK Visa Application Centre, Karachi. Please arrive 30 minutes early.",
    date: "01 Jun 2026",
    read: true,
  },
  {
    id: "MSG-4004",
    category: "Support",
    from: "Support Desk",
    subject: "Invoice query answered",
    message:
      "We have split your Visa Processing invoice into two instalments. The remaining balance is due by 15 Jul.",
    date: "28 May 2026",
    read: true,
  },
];

export const studentNotifications: StudentNotification[] = [
  {
    id: "NTF-01",
    title: "Task overdue soon",
    message: "Upload clear passport copy is due on 12 Jun 2026.",
    date: "03 Jun 2026",
    read: false,
  },
  {
    id: "NTF-02",
    title: "New invoice issued",
    message: "INV-3005 (Biometric Appointment Booking) of $80 is due on 12 Jun 2026.",
    date: "05 Jun 2026",
    read: false,
  },
  {
    id: "NTF-03",
    title: "Offer received",
    message: "Coventry University issued an unconditional offer on 25 May 2026.",
    date: "25 May 2026",
    read: true,
  },
  {
    id: "NTF-04",
    title: "Payment confirmed",
    message: "Your payment of $250 for INV-3004 was received.",
    date: "03 Jun 2026",
    read: true,
  },
];

export const studentSupportRequests: StudentSupportRequest[] = [
  {
    id: "SUP-8001",
    subject: "Payment plan for visa invoice",
    category: "Payments",
    date: "25 May 2026",
    status: "Resolved",
  },
  {
    id: "SUP-8002",
    subject: "How to get duplicate transcript",
    category: "Documents",
    date: "20 Apr 2026",
    status: "Resolved",
  },
  {
    id: "SUP-8003",
    subject: "Accommodation guidance for Manchester",
    category: "Accommodation",
    date: "03 Jun 2026",
    status: "In Progress",
  },
];

export const studentServices: StudentService[] = [
  {
    id: "SRV-01",
    name: "University Application Support",
    category: "Admissions",
    status: "In Progress",
    purchasedDate: "01 Feb 2026",
    assignedStaff: "Ali Khan",
  },
  {
    id: "SRV-02",
    name: "Visa Processing Support",
    category: "Visa",
    status: "In Progress",
    purchasedDate: "01 Jun 2026",
    assignedStaff: "Sara Malik",
  },
  {
    id: "SRV-03",
    name: "Document Translation & Attestation",
    category: "Documents",
    status: "Completed",
    purchasedDate: "15 Feb 2026",
    assignedStaff: "Hassan Ibrahim",
  },
];

export const studentPackages: StudentPackage[] = [
  {
    id: "PKG-5001",
    name: "Premium Consultancy Package (Full)",
    price: 1800,
    status: "Active",
    purchasedDate: "01 Feb 2026",
  },
  {
    id: "PKG-5002",
    name: "Visa Processing Add-on",
    price: 500,
    status: "Active",
    purchasedDate: "01 Jun 2026",
  },
];

export const studentStatCards = {
  totalApplications: 3,
  offersReceived: 2,
  visaProgress: 65,
  pendingTasks: 4,
  unpaidAmount: 330,
  verifiedDocuments: 3,
};
