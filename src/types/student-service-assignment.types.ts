export interface StudentServiceAssignment {
  id: string;
  studentId: string;
  studentName: string;
  serviceId: string;
  serviceName: string;
  serviceCategory: string;
  assignedDate: string;
  price: string;
  dueDate: string;
  paymentStatus: "Paid" | "Pending" | "Overdue" | "Partial";
  notes: string;
}

export interface StudentPackageAssignment {
  id: string;
  studentId: string;
  studentName: string;
  packageId: string;
  packageName: string;
  includedServices: string[];
  assignedDate: string;
  price: string;
  dueDate: string;
  paymentStatus: "Paid" | "Pending" | "Overdue" | "Partial";
  notes: string;
}
