import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Change Password | Company Admin",
  description: "Change Password management for company administrators",
};

export default function profilechangepasswordPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Change Password</h1>
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <p className="text-gray-600">This is the Change Password page. Content will be implemented based on business requirements.</p>
      </div>
    </div>
  );
}
