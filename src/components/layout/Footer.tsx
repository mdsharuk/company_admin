"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white w-full">
      <div className="px-4 py-4 md:px-6 md:py-5 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Study Abroad. Proudly powered by{" "}
            <span className="text-[#0B3A5D] font-medium">Study Abroad SaaS</span>.
          </p>
          <nav className="flex items-center gap-4">
            <Link href="/" className="text-sm text-gray-500 hover:text-[#0B3A5D] transition-colors">
              Home
            </Link>
            <Link href="/faqs" className="text-sm text-gray-500 hover:text-[#0B3A5D] transition-colors">
              Faq&apos;s
            </Link>
            <Link href="/support" className="text-sm text-gray-500 hover:text-[#0B3A5D] transition-colors">
              Support
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
