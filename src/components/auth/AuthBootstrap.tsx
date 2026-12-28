"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth.api";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store";
import {
  setAuth,
  clearAuth,
  setStatus,
} from "@/store/auth.slice";
import { clearNav, setModules } from "@/store/nav.slice";
import { AppLoader } from "@/components/ui/AppLoader";

const ROLE_TITLE_MAP: Record<string, string> = {
  system_admin: "Study Abroad Super Admin",
  company_admin: "Study Abroad Company Admin",
  branch_admin: "Study Abroad Branch Admin",
  manager: "Study Abroad Manager",
  call_center_agent: "Study Abroad Call Center",
  counsellor: "Study Abroad Counsellor",
  admission_officer: "Study Abroad Admission Officer",
  visa_officer: "Study Abroad Visa Officer",
  accounts_officer: "Study Abroad Accounts Officer",
  marketing_officer: "Study Abroad Marketing Officer",
  agent: "Study Abroad Agent Portal",
  student: "Study Abroad Student Portal",
  support_staff: "Study Abroad Support",
  document_verification_officer: "Study Abroad Document Verification",
};

const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";

interface Props {
  children: React.ReactNode;
}

export function AuthBootstrap({ children }: Props) {
  const router = useRouter();
  const dispatch = useDispatch();
  const status = useSelector((s: RootState) => s.auth.status);
  const initialized = useRef(false);

  useEffect(() => {
    const redirectToLogin = () => router.replace("/login");
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, redirectToLogin);
    return () =>
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, redirectToLogin);
  }, [router]);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    async function bootstrap() {
      dispatch(setStatus("loading"));
      try {
        const { data } = await authApi.bootstrap();
        dispatch(setAuth({ user: data.user }));
        dispatch(setModules(data.modules));

        const title = ROLE_TITLE_MAP[data.user.role || ""] || "Study Abroad";
        document.title = title;
      } catch {
        dispatch(clearAuth());
        dispatch(clearNav());
        document.title = "Study Abroad";
        router.replace("/login");
      }
    }

    bootstrap();
  }, [dispatch, router]);

  if (status === "idle" || status === "loading") {
    return <AppLoader fullScreen label="Preparing your workspace..." />;
  }

  return <>{children}</>;
}
