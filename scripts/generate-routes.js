// Script to generate company admin page routes
const fs = require('fs');
const path = require('path');

const basePath = 'F:/office_work/company-admin/app/(protected)/company-admin';

const menuStructure = {
  'dashboard': [
    'company-overview',
    'lead-summary',
    'student-summary',
    'application-summary',
    'visa-summary',
    'payment-summary'
  ],
  'company-profile': [
    'company-information',
    'logo-branding',
    'contact-details',
    'business-settings'
  ],
  'branch-management': [
    'all-branches',
    'add-new-branch',
    'branch-users',
    'branch-performance'
  ],
  'user-management': [
    'all-users',
    'add-new-user',
    'role-assignment',
    'user-activity',
    'deactivated-users'
  ],
  'role-permission': [
    'role-list',
    'permission-matrix',
    'custom-permission',
    'menu-access-control'
  ],
  'lead-management': [
    'all-leads',
    'add-new-lead',
    'assigned-leads',
    'unassigned-leads',
    'duplicate-leads',
    'lead-import',
    'lead-source',
    'lead-pipeline',
    'lead-status',
    'lead-export',
    'lead-conversion',
    'hot-leads',
    'new-leads',
    'follow-up-leads',
    'lost-leads',
    'converted-leads'
  ],
  'call-center': [
    'call-queue',
    'call-logs',
    'callback-list',
    'call-status',
    'agent-performance'
  ],
  'counselling': [
    'counselling-leads',
    'student-conversion',
    'counselling-notes',
    'follow-up-schedule',
    'appointment-list'
  ],
  'student-management': [
    'all-students',
    'add-student',
    'active-students',
    'inactive-students',
    'student-timeline'
  ],
  'services-products-packages': [
    'all-services',
    'add-service',
    'service-categories',
    'all-products',
    'add-product',
    'product-categories',
    'all-packages',
    'add-package',
    'package-builder',
    'pricing-rules',
    'discount-settings',
    'tax-vat-settings'
  ],
  'student-service-assignment': [
    'assign-service-to-student',
    'assign-package-to-student',
    'student-purchased-services',
    'student-package-history'
  ],
  'application-admission': [
    'all-applications',
    'new-application',
    'pending-applications',
    'submitted-applications',
    'offer-letters',
    'admission-status'
  ],
  'visa-processing': [
    'visa-files',
    'visa-checklist',
    'pending-visa-files',
    'submitted-visa-files',
    'visa-approved',
    'visa-refused'
  ],
  'document-management': [
    'all-documents',
    'pending-documents',
    'verified-documents',
    'rejected-documents',
    'document-checklist'
  ],
  'accounts-payments': [
    'student-payments',
    'invoices',
    'receipts',
    'due-payments',
    'refunds',
    'service-charges',
    'package-payments'
  ],
  'agent-sub-agent': [
    'all-agents',
    'add-agent',
    'agent-leads',
    'agent-students',
    'agent-commission',
    'agent-performance'
  ],
  'marketing': [
    'campaigns',
    'lead-sources',
    'landing-page-leads',
    'event-leads',
    'campaign-performance'
  ],
  'task-followup': [
    'my-tasks',
    'team-tasks',
    'overdue-tasks',
    'follow-up-calendar'
  ],
  'notifications': [
    'all-notifications',
    'email-notifications',
    'sms-notifications',
    'whatsapp-notifications'
  ],
  'reports-analytics': [
    'lead-report',
    'counsellor-report',
    'admission-report',
    'visa-report',
    'payment-report',
    'service-sales-report',
    'package-sales-report',
    'agent-report',
    'marketing-report'
  ],
  'settings': [
    'company-settings',
    'workflow-settings',
    'status-settings',
    'notification-settings',
    'invoice-settings',
    'service-settings'
  ],
  'audit-logs': [
    'user-activity',
    'lead-activity',
    'payment-activity',
    'document-activity',
    'service-package-activity'
  ],
  'subscription': [
    'current-plan',
    'usage-limit',
    'billing-history',
    'upgrade-plan'
  ],
  'profile': [
    'my-profile',
    'change-password'
  ]
};

// Function to generate page title from slug
function generateTitle(slug) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Function to generate page component
function generatePageComponent(title, module, submodule) {
  return `import { Metadata } from "next";

export const metadata: Metadata = {
  title: "${title} | Company Admin",
  description: "${title} management for company administrators",
};

export default function ${module.replace(/-/g, '')}${submodule.replace(/-/g, '')}Page() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">${title}</h1>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <p className="text-gray-600">This is the ${title} page. Content will be implemented based on business requirements.</p>
      </div>
    </div>
  );
}
`;
}

// Create directories and files
let createdCount = 0;

for (const [module, submodules] of Object.entries(menuStructure)) {
  const modulePath = path.join(basePath, module);
  
  // Create module directory
  if (!fs.existsSync(modulePath)) {
    fs.mkdirSync(modulePath, { recursive: true });
  }
  
  // Create submodule directories and pages
  for (const submodule of submodules) {
    const submodulePath = path.join(modulePath, submodule);
    const pagePath = path.join(submodulePath, 'page.tsx');
    
    if (!fs.existsSync(submodulePath)) {
      fs.mkdirSync(submodulePath, { recursive: true });
    }
    
    if (!fs.existsSync(pagePath)) {
      const title = generateTitle(submodule);
      const content = generatePageComponent(title, module, submodule);
      fs.writeFileSync(pagePath, content);
      createdCount++;
      console.log(`Created: ${pagePath}`);
    }
  }
}

// Create layout for company-admin module
const layoutPath = path.join(basePath, 'layout.tsx');
if (!fs.existsSync(layoutPath)) {
  const layoutContent = `export default function CompanyAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
`;
  fs.writeFileSync(layoutPath, layoutContent);
  console.log(`Created: ${layoutPath}`);
}

console.log('\nTotal pages created: ' + createdCount);
