// ============================================================================
// types/lead.types.ts - Lead Management Type Definitions
// ============================================================================

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Proposal"
  | "Negotiation"
  | "Converted"
  | "Lost";

export type LeadPriority = "Hot" | "Warm" | "Cold";

export type LeadSource =
  | "Website"
  | "Facebook"
  | "Instagram"
  | "Google Ads"
  | "Referral"
  | "Walk-in"
  | "Agent"
  | "Other";

export interface Lead {
  id: string;
  name: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  email: string;
  phone: string;
  secondaryPhone?: string;
  source: LeadSource;
  status: LeadStatus;
  priority: LeadPriority;
  assignedTo: string;
  assignedToId: string;
  branchId: string;
  branchName: string;
  country: string;
  program: string;
  nationality?: string;
  notes?: string;
  followUpDate?: string;
  lastContactDate?: string;
  isDuplicate: boolean;
  duplicateOfId?: string;
  conversionDate?: string;
  createdAt: string;
  updatedAt: string;
  leadType?: string;
  isEnglishTested?: boolean;
  isWalking?: boolean;
  courseLevel?: string;
  countryPreference?: string;
  intake?: string;
  department?: string;
  specialization?: string;
  education?: string;
  englishProficiencies?: string;
  state?: string;
  city?: string;
  callStatus?: string;
  assignedStatus?: string;
  leadSteps?: string;
  actionDate?: string;
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  // Basic Information
  address?: string;
  zipcode?: string;
  funding?: string;
  subject?: string;
  leadSource?: string;
  referralSource?: string;
  // Study Preference
  preferenceCountries?: string[];
  targetCourseLevel?: string;
  coursePreference?: string;
  specializations?: string[];
  intakes?: string[];
  objective?: string;
  budget?: string;
  // English Proficiency
  englishTests?: { test: string; marks: string }[];
  // Education Summary
  levelOfEducation?: string;
  nameOfCourse?: string;
  nameOfInstitute?: string;
  primaryLanguage?: string;
  gradingSystem?: string;
  gradesAchieved?: string;
  attendedFrom?: string;
  attendedTo?: string;
  hasGraduated?: boolean;
  countryOfInstitution?: string;
  cityTown?: string;
  institutionState?: string;
  institutionZipCode?: string;
}

export interface LeadSourceItem {
  id: string;
  name: string;
  description: string;
  leadCount: number;
  convertedCount: number;
  conversionRate: number;
  isActive: boolean;
  createdAt: string;
}

export interface LeadTimelineEntry {
  id: string;
  leadId: string;
  action: string;
  description: string;
  performedBy: string;
  timestamp: string;
}

export interface LeadNote {
  id: string;
  leadId: string;
  content: string;
  createdBy: string;
  createdAt: string;
}

export interface LeadDocument {
  id: string;
  leadId: string;
  fileName: string;
  fileSize: string;
  fileType: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface LeadStatusItem {
  id: string;
  name: string;
  color: string;
  bgColor: string;
  order: number;
  isActive: boolean;
}

export interface LeadPipelineStage {
  id: string;
  name: string;
  color: string;
  leads: Lead[];
}

export type LeadFilterStatus = "All" | LeadStatus;
export type LeadFilterSource = "All" | LeadSource;
export type LeadFilterAssigned = "All" | string;
