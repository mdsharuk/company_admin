export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  taxApplicable: boolean;
  status: "Active" | "Inactive";
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  taxApplicable: boolean;
  status: "Active" | "Inactive";
  createdAt: string;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  includedServices: string[];
  includedProducts: string[];
  bundledPrice: string;
  originalPrice: string;
  discount: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  itemCount: number;
}

export interface PricingRule {
  id: string;
  name: string;
  type: "Markup" | "Discount";
  value: string;
  appliesTo: string;
  isActive: boolean;
}

export interface DiscountSetting {
  id: string;
  code: string;
  description: string;
  type: "Percentage" | "Fixed";
  value: string;
  minPurchase: string;
  validFrom: string;
  validUntil: string;
  usageLimit: string;
  usedCount: number;
  isActive: boolean;
}

export interface TaxSetting {
  id: string;
  name: string;
  rate: string;
  type: "Percentage" | "Fixed";
  appliesTo: string;
  isActive: boolean;
}
