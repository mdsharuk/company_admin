"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import type { EligibilityAssessment } from "@/types/counselling.types";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";

type EligibilityAssessmentProps = {
  data: EligibilityAssessment[];
};

export function EligibilityAssessmentTable({ data }: EligibilityAssessmentProps) {
  const [assessments, setAssessments] = useState(data);

  const getOverallStatus = (item: EligibilityAssessment) => {
    if (item.isEligible) return "eligible";
    return "not-eligible";
  };

  return (
    <Card>
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Eligibility Assessment
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Academic and English test check against course requirements
          </p>
        </div>

        <div className="space-y-4">
          {assessments.map((item) => {
            const status = getOverallStatus(item);
            return (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition-all ${
                  status === "eligible"
                    ? "bg-emerald-50/50 border-emerald-200"
                    : "bg-red-50/50 border-red-200"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.studentName}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {item.targetProgram} - {item.targetCountry}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      status === "eligible"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {status === "eligible" ? (
                      <CheckCircle size={12} />
                    ) : (
                      <XCircle size={12} />
                    )}
                    {status === "eligible" ? "Eligible" : "Not Eligible"}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div className="p-3 bg-white rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                      Education
                    </p>
                    <p className="text-sm font-medium text-gray-900">
                      {item.highestEducation}
                    </p>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                      GPA
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900">
                        {item.gpa}
                      </p>
                      <span className="text-[10px] text-gray-400">
                        (min: {item.minGpaRequired})
                      </span>
                      {parseFloat(item.gpa) >= parseFloat(item.minGpaRequired) ? (
                        <CheckCircle size={10} className="text-emerald-500" />
                      ) : (
                        <XCircle size={10} className="text-red-500" />
                      )}
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                      {item.englishTestType} Score
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900">
                        {item.englishScore}
                      </p>
                      <span className="text-[10px] text-gray-400">
                        (min: {item.minEnglishRequired})
                      </span>
                      {parseFloat(item.englishScore) >=
                      parseFloat(item.minEnglishRequired) ? (
                        <CheckCircle size={10} className="text-emerald-500" />
                      ) : (
                        <XCircle size={10} className="text-red-500" />
                      )}
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                      Target
                    </p>
                    <p className="text-sm font-medium text-gray-900">
                      {item.targetProgram}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-2 bg-white rounded-lg border border-gray-100">
                  <AlertTriangle
                    size={12}
                    className={
                      status === "eligible"
                        ? "text-emerald-500 mt-0.5"
                        : "text-red-500 mt-0.5"
                    }
                  />
                  <p className="text-xs text-gray-600">{item.remarks}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
