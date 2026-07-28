"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const formatLabel = (segment: string): string => {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const breadcrumbMap: Record<string, string> = {
  dashboard: "Dashboard",
  "company-management": "Company Management",
  "subscription-plans": "Subscription Plans",
  "saas-billing": "SAAS Billing",
  "feature-control": "Feature Control",
  "services-module-control": "Services Module Control",
  "system-announcements": "System Announcements",
  "system-settings": "System Settings",
  "support-tickets": "Support Tickets",
  "audit-logs": "Audit Logs",
  "platform-reports": "Platform Reports",
  "branch-management": "Branch Management",
  "all-branches": "All Branches",
  "add-new-branch": "Add New Branch",
  "branch-users": "Branch Users",
  "branch-performance": "Branch Performance",
  "user-management": "User Management",
  "all-users": "All Users",
  "add-new-user": "Add New User",
  "role-assignment": "Role Assignment",
  "user-activity": "User Activity",
  "deactivated-users": "Deactivated Users",
  "role-permission": "Role & Permission",
  "role-list": "Role List",
  "permission-matrix": "Permission Matrix",
  "custom-permission": "Custom Permission",
  "menu-access-control": "Menu Access Control",
  "call-center": "Call Center",
  "call-queue": "Call Queue",
  "call-logs": "Call Logs",
  "callback-list": "Callback List",
  "call-status": "Call Status",
  "agent-performance": "Agent Performance",
  "counselling": "Counselling",
  "counselling-leads": "Counselling Leads",
  "student-conversion": "Student Conversion",
  "counselling-notes": "Counselling Notes",
  "follow-up-schedule": "Follow-up Schedule",
  "appointment-list": "Appointment List",
  "eligibility-assessment": "Eligibility Assessment",
  "shortlist-builder": "Shortlist Builder",
  "counsellor-performance": "Counsellor Performance",
  "student-management": "Student Management",
  "all-students": "All Students",
  "add-student": "Add Student",
  "active-students": "Active Students",
  "inactive-students": "Inactive Students",
  "student-timeline": "Student Timeline",
  "services-products-packages": "Services, Products & Packages",
  "all-services": "All Services",
  "add-service": "Add Service",
  "service-categories": "Service Categories",
  "all-products": "All Products",
  "add-product": "Add Product",
  "product-categories": "Product Categories",
  "all-packages": "All Packages",
  "add-package": "Add Package",
  "package-builder": "Package Builder",
  "pricing-rules": "Pricing Rules",
  "discount-settings": "Discount Settings",
  "tax-vat-settings": "Tax & VAT Settings",
  "student-service-assignment": "Student Service Assignment",
  "assign-service-to-student": "Assign Service to Student",
  "assign-package-to-student": "Assign Package to Student",
  "student-purchased-services": "Student Purchased Services",
  "student-package-history": "Student Package History",
  "application-admission": "Application / Admission",
  "all-applications": "All Applications",
  "new-application": "New Application",
  "pending-applications": "Pending Applications",
  "submitted-applications": "Submitted Applications",
  "offer-letters": "Offer Letters",
  "admission-status": "Admission Status",
  "visa-processing": "Visa Processing",
  "visa-files": "Visa Files",
  "visa-checklist": "Visa Checklist",
  "pending-visa-files": "Pending Visa Files",
  "submitted-visa-files": "Submitted Visa Files",
  "visa-approved": "Visa Approved",
  "visa-refused": "Visa Refused",
  "document-management": "Document Management",
  "all-documents": "All Documents",
  "pending-documents": "Pending Documents",
  "verified-documents": "Verified Documents",
  "rejected-documents": "Rejected Documents",
  "document-checklist": "Document Checklist",
  "accounts-payments": "Accounts & Payments",
  "student-payments": "Student Payments",
  invoices: "Invoices",
  receipts: "Receipts",
  "due-payments": "Due Payments",
  refunds: "Refunds",
  "service-charges": "Service Charges",
  "package-payments": "Package Payments",
  expenses: "Expenses",
  "add-expense": "Add Expense",
  "expense-categories": "Expense Categories",
  "agent-commissions": "Agent Commissions",
  "agent-sub-agent": "Agent / Sub-Agent",
  "all-agents": "All Agents",
  "add-agent": "Add Agent",
  "agent-leads": "Agent Leads",
  "agent-students": "Agent Students",
  "agent-commission": "Agent Commission",
  "sub-agents": "Sub-Agents",
  "add-sub-agent": "Add Sub-Agent",
  "sub-agent-performance": "Sub-Agent Performance",
  marketing: "Marketing",
  campaigns: "Campaigns",
  "lead-sources": "Lead Sources",
  "landing-page-leads": "Landing Page Leads",
  "event-leads": "Event Leads",
  "campaign-performance": "Campaign Performance",
  "add-campaign": "Add Campaign",
  "email-templates": "Email Templates",
  "sms-templates": "SMS Templates",
  "whatsapp-templates": "WhatsApp Templates",
  "bulk-messaging": "Bulk Messaging",
  "task-followup": "Task & Follow-up",
  "my-tasks": "My Tasks",
  "team-tasks": "Team Tasks",
  "overdue-tasks": "Overdue Tasks",
  "follow-up-calendar": "Follow-up Calendar",
  notifications: "Notifications",
  "all-notifications": "All Notifications",
  "email-notifications": "Email Notifications",
  "sms-notifications": "SMS Notifications",
  "whatsapp-notifications": "WhatsApp Notifications",
  "reports-analytics": "Reports & Analytics",
  "lead-report": "Lead Report",
  "counsellor-report": "Counsellor Report",
  "admission-report": "Admission Report",
  "visa-report": "Visa Report",
  "payment-report": "Payment Report",
  "service-sales-report": "Service Sales Report",
  "package-sales-report": "Package Sales Report",
  "agent-report": "Agent Report",
  "marketing-report": "Marketing Report",
  "custom-report-builder": "Custom Report Builder",
  settings: "Settings",
  "company-settings": "Company Settings",
  "workflow-settings": "Workflow Settings",
  "status-settings": "Status Settings",
  "notification-settings": "Notification Settings",
  "invoice-settings": "Invoice Settings",
  "service-settings": "Service Settings",
  subscription: "Subscription",
  "current-plan": "Current Plan",
  "usage-limit": "Usage Limit",
  "billing-history": "Billing History",
  "upgrade-plan": "Upgrade Plan",
  revenue: "Revenue Report",
  "profit-loss": "Profit & Loss Report",
  security: "Security",
  "platform-overview": "Platform Overview",
  "revenue-summary": "Revenue Summary",
  "active-companies": "Active Companies",
  "trial-companies": "Trial Companies",
  "expired-companies": "Expired Companies",
  "system-usage": "System Usage",
  "all-companies": "All Companies",
  "add-new-company": "Add New Company",
  "company-details": "Company Details",
  "suspended-companies": "Suspended Companies",
};

export default function Breadcrumb({
  items,
}: {
  items?: { label: string; href?: string }[];
}) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  // Filter out "(protected)" segment
  const filteredSegments = segments.filter((s) => !s.startsWith("("));

  const breadcrumbs =
    items ||
    filteredSegments.map((segment, index) => ({
      label: breadcrumbMap[segment] || formatLabel(segment),
      href:
        index < filteredSegments.length - 1
          ? `/${filteredSegments.slice(0, index + 1).join("/")}`
          : undefined,
    }));

  if (breadcrumbs.length === 0) return null;

  return (
    <nav className="flex items-center  text-sm text-[#696981]">
      <Link
        href="/"
        className="inline-flex items-center hover:text-violet-600 transition-colors"
      >
        <Home size={14} />
      </Link>
      {breadcrumbs.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={14} className="text-gray-400 shrink-0" />
          {item.href ? (
            <Link
              href={item.href}
              className="inline-flex items-center hover:text-violet-600 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="inline-flex items-center text-[#696981] font-medium">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
