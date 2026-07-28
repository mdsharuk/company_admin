"use client";

import React from "react";
import { Tag, Button } from "antd";
import { CreditCard, Calendar, CheckCircle, RefreshCw } from "lucide-react";
import { mockCurrentPlan } from "@/data/subscription.data";

export default function CurrentPlanComponent() {
  const plan = mockCurrentPlan;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600"><CreditCard size={18} /></div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Current Plan</h2>
            <p className="text-sm text-gray-500">Your active subscription details</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#0B3A5D] to-[#1a5a8a] rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-80">Current Plan</p>
              <h3 className="text-2xl font-bold">{plan.planName}</h3>
            </div>
            <Tag className="bg-white/20 text-white border-0 rounded-full">Active</Tag>
          </div>
          <div className="flex items-end gap-1 mb-4">
            <span className="text-4xl font-bold">${plan.price}</span>
            <span className="text-sm opacity-80 mb-1">/ {plan.billingCycle.toLowerCase()}</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1.5"><Calendar size={14} /> Renews: {new Date(plan.renewalDate).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</span>
            <span className="flex items-center gap-1.5"><RefreshCw size={14} /> {plan.billingCycle} billing</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Included Features</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {plan.features.map((feature) => (
            <div key={feature} className="flex items-center gap-2.5 p-3 bg-gray-50 rounded-lg">
              <CheckCircle size={14} className="text-green-500 shrink-0" />
              <span className="text-sm text-gray-700">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
