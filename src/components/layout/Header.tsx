"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authApi } from "@/lib/api/auth.api";
import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "@/store/auth.slice";
import { clearNav } from "@/store/nav.slice";
import type { RootState } from "@/store";
import {
  Menu,
  X,
  LogOut,
  User,
  Bell,
  Search,
  HelpCircle,
  Building2,
  CreditCard,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export function Header({ onMenuToggle, isMobileMenuOpen }: HeaderProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const auth = useSelector((s: RootState) => s.auth);

  const notifications = [
    {
      id: 1,
      icon: Building2,
      iconBg: "bg-blue-100 text-blue-600",
      title: "New company registered",
      desc: "EduWorld Consultancy just signed up for Enterprise plan.",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      icon: CreditCard,
      iconBg: "bg-green-100 text-green-600",
      title: "Payment received",
      desc: "$2,400 payment from Study Abroad Plus processed.",
      time: "18 min ago",
      unread: true,
    },
    {
      id: 3,
      icon: AlertTriangle,
      iconBg: "bg-amber-100 text-amber-600",
      title: "Subscription expiring",
      desc: "Future Leaders Academy plan expires in 3 days.",
      time: "1 hour ago",
      unread: false,
    },
    {
      id: 4,
      icon: CheckCircle2,
      iconBg: "bg-purple-100 text-purple-600",
      title: "Support ticket resolved",
      desc: "Ticket #1042 — SSO configuration issue resolved.",
      time: "3 hours ago",
      unread: false,
    },
  ];

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!showNotifications) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target as Node)
      ) {
        setShowNotifications(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowNotifications(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showNotifications]);

  useEffect(() => {
    if (!showDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showDropdown]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
      dispatch(clearAuth());
      dispatch(clearNav());
      document.title = "Study Abroad";
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      dispatch(clearAuth());
      dispatch(clearNav());
      document.title = "Study Abroad";
      router.replace("/login");
    }
  };

  const userEmail = auth.user?.email || "User";
  const userName = auth.user?.name || userEmail.split("@")[0];
  const homeHref =
    auth.user?.role === "branch_admin"
      ? "/branch-admin/dashboard/branch-overview"
      : auth.user?.role === "student"
        ? "/portal/dashboard"
        : "/company-admin/dashboard/company-overview";
  const profileHref =
    auth.user?.role === "branch_admin"
      ? "/branch-admin/profile/my-profile"
      : auth.user?.role === "student"
        ? "/portal/my-profile"
        : "/company-admin/profile/my-profile";

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-[1001] relative">
      <div className="flex items-center justify-between h-16 px-4 ">
        {/* Left Section - Logo and Menu Toggle */}
        <div className="flex items-center gap-6">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} className="text-gray-700" />
            ) : (
              <Menu size={24} className="text-gray-700" />
            )}
          </button>

          <Link href={homeHref} className="flex items-center gap-3 cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">SA</span>
            </div>
            <span className="font-semibold text-gray-900 hidden sm:inline text-lg">
              Study Abroad
            </span>
          </Link>
        </div>

        {/* Right Section - Actions and Profile */}
        <div className="flex items-center gap-2 md:gap-3">
          <div
            className="hidden md:flex items-center "
            ref={searchContainerRef}
          >
            <div
              className="relative"
              style={{
                width: searchOpen ? 320 : 40,
                transition:
                  "width 0.35s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              {/* Collapsed icon-only button */}
              {!searchOpen && (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="h-10 w-10 flex items-center justify-center rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200 cursor-pointer"
                  aria-label="Open search"
                >
                  <Search size={19} strokeWidth={2.2} />
                </button>
              )}

              {/* Expanded search input */}
              {searchOpen && (
                <div className="relative flex items-center">
                  <Search
                    size={16}
                    strokeWidth={2.2}
                    className="absolute left-3.5 text-gray-400 pointer-events-none"
                  />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search anything..."
                    className="w-full h-10 pl-10 pr-20 rounded-full border border-gray-200 bg-white text-[14px] text-gray-900 placeholder-gray-400 shadow-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50/80 transition-all duration-200"
                  />
                  <kbd className="absolute right-3 flex items-center gap-0.5 px-1.5 py-0.5 text-[11px] font-medium text-gray-400 bg-gray-100 border border-gray-200 rounded-md">
                    ESC
                  </kbd>
                </div>
              )}
            </div>
          </div>
          {/* Help Icon */}
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hidden sm:block cursor-pointer"
            title="Help"
          >
            <HelpCircle size={20} />
          </button>

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => {
                setShowNotifications((o) => !o);
                setShowDropdown(false);
              }}
              className={`p-2 rounded-lg transition-colors relative cursor-pointer ${
                showNotifications
                  ? "bg-gray-100 text-gray-900"
                  : "hover:bg-gray-100 text-gray-600"
              }`}
              title="Notifications"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {showNotifications && (
              <div
                className="absolute right-0 mt-2 w-[380px] bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden"
                style={{
                  animation:
                    "dropdown-enter 0.8s cubic-bezier(0.25, 1, 0.35, 1) forwards",
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-900">
                    Notifications
                  </h3>
                  <button className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
                    Mark all read
                  </button>
                </div>

                {/* Notification List */}
                <div className="max-h-[360px] overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`flex items-start gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0 ${
                        n.unread ? "bg-blue-50/30" : ""
                      }`}
                    >
                      <div
                        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${n.iconBg}`}
                      >
                        <n.icon size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-[13px] font-medium text-gray-900 truncate">
                            {n.title}
                          </p>
                          {n.unread && (
                            <span className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                          {n.desc}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-1">
                          {n.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 px-5 py-3">
                  <button className="w-full text-center text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-gray-200"></div>

          {/* User Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setShowDropdown((o) => !o);
                setShowNotifications(false);
              }}
              className={`flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                showDropdown ? "bg-gray-100" : "hover:bg-gray-100"
              }`}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-sm ring-2 ring-white">
                <span className="text-white text-sm font-semibold">
                  {userName.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-700 hidden md:inline max-w-[100px] truncate">
                {userName}
              </span>
              <ChevronRight
                size={14}
                className={`text-gray-400 hidden md:block transition-transform duration-200 ${
                  showDropdown ? "rotate-90" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div
                className="absolute right-0 mt-2 w-[260px] bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden"
                style={{
                  animation:
                    "dropdown-enter 0.8s cubic-bezier(0.25, 1, 0.35, 1) forwards",
                }}
              >
                {/* User Info */}
                <div className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-sm flex-shrink-0">
                      <span className="text-white text-sm font-semibold">
                        {userName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {userName}
                        </p>
                        <span className="flex-shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-100 text-rose-600">
                          Admin
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        {userEmail}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100"></div>

                {/* Menu Items */}
                <div className="py-1.5">
                  <Link
                    href={profileHref}
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors mx-1.5 rounded-lg cursor-pointer"
                  >
                    <User size={17} className="text-gray-500" />
                    <span className="text-[13px] font-medium text-gray-700">
                      View Profile
                    </span>
                  </Link>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100"></div>

                {/* Sign Out */}
                <div className="py-1.5">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      setShowLogoutModal(true);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors mx-1.5 rounded-lg cursor-pointer"
                  >
                    <LogOut size={17} className="text-gray-500" />
                    <span className="text-[13px] font-medium text-gray-700">
                      Sign Out
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[1002] flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 overflow-hidden">
            <div className="p-6 text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <AlertCircle size={24} className="text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign Out</h3>
              <p className="text-sm text-gray-500">Are you sure you want to sign out? You will need to log in again to access your account.</p>
            </div>
            <div className="flex border-t border-gray-100">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowLogoutModal(false);
                  handleLogout();
                }}
                className="flex-1 px-4 py-3 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors border-l border-gray-100 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
