"use client";

import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, active, onChange, className }: TabsProps) {
  return (
    <div
      className={cn(
        "-mx-1 flex gap-1 overflow-x-auto border-b border-gray-200 pb-px scrollbar-none sm:mx-0 sm:flex-wrap sm:gap-2",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            "relative shrink-0 rounded-t-xl px-4 py-3.5 text-sm font-semibold transition-colors sm:px-5",
            active === tab.id
              ? "text-[#1E3A5F] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#F97316]"
              : "text-[#6B7280] hover:text-[#111827]"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
