"use client";

import React from "react";
import { Spin } from "antd";

interface AppLoaderProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

function LoaderMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`m4-loader-mark ${compact ? "m4-loader-mark--compact" : ""}`}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </span>
  );
}

export function AppLoaderSpinner({ compact = false }: { compact?: boolean }) {
  return <Spin indicator={<LoaderMark compact={compact} />} />;
}

export function AppLoader({
  label = "Loading...",
  fullScreen = false,
  className = "",
}: AppLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`m4-loader ${fullScreen ? "m4-loader--fullscreen" : ""} ${className}`}
    >
      <div className="m4-loader__panel">
        <AppLoaderSpinner />
        <p className="m4-loader__label">{label}</p>
      </div>
    </div>
  );
}
