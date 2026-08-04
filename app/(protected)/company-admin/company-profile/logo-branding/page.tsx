"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Save } from "lucide-react";
import Uploader from "@/modules/@common/uploader";

export default function LogoBrandingPage() {
  const [logoUrl, setLogoUrl] = useState<string>("");
  const [faviconUrl, setFaviconUrl] = useState<string>("");
  const [primaryColor, setPrimaryColor] = useState("#0B3A5D");
  const [accentColor, setAccentColor] = useState("#6366F1");

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Logo & Branding</h1>
        <p className="text-sm text-gray-500 mt-1">Customize your brand appearance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardPadding>
            <CardHeader title="Logo Upload" description="Upload your company logo (PNG, SVG, or JPG)" />
            <Uploader value={logoUrl} onChange={setLogoUrl} accept={["image/png", "image/jpeg", "image/svg+xml"]} />
          </CardPadding>
        </Card>

        <Card>
          <CardPadding>
            <CardHeader title="Favicon Upload" description="Small icon shown in browser tabs" />
            <Uploader value={faviconUrl} onChange={setFaviconUrl} accept={["image/png", "image/x-icon"]} />
          </CardPadding>
        </Card>
      </div>

      <Card>
        <CardPadding>
          <CardHeader title="Brand Colors" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">Primary Color</label>
              <div className="flex items-center gap-3">
                <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
                <input value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg font-mono" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">Accent / Secondary Color</label>
              <div className="flex items-center gap-3">
                <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer" />
                <input value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg font-mono" />
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <CardHeader title="Invoice Branding Preview" description="How your logo and colors appear on invoices" />
          <div className="border border-gray-200 rounded-lg p-6 bg-gray-50/50">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="w-10 h-10 rounded-lg object-contain" />
                ) : (
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: primaryColor }}>SA</div>
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-900">Study Abroad International</p>
                  <p className="text-xs text-gray-500">Invoice #INV-2026-001</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Date: July 23, 2026</p>
                <p className="text-xs text-gray-500">Due: August 23, 2026</p>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">MBA Application Fee</span>
                <span className="font-medium text-gray-900">$4,500.00</span>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-600">Service Charge</span>
                <span className="font-medium text-gray-900">$500.00</span>
              </div>
              <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
                <span className="text-sm font-semibold text-gray-900">Total</span>
                <span className="text-sm font-bold" style={{ color: primaryColor }}>$5,000.00</span>
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg cursor-pointer transition-colors hover:opacity-90" style={{ color: "#fff", backgroundColor: primaryColor }}>
          <Save size={16} />
          Save Branding
        </button>
      </div>
    </div>
  );
}
