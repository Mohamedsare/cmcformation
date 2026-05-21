import type { CSSProperties } from "react";

/** Largeurs et hauteurs du cadre dashboard (sidebar + topbar fixes). */
export const DASHBOARD_SIDEBAR_EXPANDED = 232;
export const DASHBOARD_SIDEBAR_COLLAPSED = 60;
export const DASHBOARD_TOPBAR_HEIGHT_MOBILE = 48;
export const DASHBOARD_TOPBAR_HEIGHT_DESKTOP = 52;

export function dashboardSidebarWidth(collapsed: boolean): string {
  return collapsed
    ? `${DASHBOARD_SIDEBAR_COLLAPSED}px`
    : `${DASHBOARD_SIDEBAR_EXPANDED}px`;
}

export type DashboardLayoutVars = CSSProperties & {
  "--dashboard-sidebar-width": string;
  "--dashboard-topbar-height": string;
  "--dashboard-topbar-height-lg"?: string;
};

export function dashboardLayoutVars(collapsed: boolean): DashboardLayoutVars {
  return {
    "--dashboard-sidebar-width": dashboardSidebarWidth(collapsed),
    "--dashboard-topbar-height": `${DASHBOARD_TOPBAR_HEIGHT_MOBILE}px`,
    "--dashboard-topbar-height-lg": `${DASHBOARD_TOPBAR_HEIGHT_DESKTOP}px`,
  };
}
