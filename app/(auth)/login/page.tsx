"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth.api";
import { useDispatch } from "react-redux";
import { setAccessToken } from "@/store/auth.slice";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const normalizedEmail = email.trim();
    if (!normalizedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const { data } = await authApi.login({
        email: normalizedEmail,
        password,
      });
      dispatch(setAccessToken(data.accessToken));
      router.replace("/");
    } catch {
      setError("Login failed. Please check your email and password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:grid lg:grid-cols-2">
      {/* ── Left Panel ── */}
      <div className="flex flex-1 items-center justify-center bg-white px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <div className="mb-6 flex items-center gap-1.5">
            <svg width="32" height="22" viewBox="0 0 32 22" fill="none">
              <circle cx="6" cy="16" r="6" fill="#f8312f" />
              <circle cx="16" cy="16" r="6" fill="#ffcb00" />
              <circle cx="26" cy="16" r="6" fill="#00ca72" />
            </svg>
          </div>

          <h1 className="mb-1.5 text-2xl sm:text-[28px] font-bold leading-tight text-gray-900">
            Welcome to Study Abroad SaaS Admin
          </h1>
          <p className="mb-7 text-sm text-gray-500">
            Get started — it&apos;s free. No credit card needed.
          </p>

          <form
            onSubmit={submit}
            noValidate
            autoComplete="off"
            className="flex flex-col gap-3"
          >
            <input
              type="email"
              placeholder="name@company.com"
              required
              autoComplete="email"
              name="email"
              style={{ height: 48, borderRadius: 8 }}
              className="w-full border border-gray-300 px-4 text-[15px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#0073ea] focus:ring-2 focus:ring-[#0073ea]/10"
              value={email}
              aria-invalid={!!error}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
            />

            <input
              type="password"
              placeholder="Password"
              required
              autoComplete="current-password"
              name="password"
              style={{ height: 48, borderRadius: 8 }}
              className="w-full border border-gray-300 px-4 text-[15px] text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#0073ea] focus:ring-2 focus:ring-[#0073ea]/10"
              value={password}
              aria-invalid={!!error}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
            />

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{ height: 48, borderRadius: 8 }}
              aria-busy={loading}
              className="w-full cursor-pointer bg-[#0073ea] text-base font-semibold text-white transition hover:bg-[#0060c6] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Continue"}
            </button>
          </form>

          <p className="mt-4 text-center text-xs leading-relaxed text-gray-400">
            By proceeding, you agree to the{" "}
            <a href="#" className="text-[#0073ea] hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#0073ea] hover:underline">
              Privacy Policy
            </a>
          </p>

          <p className="mt-8 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <a href="#" className="font-medium text-[#0073ea] hover:underline">
              Log in
            </a>
          </p>
        </div>
      </div>

      {/* ── Right Panel (hidden on mobile, shown lg+) ── */}
      <div
        className="hidden lg:flex relative items-center justify-center overflow-hidden"
        style={{
          background:
            "linear-gradient(145deg, #2b3469 0%, #1c2348 50%, #0f1428 100%)",
          minHeight: "100vh",
        }}
      >
        {/* Dot-grid texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Illustration wrapper */}
        <div className="relative z-10" style={{ width: 380 }}>
          {/* Main screen card */}
          <div
            className="rounded-2xl bg-[#f5f7fb] shadow-2xl"
            style={{ padding: "28px 24px" }}
          >
            {[
              { color: "#26c6b0", badge: false },
              { color: "#f9844a", badge: true },
              { color: "#7b68ee", badge: false },
            ].map((row, i) => (
              <div
                key={i}
                className="flex items-center gap-3"
                style={{
                  paddingTop: 12,
                  paddingBottom: 12,
                  borderBottom: i < 2 ? "1px solid #e5e7ef" : "none",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: row.color,
                    flexShrink: 0,
                  }}
                />
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      height: 9,
                      width: "50%",
                      borderRadius: 6,
                      background: "#dce0ea",
                    }}
                  />
                  <div
                    style={{
                      height: 9,
                      width: "80%",
                      borderRadius: 6,
                      background: "#dce0ea",
                    }}
                  />
                </div>
                {row.badge && (
                  <span
                    style={{
                      background: "#00c875",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 700,
                      padding: "4px 14px",
                      borderRadius: 20,
                    }}
                  >
                    Done
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Floating avatar — top-right (pink rounded square) */}
          <div
            style={{
              position: "absolute",
              top: -36,
              right: -32,
              width: 72,
              height: 72,
              borderRadius: 22,
              background: "linear-gradient(135deg, #f093fb, #f5576c)",
              border: "3px solid #fff",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
            }}
          >
            👩
          </div>

          {/* Pink arrow */}
          <svg
            style={{
              position: "absolute",
              top: 14,
              right: 58,
              width: 34,
              height: 34,
              zIndex: 3,
            }}
            viewBox="0 0 34 34"
            fill="none"
          >
            <polygon
              points="0,17 34,0 25,17 34,34"
              fill="#e040a0"
              opacity="0.95"
            />
          </svg>

          {/* Floating avatar — right-middle (orange circle) */}
          <div
            style={{
              position: "absolute",
              top: 50,
              right: -40,
              width: 66,
              height: 66,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #fa8231, #f7b731)",
              border: "3px solid #fff",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
            }}
          >
            👨
          </div>

          {/* Floating avatar — bottom-left (cyan circle) */}
          <div
            style={{
              position: "absolute",
              bottom: -38,
              left: -36,
              width: 76,
              height: 76,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #4facfe, #00f2fe)",
              border: "3px solid #fff",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
            }}
          >
            🧑
          </div>

          {/* Cyan arrow */}
          <svg
            style={{
              position: "absolute",
              bottom: 32,
              left: 52,
              width: 28,
              height: 28,
              zIndex: 3,
            }}
            viewBox="0 0 28 28"
            fill="none"
          >
            <polygon
              points="0,14 28,0 20,14 28,28"
              fill="#00c8f0"
              opacity="0.95"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
