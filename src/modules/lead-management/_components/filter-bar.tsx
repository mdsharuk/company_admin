"use client";

import { Popover } from "antd";
import dayjs from "dayjs";
import {
  Search,
  Filter,
  Calendar,
  Phone,
  Users,
  Globe,
  List,
  Footprints,
  Route,
  RotateCcw,
  Plus,
  Upload as UploadIcon,
  Tag as TagIcon,
} from "lucide-react";
import { CustomDateRangeCalendar } from "./custom-date-range-calendar";

type FilterBarProps = {
  createdDateRange: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null;
  setCreatedDateRange: (
    v: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null,
  ) => void;
  createdDateOpen: boolean;
  setCreatedDateOpen: (v: boolean) => void;
  actionDateRange: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null;
  setActionDateRange: (
    v: [dayjs.Dayjs | null, dayjs.Dayjs | null] | null,
  ) => void;
  actionDateOpen: boolean;
  setActionDateOpen: (v: boolean) => void;
  callStatus: string[];
  setCallStatus: (v: string[]) => void;
  callStatusOpen: boolean;
  setCallStatusOpen: (v: boolean) => void;
  leadStatus: string[];
  setLeadStatus: (v: string[]) => void;
  leadStatusOpen: boolean;
  setLeadStatusOpen: (v: boolean) => void;
  leadType: string[];
  setLeadType: (v: string[]) => void;
  leadTypeOpen: boolean;
  setLeadTypeOpen: (v: boolean) => void;
  assignedStatus: string;
  setAssignedStatus: (v: string) => void;
  assignedStatusOpen: boolean;
  setAssignedStatusOpen: (v: boolean) => void;
  leadSource: string;
  setLeadSource: (v: string) => void;
  leadSourceOpen: boolean;
  setLeadSourceOpen: (v: boolean) => void;
  leadSourceSearch: string;
  setLeadSourceSearch: (v: string) => void;
  assigned: string;
  setAssigned: (v: string) => void;
  assignedOpen: boolean;
  setAssignedOpen: (v: boolean) => void;
  assignedSearch: string;
  setAssignedSearch: (v: string) => void;
  listFilter: string;
  setListFilter: (v: string) => void;
  listFilterOpen: boolean;
  setListFilterOpen: (v: boolean) => void;
  listFilterSearch: string;
  setListFilterSearch: (v: string) => void;
  walkIn: string;
  setWalkIn: (v: string) => void;
  walkInOpen: boolean;
  setWalkInOpen: (v: boolean) => void;
  leadSteps: string;
  setLeadSteps: (v: string) => void;
  leadStepsOpen: boolean;
  setLeadStepsOpen: (v: boolean) => void;
  leadStepsSearch: string;
  setLeadStepsSearch: (v: string) => void;
  onResetFilters: () => void;
  onShowSearchFilter: () => void;
  onShowCreateList: () => void;
  onShowImportLeads: () => void;
  onShowCreateLeads: () => void;
};

const btnBase =
  "inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer";
const btnInactive = `${btnBase} text-gray-700 bg-white hover:bg-gray-50 border border-gray-200`;
const btnActive = `${btnBase} bg-blue-50 text-blue-700 border border-blue-300`;
const clearBtn =
  "px-4 py-1.5 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 border border-gray-300 rounded-md transition-colors cursor-pointer";
const applyBtn =
  "px-4 py-1.5 text-sm font-medium !text-white bg-[#0B3A5D] hover:bg-[#0a3352] border border-transparent rounded-md transition-colors cursor-pointer";

function CheckboxFilterPopover({
  label,
  icon: Icon,
  options,
  value,
  onChange,
  open,
  setOpen,
}: {
  label: string;
  icon: React.ElementType;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  return (
    <Popover
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      overlayInnerStyle={{ padding: 0 }}
      placement="bottomLeft"
      content={
        <div className="w-[320px] p-4">
          <div className="grid grid-cols-2 gap-3 mb-4">
            {options.map((option) => (
              <label
                key={option}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={value.includes(option)}
                  onChange={(e) => {
                    if (e.target.checked) onChange([...value, option]);
                    else onChange(value.filter((s) => s !== option));
                  }}
                  className="w-4 h-4 rounded border-gray-300 text-[#0B3A5D] focus:ring-[#0B3A5D]"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
            <button
              onClick={() => {
                onChange([]);
                setOpen(false);
              }}
              className={clearBtn}
            >
              Clear
            </button>
            <button onClick={() => setOpen(false)} className={applyBtn}>
              Apply
            </button>
          </div>
        </div>
      }
    >
      <button className={value.length > 0 ? btnActive : btnInactive}>
        <Icon size={16} />
        {label}
        {value.length > 0 && (
          <span className="ml-1 text-xs">({value.length})</span>
        )}
      </button>
    </Popover>
  );
}

function SearchableFilterPopover({
  label,
  icon: Icon,
  options,
  value,
  onChange,
  search,
  setSearch,
  open,
  setOpen,
}: {
  label: string;
  icon: React.ElementType;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  search: string;
  setSearch: (v: string) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  return (
    <Popover
      trigger="click"
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) setSearch("");
      }}
      overlayInnerStyle={{ padding: 0 }}
      placement="bottomLeft"
      content={
        <div className="w-[240px]">
          <div className="p-2 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#0B3A5D] focus:border-[#0B3A5D]"
            />
          </div>
          <div className="max-h-[200px] overflow-y-auto">
            {options
              .filter((opt) => opt.toLowerCase().includes(search.toLowerCase()))
              .map((option) => (
                <button
                  key={option}
                  onClick={() => onChange(value === option ? "" : option)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${value === option ? "bg-blue-50 text-[#0B3A5D] font-medium" : "text-gray-700"}`}
                >
                  {option}
                </button>
              ))}
          </div>
          <div className="flex justify-end gap-2 p-3 border-t border-gray-100">
            <button
              onClick={() => {
                onChange("");
                setSearch("");
                setOpen(false);
              }}
              className={clearBtn}
            >
              Clear
            </button>
            <button onClick={() => setOpen(false)} className={applyBtn}>
              Apply
            </button>
          </div>
        </div>
      }
    >
      <button className={value ? btnActive : btnInactive}>
        <Icon size={16} />
        {label}
        {value && <span className="ml-1 text-xs">({value})</span>}
      </button>
    </Popover>
  );
}

function SelectFilterPopover({
  label,
  icon: Icon,
  options,
  value,
  onChange,
  open,
  setOpen,
}: {
  label: string;
  icon: React.ElementType;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  return (
    <Popover
      trigger="click"
      open={open}
      onOpenChange={setOpen}
      overlayInnerStyle={{ padding: 0 }}
      placement="bottomLeft"
      content={
        <div className="w-[280px] p-4">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-1 focus:ring-[#0B3A5D] focus:border-[#0B3A5D]"
          >
            <option value="">select..</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-gray-100">
            <button
              onClick={() => {
                onChange("");
                setOpen(false);
              }}
              className={clearBtn}
            >
              Clear
            </button>
            <button onClick={() => setOpen(false)} className={applyBtn}>
              Apply
            </button>
          </div>
        </div>
      }
    >
      <button className={value ? btnActive : btnInactive}>
        <Icon size={16} />
        {label}
        {value && <span className="ml-1 text-xs">({value})</span>}
      </button>
    </Popover>
  );
}

export function FilterBar(props: FilterBarProps) {
  return (
    <div className="pb-4 border-b border-gray-100">
      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
        <div className="flex-1 min-w-0 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          <div className="flex items-center gap-2 pb-1.5">
            <button onClick={props.onShowSearchFilter} className={btnInactive}>
              <Search size={16} />
              <span className="hidden sm:inline">Search Filter</span>
            </button>

            {/* Created Date */}
            <Popover
              trigger="click"
              open={props.createdDateOpen}
              onOpenChange={props.setCreatedDateOpen}
              overlayInnerStyle={{ padding: 0 }}
              placement="bottomLeft"
              content={
                <CustomDateRangeCalendar
                  value={props.createdDateRange}
                  onChange={props.setCreatedDateRange}
                  onClose={() => props.setCreatedDateOpen(false)}
                />
              }
            >
              <button
                className={props.createdDateRange ? btnActive : btnInactive}
              >
                <Calendar size={16} />
                <span className="hidden sm:inline">Created date</span>
                {props.createdDateRange && (
                  <span className="ml-1 text-xs">
                    ({props.createdDateRange[0]?.format("MMM D")} -{" "}
                    {props.createdDateRange[1]?.format("MMM D")})
                  </span>
                )}
              </button>
            </Popover>

            {/* Action Date */}
            <Popover
              trigger="click"
              open={props.actionDateOpen}
              onOpenChange={props.setActionDateOpen}
              overlayInnerStyle={{ padding: 0 }}
              placement="bottomLeft"
              content={
                <CustomDateRangeCalendar
                  value={props.actionDateRange}
                  onChange={props.setActionDateRange}
                  onClose={() => props.setActionDateOpen(false)}
                />
              }
            >
              <button
                className={props.actionDateRange ? btnActive : btnInactive}
              >
                <Calendar size={16} />
                <span className="hidden sm:inline">Action Date</span>
                {props.actionDateRange && (
                  <span className="ml-1 text-xs">
                    ({props.actionDateRange[0]?.format("MMM D")} -{" "}
                    {props.actionDateRange[1]?.format("MMM D")})
                  </span>
                )}
              </button>
            </Popover>

            <CheckboxFilterPopover
              label="Call Status"
              icon={Phone}
              options={[
                "Connected",
                "RNR",
                "Busy",
                "Switched off",
                "Not Interested",
                "Wrong Number",
              ]}
              value={props.callStatus}
              onChange={props.setCallStatus}
              open={props.callStatusOpen}
              setOpen={props.setCallStatusOpen}
            />

            <CheckboxFilterPopover
              label="Lead Status"
              icon={TagIcon}
              options={["Qualified", "Unqualified", "Dropped", "Canceled"]}
              value={props.leadStatus}
              onChange={props.setLeadStatus}
              open={props.leadStatusOpen}
              setOpen={props.setLeadStatusOpen}
            />

            <CheckboxFilterPopover
              label="Lead type"
              icon={Filter}
              options={["Hot", "Warm", "Cold", "Rejected"]}
              value={props.leadType}
              onChange={props.setLeadType}
              open={props.leadTypeOpen}
              setOpen={props.setLeadTypeOpen}
            />

            <SelectFilterPopover
              label="Assigned Status"
              icon={Users}
              options={[
                { value: "Assigned", label: "Assigned" },
                { value: "Not Assigned", label: "Not Assigned" },
              ]}
              value={props.assignedStatus}
              onChange={props.setAssignedStatus}
              open={props.assignedStatusOpen}
              setOpen={props.setAssignedStatusOpen}
            />

            <SearchableFilterPopover
              label="Lead Source"
              icon={Globe}
              options={[
                "Website",
                "Facebook",
                "Instagram",
                "Google Ads",
                "Referral",
                "Walk-in",
                "Agent",
                "Other",
              ]}
              value={props.leadSource}
              onChange={props.setLeadSource}
              search={props.leadSourceSearch}
              setSearch={props.setLeadSourceSearch}
              open={props.leadSourceOpen}
              setOpen={props.setLeadSourceOpen}
            />

            <SearchableFilterPopover
              label="Assigned"
              icon={Users}
              options={[
                "Mariam Saeed",
                "Hassan Ibrahim",
                "Aisha Malik",
                "Zainab Ali",
                "Rashid Al-Nuaimi",
                "Nadia Khaled",
                "Kamal Rahman",
                "Mona Al-Shammari",
                "Youssef Al-Mansoori",
                "Abdullah Al-Harbi",
              ]}
              value={props.assigned}
              onChange={props.setAssigned}
              search={props.assignedSearch}
              setSearch={props.setAssignedSearch}
              open={props.assignedOpen}
              setOpen={props.setAssignedOpen}
            />

            <SearchableFilterPopover
              label="List"
              icon={List}
              options={[
                "ATU Appointments",
                "Finland Spot Assessment",
                "Finland Spot Assessment June 24",
                "Griffith Confirm",
                "Griffith Final Confirm",
                "Ireland Admission Day",
                "Ireland Spot Assessment Appointment",
              ]}
              value={props.listFilter}
              onChange={props.setListFilter}
              search={props.listFilterSearch}
              setSearch={props.setListFilterSearch}
              open={props.listFilterOpen}
              setOpen={props.setListFilterOpen}
            />

            <SearchableFilterPopover
              label="Walk-in"
              icon={Footprints}
              options={["No", "Yes"]}
              value={props.walkIn}
              onChange={props.setWalkIn}
              search=""
              setSearch={() => {}}
              open={props.walkInOpen}
              setOpen={props.setWalkInOpen}
            />

            <SearchableFilterPopover
              label="Lead Steps"
              icon={Route}
              options={["Fresh Lead", "Classified", "Follow Up"]}
              value={props.leadSteps}
              onChange={props.setLeadSteps}
              search={props.leadStepsSearch}
              setSearch={props.setLeadStepsSearch}
              open={props.leadStepsOpen}
              setOpen={props.setLeadStepsOpen}
            />

            <button
              onClick={props.onResetFilters}
              className={`${btnBase} text-red-600 bg-red-50 hover:bg-red-100`}
            >
              <RotateCcw size={16} />
              <span className="hidden sm:inline">Reset Filter</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <button onClick={props.onShowCreateList} className={btnInactive}>
            <Plus size={16} />
            <span className="hidden sm:inline">Create List</span>
          </button>
          <button onClick={props.onShowImportLeads} className={btnInactive}>
            <UploadIcon size={16} />
            <span className="hidden sm:inline">Import Leads</span>
          </button>
          <button onClick={props.onShowCreateLeads} className={btnInactive}>
            <Plus size={16} />
            <span className="hidden sm:inline">Create Leads</span>
          </button>
        </div>
      </div>
    </div>
  );
}
