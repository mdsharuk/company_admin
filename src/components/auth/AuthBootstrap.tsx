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
  company_admin: "Study Abroad Company Admin",
  branch_admin: "Study Abroad Branch Admin",
  student: "Study Abroad Student Portal",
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
