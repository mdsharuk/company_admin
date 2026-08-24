"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { Table } from "antd";
import dayjs from "dayjs";
import type { Lead } from "@/types/lead.types";
import { FilterBar } from "./filter-bar";
import { getAllLeadsColumns, LeadDetailModal } from "./all-leads-columns";
import { SearchFilterModal } from "./search-filter-modal";
import { CreateListModal } from "./create-list-modal";
import { ImportLeadsDrawer } from "./import-leads-drawer";
import { CreateLeadsDrawer } from "./create-leads-drawer";

type AllLeadsTableProps = {
  data: Lead[];
  initialViewId?: string;
};

export function AllLeadsTable({ data, initialViewId }: AllLeadsTableProps) {
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    if (initialViewId) {
      setSelectedLeadId(initialViewId);
      setShowDetail(true);
    }
  }, [initialViewId]);

  const selectedLead = useMemo(
    () => data.find((l) => l.id === selectedLeadId) || null,
    [data, selectedLeadId]
  );

  const handleViewLead = useCallback((id: string) => {
    window.open(`/company-admin/lead-management/view-lead/${id}`, "_blank");
  }, []);

  const handleCloseDetail = useCallback(() => {
    setShowDetail(false);
    setSelectedLeadId(null);
    window.history.replaceState({}, "", window.location.pathname);
  }, []);
  // Table state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // Filter states
  const [createdDateRange, setCreatedDateRange] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null] | null
  >(null);
  const [createdDateOpen, setCreatedDateOpen] = useState(false);
  const [actionDateRange, setActionDateRange] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null] | null
  >(null);
  const [actionDateOpen, setActionDateOpen] = useState(false);
  const [callStatus, setCallStatus] = useState<string[]>([]);
  const [callStatusOpen, setCallStatusOpen] = useState(false);
  const [leadStatus, setLeadStatus] = useState<string[]>([]);
  const [leadStatusOpen, setLeadStatusOpen] = useState(false);
  const [leadType, setLeadType] = useState<string[]>([]);
  const [leadTypeOpen, setLeadTypeOpen] = useState(false);
  const [assignedStatus, setAssignedStatus] = useState("");
  const [assignedStatusOpen, setAssignedStatusOpen] = useState(false);
  const [leadSource, setLeadSource] = useState("");
  const [leadSourceOpen, setLeadSourceOpen] = useState(false);
  const [leadSourceSearch, setLeadSourceSearch] = useState("");
  const [assigned, setAssigned] = useState("");
  const [assignedOpen, setAssignedOpen] = useState(false);
  const [assignedSearch, setAssignedSearch] = useState("");
  const [listFilter, setListFilter] = useState("");
  const [listFilterOpen, setListFilterOpen] = useState(false);
  const [listFilterSearch, setListFilterSearch] = useState("");
  const [walkIn, setWalkIn] = useState("");
  const [walkInOpen, setWalkInOpen] = useState(false);
  const [leadSteps, setLeadSteps] = useState("");
  const [leadStepsOpen, setLeadStepsOpen] = useState(false);
  const [leadStepsSearch, setLeadStepsSearch] = useState("");

  // Modal states
  const [showSearchFilter, setShowSearchFilter] = useState(false);
  const [searchBy, setSearchBy] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [showCreateList, setShowCreateList] = useState(false);
  const [listName, setListName] = useState("");
  const [showImportLeads, setShowImportLeads] = useState(false);
  const [showCreateLeads, setShowCreateLeads] = useState(false);
  const [importActionType, setImportActionType] = useState("Create new leads");
  const [importCreateDate, setImportCreateDate] = useState("2026-07-29");

  // Filtered data
  const filteredData = useMemo(() => {
    return data.filter((lead) => {
      const matchesSearch =
        !searchTerm ||
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm) ||
        lead.id.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSearchFilter =
        !searchKeyword ||
        (searchBy === "name" &&
          lead.name.toLowerCase().includes(searchKeyword.toLowerCase())) ||
        (searchBy === "email" &&
          lead.email.toLowerCase().includes(searchKeyword.toLowerCase())) ||
        (searchBy === "phone" && lead.phone.includes(searchKeyword)) ||
        (searchBy === "id" &&
          lead.id.toLowerCase().includes(searchKeyword.toLowerCase()));

      const matchesCreatedDate =
        !createdDateRange ||
        !createdDateRange[0] ||
        !createdDateRange[1] ||
        (dayjs(lead.createdAt).isAfter(createdDateRange[0].startOf("day")) &&
          dayjs(lead.createdAt).isBefore(createdDateRange[1].endOf("day")));
      const matchesActionDate =
        !actionDateRange ||
        !actionDateRange[0] ||
        !actionDateRange[1] ||
        (lead.actionDate &&
          dayjs(lead.actionDate).isAfter(actionDateRange[0].startOf("day")) &&
          dayjs(lead.actionDate).isBefore(actionDateRange[1].endOf("day")));
      const matchesCallStatus =
        callStatus.length === 0 || callStatus.includes(lead.callStatus || "");
      const matchesLeadStatus =
        leadStatus.length === 0 || leadStatus.includes(lead.status || "");
      const matchesLeadType =
        leadType.length === 0 || leadType.includes(lead.leadType || "");
      const matchesAssignedStatus =
        !assignedStatus ||
        (assignedStatus === "Assigned" && lead.assignedTo) ||
        (assignedStatus === "Not Assigned" && !lead.assignedTo);
      const matchesLeadSource = !leadSource || lead.source === leadSource;
      const matchesAssigned = !assigned || lead.assignedTo === assigned;
      const matchesWalkIn =
        !walkIn ||
        (walkIn === "Yes" && lead.isWalking) ||
        (walkIn === "No" && !lead.isWalking);
      const matchesLeadSteps = !leadSteps || lead.leadSteps === leadSteps;

      return (
        matchesSearch &&
        matchesSearchFilter &&
        matchesCreatedDate &&
        matchesActionDate &&
        matchesCallStatus &&
        matchesLeadStatus &&
        matchesLeadType &&
        matchesAssignedStatus &&
        matchesLeadSource &&
        matchesAssigned &&
        matchesWalkIn &&
        matchesLeadSteps
      );
    });
  }, [
    data,
    searchTerm,
    searchBy,
    searchKeyword,
    createdDateRange,
    actionDateRange,
    callStatus,
    leadStatus,
    leadType,
    assignedStatus,
    leadSource,
    assigned,
    walkIn,
    leadSteps,
  ]);

  // Reset filters
  const handleResetFilters = () => {
    setCreatedDateRange(null);
    setActionDateRange(null);
    setCallStatus([]);
    setLeadStatus([]);
    setLeadType([]);
    setAssignedStatus("");
    setLeadSource("");
    setAssigned("");
    setAssignedSearch("");
    setListFilter("");
    setListFilterSearch("");
    setWalkIn("");
    setLeadSteps("");
    setLeadStepsSearch("");
    setSearchTerm("");
    setSearchBy("");
    setSearchKeyword("");
  };

  return (
    <div className="bg-white rounded-lg">
      <FilterBar
        createdDateRange={createdDateRange}
        setCreatedDateRange={setCreatedDateRange}
        createdDateOpen={createdDateOpen}
        setCreatedDateOpen={setCreatedDateOpen}
        actionDateRange={actionDateRange}
        setActionDateRange={setActionDateRange}
        actionDateOpen={actionDateOpen}
        setActionDateOpen={setActionDateOpen}
        callStatus={callStatus}
        setCallStatus={setCallStatus}
        callStatusOpen={callStatusOpen}
        setCallStatusOpen={setCallStatusOpen}
        leadStatus={leadStatus}
        setLeadStatus={setLeadStatus}
        leadStatusOpen={leadStatusOpen}
        setLeadStatusOpen={setLeadStatusOpen}
        leadType={leadType}
        setLeadType={setLeadType}
        leadTypeOpen={leadTypeOpen}
        setLeadTypeOpen={setLeadTypeOpen}
        assignedStatus={assignedStatus}
        setAssignedStatus={setAssignedStatus}
        assignedStatusOpen={assignedStatusOpen}
        setAssignedStatusOpen={setAssignedStatusOpen}
        leadSource={leadSource}
        setLeadSource={setLeadSource}
        leadSourceOpen={leadSourceOpen}
        setLeadSourceOpen={setLeadSourceOpen}
        leadSourceSearch={leadSourceSearch}
        setLeadSourceSearch={setLeadSourceSearch}
        assigned={assigned}
        setAssigned={setAssigned}
        assignedOpen={assignedOpen}
        setAssignedOpen={setAssignedOpen}
        assignedSearch={assignedSearch}
        setAssignedSearch={setAssignedSearch}
        listFilter={listFilter}
        setListFilter={setListFilter}
        listFilterOpen={listFilterOpen}
        setListFilterOpen={setListFilterOpen}
        listFilterSearch={listFilterSearch}
        setListFilterSearch={setListFilterSearch}
        walkIn={walkIn}
        setWalkIn={setWalkIn}
        walkInOpen={walkInOpen}
        setWalkInOpen={setWalkInOpen}
        leadSteps={leadSteps}
        setLeadSteps={setLeadSteps}
        leadStepsOpen={leadStepsOpen}
        setLeadStepsOpen={setLeadStepsOpen}
        leadStepsSearch={leadStepsSearch}
        setLeadStepsSearch={setLeadStepsSearch}
        onResetFilters={handleResetFilters}
        onShowSearchFilter={() => setShowSearchFilter(true)}
        onShowCreateList={() => setShowCreateList(true)}
        onShowImportLeads={() => setShowImportLeads(true)}
        onShowCreateLeads={() => setShowCreateLeads(true)}
      />

      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <Table
          columns={getAllLeadsColumns(handleViewLead)}
          dataSource={filteredData}
          rowKey="id"
          scroll={{ x: 800 }}
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            pageSizeOptions: ["10", "15", "20", "50"],
            showTotal: (total, range) =>
              `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            size: "medium",
            responsive: true,
          }}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys),
          }}
          onRow={(record) => ({
            onClick: () => handleViewLead(record.id),
            className: "cursor-pointer",
          })}
          rowClassName={() => "group"}
          className="lead-management-table"
        />
      </div>

      <LeadDetailModal lead={selectedLead} open={showDetail} onClose={handleCloseDetail} />

      <SearchFilterModal
        open={showSearchFilter}
        searchBy={searchBy}
        setSearchBy={setSearchBy}
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        onApply={() => setShowSearchFilter(false)}
        onClear={() => {
          setSearchBy("");
          setSearchKeyword("");
          setShowSearchFilter(false);
        }}
      />

      <CreateListModal
        open={showCreateList}
        listName={listName}
        setListName={setListName}
        onClose={() => {
          setShowCreateList(false);
          setListName("");
        }}
      />

      <ImportLeadsDrawer
        open={showImportLeads}
        onClose={() => setShowImportLeads(false)}
        importActionType={importActionType}
        setImportActionType={setImportActionType}
        importCreateDate={importCreateDate}
        setImportCreateDate={setImportCreateDate}
      />

      <CreateLeadsDrawer
        open={showCreateLeads}
        onClose={() => setShowCreateLeads(false)}
      />
    </div>
  );
}
