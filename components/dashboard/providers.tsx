"use client";

import { AuthProvider } from "./auth-provider";
import { AuthGate } from "./auth-gate";
import { ToastProvider } from "./toast";

export function DashboardProviders({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <AuthGate>{children}</AuthGate>
      </AuthProvider>
    </ToastProvider>
  );
}
