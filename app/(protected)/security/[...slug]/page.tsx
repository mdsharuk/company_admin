"use client";

import { useParams } from "next/navigation";
import { Lock, Shield, Globe, Database } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";

export default function SecuritySlugPage() {
  const params = useParams();
  const slug = params.slug as string[];

  const securitySettings = [
    { id: 1, name: "Password Policy", description: "Configure password requirements", enabled: true },
    { id: 2, name: "Two-Factor Authentication", description: "Require 2FA for all users", enabled: false },
    { id: 3, name: "IP Restriction", description: "Restrict access by IP address", enabled: false },
    { id: 4, name: "Backup Settings", description: "Automated backup configuration", enabled: true },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Security</h1>
          <p className="text-sm text-gray-500 mt-1">Configure security settings and policies</p>
        </div>
      </div>

      {/* Security Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {securitySettings.map((setting) => (
          <div key={setting.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-lg bg-blue-50">
                  {setting.name === "Password Policy" && <Lock size={24} className="text-blue-600" />}
                  {setting.name === "Two-Factor Authentication" && <Shield size={24} className="text-blue-600" />}
                  {setting.name === "IP Restriction" && <Globe size={24} className="text-blue-600" />}
                  {setting.name === "Backup Settings" && <Database size={24} className="text-blue-600" />}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{setting.name}</h3>
                  <p className="text-sm text-gray-500">{setting.description}</p>
                </div>
              </div>
              <button
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  setting.enabled ? "bg-green-600" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    setting.enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                setting.enabled ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
              }`}>
                {setting.enabled ? "Enabled" : "Disabled"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Security Status */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={16} className="text-green-600" />
              <span className="text-sm font-medium text-green-700">SSL Certificate</span>
            </div>
            <p className="text-xs text-green-600">Valid until Dec 2024</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Lock size={16} className="text-green-600" />
              <span className="text-sm font-medium text-green-700">Encryption</span>
            </div>
            <p className="text-xs text-green-600">AES-256 enabled</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Globe size={16} className="text-yellow-600" />
              <span className="text-sm font-medium text-yellow-700">Firewall</span>
            </div>
            <p className="text-xs text-yellow-600">Basic protection active</p>
          </div>
        </div>
      </div>
    </div>
  );
}
