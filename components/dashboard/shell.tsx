"use client";

import { useState } from "react";
import { DashboardSidebar } from "./sidebar";
import { DashboardTopbar } from "./topbar";
import { useSidebarCollapsed } from "./use-sidebar-collapsed";
import { dashboardLayoutVars } from "./layout-constants";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function DashboardShell({ title, subtitle, children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { collapsed, toggle } = useSidebarCollapsed();

  return (
    <div
      className="dashboard-app relative min-h-dvh overflow-hidden bg-[#f1f5f9]"
      style={dashboardLayoutVars(collapsed)}
    >
      <DashboardSidebar
        open={sidebarOpen}
        collapsed={collapsed}
        onClose={() => setSidebarOpen(false)}
        onToggleCollapse={toggle}
      />

      <DashboardTopbar
        title={title}
        subtitle={subtitle}
        collapsed={collapsed}
        onMenuClick={() => setSidebarOpen(true)}
        onToggleCollapse={toggle}
      />

      {/* Zone scrollable : entre sidebar (lg+) et sous la topbar */}
      <main
        id="dashboard-main"
        className={cn(
          "fixed z-10 overflow-x-hidden overflow-y-auto bg-[#f1f5f9]",
          "top-[var(--dashboard-topbar-height)] right-0 bottom-0 left-0",
          "transition-[left] duration-300 ease-in-out",
          "lg:left-[var(--dashboard-sidebar-width)]"
        )}
      >
        <div className="mx-auto w-full max-w-[1680px] min-w-0 p-3 sm:p-4 lg:p-5 [&_.space-y-6]:space-y-4 [&_.gap-6]:gap-4 [&_.p-6]:p-4 [&_.p-5]:p-3.5 [&_.text-3xl]:text-xl [&_.text-2xl]:text-lg [&_.rounded-2xl]:rounded-xl [&_.min-h-11]:min-h-9 [&_.h-11]:h-9 [&_.h-12]:h-10">
          {children}
        </div>
      </main>
    </div>
  );
}
