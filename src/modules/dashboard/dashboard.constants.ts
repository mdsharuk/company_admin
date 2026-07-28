import type { LucideIcon } from "lucide-react";
import {
  Users,
  GraduationCap,
  FileText,
  DollarSign,
  UserPlus,
  TrendingUp,
} from "lucide-react";

export const COMPANY_DASHBOARD_STATS = [
  {
    title: "Total Leads",
    value: "1,248",
    change: "+12%",
    changeType: "up" as const,
    icon: UserPlus,
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    title: "Total Students",
    value: "386",
    change: "+8%",
    changeType: "up" as const,
    icon: GraduationCap,
    iconBg: "bg-gradient-to-br from-green-500 to-green-600",
  },
  {
    title: "Active Applications",
    value: "124",
    change: "+15%",
    changeType: "up" as const,
    icon: FileText,
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    title: "Total Revenue",
    value: "$84,200",
    change: "+5%",
    changeType: "up" as const,
    icon: DollarSign,
    iconBg: "bg-gradient-to-br from-yellow-500 to-yellow-600",
  },
];

export const RECENT_LEADS = [
  { id: "1", name: "Ahmad Khan", email: "ahmad.khan@email.com", source: "Website", status: "New", assignedTo: "Sara Ali", createdAt: "Jul 10, 2026" },
  { id: "2", name: "Fatima Zahra", email: "fatima.z@email.com", source: "Referral", status: "Contacted", assignedTo: "Ahmed Raza", createdAt: "Jul 9, 2026" },
  { id: "3", name: "Omar Hassan", email: "omar.h@email.com", source: "Walk-in", status: "Counselling", assignedTo: "Sara Ali", createdAt: "Jul 8, 2026" },
  { id: "4", name: "Ayesha Malik", email: "ayesha.m@email.com", source: "Instagram", status: "New", assignedTo: "Unassigned", createdAt: "Jul 7, 2026" },
  { id: "5", name: "Usman Ali", email: "usman.a@email.com", source: "Facebook", status: "Follow-up", assignedTo: "Ahmed Raza", createdAt: "Jul 6, 2026" },
  { id: "6", name: "Hira Naveed", email: "hira.n@email.com", source: "Google Ads", status: "Converted", assignedTo: "Sara Ali", createdAt: "Jul 5, 2026" },
  { id: "7", name: "Bilal Shah", email: "bilal.s@email.com", source: "Website", status: "New", assignedTo: "Unassigned", createdAt: "Jul 4, 2026" },
  { id: "8", name: "Zainab Fatima", email: "zainab.f@email.com", source: "Referral", status: "Contacted", assignedTo: "Ahmed Raza", createdAt: "Jul 3, 2026" },
];

export const LEAD_STATUS_BREAKDOWN = [
  { label: "New", count: 312, color: "#3b82f6" },
  { label: "Contacted", count: 198, color: "#eab308" },
  { label: "Counselling", count: 145, color: "#a855f7" },
  { label: "Follow-up", count: 89, color: "#f97316" },
  { label: "Converted", count: 420, color: "#22c55e" },
  { label: "Closed", count: 84, color: "#6b7280" },
];

export const APPLICATION_SUMMARY = [
  { month: "Jan", submitted: 18, approved: 12 },
  { month: "Feb", submitted: 22, approved: 15 },
  { month: "Mar", submitted: 28, approved: 19 },
  { month: "Apr", submitted: 32, approved: 24 },
  { month: "May", submitted: 35, approved: 28 },
  { month: "Jun", submitted: 41, approved: 33 },
  { month: "Jul", submitted: 38, approved: 30 },
];

export const LEARNING_RESOURCES = [
  { id: "getting-started", title: "Getting started", subtitle: "Learn how the platform works", icon: "🎯", color: "#0073ea" },
  { id: "help-center", title: "Help center", subtitle: "Learn and get support", icon: "❓", color: "#9775fa" },
];
