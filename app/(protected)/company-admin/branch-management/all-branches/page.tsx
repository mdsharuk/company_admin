"use client";

import React, { useState } from "react";
import { BranchListTable } from "@/modules/branch-management/_components";
import { mockBranches } from "@/data/branch.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { useRouter } from "next/navigation";
import type { Branch } from "@/types/branch.types";

export default function BranchManagementAllBranchesPage() {
  const router = useRouter();
  const [branches] = useState<Branch[]>(mockBranches);

  const handleAdd = () => {
    router.push("/company-admin/branch-management/add-new-branch");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">All Branches</h1>
        <p className="text-sm text-gray-500 mt-1">Manage all company branches and their details</p>
      </div>
      <BranchListTable data={branches} onAdd={handleAdd} />
    </div>
  );
}
