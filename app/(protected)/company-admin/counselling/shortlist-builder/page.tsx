"use client";

import Breadcrumb from "@/modules/@common/breadcrumb";
import { ShortlistBuilder } from "@/modules/counselling";
import { mockShortlistItems } from "@/data/counselling.data";

export default function ShortlistBuilderPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb />
      <ShortlistBuilder data={mockShortlistItems} />
    </div>
  );
}
