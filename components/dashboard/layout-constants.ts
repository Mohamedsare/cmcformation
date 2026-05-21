import type { CSSProperties } from "react";

/** Largeurs et hauteurs du cadre dashboard (sidebar + topbar fixes). */
export const DASHBOARD_SIDEBAR_EXPANDED = 280;
export const DASHBOARD_SIDEBAR_COLLAPSED = 72;
export const DASHBOARD_TOPBAR_HEIGHT_MOBILE = 56;
export const DASHBOARD_TOPBAR_HEIGHT_DESKTOP = 64;

export function dashboardSidebarWidth(collapsed: boolean): string {
  return collapsed
    ? `${DASHBOARD_SIDEBAR_COLLAPSED}px`
    : `${DASHBOARD_SIDEBAR_EXPANDED}px`;
}

export type DashboardLayoutVars = CSSProperties & {
  "--dashboard-sidebar-width": string;
  "--dashboard-topbar-height": string;
};

export function dashboardLayoutVars(collapsed: boolean): DashboardLayoutVars {
  return {
    "--dashboard-sidebar-width": dashboardSidebarWidth(collapsed),
    "--dashboard-topbar-height": `${DASHBOARD_TOPBAR_HEIGHT_MOBILE}px`,
  };
}
