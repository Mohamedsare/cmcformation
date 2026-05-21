"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Archive, Mail, Reply } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { messages as initialMessages, type AdminMessage } from "@/data/admin/mock-data";
import { useToast } from "@/components/dashboard/toast";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import { useDashboardPagination } from "@/hooks/use-dashboard-pagination";
import { DashboardPagination } from "@/components/dashboard/dashboard-pagination";

export default function MessagesPage() {
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [items, setItems] = useState<AdminMessage[]>(initialMessages);
  const [selected, setSelected] = useState<string | undefined>(items[0]?.id);
  const [showArchived, setShowArchived] = useState(false);

  const visible = items.filter((m) => (showArchived ? m.archived : !m.archived));
  const {
    page,
    setPage,
    pageItems,
    totalPages,
    totalItems,
    rangeStart,
    rangeEnd,
  } = useDashboardPagination(visible, [showArchived]);
  const active = visible.find((m) => m.id === selected) ?? visible[0];

  useEffect(() => {
    const id = searchParams.get("id");
    if (id && items.some((m) => m.id === id)) setSelected(id);
  }, [searchParams, items]);

  useEffect(() => {
    if (active && !selected) setSelected(active.id);
  }, [active, selected]);

  function markRead(id: string) {
    setItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
    toast({ title: "Message marqué comme lu" });
  }

  function archive(id: string) {
    setItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, archived: true, read: true } : m))
    );
    const next = visible.find((m) => m.id !== id);
    if (next) setSelected(next.id);
    toast({ title: "Message archivé" });
  }

  function reply(msg: AdminMessage) {
    const subject = encodeURIComponent(`Re: ${msg.subject}`);
    const body = encodeURIComponent(
      `\n\n---\nRéponse CMC Formation\n\nBonjour ${msg.name},\n\n`
    );
    const email = msg.email ?? siteConfig.email;
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    markRead(msg.id);
  }

  return (
    <DashboardShell title="Messages" subtitle="Contact et demandes prospects">
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={() => setShowArchived(false)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold",
            !showArchived ? "bg-[#1E3A5F] text-white" : "bg-white ring-1 ring-gray-200"
          )}
        >
          Boîte active
        </button>
        <button
          type="button"
          onClick={() => setShowArchived(true)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold",
            showArchived ? "bg-[#1E3A5F] text-white" : "bg-white ring-1 ring-gray-200"
          )}
        >
          Archivés ({items.filter((m) => m.archived).length})
        </button>
      </div>

      <div className="grid min-h-[500px] gap-0 overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm lg:grid-cols-[320px_1fr]">
        <div className="border-b border-gray-200 lg:border-b-0 lg:border-r">
          <div className="border-b border-gray-100 p-4">
            <p className="font-display font-bold">Boîte de réception</p>
            <p className="text-xs text-[#6B7280]">
              {items.filter((m) => !m.read && !m.archived).length} non lus
            </p>
          </div>
          <ul className="max-h-[420px] overflow-y-auto lg:max-h-[560px]">
            {visible.length === 0 ? (
              <li className="p-4 text-sm text-[#6B7280]">Aucun message</li>
            ) : (
              pageItems.map((msg) => (
                <li key={msg.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(msg.id)}
                    className={cn(
                      "w-full border-b border-gray-50 px-4 py-4 text-left transition-colors hover:bg-[#F9FAFB]",
                      selected === msg.id && "bg-[#1E3A5F]/5",
                      !msg.read && "border-l-4 border-l-[#F97316]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          !msg.read && "text-[#1E3A5F]"
                        )}
                      >
                        {msg.name}
                      </p>
                      <span className="shrink-0 text-[10px] text-[#6B7280]">
                        {msg.date}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs font-medium text-[#111827]">
                      {msg.subject}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#6B7280]">
                      {msg.preview}
                    </p>
                  </button>
                </li>
              ))
            )}
          </ul>
          <div className="border-t border-gray-100 p-3">
            <DashboardPagination
              currentPage={page}
              totalPages={totalPages}
              totalItems={totalItems}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              onPageChange={setPage}
              itemLabel="messages"
              className="border-t-0 pt-0"
            />
          </div>
        </div>

        <div className="flex flex-col p-4 sm:p-6">
          {active ? (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold">{active.subject}</h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    De : <span className="font-medium text-[#111827]">{active.name}</span>
                    {active.email && (
                      <span className="text-[#1E3A5F]"> — {active.email}</span>
                    )}
                  </p>
                  <p className="text-xs text-[#6B7280]">{active.date}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A5F]/10">
                  <Mail className="h-5 w-5 text-[#1E3A5F]" />
                </div>
              </div>
              <div className="flex-1 whitespace-pre-wrap py-6 leading-relaxed text-[#111827]">
                {active.body}
              </div>
              <div className="flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row">
                <Button
                  variant="accent"
                  className="flex-1 sm:flex-none"
                  onClick={() => reply(active)}
                >
                  <Reply className="h-4 w-4" />
                  Répondre
                </Button>
                <Button
                  variant="outline"
                  onClick={() => markRead(active.id)}
                  disabled={active.read}
                >
                  Marquer comme lu
                </Button>
                <Button
                  variant="outline"
                  onClick={() => archive(active.id)}
                  disabled={active.archived}
                >
                  <Archive className="h-4 w-4" />
                  Archiver
                </Button>
              </div>
            </>
          ) : (
            <p className="text-[#6B7280]">Sélectionnez un message</p>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
