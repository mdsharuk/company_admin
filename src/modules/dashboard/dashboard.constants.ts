import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CheckCircle2,
  DollarSign,
  Clock,
} from "lucide-react";

export const SAAS_DASHBOARD_STATS = [
  {
    title: "Total Companies",
    value: "124",
    change: "+12%",
    changeType: "up" as const,
    icon: Building2,
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    title: "Active Subscriptions",
    value: "98",
    change: "+8%",
    changeType: "up" as const,
    icon: CheckCircle2,
    iconBg: "bg-gradient-to-br from-green-500 to-green-600",
  },
  {
    title: "Monthly Revenue",
    value: "$52,400",
    change: "+15%",
    changeType: "up" as const,
    icon: DollarSign,
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    title: "Trial Companies",
    value: "18",
    change: "+3",
    changeType: "neutral" as const,
    icon: Clock,
    iconBg: "bg-gradient-to-br from-yellow-500 to-yellow-600",
  },
];

export const RECENT_SIGNUPS = [
  { id: "1", name: "Global Education Hub", email: "admin@globaleduhub.com", plan: "Professional", status: "Active", signupDate: "Jul 10, 2026" },
  { id: "2", name: "Pacific Study Consultants", email: "info@pacificstudy.com", plan: "Business", status: "Active", signupDate: "Jul 8, 2026" },
  { id: "3", name: "NextGen Education", email: "hello@nextgenedu.com", plan: "Starter", status: "Trial", signupDate: "Jul 6, 2026" },
  { id: "4", name: "Bright Future Academy", email: "contact@brightfuture.edu", plan: "Professional", status: "Active", signupDate: "Jul 4, 2026" },
  { id: "5", name: "Overseas Pathway", email: "support@overseaspath.com", plan: "Starter", status: "Trial", signupDate: "Jul 2, 2026" },
  { id: "6", name: "EduVista International", email: "admin@eduvista.com", plan: "Enterprise", status: "Active", signupDate: "Jul 1, 2026" },
  { id: "7", name: "ScholarHub Global", email: "info@scholarhub.com", plan: "Business", status: "Active", signupDate: "Jun 28, 2026" },
  { id: "8", name: "Academic Pathways Inc", email: "contact@academicpathways.com", plan: "Professional", status: "Active", signupDate: "Jun 25, 2026" },
  { id: "9", name: "StudyNest International", email: "hello@studynest.com", plan: "Starter", status: "Trial", signupDate: "Jun 22, 2026" },
  { id: "10", name: "Edvisors Consulting", email: "admin@edvisors.com", plan: "Enterprise", status: "Active", signupDate: "Jun 20, 2026" },
  { id: "11", name: "Global Study Partners", email: "info@globalstudypartners.com", plan: "Business", status: "Active", signupDate: "Jun 18, 2026" },
  { id: "12", name: "ProStudy Academy", email: "contact@prostudy.com", plan: "Professional", status: "Active", signupDate: "Jun 15, 2026" },
  { id: "13", name: "Meridian Education", email: "support@meridianedu.com", plan: "Starter", status: "Trial", signupDate: "Jun 12, 2026" },
  { id: "14", name: "Elite Scholars Group", email: "admin@elitescholars.com", plan: "Enterprise", status: "Active", signupDate: "Jun 10, 2026" },
  { id: "15", name: "Worldwide Study Hub", email: "info@worldwistudy.com", plan: "Business", status: "Active", signupDate: "Jun 8, 2026" },
  { id: "16", name: "FutureReady Education", email: "hello@futureready.com", plan: "Professional", status: "Active", signupDate: "Jun 5, 2026" },
  { id: "17", name: "Gateway Global Studies", email: "contact@gatewayglobal.com", plan: "Starter", status: "Trial", signupDate: "Jun 2, 2026" },
  { id: "18", name: "Pinnacle Education Group", email: "admin@pinnacleedu.com", plan: "Enterprise", status: "Active", signupDate: "May 28, 2026" },
  { id: "19", name: "Academy Connect Plus", email: "info@academyconnect.com", plan: "Business", status: "Active", signupDate: "May 25, 2026" },
  { id: "20", name: "EduCompass Worldwide", email: "support@educompass.com", plan: "Professional", status: "Active", signupDate: "May 22, 2026" },
  { id: "21", name: "ScholarFirst Academy", email: "hello@scholarfirst.com", plan: "Starter", status: "Trial", signupDate: "May 20, 2026" },
  { id: "22", name: "Nova Education Partners", email: "admin@novaedu.com", plan: "Business", status: "Active", signupDate: "May 18, 2026" },
  { id: "23", name: "Pathway Education Group", email: "info@pathwayedu.com", plan: "Enterprise", status: "Active", signupDate: "May 15, 2026" },
  { id: "24", name: "StudyGo International", email: "contact@studygo.com", plan: "Professional", status: "Active", signupDate: "May 12, 2026" },
];

export const REVENUE_DATA = [
  { month: "Jan", amount: 32000 },
  { month: "Feb", amount: 35000 },
  { month: "Mar", amount: 38000 },
  { month: "Apr", amount: 41000 },
  { month: "May", amount: 44000 },
  { month: "Jun", amount: 48000 },
  { month: "Jul", amount: 52400 },
];

export const COMPANY_STATUS_BREAKDOWN = [
  { label: "Active", count: 98, color: "#22c55e" },
  { label: "Trial", count: 18, color: "#eab308" },
  { label: "Expired", count: 5, color: "#ef4444" },
  { label: "Suspended", count: 3, color: "#6b7280" },
];

export const LEARNING_RESOURCES = [
  { id: "getting-started", title: "Getting started", subtitle: "Learn how the platform works", icon: "🎯", color: "#0073ea" },
  { id: "help-center", title: "Help center", subtitle: "Learn and get support", icon: "❓", color: "#9775fa" },
];
