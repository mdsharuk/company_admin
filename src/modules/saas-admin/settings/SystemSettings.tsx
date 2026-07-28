"use client";

import React, { useState } from "react";
import {
  Settings,
  Mail,
  MessageSquare,
  MessageCircle,
  CreditCard,
  Code,
  Save,
  Upload,
  Send,
  TestTube,
  Globe,
  Plus,
  Trash2,
  Copy,
  Eye,
  EyeOff,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";

const settingsTabs = [
  { id: "general", label: "General Settings", icon: Settings },
  { id: "email", label: "Email Settings", icon: Mail },
  { id: "sms", label: "SMS Settings", icon: MessageSquare },
  { id: "whatsapp", label: "WhatsApp Settings", icon: MessageCircle },
  { id: "payment", label: "Payment Gateway", icon: CreditCard },
  { id: "api", label: "API Settings", icon: Code },
];

export function SystemSettings() {
  const [activeTab, setActiveTab] = useState("general");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [testEmailSending, setTestEmailSending] = useState(false);
  const [testSmsSending, setTestSmsSending] = useState(false);
  const [testWhatsappSending, setTestWhatsappSending] = useState(false);

  const [settings, setSettings] = useState({
    general: {
      platformName: "Study Abroad SaaS Admin",
      platformUrl: "https://studyabroad-saas-admin.com",
      supportEmail: "support@studyabroad-saas-admin.com",
      defaultTimezone: "UTC",
      defaultCurrency: "USD",
      defaultLanguage: "en",
    },
    email: {
      smtpHost: "smtp.gmail.com",
      smtpPort: "587",
      smtpUsername: "noreply@studyabroad-saas-admin.com",
      smtpPassword: "********",
      fromName: "Study Abroad SaaS Admin",
      fromEmail: "noreply@studyabroad-saas-admin.com",
      enableSSL: true,
    },
    sms: {
      provider: "Twilio",
      apiKey: "AC*********************",
      apiSecret: "**************",
      senderID: "StudyAbroad",
      enableSMS: true,
    },
    whatsapp: {
      phoneNumberId: "*********************",
      accessToken: "**************",
      webhookUrl: "https://studyabroad-saas-admin.com/api/webhooks/whatsapp",
      businessAccountId: "*********************",
      enableWhatsapp: false,
    },
    payment: {
      provider: "Stripe",
      publicKey: "pk_test_*********************",
      secretKey: "sk_test_*********************",
      webhookSecret: "whsec_*********************",
      mode: "sandbox" as "sandbox" | "live",
      currency: "USD",
    },
    api: {
      publicApiKey: "sak_live_*********************",
      rateLimitPerMinute: 60,
      enablePublicApi: false,
      keys: [
        { id: 1, name: "Production Key", key: "sak_live_abc123", createdAt: "2026-01-15", lastUsed: "2026-07-19" },
        { id: 2, name: "Staging Key", key: "sak_test_xyz789", createdAt: "2026-03-20", lastUsed: "2026-07-18" },
      ],
    },
  });

  const handleSave = () => {
    console.log("Saving settings:", settings);
    alert("Settings saved successfully!");
  };

  const updateSetting = (section: string, key: string, value: unknown) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value,
      },
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleTestEmail = () => {
    setTestEmailSending(true);
    setTimeout(() => {
      setTestEmailSending(false);
      alert("Test email sent successfully!");
    }, 1500);
  };

  const handleTestSms = () => {
    setTestSmsSending(true);
    setTimeout(() => {
      setTestSmsSending(false);
      alert("Test SMS sent successfully!");
    }, 1500);
  };

  const handleTestWhatsapp = () => {
    setTestWhatsappSending(true);
    setTimeout(() => {
      setTestWhatsappSending(false);
      alert("Test WhatsApp message sent successfully!");
    }, 1500);
  };

  const handleGenerateApiKey = () => {
    const newKey = {
      id: Date.now(),
      name: `API Key ${settings.api.keys.length + 1}`,
      key: `sak_${settings.payment.mode}_${Math.random().toString(36).slice(2, 10)}`,
      createdAt: new Date().toISOString().split("T")[0],
      lastUsed: "Never",
    };
    setSettings((prev) => ({
      ...prev,
      api: { ...prev.api, keys: [...prev.api.keys, newKey] },
    }));
  };

  const handleDeleteApiKey = (id: number) => {
    if (window.confirm("Delete this API key? This cannot be undone.")) {
      setSettings((prev) => ({
        ...prev,
        api: { ...prev.api, keys: prev.api.keys.filter((k) => k.id !== id) },
      }));
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">System Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Configure system preferences</p>
        </div>
        <button
          onClick={handleSave}
          className="btn-action"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <nav className="space-y-1">
            {settingsTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">

          {/* ── General Settings ──────────────────────────── */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">General Settings</h2>

              {/* Logo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Platform Logo</label>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50">
                    {logoPreview ? (
                      <img src={logoPreview} alt="Logo" className="w-full h-full object-contain" />
                    ) : (
                      <Settings size={24} className="text-gray-300" />
                    )}
                  </div>
                  <label className="cursor-pointer inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
                    <Upload size={16} />
                    Upload Logo
                    <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                  </label>
                </div>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB. Recommended: 200x200px</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Platform Name</label>
                  <input type="text" value={settings.general.platformName} onChange={(e) => updateSetting("general", "platformName", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Platform URL</label>
                  <input type="url" value={settings.general.platformUrl} onChange={(e) => updateSetting("general", "platformUrl", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Support Email</label>
                  <input type="email" value={settings.general.supportEmail} onChange={(e) => updateSetting("general", "supportEmail", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Default Timezone</label>
                  <select value={settings.general.defaultTimezone} onChange={(e) => updateSetting("general", "defaultTimezone", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option value="UTC">UTC</option>
                    <option value="EST">Eastern Time (ET)</option>
                    <option value="CST">Central Time (CT)</option>
                    <option value="PST">Pacific Time (PT)</option>
                    <option value="GMT">GMT</option>
                    <option value="IST">India Standard Time (IST)</option>
                    <option value="PKT">Pakistan Standard Time (PKT)</option>
                    <option value="GST">Gulf Standard Time (GST)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Default Currency</label>
                  <select value={settings.general.defaultCurrency} onChange={(e) => updateSetting("general", "defaultCurrency", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="PKR">PKR - Pakistani Rupee</option>
                    <option value="INR">INR - Indian Rupee</option>
                    <option value="AED">AED - UAE Dirham</option>
                    <option value="SAR">SAR - Saudi Riyal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Default Language</label>
                  <select value={settings.general.defaultLanguage} onChange={(e) => updateSetting("general", "defaultLanguage", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option value="en">English</option>
                    <option value="ar">Arabic</option>
                    <option value="ur">Urdu</option>
                    <option value="hi">Hindi</option>
                    <option value="fr">French</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ── Email Settings ────────────────────────────── */}
          {activeTab === "email" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Email Settings</h2>
                <button onClick={handleTestEmail} disabled={testEmailSending} className="cursor-pointer flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-50">
                  <Send size={16} />
                  {testEmailSending ? "Sending..." : "Send Test Email"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Host</label>
                  <input type="text" value={settings.email.smtpHost} onChange={(e) => updateSetting("email", "smtpHost", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Port</label>
                  <input type="text" value={settings.email.smtpPort} onChange={(e) => updateSetting("email", "smtpPort", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Username</label>
                  <input type="text" value={settings.email.smtpUsername} onChange={(e) => updateSetting("email", "smtpUsername", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SMTP Password</label>
                  <input type="password" value={settings.email.smtpPassword} onChange={(e) => updateSetting("email", "smtpPassword", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">From Name</label>
                  <input type="text" value={settings.email.fromName} onChange={(e) => updateSetting("email", "fromName", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">From Email</label>
                  <input type="email" value={settings.email.fromEmail} onChange={(e) => updateSetting("email", "fromEmail", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Enable SSL</label>
                <button onClick={() => updateSetting("email", "enableSSL", !settings.email.enableSSL)} className={`cursor-pointer relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.email.enableSSL ? "bg-primary" : "bg-gray-200"}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.email.enableSSL ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
            </div>
          )}

          {/* ── SMS Settings ──────────────────────────────── */}
          {activeTab === "sms" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">SMS Settings</h2>
                <button onClick={handleTestSms} disabled={testSmsSending} className="cursor-pointer flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-50">
                  <Send size={16} />
                  {testSmsSending ? "Sending..." : "Send Test SMS"}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SMS Provider</label>
                  <select value={settings.sms.provider} onChange={(e) => updateSetting("sms", "provider", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option value="Twilio">Twilio</option>
                    <option value="Nexmo">Nexmo (Vonage)</option>
                    <option value="AWS SNS">AWS SNS</option>
                    <option value="MSG91">MSG91</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">API Key / Account SID</label>
                  <input type="text" value={settings.sms.apiKey} onChange={(e) => updateSetting("sms", "apiKey", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">API Secret / Auth Token</label>
                  <input type="password" value={settings.sms.apiSecret} onChange={(e) => updateSetting("sms", "apiSecret", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sender ID</label>
                  <input type="text" value={settings.sms.senderID} onChange={(e) => updateSetting("sms", "senderID", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Enable SMS</label>
                <button onClick={() => updateSetting("sms", "enableSMS", !settings.sms.enableSMS)} className={`cursor-pointer relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.sms.enableSMS ? "bg-primary" : "bg-gray-200"}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.sms.enableSMS ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
            </div>
          )}

          {/* ── WhatsApp Settings ─────────────────────────── */}
          {activeTab === "whatsapp" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">WhatsApp Business API Settings</h2>
                <button onClick={handleTestWhatsapp} disabled={testWhatsappSending} className="cursor-pointer flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-50">
                  <Send size={16} />
                  {testWhatsappSending ? "Sending..." : "Send Test Message"}
                </button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">Configure your WhatsApp Business API credentials to enable WhatsApp notifications for companies and students.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number ID</label>
                  <input type="text" value={settings.whatsapp.phoneNumberId} onChange={(e) => updateSetting("whatsapp", "phoneNumberId", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Access Token</label>
                  <input type="password" value={settings.whatsapp.accessToken} onChange={(e) => updateSetting("whatsapp", "accessToken", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Business Account ID</label>
                  <input type="text" value={settings.whatsapp.businessAccountId} onChange={(e) => updateSetting("whatsapp", "businessAccountId", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
                  <input type="url" value={settings.whatsapp.webhookUrl} onChange={(e) => updateSetting("whatsapp", "webhookUrl", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Enable WhatsApp</label>
                <button onClick={() => updateSetting("whatsapp", "enableWhatsapp", !settings.whatsapp.enableWhatsapp)} className={`cursor-pointer relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.whatsapp.enableWhatsapp ? "bg-primary" : "bg-gray-200"}`}>
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.whatsapp.enableWhatsapp ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
            </div>
          )}

          {/* ── Payment Gateway ───────────────────────────── */}
          {activeTab === "payment" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Payment Gateway Settings</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Provider</label>
                  <select value={settings.payment.provider} onChange={(e) => updateSetting("payment", "provider", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option value="Stripe">Stripe</option>
                    <option value="PayPal">PayPal</option>
                    <option value="Razorpay">Razorpay</option>
                    <option value="Local Gateway">Local Gateway</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                  <select value={settings.payment.currency} onChange={(e) => updateSetting("payment", "currency", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="PKR">PKR - Pakistani Rupee</option>
                    <option value="INR">INR - Indian Rupee</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Public Key</label>
                  <input type="text" value={settings.payment.publicKey} onChange={(e) => updateSetting("payment", "publicKey", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Secret Key</label>
                  <input type="password" value={settings.payment.secretKey} onChange={(e) => updateSetting("payment", "secretKey", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Webhook Secret</label>
                  <input type="password" value={settings.payment.webhookSecret} onChange={(e) => updateSetting("payment", "webhookSecret", e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
              </div>

              {/* Sandbox / Live Toggle */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Environment Mode</label>
                <div className="flex gap-3">
                  <button onClick={() => updateSetting("payment", "mode", "sandbox")} className={`cursor-pointer flex-1 p-4 rounded-lg border-2 text-center transition-all ${settings.payment.mode === "sandbox" ? "border-yellow-400 bg-yellow-50" : "border-gray-200 hover:border-gray-300"}`}>
                    <p className={`text-sm font-semibold ${settings.payment.mode === "sandbox" ? "text-yellow-700" : "text-gray-700"}`}>Sandbox</p>
                    <p className="text-xs text-gray-500 mt-1">Test mode — no real charges</p>
                  </button>
                  <button onClick={() => updateSetting("payment", "mode", "live")} className={`cursor-pointer flex-1 p-4 rounded-lg border-2 text-center transition-all ${settings.payment.mode === "live" ? "border-green-400 bg-green-50" : "border-gray-200 hover:border-gray-300"}`}>
                    <p className={`text-sm font-semibold ${settings.payment.mode === "live" ? "text-green-700" : "text-gray-700"}`}>Live</p>
                    <p className="text-xs text-gray-500 mt-1">Production — real payments</p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── API Settings ──────────────────────────────── */}
          {activeTab === "api" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">API Settings</h2>

              {/* Rate Limit */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rate Limit (requests per minute)</label>
                  <input type="number" value={settings.api.rateLimitPerMinute} onChange={(e) => updateSetting("api", "rateLimitPerMinute", parseInt(e.target.value) || 0)} min={0} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
                </div>
                <div className="flex items-end">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium text-gray-700">Enable Public API Access</label>
                    <button onClick={() => updateSetting("api", "enablePublicApi", !settings.api.enablePublicApi)} className={`cursor-pointer relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.api.enablePublicApi ? "bg-primary" : "bg-gray-200"}`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.api.enablePublicApi ? "translate-x-6" : "translate-x-1"}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* API Keys */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-900">API Keys</h3>
                  <button onClick={handleGenerateApiKey} className="cursor-pointer flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                    <Plus size={16} /> Generate New Key
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Name</th>
                        <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Key</th>
                        <th className="hidden md:table-cell px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Created</th>
                        <th className="hidden lg:table-cell px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Last Used</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {settings.api.keys.map((apiKey) => (
                        <tr key={apiKey.id} className="hover:bg-gray-50/60">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{apiKey.name}</td>
                          <td className="hidden sm:table-cell px-4 py-3 text-sm text-gray-500 font-mono">{apiKey.key.slice(0, 12)}...{apiKey.key.slice(-4)}</td>
                          <td className="hidden md:table-cell px-4 py-3 text-sm text-gray-700">{apiKey.createdAt}</td>
                          <td className="hidden lg:table-cell px-4 py-3 text-sm text-gray-700">{apiKey.lastUsed}</td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button title="Copy Key" onClick={() => { navigator.clipboard.writeText(apiKey.key); alert("Key copied to clipboard"); }} className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Copy size={14} /></button>
                              <button title="Delete" onClick={() => handleDeleteApiKey(apiKey.id)} className="cursor-pointer p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
