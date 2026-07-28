"use client";

import React from "react";
import { Button, Tag } from "antd";
import { Check, Star, Zap } from "lucide-react";
import { mockPlanTiers, mockCurrentPlan } from "@/data/subscription.data";

export default function UpgradePlanComponent() {
  const currentPlanName = mockCurrentPlan.planName;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Upgrade Plan</h2>
        <p className="text-sm text-gray-500">Compare plans and choose the best fit for your organization</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockPlanTiers.map((plan) => {
          const isCurrent = plan.name === currentPlanName;
          const isHigher = plan.price > mockCurrentPlan.price;

          return (
            <div
              key={plan.id}
              className={`relative bg-white rounded-xl border-2 p-6 transition-shadow ${
                plan.highlighted ? "border-[#0B3A5D] shadow-lg" : "border-gray-200 hover:shadow-md"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#0B3A5D] text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <Star size={10} /> Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6 pt-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-sm text-gray-500 mb-1">/ {plan.billingCycle.toLowerCase()}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5">
                    <Check size={14} className="text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {isCurrent ? (
                <Button block disabled className="h-10">
                  Current Plan
                </Button>
              ) : isHigher ? (
                <Button
                  block
                  icon={<Zap size={14} />}
                  style={{ color: "#fff" }}
                  className="!bg-[#0B3A5D] !border-[#0B3A5D] h-10"
                >
                  Upgrade
                </Button>
              ) : (
                <Button block disabled className="h-10">
                  Downgrade
                </Button>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Need a custom plan?</h3>
        <p className="text-sm text-gray-500 mb-4">Contact our sales team for a tailored enterprise solution with custom pricing, dedicated support, and SLA guarantees.</p>
        <Button style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Contact Sales</Button>
      </div>
    </div>
  );
}
