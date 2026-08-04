export type RoleKey =
  | "company_admin"
  | "branch_admin"
  | "manager"
  | "call_center_agent"
  | "counsellor"
  | "admission_officer"
  | "visa_officer"
  | "accounts_officer"
  | "marketing_officer"
  | "agent"
  | "student"
  | "support_staff"
  | "document_verification_officer"
  | "system_admin";

export type SidebarMenuItem = {
  title: string;
  icon?: string;
};

export type SidebarMenu = {
  title: string;
  icon: string;
  children: (string | SidebarMenuItem)[];
};

export const roleMenus: Record<RoleKey, SidebarMenu[]> = {
  company_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Company Overview",
        "Lead Summary",
        "Student Summary",
        "Application Summary",
        "Visa Summary",
        "Payment Summary",
      ],
    },
    {
      title: "Company Profile",
      icon: "Building",
      children: [
        "Company Information",
        "Logo & Branding",
        "Contact Details",
        "Business Settings",
      ],
    },
    {
      title: "Branch Management",
      icon: "GitBranch",
      children: [
        "All Branches",
        "Add New Branch",
        "Branch Users",
        "Branch Performance",
      ],
    },
    {
      title: "User Management",
      icon: "Users",
      children: [
        "All Users",
        "Add New User",
        "Role Assignment",
        "User Activity",
        "Deactivated Users",
      ],
    },
    {
      title: "Role & Permission",
      icon: "Shield",
      children: [
        "Role List",
        "Permission Matrix",
        "Custom Permission",
        "Menu Access Control",
      ],
    },
    {
      title: "Lead Management",
      icon: "UserPlus",
      children: [
        "All Leads",
        "Add New Lead",
        "Assigned Leads",
        "Unassigned Leads",
        "Duplicate Leads",
        "Lead Import",
        "Lead Source",
      ],
    },
    {
      title: "Call Center",
      icon: "PhoneCall",
      children: [
        "Call Queue",
        "Call Logs",
        "Callback List",
        "Call Status",
        "Agent Performance",
      ],
    },
    {
      title: "Counselling",
      icon: "MessagesSquare",
      children: [
        "Counselling Leads",
        "Student Conversion",
        "Counselling Notes",
        "Follow-up Schedule",
        "Appointment List",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: [
        "All Students",
        "Add Student",
        "Active Students",
        "Inactive Students",
        "Student Timeline",
      ],
    },
    {
      title: "Services, Products & Packages",
      icon: "Package",
      children: [
        "All Services",
        "Add Service",
        "Service Categories",
        "All Products",
        "Add Product",
        "Product Categories",
        "All Packages",
        "Add Package",
        "Package Builder",
        "Pricing Rules",
        "Discount Settings",
        "Tax/VAT Settings",
      ],
    },
    {
      title: "Student Service Assignment",
      icon: "ClipboardCheck",
      children: [
        "Assign Service to Student",
        "Assign Package to Student",
        "Student Purchased Services",
        "Student Package History",
      ],
    },
    {
      title: "Application / Admission",
      icon: "FileText",
      children: [
        "All Applications",
        "New Application",
        "Pending Applications",
        "Submitted Applications",
        "Offer Letters",
        "Admission Status",
      ],
    },
    {
      title: "Visa Processing",
      icon: "Plane",
      children: [
        "Visa Files",
        "Visa Checklist",
        "Pending Visa Files",
        "Submitted Visa Files",
        "Visa Approved",
        "Visa Refused",
      ],
    },
    {
      title: "Document Management",
      icon: "FolderOpen",
      children: [
        "All Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
        "Document Checklist",
      ],
    },
    {
      title: "Accounts & Payments",
      icon: "WalletCards",
      children: [
        "Dashboard",
        "Student Payments",
        "Invoices",
        "Receipts",
        "Due Payments",
        "Refunds",
        "Service Charges",
        "Package Payments",
        "Expenses",
        "Add Expense",
        "Expense Categories",
        "Agent Commissions",
      ],
    },
    {
      title: "Agent/Sub-Agent",
      icon: "Handshake",
      children: [
        "All Agents",
        "Add Agent",
        "Agent Leads",
        "Agent Students",
        "Agent Commission",
        "Agent Performance",
        "Sub-Agents",
        "Add Sub-Agent",
        "Sub-Agent Performance",
      ],
    },
    {
      title: "Marketing",
      icon: "Megaphone",
      children: [
        "Campaigns",
        "Add Campaign",
        "Lead Sources",
        "Landing Page Leads",
        "Event Leads",
        "Campaign Performance",
        "Email Templates",
        "SMS Templates",
        "WhatsApp Templates",
        "Bulk Messaging",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "My Tasks",
        "Team Tasks",
        "Overdue Tasks",
        "Follow-up Calendar",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: [
        "All Notifications",
        "Email Notifications",
        "SMS Notifications",
        "WhatsApp Notifications",
      ],
    },
    {
      title: "Reports & Analytics",
      icon: "ChartNoAxesCombined",
      children: [
        "Lead Report",
        "Counsellor Report",
        "Admission Report",
        "Visa Report",
        "Payment Report",
        "Service Sales Report",
        "Package Sales Report",
        "Agent Report",
        "Marketing Report",
        "Custom Report Builder",
      ],
    },
    {
      title: "Settings",
      icon: "Settings",
      children: [
        "Company Settings",
        "Workflow Settings",
        "Status Settings",
        "Notification Settings",
        "Invoice Settings",
        "Service Settings",
      ],
    },
    {
      title: "Audit Logs",
      icon: "History",
      children: [
        "User Activity",
        "Lead Activity",
        "Payment Activity",
        "Document Activity",
        "Service/Package Activity",
      ],
    },
    {
      title: "Subscription",
      icon: "CreditCard",
      children: [
        "Current Plan",
        "Usage Limit",
        "Billing History",
        "Upgrade Plan",
      ],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  branch_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Branch Overview",
        "Lead Summary",
        "Student Summary",
        "Team Summary",
        "Payment Summary",
      ],
    },
    {
      title: "Branch Profile",
      icon: "Building2",
      children: ["Branch Information", "Contact Details", "Branch Settings"],
    },
    {
      title: "Branch Users",
      icon: "Users",
      children: [
        "All Branch Users",
        "Add User",
        "Assign Role",
        "User Activity",
      ],
    },
    {
      title: "Lead Management",
      icon: "UserPlus",
      children: [
        "Branch Leads",
        "Add Lead",
        "Assigned Leads",
        "Unassigned Leads",
        "Duplicate Leads",
      ],
    },
    {
      title: "Call Center",
      icon: "Phone",
      children: [
        "Branch Call Queue",
        "Call Logs",
        "Callback List",
        "Agent Performance",
      ],
    },
    {
      title: "Counselling",
      icon: "MessagesSquare",
      children: [
        "Branch Counselling Leads",
        "Follow-ups",
        "Counselling Notes",
        "Converted Students",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: ["Branch Students", "Student Profiles", "Student Timeline"],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "View Services",
        "View Packages",
        "Assign Package to Branch Student",
        "Branch Package History",
      ],
    },
    {
      title: "Application / Admission",
      icon: "FileText",
      children: [
        "Branch Applications",
        "Pending Applications",
        "Submitted Applications",
        "Offer Letters",
      ],
    },
    {
      title: "Visa Processing",
      icon: "Plane",
      children: [
        "Branch Visa Files",
        "Pending Visa Files",
        "Submitted Files",
        "Visa Results",
      ],
    },
    {
      title: "Document Management",
      icon: "FolderOpen",
      children: [
        "Branch Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Accounts View",
      icon: "Wallet",
      children: [
        "Payment Summary",
        "Due Payment List",
        "Invoice View",
        "Receipt View",
        "Package Payment View",
      ],
    },
    {
      title: "Agent/Sub-Agent",
      icon: "Handshake",
      children: [
        "Branch Agents",
        "Agent Leads",
        "Agent Students",
        "Agent Performance",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "Branch Tasks",
        "Team Tasks",
        "Overdue Tasks",
        "Follow-up Calendar",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Branch Lead Report",
        "Branch Student Report",
        "Team Report",
        "Admission Report",
        "Visa Report",
        "Payment Summary",
        "Package Sales Report",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["Branch Notifications", "Team Notifications"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  manager: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Team Overview",
        "Lead Summary",
        "Follow-up Summary",
        "Performance Summary",
      ],
    },
    {
      title: "Team Members",
      icon: "UsersRound",
      children: ["My Team", "Team Activity", "Team Attendance/Availability"],
    },
    {
      title: "Lead Management",
      icon: "UserPlus",
      children: [
        "Team Leads",
        "Assign Leads",
        "Reassign Leads",
        "Hot Leads",
        "Pending Leads",
        "Converted Leads",
      ],
    },
    {
      title: "Call Monitoring",
      icon: "PhoneCall",
      children: [
        "Team Call Logs",
        "Callback List",
        "Missed Follow-ups",
        "Agent Performance",
      ],
    },
    {
      title: "Counselling Monitoring",
      icon: "MessagesSquare",
      children: [
        "Counselling Pipeline",
        "Counselling Notes",
        "Student Conversion",
        "Follow-up Status",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: ["Team Students", "Student Timeline", "Student Status"],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "View Service List",
        "View Package List",
        "Team Recommended Packages",
        "Team Assigned Packages",
      ],
    },
    {
      title: "Application Tracking",
      icon: "FileSearch",
      children: [
        "Team Applications",
        "Pending Applications",
        "Offer Letter Status",
      ],
    },
    {
      title: "Visa Tracking",
      icon: "Plane",
      children: ["Team Visa Files", "Pending Visa Tasks", "Visa Status"],
    },
    {
      title: "Task Management",
      icon: "ListTodo",
      children: [
        "Create Task",
        "Team Tasks",
        "My Tasks",
        "Overdue Tasks",
        "Completed Tasks",
      ],
    },
    {
      title: "Follow-up Calendar",
      icon: "CalendarDays",
      children: [
        "Today’s Follow-ups",
        "Upcoming Follow-ups",
        "Missed Follow-ups",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Team Lead Report",
        "Team Conversion Report",
        "Follow-up Report",
        "Counsellor Performance",
        "Package Conversion Report",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["My Notifications", "Team Notifications"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  call_center_agent: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "My Call Summary",
        "Assigned Leads",
        "Today’s Follow-ups",
        "Call Target",
      ],
    },
    {
      title: "My Leads",
      icon: "UserRoundCheck",
      children: [
        "New Leads",
        "Assigned Leads",
        "Hot Leads",
        "Callback Leads",
        "Unreachable Leads",
        "Not Interested Leads",
      ],
    },
    {
      title: "Call Queue",
      icon: "PhoneForwarded",
      children: ["Today’s Call Queue", "Pending Calls", "Priority Calls"],
    },
    {
      title: "Call Logs",
      icon: "PhoneCall",
      children: [
        "All Call Logs",
        "Successful Calls",
        "Missed Calls",
        "Failed Calls",
      ],
    },
    {
      title: "Follow-ups",
      icon: "CalendarClock",
      children: [
        "Today’s Follow-ups",
        "Upcoming Follow-ups",
        "Missed Follow-ups",
      ],
    },
    {
      title: "Service Information",
      icon: "Info",
      children: ["View Basic Services", "View Basic Packages"],
    },
    {
      title: "Lead Transfer",
      icon: "ArrowRightLeft",
      children: [
        "Qualified Leads",
        "Transfer to Counsellor",
        "Transfer History",
      ],
    },
    {
      title: "Notes",
      icon: "NotebookPen",
      children: ["Call Notes", "Lead Notes"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: ["My Call Report", "My Lead Report", "My Follow-up Report"],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  counsellor: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Counselling Overview",
        "Assigned Leads",
        "Follow-ups",
        "Student Conversion",
      ],
    },
    {
      title: "My Leads",
      icon: "UserRoundCheck",
      children: [
        "Assigned Leads",
        "Hot Leads",
        "Follow-up Leads",
        "Converted Leads",
        "Lost Leads",
      ],
    },
    {
      title: "Counselling",
      icon: "MessagesSquare",
      children: [
        "Counselling Sessions",
        "Counselling Notes",
        "Appointment Schedule",
        "Student Preferences",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: [
        "My Students",
        "Add Student",
        "Student Profile",
        "Student Timeline",
      ],
    },
    {
      title: "Country & Course Preference",
      icon: "MapPinned",
      children: [
        "Country Selection",
        "University Preference",
        "Course Preference",
        "Budget Preference",
      ],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "View Services",
        "View Packages",
        "Recommend Package",
        "Recommended Package History",
      ],
    },
    {
      title: "Student Package",
      icon: "ClipboardCheck",
      children: [
        "Assigned Student Packages",
        "Package Payment Status",
        "Package Notes",
      ],
    },
    {
      title: "Document Request",
      icon: "FileUp",
      children: [
        "Required Documents",
        "Pending Documents",
        "Uploaded Documents",
      ],
    },
    {
      title: "Application Tracking",
      icon: "FileSearch",
      children: [
        "My Student Applications",
        "Application Status",
        "Offer Letter Status",
      ],
    },
    {
      title: "Visa Tracking",
      icon: "Plane",
      children: ["My Student Visa Status", "Visa Progress View"],
    },
    {
      title: "Payment View",
      icon: "Wallet",
      children: [
        "Student Payment Summary",
        "Due Payment View",
        "Package Payment View",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "My Tasks",
        "Today’s Follow-ups",
        "Upcoming Follow-ups",
        "Missed Follow-ups",
      ],
    },
    {
      title: "Communication",
      icon: "MessageCircle",
      children: ["Student Messages", "Email/SMS/WhatsApp Logs"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "My Lead Report",
        "My Conversion Report",
        "My Follow-up Report",
        "My Student Report",
        "My Package Conversion Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  admission_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Admission Overview",
        "Assigned Applications",
        "Pending Applications",
        "Offer Summary",
      ],
    },
    {
      title: "Assigned Students",
      icon: "GraduationCap",
      children: [
        "New Assigned Students",
        "Student Profiles",
        "Student Timeline",
      ],
    },
    {
      title: "Applications",
      icon: "FileText",
      children: [
        "All Applications",
        "Create Application",
        "Draft Applications",
        "Submitted Applications",
        "Pending Applications",
      ],
    },
    {
      title: "University & Course",
      icon: "School",
      children: [
        "Selected Universities",
        "Course Details",
        "Application Requirements",
      ],
    },
    {
      title: "Student Package View",
      icon: "PackageCheck",
      children: ["Assigned Services", "Assigned Packages", "Package Status"],
    },
    {
      title: "Document Checklist",
      icon: "ListChecks",
      children: [
        "Required Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Application Status",
      icon: "ClipboardList",
      children: [
        "Eligibility Check",
        "Application Submitted",
        "Conditional Offer",
        "Unconditional Offer",
        "Rejected Application",
      ],
    },
    {
      title: "Offer Letters",
      icon: "FileBadge",
      children: [
        "Pending Offer Letters",
        "Received Offer Letters",
        "Conditional Offers",
        "Unconditional Offers",
      ],
    },
    {
      title: "Communication",
      icon: "MessageCircle",
      children: [
        "Student Communication",
        "University Communication",
        "Internal Notes",
      ],
    },
    {
      title: "Forward to Visa",
      icon: "Send",
      children: [
        "Visa Ready Students",
        "Forwarded Students",
        "Forwarding History",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "My Tasks",
        "Application Follow-ups",
        "Missing Document Follow-ups",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Application Report",
        "Offer Letter Report",
        "Pending Document Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  visa_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Visa Overview",
        "Assigned Visa Files",
        "Pending Files",
        "Visa Result Summary",
      ],
    },
    {
      title: "Assigned Students",
      icon: "GraduationCap",
      children: ["New Visa Students", "Student Profiles", "Admission Details"],
    },
    {
      title: "Visa Files",
      icon: "Plane",
      children: [
        "All Visa Files",
        "Create Visa File",
        "Pending Visa Files",
        "Submitted Visa Files",
      ],
    },
    {
      title: "Student Package View",
      icon: "PackageCheck",
      children: [
        "Assigned Services",
        "Assigned Packages",
        "Visa Package Status",
      ],
    },
    {
      title: "Visa Checklist",
      icon: "ListChecks",
      children: [
        "Required Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Visa Status",
      icon: "ClipboardList",
      children: [
        "File Preparation",
        "Medical Status",
        "Biometric Status",
        "Interview Status",
        "Submission Status",
      ],
    },
    {
      title: "Visa Result",
      icon: "BadgeCheck",
      children: [
        "Approved Visas",
        "Refused Visas",
        "Withdrawn Files",
        "Re-application Files",
      ],
    },
    {
      title: "Document Management",
      icon: "FolderOpen",
      children: [
        "Visa Documents",
        "Financial Documents",
        "Sponsor Documents",
        "Passport Documents",
      ],
    },
    {
      title: "Communication",
      icon: "MessageCircle",
      children: [
        "Student Communication",
        "Internal Notes",
        "Embassy/Immigration Notes",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: ["My Tasks", "Visa Follow-ups", "Missing Document Follow-ups"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Visa File Report",
        "Visa Approval Report",
        "Visa Refusal Report",
        "Pending Visa Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  accounts_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Finance Overview",
        "Revenue Summary",
        "Due Summary",
        "Payment Summary",
      ],
    },
    {
      title: "Services, Products & Packages",
      icon: "Package",
      children: [
        "Service List",
        "Product List",
        "Package List",
        "Assign Service to Student",
        "Assign Package to Student",
      ],
    },
    {
      title: "Student Payments",
      icon: "WalletCards",
      children: [
        "All Payments",
        "Add Payment",
        "Payment History",
        "Payment Verification",
      ],
    },
    {
      title: "Package Payments",
      icon: "PackageCheck",
      children: [
        "Package Invoices",
        "Package Payment History",
        "Partial Payments",
        "Package Due Payments",
      ],
    },
    {
      title: "Invoices",
      icon: "Receipt",
      children: [
        "All Invoices",
        "Create Invoice",
        "Service Invoice",
        "Package Invoice",
        "Pending Invoices",
        "Paid Invoices",
        "Cancelled Invoices",
      ],
    },
    {
      title: "Receipts",
      icon: "FileCheck",
      children: ["Generate Receipt", "Receipt List", "Download Receipt"],
    },
    {
      title: "Due Payments",
      icon: "ClockAlert",
      children: ["Due List", "Overdue Payments", "Payment Reminders"],
    },
    {
      title: "Service Charges",
      icon: "BadgeDollarSign",
      children: [
        "Add Service Charge",
        "Charge Categories",
        "Student-wise Charges",
      ],
    },
    {
      title: "Discount Management",
      icon: "Percent",
      children: ["Apply Discount", "Discount Approval", "Discount History"],
    },
    {
      title: "Tax/VAT",
      icon: "Landmark",
      children: ["Tax/VAT Settings View", "Tax/VAT Report"],
    },
    {
      title: "Refunds",
      icon: "Undo2",
      children: [
        "Refund Requests",
        "Approved Refunds",
        "Rejected Refunds",
        "Refund History",
      ],
    },
    {
      title: "Agent Commission",
      icon: "Handshake",
      children: [
        "Commission List",
        "Service-wise Commission",
        "Package-wise Commission",
        "Pending Commission",
        "Paid Commission",
        "Commission Statement",
      ],
    },
    {
      title: "Expense Management",
      icon: "Banknote",
      children: ["Add Expense", "Expense Categories", "Expense Report"],
    },
    {
      title: "Financial Reports",
      icon: "BarChart3",
      children: [
        "Revenue Report",
        "Due Report",
        "Payment Collection Report",
        "Service Sales Report",
        "Package Sales Report",
        "Commission Report",
        "Refund Report",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["Payment Notifications", "Due Reminders"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  marketing_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Marketing Overview",
        "Campaign Summary",
        "Lead Source Summary",
      ],
    },
    {
      title: "Campaigns",
      icon: "Megaphone",
      children: [
        "All Campaigns",
        "Add Campaign",
        "Active Campaigns",
        "Completed Campaigns",
      ],
    },
    {
      title: "Lead Sources",
      icon: "MousePointerClick",
      children: [
        "All Lead Sources",
        "Facebook Leads",
        "Google Leads",
        "Website Leads",
        "Event Leads",
        "Referral Leads",
      ],
    },
    {
      title: "Services & Offers",
      icon: "BadgePercent",
      children: [
        "Promoted Services",
        "Promoted Packages",
        "Campaign Offer List",
      ],
    },
    {
      title: "Landing Page Leads",
      icon: "PanelTop",
      children: [
        "All Landing Leads",
        "New Landing Leads",
        "Assigned Landing Leads",
      ],
    },
    {
      title: "Event Management",
      icon: "CalendarDays",
      children: ["Events", "Expo Leads", "Seminar Leads", "Webinar Leads"],
    },
    {
      title: "Lead Import",
      icon: "Upload",
      children: ["Import Leads", "Import History", "Duplicate Check"],
    },
    {
      title: "Campaign Performance",
      icon: "TrendingUp",
      children: [
        "Cost Per Lead",
        "Conversion Rate",
        "Campaign ROI",
        "Source-wise Performance",
        "Package Conversion",
      ],
    },
    {
      title: "Marketing Reports",
      icon: "BarChart3",
      children: [
        "Campaign Report",
        "Lead Source Report",
        "Conversion Report",
        "Event Report",
        "Package Campaign Report",
      ],
    },
    {
      title: "Task Management",
      icon: "ListTodo",
      children: ["My Marketing Tasks", "Campaign Tasks", "Follow-ups"],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["Campaign Notifications", "Lead Notifications"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  agent: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Agent Overview",
        "Submitted Students",
        "Application Summary",
        "Commission Summary",
      ],
    },
    {
      title: "My Students",
      icon: "GraduationCap",
      children: [
        "All Students",
        "Add Student",
        "Active Students",
        "Pending Students",
      ],
    },
    {
      title: "Submit Lead",
      icon: "UserPlus",
      children: ["Add New Lead", "Lead Submission History"],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "Allowed Services",
        "Allowed Packages",
        "Package Details",
        "Commission-Based Packages",
      ],
    },
    {
      title: "Student Documents",
      icon: "FolderOpen",
      children: [
        "Upload Documents",
        "Pending Documents",
        "Rejected Documents",
        "Verified Documents",
      ],
    },
    {
      title: "Application Status",
      icon: "FileSearch",
      children: [
        "Submitted Applications",
        "Pending Applications",
        "Offer Letter Status",
      ],
    },
    {
      title: "Visa Status",
      icon: "Plane",
      children: ["Visa Progress", "Visa Approved", "Visa Refused"],
    },
    {
      title: "Commission",
      icon: "BadgeDollarSign",
      children: [
        "Commission Summary",
        "Service-wise Commission",
        "Package-wise Commission",
        "Pending Commission",
        "Paid Commission",
      ],
    },
    {
      title: "Messages",
      icon: "MessageCircle",
      children: ["Company Messages", "Student Updates", "Support Requests"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "My Student Report",
        "My Application Report",
        "My Package Report",
        "My Commission Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  student: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Application Overview",
        "Visa Overview",
        "Payment Summary",
        "Pending Tasks",
      ],
    },
    {
      title: "My Profile",
      icon: "User",
      children: [
        "Personal Information",
        "Contact Information",
        "Academic Information",
        "Passport Information",
      ],
    },
    {
      title: "My Services & Packages",
      icon: "PackageCheck",
      children: [
        "Purchased Services",
        "Assigned Packages",
        "Package Details",
        "Service Status",
      ],
    },
    {
      title: "My Applications",
      icon: "FileText",
      children: [
        "Application List",
        "University Details",
        "Course Details",
        "Application Status",
      ],
    },
    {
      title: "Offer Letters",
      icon: "FileBadge",
      children: [
        "Conditional Offer",
        "Unconditional Offer",
        "Offer Letter Download",
      ],
    },
    {
      title: "Visa Status",
      icon: "Plane",
      children: [
        "Visa Checklist",
        "Visa Progress",
        "Medical Status",
        "Biometric Status",
        "Visa Result",
      ],
    },
    {
      title: "Documents",
      icon: "FolderOpen",
      children: [
        "Upload Documents",
        "Required Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Payments",
      icon: "WalletCards",
      children: [
        "Invoice List",
        "Package Invoice",
        "Payment History",
        "Due Payments",
        "Receipt Download",
      ],
    },
    {
      title: "Tasks",
      icon: "ListTodo",
      children: [
        "Pending Tasks",
        "Completed Tasks",
        "Missing Document Requests",
      ],
    },
    {
      title: "Messages",
      icon: "MessageCircle",
      children: [
        "Counsellor Messages",
        "Admission Messages",
        "Visa Messages",
        "Support Messages",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["All Notifications"] },
    {
      title: "Support",
      icon: "LifeBuoy",
      children: ["Create Support Request", "Request History"],
    },
    {
      title: "Profile Settings",
      icon: "Settings",
      children: ["Change Password", "Logout"],
    },
  ],

  support_staff: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: ["Office Overview", "Today’s Appointments", "New Enquiries"],
    },
    {
      title: "Enquiries",
      icon: "Inbox",
      children: [
        "Add Enquiry",
        "Walk-in Enquiries",
        "Phone Enquiries",
        "Online Enquiries",
      ],
    },
    {
      title: "Appointments",
      icon: "CalendarDays",
      children: [
        "Book Appointment",
        "Today’s Appointments",
        "Upcoming Appointments",
      ],
    },
    {
      title: "Service Information",
      icon: "Info",
      children: ["View Basic Services", "View Basic Packages"],
    },
    {
      title: "Student Basic Info",
      icon: "GraduationCap",
      children: [
        "Add Student",
        "Update Contact Info",
        "View Assigned Students",
      ],
    },
    {
      title: "Document Collection",
      icon: "FileUp",
      children: ["Upload Documents", "Pending Documents", "Received Documents"],
    },
    {
      title: "Assign to Counsellor",
      icon: "UserCheck",
      children: ["New Assignment", "Assignment History"],
    },
    {
      title: "Communication Logs",
      icon: "NotebookPen",
      children: ["Call Notes", "Visit Notes", "Message Notes"],
    },
    {
      title: "Tasks",
      icon: "ListTodo",
      children: ["My Tasks", "Pending Tasks", "Completed Tasks"],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  document_verification_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Document Overview",
        "Pending Verification",
        "Rejected Documents",
      ],
    },
    {
      title: "Document Queue",
      icon: "Inbox",
      children: ["New Documents", "Pending Documents", "Priority Documents"],
    },
    {
      title: "Student Package View",
      icon: "PackageCheck",
      children: [
        "Assigned Services",
        "Assigned Packages",
        "Required Documents by Package",
      ],
    },
    {
      title: "Verification",
      icon: "BadgeCheck",
      children: ["Verify Document", "Reject Document", "Request Correction"],
    },
    {
      title: "Student Documents",
      icon: "FolderOpen",
      children: [
        "Academic Documents",
        "Passport Documents",
        "Financial Documents",
        "Visa Documents",
      ],
    },
    {
      title: "Document Checklist",
      icon: "ListChecks",
      children: [
        "Required Documents",
        "Missing Documents",
        "Completed Checklist",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Verification Report",
        "Pending Document Report",
        "Rejection Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  system_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: ["System Overview", "Server Status", "Integration Status"],
    },
    {
      title: "System Configuration",
      icon: "Settings",
      children: [
        "General Settings",
        "Environment Settings",
        "Maintenance Mode",
      ],
    },
    {
      title: "Module Configuration",
      icon: "SlidersHorizontal",
      children: [
        "Services Module Settings",
        "Product Module Settings",
        "Package Module Settings",
      ],
    },
    {
      title: "Integration Settings",
      icon: "Plug",
      children: [
        "Email Integration",
        "SMS Integration",
        "WhatsApp Integration",
        "Payment Gateway",
        "API Keys",
      ],
    },
    {
      title: "Security Settings",
      icon: "LockKeyhole",
      children: [
        "Password Policy",
        "Login Security",
        "Two-Factor Authentication",
        "IP Restriction",
      ],
    },
    {
      title: "Backup Management",
      icon: "DatabaseBackup",
      children: [
        "Backup List",
        "Create Backup",
        "Restore Backup",
        "Backup Schedule",
      ],
    },
    {
      title: "Logs",
      icon: "ScrollText",
      children: ["Error Logs", "Login Logs", "API Logs", "Email/SMS Logs"],
    },
    {
      title: "API Management",
      icon: "Webhook",
      children: ["API Settings", "API Usage", "API Tokens", "Webhooks"],
    },
    {
      title: "Storage Management",
      icon: "HardDrive",
      children: ["File Storage", "Storage Usage", "Cleanup Tools"],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["System Alerts", "Error Alerts"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],
};

import { MenuModule, MenuItem } from "@/types/menu.types";

// URL mapping for company admin routes
const companyAdminUrlMap: Record<string, string> = {
  "Dashboard": "dashboard",
  "Company Profile": "company-profile",
  "Branch Management": "branch-management",
  "User Management": "user-management",
  "Role & Permission": "role-permission",
  "Lead Management": "lead-management",
  "Call Center": "call-center",
  "Counselling": "counselling",
  "Student Management": "student-management",
  "Services, Products & Packages": "services-products-packages",
  "Student Service Assignment": "student-service-assignment",
  "Application / Admission": "application-admission",
  "Visa Processing": "visa-processing",
  "Document Management": "document-management",
  "Accounts & Payments": "accounts-payments",
  "Agent/Sub-Agent": "agent-sub-agent",
  "Marketing": "marketing",
  "Task & Follow-up": "task-followup",
  "Notifications": "notifications",
  "Reports & Analytics": "reports-analytics",
  "Settings": "settings",
  "Audit Logs": "audit-logs",
  "Subscription": "subscription",
  "Profile": "profile",
};

// Child URL mapping for company admin
const companyAdminChildUrlMap: Record<string, Record<string, string>> = {
  "Dashboard": {
    "Company Overview": "company-overview",
    "Lead Summary": "lead-summary",
    "Student Summary": "student-summary",
    "Application Summary": "application-summary",
    "Visa Summary": "visa-summary",
    "Payment Summary": "payment-summary",
  },
  "Company Profile": {
    "Company Information": "company-information",
    "Logo & Branding": "logo-branding",
    "Contact Details": "contact-details",
    "Business Settings": "business-settings",
  },
  "Branch Management": {
    "All Branches": "all-branches",
    "Add New Branch": "add-new-branch",
    "Branch Users": "branch-users",
    "Branch Performance": "branch-performance",
  },
  "User Management": {
    "All Users": "all-users",
    "Add New User": "add-new-user",
    "Role Assignment": "role-assignment",
    "User Activity": "user-activity",
    "Deactivated Users": "deactivated-users",
  },
  "Role & Permission": {
    "Role List": "role-list",
    "Permission Matrix": "permission-matrix",
    "Custom Permission": "custom-permission",
    "Menu Access Control": "menu-access-control",
  },
  "Lead Management": {
    "All Leads": "all-leads",
    "Add New Lead": "add-new-lead",
    "Assigned Leads": "assigned-leads",
    "Unassigned Leads": "unassigned-leads",
    "Duplicate Leads": "duplicate-leads",
    "Lead Import": "lead-import",
    "Lead Source": "lead-source",
    "Lead Pipeline": "lead-pipeline",
    "Lead Status": "lead-status",
    "Lead Export": "lead-export",
    "Lead Conversion": "lead-conversion",
    "Hot Leads": "hot-leads",
    "New Leads": "new-leads",
    "Follow-up Leads": "follow-up-leads",
    "Lost Leads": "lost-leads",
    "Converted Leads": "converted-leads",
  },
  "Call Center": {
    "Call Queue": "call-queue",
    "Call Logs": "call-logs",
    "Callback List": "callback-list",
    "Call Status": "call-status",
    "Agent Performance": "agent-performance",
  },
  "Counselling": {
    "Counselling Leads": "counselling-leads",
    "Student Conversion": "student-conversion",
    "Counselling Notes": "counselling-notes",
    "Follow-up Schedule": "follow-up-schedule",
    "Appointment List": "appointment-list",
    "Eligibility Assessment": "eligibility-assessment",
    "Shortlist Builder": "shortlist-builder",
    "Counsellor Performance": "counsellor-performance",
  },
  "Student Management": {
    "All Students": "all-students",
    "Add Student": "add-student",
    "Active Students": "active-students",
    "Inactive Students": "inactive-students",
    "Student Timeline": "student-timeline",
  },
  "Services, Products & Packages": {
    "All Services": "all-services",
    "Add Service": "add-service",
    "Service Categories": "service-categories",
    "All Products": "all-products",
    "Add Product": "add-product",
    "Product Categories": "product-categories",
    "All Packages": "all-packages",
    "Add Package": "add-package",
    "Package Builder": "package-builder",
    "Pricing Rules": "pricing-rules",
    "Discount Settings": "discount-settings",
    "Tax/VAT Settings": "tax-vat-settings",
  },
  "Student Service Assignment": {
    "Assign Service to Student": "assign-service-to-student",
    "Assign Package to Student": "assign-package-to-student",
    "Student Purchased Services": "student-purchased-services",
    "Student Package History": "student-package-history",
  },
  "Application / Admission": {
    "All Applications": "all-applications",
    "New Application": "new-application",
    "Pending Applications": "pending-applications",
    "Submitted Applications": "submitted-applications",
    "Offer Letters": "offer-letters",
    "Admission Status": "admission-status",
  },
  "Visa Processing": {
    "Visa Files": "visa-files",
    "Visa Checklist": "visa-checklist",
    "Pending Visa Files": "pending-visa-files",
    "Submitted Visa Files": "submitted-visa-files",
    "Visa Approved": "visa-approved",
    "Visa Refused": "visa-refused",
  },
  "Document Management": {
    "All Documents": "all-documents",
    "Pending Documents": "pending-documents",
    "Verified Documents": "verified-documents",
    "Rejected Documents": "rejected-documents",
    "Document Checklist": "document-checklist",
  },
  "Accounts & Payments": {
    "Dashboard": "dashboard",
    "Student Payments": "student-payments",
    "Invoices": "invoices",
    "Receipts": "receipts",
    "Due Payments": "due-payments",
    "Refunds": "refunds",
    "Service Charges": "service-charges",
    "Package Payments": "package-payments",
    "Expenses": "expenses",
    "Add Expense": "add-expense",
    "Expense Categories": "expense-categories",
    "Agent Commissions": "agent-commissions",
  },
  "Agent/Sub-Agent": {
    "All Agents": "all-agents",
    "Add Agent": "add-agent",
    "Agent Leads": "agent-leads",
    "Agent Students": "agent-students",
    "Agent Commission": "agent-commission",
    "Agent Performance": "agent-performance",
    "Sub-Agents": "sub-agents",
    "Add Sub-Agent": "add-sub-agent",
    "Sub-Agent Performance": "sub-agent-performance",
  },
  "Marketing": {
    "Campaigns": "campaigns",
    "Add Campaign": "add-campaign",
    "Lead Sources": "lead-sources",
    "Landing Page Leads": "landing-page-leads",
    "Event Leads": "event-leads",
    "Campaign Performance": "campaign-performance",
    "Email Templates": "email-templates",
    "SMS Templates": "sms-templates",
    "WhatsApp Templates": "whatsapp-templates",
    "Bulk Messaging": "bulk-messaging",
  },
  "Task & Follow-up": {
    "My Tasks": "my-tasks",
    "Team Tasks": "team-tasks",
    "Overdue Tasks": "overdue-tasks",
    "Follow-up Calendar": "follow-up-calendar",
  },
  "Notifications": {
    "All Notifications": "all-notifications",
    "Email Notifications": "email-notifications",
    "SMS Notifications": "sms-notifications",
    "WhatsApp Notifications": "whatsapp-notifications",
  },
  "Reports & Analytics": {
    "Lead Report": "lead-report",
    "Counsellor Report": "counsellor-report",
    "Admission Report": "admission-report",
    "Visa Report": "visa-report",
    "Payment Report": "payment-report",
    "Service Sales Report": "service-sales-report",
    "Package Sales Report": "package-sales-report",
    "Agent Report": "agent-report",
    "Marketing Report": "marketing-report",
    "Custom Report Builder": "custom-report-builder",
  },
  "Settings": {
    "Company Settings": "company-settings",
    "Workflow Settings": "workflow-settings",
    "Status Settings": "status-settings",
    "Notification Settings": "notification-settings",
    "Invoice Settings": "invoice-settings",
    "Service Settings": "service-settings",
  },
  "Audit Logs": {
    "User Activity": "user-activity",
    "Lead Activity": "lead-activity",
    "Payment Activity": "payment-activity",
    "Document Activity": "document-activity",
    "Service/Package Activity": "service-package-activity",
  },
  "Subscription": {
    "Current Plan": "current-plan",
    "Usage Limit": "usage-limit",
    "Billing History": "billing-history",
    "Upgrade Plan": "upgrade-plan",
  },
  "Profile": {
    "My Profile": "my-profile",
    "Change Password": "change-password",
    "Logout": "logout",
  },
};

// URL mapping for branch admin routes
const branchAdminUrlMap: Record<string, string> = {
  "Dashboard": "dashboard",
  "Branch Profile": "branch-profile",
  "Branch Users": "branch-users",
  "Lead Management": "lead-management",
  "Call Center": "call-center",
  "Counselling": "counselling",
  "Student Management": "student-management",
  "Services & Packages": "services-packages",
  "Application / Admission": "application-admission",
  "Visa Processing": "visa-processing",
  "Document Management": "document-management",
  "Accounts View": "accounts-view",
  "Agent/Sub-Agent": "agent-sub-agent",
  "Task & Follow-up": "task-followup",
  "Reports": "reports",
  "Notifications": "notifications",
  "Profile": "profile",
};

// Child URL mapping for branch admin
const branchAdminChildUrlMap: Record<string, Record<string, string>> = {
  "Dashboard": {
    "Branch Overview": "branch-overview",
    "Lead Summary": "lead-summary",
    "Student Summary": "student-summary",
    "Team Summary": "team-summary",
    "Payment Summary": "payment-summary",
  },
  "Branch Profile": {
    "Branch Information": "branch-information",
    "Contact Details": "contact-details",
    "Branch Settings": "branch-settings",
  },
  "Branch Users": {
    "All Branch Users": "all-branch-users",
    "Add User": "add-user",
    "Assign Role": "assign-role",
    "User Activity": "user-activity",
  },
  "Lead Management": {
    "Branch Leads": "branch-leads",
    "Add Lead": "add-lead",
    "Assigned Leads": "assigned-leads",
    "Unassigned Leads": "unassigned-leads",
    "Duplicate Leads": "duplicate-leads",
  },
  "Call Center": {
    "Branch Call Queue": "branch-call-queue",
    "Call Logs": "call-logs",
    "Callback List": "callback-list",
    "Agent Performance": "agent-performance",
  },
  "Counselling": {
    "Branch Counselling Leads": "branch-counselling-leads",
    "Follow-ups": "follow-ups",
    "Counselling Notes": "counselling-notes",
    "Converted Students": "converted-students",
  },
  "Student Management": {
    "Branch Students": "branch-students",
    "Student Profiles": "student-profiles",
    "Student Timeline": "student-timeline",
  },
  "Services & Packages": {
    "View Services": "view-services",
    "View Packages": "view-packages",
    "Assign Package to Branch Student": "assign-package-to-branch-student",
    "Branch Package History": "branch-package-history",
  },
  "Application / Admission": {
    "Branch Applications": "branch-applications",
    "Pending Applications": "pending-applications",
    "Submitted Applications": "submitted-applications",
    "Offer Letters": "offer-letters",
  },
  "Visa Processing": {
    "Branch Visa Files": "branch-visa-files",
    "Pending Visa Files": "pending-visa-files",
    "Submitted Files": "submitted-files",
    "Visa Results": "visa-results",
  },
  "Document Management": {
    "Branch Documents": "branch-documents",
    "Pending Documents": "pending-documents",
    "Verified Documents": "verified-documents",
    "Rejected Documents": "rejected-documents",
  },
  "Accounts View": {
    "Payment Summary": "payment-summary",
    "Due Payment List": "due-payment-list",
    "Invoice View": "invoice-view",
    "Receipt View": "receipt-view",
    "Package Payment View": "package-payment-view",
  },
  "Agent/Sub-Agent": {
    "Branch Agents": "branch-agents",
    "Agent Leads": "agent-leads",
    "Agent Students": "agent-students",
    "Agent Performance": "agent-performance",
  },
  "Task & Follow-up": {
    "Branch Tasks": "branch-tasks",
    "Team Tasks": "team-tasks",
    "Overdue Tasks": "overdue-tasks",
    "Follow-up Calendar": "follow-up-calendar",
  },
  "Reports": {
    "Branch Lead Report": "branch-lead-report",
    "Branch Student Report": "branch-student-report",
    "Team Report": "team-report",
    "Admission Report": "admission-report",
    "Visa Report": "visa-report",
    "Payment Summary": "payment-summary",
    "Package Sales Report": "package-sales-report",
  },
  "Notifications": {
    "Branch Notifications": "branch-notifications",
    "Team Notifications": "team-notifications",
  },
  "Profile": {
    "My Profile": "my-profile",
    "Change Password": "change-password",
    "Logout": "logout",
  },
};

const studentUrlMap: Record<string, string> = {
  "Dashboard": "dashboard",
  "My Profile": "my-profile",
  "My Services & Packages": "services-packages",
  "My Applications": "applications",
  "Offer Letters": "offer-letters",
  "Visa Status": "visa",
  "Documents": "documents",
  "Payments": "payments",
  "Tasks": "tasks",
  "Messages": "messages",
  "Notifications": "notifications",
  "Support": "support",
  "Profile Settings": "profile-settings",
};

const studentChildUrlMap: Record<string, Record<string, string>> = {
  "Dashboard": {
    "Application Overview": "application-overview",
    "Visa Overview": "visa-overview",
    "Payment Summary": "payment-summary",
    "Pending Tasks": "pending-tasks",
  },
  "My Profile": {
    "Personal Information": "personal-information",
    "Contact Information": "contact-information",
    "Academic Information": "academic-information",
    "Passport Information": "passport-information",
  },
  "My Services & Packages": {
    "Purchased Services": "purchased-services",
    "Assigned Packages": "assigned-packages",
    "Package Details": "package-details",
    "Service Status": "service-status",
  },
  "My Applications": {
    "Application List": "application-list",
    "University Details": "university-details",
    "Course Details": "course-details",
    "Application Status": "application-status",
  },
  "Offer Letters": {
    "Conditional Offer": "conditional-offer",
    "Unconditional Offer": "unconditional-offer",
    "Offer Letter Download": "offer-letter-download",
  },
  "Visa Status": {
    "Visa Checklist": "visa-checklist",
    "Visa Progress": "visa-progress",
    "Medical Status": "medical-status",
    "Biometric Status": "biometric-status",
    "Visa Result": "visa-result",
  },
  "Documents": {
    "Upload Documents": "upload-documents",
    "Required Documents": "required-documents",
    "Verified Documents": "verified-documents",
    "Rejected Documents": "rejected-documents",
  },
  "Payments": {
    "Invoice List": "invoice-list",
    "Package Invoice": "package-invoice",
    "Payment History": "payment-history",
    "Due Payments": "due-payments",
    "Receipt Download": "receipt-download",
  },
  "Tasks": {
    "Pending Tasks": "pending-tasks",
    "Completed Tasks": "completed-tasks",
    "Missing Document Requests": "missing-document-requests",
  },
  "Messages": {
    "Counsellor Messages": "counsellor-messages",
    "Admission Messages": "admission-messages",
    "Visa Messages": "visa-messages",
    "Support Messages": "support-messages",
  },
  "Notifications": {
    "All Notifications": "all-notifications",
  },
  "Support": {
    "Create Support Request": "create-support-request",
    "Request History": "request-history",
  },
  "Profile Settings": {
    "Change Password": "change-password",
    "Logout": "logout",
  },
};

export function getMenuForRole(role: RoleKey): MenuModule[] {
  const menus = roleMenus[role] || [];
  const isCompanyAdmin = role === "company_admin";
  const isBranchAdmin = role === "branch_admin";
  const isStudent = role === "student";

  const menuTree: MenuItem[] = menus.map((menu, index) => {
    const parentId = `m_${index}`;

    let menuUrl: string;
    if (isCompanyAdmin && companyAdminUrlMap[menu.title]) {
      menuUrl = `/company-admin/${companyAdminUrlMap[menu.title]}`;
    } else if (isBranchAdmin && branchAdminUrlMap[menu.title]) {
      menuUrl = `/branch-admin/${branchAdminUrlMap[menu.title]}`;
    } else if (isStudent && studentUrlMap[menu.title]) {
      menuUrl = `/portal/${studentUrlMap[menu.title]}`;
    } else {
      menuUrl = `/${menu.title.toLowerCase().replace(/\s+/g, "-")}`;
    }

    return {
      id: parentId,
      title: menu.title,
      url: menuUrl,
      icon: menu.icon,
      order: index + 1,
      isVisible: true,
      parentId: null,
      permissions: [],
      children: menu.children.map((child, cIndex) => {
        const childTitle = typeof child === "string" ? child : child.title;
        const childIcon = typeof child === "object" ? child.icon : undefined;

        let childUrl: string;
        if (isCompanyAdmin && companyAdminChildUrlMap[menu.title]?.[childTitle]) {
          childUrl = `/company-admin/${companyAdminUrlMap[menu.title]}/${companyAdminChildUrlMap[menu.title][childTitle]}`;
        } else if (isBranchAdmin && branchAdminChildUrlMap[menu.title]?.[childTitle]) {
          childUrl = `/branch-admin/${branchAdminUrlMap[menu.title]}/${branchAdminChildUrlMap[menu.title][childTitle]}`;
        } else if (isStudent && studentChildUrlMap[menu.title]?.[childTitle]) {
          childUrl = `/portal/${studentUrlMap[menu.title]}/${studentChildUrlMap[menu.title][childTitle]}`;
        } else {
          childUrl = `/${menu.title.toLowerCase().replace(/\s+/g, "-")}/${childTitle.toLowerCase().replace(/\s+/g, "-")}`;
        }

        return {
          id: `${parentId}_c_${cIndex}`,
          title: childTitle,
          url: childUrl,
          icon: childIcon,
          order: cIndex + 1,
          isVisible: true,
          parentId: parentId,
          permissions: [],
          children: [],
        };
      }),
    };
  });

  return [
    {
      moduleId: `mod_${role}`,
      moduleName: "Main",
      moduleDescription: `${role} module`,
      menuTree: menuTree,
    },
  ];
}
