"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Phone, Mail, MapPin, Edit3, Save, X } from "lucide-react";

const contactData = {
  email: "dubai@studyabroad.com",
  phone: "+971-4-555-0100",
  address: "Office 204, Al Attar Tower, Sheikh Zayed Road",
  city: "Dubai",
  country: "UAE",
  postalCode: "00000",
};

export default function ContactDetailsPage() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(contactData);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Contact Details</h1>
          <p className="text-sm text-gray-500 mt-1">Manage branch contact information</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn-action">
            <Edit3 size={16} />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => { setForm(contactData); setEditing(false); }} className="btn-action">
              <X size={14} />
              Cancel
            </button>
            <button onClick={() => setEditing(false)} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
              <Save size={14} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Contact Preview */}
      <Card>
        <CardPadding>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
              <Phone size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Branch Contact</h2>
              <p className="text-sm text-gray-500">{form.email} &middot; {form.phone}</p>
              <p className="text-xs text-gray-400 mt-1">{form.address}, {form.city}, {form.country}</p>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Contact Form */}
      <Card>
        <CardPadding>
          <CardHeader title="Contact Information" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                <Mail size={12} className="inline mr-1" />Branch Email
              </label>
              {editing ? (
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                <Phone size={12} className="inline mr-1" />Branch Phone
              </label>
              {editing ? (
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.phone}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                <MapPin size={12} className="inline mr-1" />Address
              </label>
              {editing ? (
                <input
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.address}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">City</label>
              {editing ? (
                <input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.city}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Country</label>
              {editing ? (
                <select
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option>UAE</option>
                  <option>Saudi Arabia</option>
                  <option>Qatar</option>
                  <option>Bangladesh</option>
                  <option>India</option>
                  <option>Pakistan</option>
                </select>
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.country}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Postal Code</label>
              {editing ? (
                <input
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.postalCode}</p>
              )}
            </div>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
