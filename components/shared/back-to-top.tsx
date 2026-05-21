"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Retour en haut"
      className="fixed z-50 flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-[#1E3A5F] shadow-md active:bg-[#1E3A5F]/5 sm:right-6 sm:bottom-24"
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
      }}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
