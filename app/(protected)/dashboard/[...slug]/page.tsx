"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import {
  Building2,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Clock,
  Users,
  Activity,
  BarChart3,
  LineChart,
} from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import Breadcrumb from "@/modules/@common/breadcrumb";

// Platform Overview Page
function PlatformOverview() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Platform Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Key metrics and platform status</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Companies</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">1,234</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500"><Building2 size={24} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">45,678</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500"><Users size={24} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">System Uptime</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">99.9%</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-500"><Activity size={24} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">API Calls Today</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">1.2M</p>
            </div>
            <div className="p-3 rounded-lg bg-orange-500"><BarChart3 size={24} className="text-white" /></div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Platform Activity</h3>
        <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Activity size={48} className="text-blue-500 mx-auto mb-2" />
            <p className="text-gray-500">Platform Activity Chart</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Revenue Summary Page
function RevenueSummary() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Revenue Summary</h1>
        <p className="text-sm text-gray-500 mt-1">Revenue overview and trends</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$125,000</p>
            </div>
            <div className="p-3 rounded-lg bg-green-500"><DollarSign size={24} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Yearly Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$1.5M</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500"><TrendingUp size={24} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending Payments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$23,500</p>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500"><Clock size={24} className="text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Overdue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$8,200</p>
            </div>
            <div className="p-3 rounded-lg bg-red-500"><AlertTriangle size={24} className="text-white" /></div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
        <div className="h-64 bg-gradient-to-br from-green-50 to-teal-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <LineChart size={48} className="text-green-500 mx-auto mb-2" />
            <p className="text-gray-500">Revenue Line Chart</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Created Table component - each instance has its own state
type CreatedTableConfig = {
  id: number;
  title: string;
  description: string;
  columns: CommonTableColumn<Record<string, unknown>>[];
};

function CreatedTable({ config, onDelete }: { config: CreatedTableConfig; onDelete: () => void }) {
  const [data, setData] = useState<Record<string, unknown>[]>([]);
  const [title, setTitle] = useState(config.title);
  const [desc, setDesc] = useState(config.description);

  const getRowId = (item: Record<string, unknown>) =>
    item.id ?? item._id ?? item.key;

  return (
    <div className="relative">
      <button
        onClick={onDelete}
        className="cursor-pointer absolute -top-2 -right-2 z-10 bg-red-500 text-white w-6 h-6 rounded-full text-xs font-bold hover:bg-red-600 transition-colors shadow-sm"
        title="Remove table"
      >
        x
      </button>
      <CommonTable
        title={title}
        description={desc}
        data={data}
        columns={config.columns}
        searchPlaceholder="Search..."
        editable
        addButtonLabel="Add Record"
        showCreateTableButton
        createTableButtonLabel="Create Table"
        onTitleChange={setTitle}
        onDescriptionChange={setDesc}
        onRowSave={(record) =>
          setData((prev) =>
            prev.map((item) =>
              getRowId(item) === getRowId(record) ? record : item
            )
          )
        }
        onAddRow={(record) => setData((prev) => [...prev, record])}
        onDeleteRow={(record) =>
          setData((prev) => prev.filter((item) => getRowId(item) !== getRowId(record)))
        }
        onCreateTable={(newConfig) => {
          setTitle(newConfig.title);
          setDesc(newConfig.description);
        }}
      />
    </div>
  );
}

// Active Companies Page
function ActiveCompanies() {
  const [companies, setCompanies] = useState([
    { id: 1, name: "EduWorld Consultancy", plan: "Enterprise", users: 25, status: "Active" },
    { id: 2, name: "Study Abroad Plus", plan: "Professional", users: 15, status: "Active" },
    { id: 3, name: "Future Leaders Academy", plan: "Enterprise", users: 30, status: "Active" },
  ]);

  const [tableTitle, setTableTitle] = useState("Active Companies");
  const [tableDesc, setTableDesc] = useState("Filtered company list for active subscriptions.");
  const [createdTables, setCreatedTables] = useState<CreatedTableConfig[]>([]);
  const [tableCounter, setTableCounter] = useState(1);

  const getRowId = (item: Record<string, unknown>) =>
    item.id ?? item._id ?? item.key;

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CommonTable
        title={tableTitle}
        description={tableDesc}
        data={companies}
        searchPlaceholder="Search active companies..."
        editable
        addButtonLabel="Add Company"
        showCreateTableButton
        createTableButtonLabel="Create Table"
        onAdd={() => console.log("Add company")}
        onRowSave={(record) =>
          setCompanies((prev) =>
            prev.map((item) =>
              getRowId(item as Record<string, unknown>) === getRowId(record as Record<string, unknown>)
                ? record
                : item
            )
          )
        }
        onTitleChange={(title) => setTableTitle(title)}
        onDescriptionChange={(desc) => setTableDesc(desc)}
        onAddRow={(record) => setCompanies((prev) => [...prev, record])}
        onDeleteRow={(record) =>
          setCompanies((prev) =>
            prev.filter(
              (item) =>
                getRowId(item as Record<string, unknown>) !==
                getRowId(record as Record<string, unknown>)
            )
          )
        }
        onAddColumn={(col) => console.log("Column added:", col)}
        onDeleteColumn={(key) => console.log("Column deleted:", key)}
        onCreateTable={(config) => {
          const newTable: CreatedTableConfig = {
            id: tableCounter,
            title: config.title,
            description: config.description,
            columns: config.columns as CommonTableColumn<Record<string, unknown>>[],
          };
          setCreatedTables((prev) => [...prev, newTable]);
          setTableCounter((prev) => prev + 1);
        }}
        columns={[
          {
            key: "name",
            title: "Company",
            editable: true,
            render: (value, record) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {String(record.name).charAt(0)}
                </div>
                <span className="font-medium text-gray-900">{record.name}</span>
              </div>
            ),
          },
          {
            key: "plan",
            title: "Plan",
            editable: true,
            inputType: "select",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
            ],
            render: (value) => (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                {String(value)}
              </span>
            ),
          },
          {
            key: "users",
            title: "Users",
            editable: true,
            widthClassName: "hidden sm:table-cell",
            render: (value) => <span className="text-gray-700">{String(value)}</span>,
          },
          {
            key: "status",
            title: "Status",
            editable: true,
            inputType: "select",
            options: [
              { label: "Active", value: "Active" },
              { label: "Trial", value: "Trial" },
              { label: "Expired", value: "Expired" },
              { label: "Suspended", value: "Suspended" },
            ],
            render: (value) => {
              const status = String(value);
              const style =
                status === "Active"
                  ? "bg-green-100 text-green-700"
                  : status === "Trial"
                  ? "bg-yellow-100 text-yellow-700"
                  : status === "Suspended"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-red-100 text-red-700";
              return <span className={`px-3 py-1 text-xs font-medium rounded-full ${style}`}>{status}</span>;
            },
          },
        ]}
        filters={[
          {
            key: "plan",
            label: "Plan",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
            ],
          },
          {
            key: "status",
            label: "Status",
            options: [
              { label: "Active", value: "Active" },
              { label: "Trial", value: "Trial" },
              { label: "Expired", value: "Expired" },
              { label: "Suspended", value: "Suspended" },
            ],
          },
        ]}
        searchKey={(record, searchTerm) =>
          `${record.name} ${record.plan} ${record.status}`.toLowerCase().includes(searchTerm)
        }
      />

      {/* Created Tables */}
      {createdTables.map((table) => (
        <CreatedTable
          key={table.id}
          config={table}
          onDelete={() => setCreatedTables((prev) => prev.filter((t) => t.id !== table.id))}
        />
      ))}
    </div>
  );
}

// Trial Companies Page
function TrialCompanies() {
  const [companies, setCompanies] = useState([
    { id: 1, name: "Global Education Hub", plan: "Basic", daysLeft: 10 },
    { id: 2, name: "New Consultancy", plan: "Trial", daysLeft: 5 },
  ]);

  const getRowId = (item: Record<string, unknown>) =>
    item.id ?? item._id ?? item.key;

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CommonTable
        title="Trial Companies"
        description="Companies currently on trial subscriptions."
        data={companies}
        searchPlaceholder="Search trial companies..."
        editable
        onRowSave={(record) =>
          setCompanies((prev) =>
            prev.map((item) =>
              getRowId(item as Record<string, unknown>) === getRowId(record as Record<string, unknown>)
                ? record
                : item
            )
          )
        }
        onAddRow={(record) => setCompanies((prev) => [...prev, record])}
        onDeleteRow={(record) =>
          setCompanies((prev) =>
            prev.filter(
              (item) =>
                getRowId(item as Record<string, unknown>) !==
                getRowId(record as Record<string, unknown>)
            )
          )
        }
        columns={[
          {
            key: "name",
            title: "Company",
            editable: true,
            render: (value) => <span className="font-medium text-gray-900">{String(value)}</span>,
          },
          {
            key: "plan",
            title: "Plan",
            editable: true,
            inputType: "select",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
              { label: "Trial", value: "Trial" },
            ],
            render: (value) => (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">{String(value)}</span>
            ),
          },
          {
            key: "daysLeft",
            title: "Days Left",
            editable: true,
            render: (value) => <span className="text-gray-700">{String(value)} days</span>,
          },
          {
            key: "status",
            title: "Status",
            editable: true,
            inputType: "select",
            options: [
              { label: "Trial", value: "Trial" },
              { label: "Active", value: "Active" },
              { label: "Expired", value: "Expired" },
            ],
            render: () => (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">Trial</span>
            ),
          },
        ]}
        filters={[
          {
            key: "plan",
            label: "Plan",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
              { label: "Trial", value: "Trial" },
            ],
          },
        ]}
        searchKey={(record, searchTerm) =>
          `${record.name} ${record.plan}`.toLowerCase().includes(searchTerm)
        }
      />
    </div>
  );
}

// Expired Companies Page
function ExpiredCompanies() {
  const [companies, setCompanies] = useState([
    { id: 1, name: "International Student Services", plan: "Professional", expiredDate: "2024-01-15" },
  ]);

  const getRowId = (item: Record<string, unknown>) =>
    item.id ?? item._id ?? item.key;

  return (
    <div className="space-y-6">
      <Breadcrumb />
      <CommonTable
        title="Expired Companies"
        description="Companies with expired subscriptions."
        data={companies}
        searchPlaceholder="Search expired companies..."
        editable
        onRowSave={(record) =>
          setCompanies((prev) =>
            prev.map((item) =>
              getRowId(item as Record<string, unknown>) === getRowId(record as Record<string, unknown>)
                ? record
                : item
            )
          )
        }
        onAddRow={(record) => setCompanies((prev) => [...prev, record])}
        onDeleteRow={(record) =>
          setCompanies((prev) =>
            prev.filter(
              (item) =>
                getRowId(item as Record<string, unknown>) !==
                getRowId(record as Record<string, unknown>)
            )
          )
        }
        columns={[
          {
            key: "name",
            title: "Company",
            editable: true,
            render: (value) => <span className="font-medium text-gray-900">{String(value)}</span>,
          },
          {
            key: "plan",
            title: "Plan",
            editable: true,
            inputType: "select",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
            ],
            render: (value) => (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">{String(value)}</span>
            ),
          },
          {
            key: "expiredDate",
            title: "Expired Date",
            editable: true,
            render: (value) => <span className="text-gray-700">{String(value)}</span>,
          },
          {
            key: "status",
            title: "Status",
            editable: true,
            inputType: "select",
            options: [
              { label: "Expired", value: "Expired" },
              { label: "Active", value: "Active" },
              { label: "Suspended", value: "Suspended" },
            ],
            render: () => (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">Expired</span>
            ),
          },
        ]}
        filters={[
          {
            key: "plan",
            label: "Plan",
            options: [
              { label: "Enterprise", value: "Enterprise" },
              { label: "Professional", value: "Professional" },
              { label: "Basic", value: "Basic" },
            ],
          },
        ]}
        searchKey={(record, searchTerm) =>
          `${record.name} ${record.plan}`.toLowerCase().includes(searchTerm)
        }
      />
    </div>
  );
}

// System Usage Page
function SystemUsage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">System Usage</h1>
        <p className="text-sm text-gray-500 mt-1">Monitor system resource usage</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">API Usage</h3>
          <p className="text-3xl font-bold text-blue-600">1.2M</p>
          <p className="text-sm text-gray-500">calls this month</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">Storage Used</h3>
          <p className="text-3xl font-bold text-purple-600">45 GB</p>
          <p className="text-sm text-gray-500">of 100 GB</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-2">Active Sessions</h3>
          <p className="text-3xl font-bold text-green-600">1,890</p>
          <p className="text-sm text-gray-500">users online</p>
        </div>
      </div>
    </div>
  );
}

// Main Page Component
export default function DashboardSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];
  const currentPage = slug?.[0] || "platform-overview";

  const pages: Record<string, React.ReactNode> = {
    "platform-overview": <PlatformOverview />,
    "revenue-summary": <RevenueSummary />,
    "active-companies": <ActiveCompanies />,
    "trial-companies": <TrialCompanies />,
    "expired-companies": <ExpiredCompanies />,
    "system-usage": <SystemUsage />,
  };

  return pages[currentPage] || <PlatformOverview />;
}
