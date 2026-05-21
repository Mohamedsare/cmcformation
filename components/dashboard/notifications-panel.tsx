"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Bell,
  MessageSquare,
  Wallet,
  ClipboardList,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { dashboardStats } from "@/data/admin/mock-data";
import { cn } from "@/lib/utils";

const notifications = [
  {
    id: "n1",
    title: `${dashboardStats.demandesEnAttente} inscriptions en attente`,
    href: "/dashboard/inscriptions",
    icon: ClipboardList,
    unread: true,
  },
  {
    id: "n2",
    title: `${dashboardStats.paiementsRetard} paiements en retard`,
    href: "/dashboard/paiements",
    icon: Wallet,
    unread: true,
  },
  {
    id: "n3",
    title: `${dashboardStats.messagesNonLus} messages non lus`,
    href: "/dashboard/messages",
    icon: MessageSquare,
    unread: true,
  },
  {
    id: "n4",
    title: "Relances à envoyer avant fin de mois",
    href: "/dashboard/paiements",
    icon: AlertCircle,
    unread: false,
  },
];

interface NotificationsPanelProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationsPanel({ open, onClose }: NotificationsPanelProps) {
  const router = useRouter();

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-40"
        aria-label="Fermer les notifications"
        onClick={onClose}
      />
      <div className="absolute right-0 top-full z-50 mt-2 w-[min(100vw-2rem,320px)] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
          <p className="font-display font-bold">Notifications</p>
          <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
            {notifications.filter((n) => n.unread).length}
          </span>
        </div>
        <ul className="max-h-72 overflow-y-auto">
          {notifications.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => {
                  router.push(n.href);
                  onClose();
                }}
                className={cn(
                  "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F9FAFB]",
                  n.unread && "bg-orange-50/50"
                )}
              >
                <n.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A5F]" />
                <span className="text-sm font-medium">{n.title}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-gray-100 p-2">
          <Button variant="ghost" size="sm" className="w-full" asChild>
            <Link href="/dashboard" onClick={onClose}>
              <Bell className="h-4 w-4" />
              Tableau de bord
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
