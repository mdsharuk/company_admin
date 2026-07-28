export type TaskStatus = "Pending" | "In Progress" | "Completed" | "Overdue";
export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";
export type RelatedTo = "Lead" | "Student" | "Application";

export type Task = {
  id: string;
  title: string;
  description: string;
  relatedTo: RelatedTo;
  relatedName: string;
  assignedTo: string;
  dueDate: string;
  dueTime: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
};

export type FollowUp = {
  id: string;
  title: string;
  relatedTo: RelatedTo;
  relatedName: string;
  assignedTo: string;
  date: string;
  time: string;
  notes: string;
  status: "Scheduled" | "Completed" | "Missed";
};
