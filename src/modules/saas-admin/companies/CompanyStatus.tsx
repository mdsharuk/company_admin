"use client";

import React, { useState } from "react";
import { X, CheckCircle, Pause, XCircle, AlertTriangle } from "lucide-react";

type StatusAction = "activate" | "suspend" | "expire";

interface CompanyStatusProps {
  open: boolean;
  onClose: () => void;
  companyName: string;
  currentStatus: string;
  onConfirm: (action: StatusAction, reason: string) => void;
}

const statusConfig = {
  activate: {
    title: "Activate Company",
    icon: CheckCircle,
    iconColor: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    buttonColor: "bg-green-600 hover:bg-green-700",
    description: "This will restore full access to the company account.",
  },
  suspend: {
    title: "Suspend Company",
    icon: Pause,
    iconColor: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    buttonColor: "bg-orange-600 hover:bg-orange-700",
    description:
      "Suspended companies cannot access the platform. Users will be logged out.",
  },
  expire: {
    title: "Expire Company",
    icon: XCircle,
    iconColor: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    buttonColor: "bg-red-600 hover:bg-red-700",
    description:
      "This will immediately end the company subscription. All data will be preserved for 30 days.",
  },
};

export function CompanyStatus({
  open,
  onClose,
  companyName,
  currentStatus,
  onConfirm,
}: CompanyStatusProps) {
  const [selectedAction, setSelectedAction] = useState<StatusAction>(
    currentStatus === "Active" ? "suspend" : "activate",
  );
  const [reason, setReason] = useState("");

  if (!open) return null;

  const config = statusConfig[selectedAction];
  const Icon = config.icon;

  const handleConfirm = () => {
    if (!reason.trim()) return;
    onConfirm(selectedAction, reason);
    setReason("");
    onClose();
  };

  const availableActions: StatusAction[] =
    currentStatus === "Active"
      ? ["suspend", "expire"]
      : currentStatus === "Suspended"
        ? ["activate", "expire"]
        : ["activate"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${config.bgColor}`}>
              <AlertTriangle size={20} className={config.iconColor} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Change Company Status
              </h2>
              <p className="text-sm text-gray-500">{companyName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Action Selection */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select Action
            </label>
            <div className="grid grid-cols-3 gap-3">
              {availableActions.map((action) => {
                const cfg = statusConfig[action];
                const ActIcon = cfg.icon;
                return (
                  <button
                    key={action}
                    onClick={() => setSelectedAction(action)}
                    className={`cursor-pointer p-3 rounded-xl border-2 text-center transition-all ${
                      selectedAction === action
                        ? `${cfg.borderColor} ${cfg.bgColor}`
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <ActIcon
                      size={24}
                      className={`mx-auto mb-1 ${
                        selectedAction === action
                          ? cfg.iconColor
                          : "text-gray-400"
                      }`}
                    />
                    <p
                      className={`text-sm font-medium ${
                        selectedAction === action
                          ? "text-gray-900"
                          : "text-gray-500"
                      }`}
                    >
                      {cfg.title.split(" ")[0]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div
            className={`p-4 rounded-lg ${config.bgColor} border ${config.borderColor}`}
          >
            <div className="flex items-start gap-2">
              <Icon size={16} className={`${config.iconColor} mt-0.5`} />
              <p className="text-sm text-gray-700">{config.description}</p>
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason <span className="text-red-500">*</span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={`Enter reason for ${selectedAction}...`}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-100 bg-gray-50">
          <button
            onClick={onClose}
            className="cursor-pointer px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!reason.trim()}
            className={`cursor-pointer px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${config.buttonColor}`}
          >
            Confirm {statusConfig[selectedAction].title.split(" ")[0]}
          </button>
        </div>
      </div>
    </div>
  );
}
