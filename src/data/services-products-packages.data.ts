import type {
  Service, Product, Package, Category, PricingRule, DiscountSetting, TaxSetting,
} from "@/types/services-products-packages.types";

export const mockServices: Service[] = [
  { id: "SRV001", name: "Visa Application Assistance", category: "Visa Services", description: "Complete visa application support including document review and submission", price: "$250", taxApplicable: true, status: "Active", createdAt: "2026-01-15" },
  { id: "SRV002", name: "University Application", category: "Application Services", description: "End-to-end university application management", price: "$300", taxApplicable: true, status: "Active", createdAt: "2026-01-20" },
  { id: "SRV003", name: "SOP Writing", category: "Documentation", description: "Professional statement of purpose writing", price: "$150", taxApplicable: false, status: "Active", createdAt: "2026-02-01" },
  { id: "SRV004", name: "IELTS Preparation", category: "Test Preparation", description: "12-week intensive IELTS preparation course", price: "$500", taxApplicable: true, status: "Active", createdAt: "2026-02-10" },
  { id: "SRV005", name: "Accommodation Booking", category: "Post-Arrival", description: "Student housing search and booking assistance", price: "$100", taxApplicable: false, status: "Inactive", createdAt: "2026-03-01" },
  { id: "SRV006", name: "Airport Pickup", category: "Post-Arrival", description: "Airport transfer service to accommodation", price: "$75", taxApplicable: true, status: "Active", createdAt: "2026-03-15" },
];

export const mockProducts: Product[] = [
  { id: "PRD001", name: "IELTS Practice Book Set", category: "Study Materials", description: "Complete IELTS preparation book set with practice tests", price: "$45", taxApplicable: true, status: "Active", createdAt: "2026-01-10" },
  { id: "PRD002", name: "Student Health Insurance", category: "Insurance", description: "12-month comprehensive health insurance plan", price: "$600", taxApplicable: false, status: "Active", createdAt: "2026-01-25" },
  { id: "PRD003", name: "SIM Card Package", category: "Utilities", description: "Pre-activated SIM card with talk time and data", price: "$30", taxApplicable: true, status: "Active", createdAt: "2026-02-05" },
  { id: "PRD004", name: "Flight Ticket Assistance", category: "Travel", description: "Discounted student flight booking service", price: "$25", taxApplicable: false, status: "Inactive", createdAt: "2026-02-15" },
];

export const mockPackages: Package[] = [
  { id: "PKG001", name: "Canada Study Package", description: "Complete package for students going to Canada", includedServices: ["University Application", "Visa Application Assistance", "SOP Writing"], includedProducts: ["Student Health Insurance", "SIM Card Package"], bundledPrice: "$800", originalPrice: "$1,105", discount: "28%", status: "Active", createdAt: "2026-01-20" },
  { id: "PKG002", name: "Australia Study Package", description: "End-to-end package for Australian universities", includedServices: ["University Application", "Visa Application Assistance", "IELTS Preparation"], includedProducts: ["Student Health Insurance"], bundledPrice: "$950", originalPrice: "$1,400", discount: "32%", status: "Active", createdAt: "2026-02-01" },
  { id: "PKG003", name: "UK Premium Package", description: "Premium package with all services for UK", includedServices: ["University Application", "Visa Application Assistance", "SOP Writing", "IELTS Preparation"], includedProducts: ["Student Health Insurance", "SIM Card Package", "IELTS Practice Book Set"], bundledPrice: "$1,200", originalPrice: "$1,825", discount: "34%", status: "Active", createdAt: "2026-02-15" },
];

export const mockServiceCategories: Category[] = [
  { id: "SC001", name: "Visa Services", description: "Visa related services", itemCount: 2 },
  { id: "SC002", name: "Application Services", description: "University application services", itemCount: 3 },
  { id: "SC003", name: "Documentation", description: "Document preparation services", itemCount: 2 },
  { id: "SC004", name: "Test Preparation", description: "Test prep courses", itemCount: 1 },
  { id: "SC005", name: "Post-Arrival", description: "Services after student arrives", itemCount: 2 },
];

export const mockProductCategories: Category[] = [
  { id: "PC001", name: "Study Materials", description: "Books and learning materials", itemCount: 3 },
  { id: "PC002", name: "Insurance", description: "Health and travel insurance", itemCount: 2 },
  { id: "PC003", name: "Utilities", description: "SIM cards and utilities", itemCount: 1 },
  { id: "PC004", name: "Travel", description: "Travel related products", itemCount: 1 },
];

export const mockPricingRules: PricingRule[] = [
  { id: "PR001", name: "Default Markup", type: "Markup", value: "15%", appliesTo: "All Services", isActive: true },
  { id: "PR002", name: "Package Discount", type: "Discount", value: "10%", appliesTo: "All Packages", isActive: true },
  { id: "PR003", name: "Agent Commission", type: "Markup", value: "5%", appliesTo: "All Services", isActive: false },
];

export const mockDiscountSettings: DiscountSetting[] = [
  { id: "DS001", code: "EARLY2026", description: "Early bird discount for 2026 intake", type: "Percentage", value: "15%", minPurchase: "$500", validFrom: "2026-01-01", validUntil: "2026-06-30", usageLimit: "100", usedCount: 42, isActive: true },
  { id: "DS002", code: "REFERRAL10", description: "Referral bonus discount", type: "Percentage", value: "10%", minPurchase: "$200", validFrom: "2026-01-01", validUntil: "2026-12-31", usageLimit: "500", usedCount: 128, isActive: true },
  { id: "DS003", code: "FLAT50OFF", description: "Flat $50 off on any package", type: "Fixed", value: "$50", minPurchase: "$300", validFrom: "2026-03-01", validUntil: "2026-04-30", usageLimit: "50", usedCount: 50, isActive: false },
];

export const mockTaxSettings: TaxSetting[] = [
  { id: "TX001", name: "GST", rate: "18%", type: "Percentage", appliesTo: "All Services", isActive: true },
  { id: "TX002", name: "Service Tax", rate: "5%", type: "Percentage", appliesTo: "Application Services", isActive: true },
  { id: "TX003", name: "VAT", rate: "20%", type: "Percentage", appliesTo: "Products", isActive: false },
];
