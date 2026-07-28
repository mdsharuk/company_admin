import type { StudentServiceAssignment, StudentPackageAssignment } from "@/types/student-service-assignment.types";

export const mockServiceAssignments: StudentServiceAssignment[] = [
  { id: "SA001", studentId: "STU001", studentName: "Aisha Patel", serviceId: "SRV001", serviceName: "Visa Application Assistance", serviceCategory: "Visa Services", assignedDate: "2026-05-10", price: "$250", dueDate: "2026-06-10", paymentStatus: "Paid", notes: "Canada student visa" },
  { id: "SA002", studentId: "STU001", studentName: "Aisha Patel", serviceId: "SRV003", serviceName: "SOP Writing", serviceCategory: "Documentation", assignedDate: "2026-05-12", price: "$150", dueDate: "2026-06-12", paymentStatus: "Paid", notes: "Statement of purpose for MBA" },
  { id: "SA003", studentId: "STU002", studentName: "James Wilson", serviceId: "SRV002", serviceName: "University Application", serviceCategory: "Application Services", assignedDate: "2026-05-15", price: "$300", dueDate: "2026-06-15", paymentStatus: "Pending", notes: "Australian universities" },
  { id: "SA004", studentId: "STU003", studentName: "Fatima Al-Hassan", serviceId: "SRV004", serviceName: "IELTS Preparation", serviceCategory: "Test Preparation", assignedDate: "2026-04-20", price: "$500", dueDate: "2026-05-20", paymentStatus: "Overdue", notes: "12-week course" },
  { id: "SA005", studentId: "STU004", studentName: "David Chen", serviceId: "SRV001", serviceName: "Visa Application Assistance", serviceCategory: "Visa Services", assignedDate: "2026-06-01", price: "$250", dueDate: "2026-07-01", paymentStatus: "Partial", notes: "Paid $100, remaining $150" },
  { id: "SA006", studentId: "STU005", studentName: "Priya Sharma", serviceId: "SRV006", serviceName: "Airport Pickup", serviceCategory: "Post-Arrival", assignedDate: "2026-06-05", price: "$75", dueDate: "2026-06-20", paymentStatus: "Pending", notes: "Sydney airport" },
];

export const mockPackageAssignments: StudentPackageAssignment[] = [
  { id: "PA001", studentId: "STU001", studentName: "Aisha Patel", packageId: "PKG001", packageName: "Canada Study Package", includedServices: ["University Application", "Visa Application Assistance", "SOP Writing"], assignedDate: "2026-05-08", price: "$800", dueDate: "2026-06-08", paymentStatus: "Paid", notes: "Full package for Canada" },
  { id: "PA002", studentId: "STU002", studentName: "James Wilson", packageId: "PKG002", packageName: "Australia Study Package", includedServices: ["University Application", "Visa Application Assistance", "IELTS Preparation"], assignedDate: "2026-05-18", price: "$950", dueDate: "2026-06-18", paymentStatus: "Partial", notes: "Paid $500, remaining $450" },
  { id: "PA003", studentId: "STU004", studentName: "David Chen", packageId: "PKG003", packageName: "UK Premium Package", includedServices: ["University Application", "Visa Application Assistance", "SOP Writing", "IELTS Preparation"], assignedDate: "2026-06-01", price: "$1,200", dueDate: "2026-07-01", paymentStatus: "Pending", notes: "Premium package for UK universities" },
  { id: "PA004", studentId: "STU005", studentName: "Priya Sharma", packageId: "PKG001", packageName: "Canada Study Package", includedServices: ["University Application", "Visa Application Assistance", "SOP Writing"], assignedDate: "2026-06-10", price: "$800", dueDate: "2026-07-10", paymentStatus: "Pending", notes: "MBA program in Canada" },
];
