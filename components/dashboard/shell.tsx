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
      className="relative min-h-dvh overflow-hidden bg-[#f1f5f9] [--dashboard-topbar-height:3.5rem] sm:[--dashboard-topbar-height:4rem]"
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
        <div className="mx-auto w-full max-w-[1600px] min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
