"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  LogOut,
  Menu,
  PanelLeft,
  PanelLeftClose,
  Search,
  Settings,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NotificationsPanel } from "./notifications-panel";
import { globalSearch, type SearchResult } from "@/lib/dashboard/search";
import { useToast } from "./toast";
import { useAuth } from "./auth-provider";
import { cn } from "@/lib/utils";

interface DashboardTopbarProps {
  title: string;
  subtitle?: string;
  collapsed?: boolean;
  onMenuClick: () => void;
  onToggleCollapse?: () => void;
}

export function DashboardTopbar({
  title,
  subtitle,
  collapsed = false,
  onMenuClick,
  onToggleCollapse,
}: DashboardTopbarProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { user, logout, hasPermission } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setResults(globalSearch(searchQuery));
  }, [searchQuery]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function goToResult(href: string) {
    router.push(href);
    setSearchOpen(false);
    setSearchQuery("");
  }

  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 h-[var(--dashboard-topbar-height)] border-b border-gray-200/80 bg-white/95 shadow-sm backdrop-blur-lg",
        "left-0 transition-[left] duration-300 ease-in-out",
        "lg:left-[var(--dashboard-sidebar-width)]"
      )}
    >
      <div className="flex h-full items-center gap-2 px-3 sm:gap-3 sm:px-4 lg:px-5">
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 lg:hidden"
          onClick={onMenuClick}
          aria-label="Menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        {onToggleCollapse && (
          <Button
            variant="ghost"
            size="icon"
            className="hidden shrink-0 lg:inline-flex"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Agrandir le menu" : "Réduire le menu"}
          >
            {collapsed ? (
              <PanelLeft className="h-5 w-5" />
            ) : (
              <PanelLeftClose className="h-5 w-5" />
            )}
          </Button>
        )}

        <div className="min-w-0 flex-1">
          <h1 className="dash-page-title truncate font-display font-bold text-[#111827]">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden truncate text-xs text-[#6B7280] sm:block">{subtitle}</p>
          )}
        </div>

        <div className="relative hidden max-w-md flex-1 md:block" ref={searchRef}>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
          <Input
            placeholder="Rechercher inscription, apprenant..."
            className="h-9 rounded-lg border-gray-200 bg-[#F9FAFB] pl-9 text-xs"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) goToResult(results[0].href);
            }}
          />
          {searchOpen && searchQuery.length >= 2 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-1 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
              {results.length === 0 ? (
                <p className="px-4 py-3 text-sm text-[#6B7280]">Aucun résultat</p>
              ) : (
                <ul>
                  {results.map((r) => (
                    <li key={r.href + r.label}>
                      <button
                        type="button"
                        className="w-full px-4 py-2.5 text-left hover:bg-[#F9FAFB]"
                        onClick={() => goToResult(r.href)}
                      >
                        <p className="text-sm font-medium">{r.label}</p>
                        <p className="text-xs text-[#6B7280]">{r.subtitle}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="relative shrink-0"
            aria-label="Notifications"
            aria-expanded={notifOpen}
            onClick={() => {
              setNotifOpen((o) => !o);
              setProfileOpen(false);
            }}
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </Button>
          <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
        </div>

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((o) => !o);
              setNotifOpen(false);
            }}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 bg-[#F9FAFB] px-2 py-1 transition-colors hover:bg-gray-100 sm:px-2.5"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#1E3A5F] to-[#F97316] text-[10px] font-bold text-white">
              {user?.initials ?? "?"}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-[#111827]">{user?.name ?? "—"}</p>
              <p className="text-[10px] text-[#6B7280]">{user?.jobTitle ?? "—"}</p>
            </div>
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
              {hasPermission("roles.manage") && (
                <Link
                  href="/dashboard/roles"
                  className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-[#F9FAFB]"
                  onClick={() => setProfileOpen(false)}
                >
                  <Settings className="h-4 w-4" />
                  Rôles & permissions
                </Link>
              )}
              {hasPermission("parametres.view") && (
                <Link
                  href="/dashboard/parametres"
                  className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-[#F9FAFB]"
                  onClick={() => setProfileOpen(false)}
                >
                  <Settings className="h-4 w-4" />
                  Paramètres
                </Link>
              )}
              <Link
                href="/"
                className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-[#F9FAFB]"
                onClick={() => setProfileOpen(false)}
              >
                <LogOut className="h-4 w-4" />
                Retour au site
              </Link>
              <button
                type="button"
                className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                onClick={() => {
                  logout();
                  setProfileOpen(false);
                  router.push("/dashboard/connexion");
                }}
              >
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
