"use client";

import { useRouter, usePathname } from "next/navigation";

export default function BackButton() {
  const router = useRouter();
  const pathname = usePathname();

  // Hide the back button on the Home page and specifically targeted core pages if deemed necessary,
  // but the user wants it generically available to return to exact scroll sections.
  if (pathname === "/") return null;

  return (
    <button
      onClick={() => router.back()}
      className="fixed bottom-6 left-6 z-[100] flex items-center gap-2 bg-surface-container-high/80 backdrop-blur border border-tertiary/20 text-[#DCC9A9]/80 px-4 py-3 rounded-xl shadow-2xl hover:bg-surface-container-highest hover:text-tertiary hover:scale-105 active:scale-95 transition-all outline-none font-headline font-bold text-xs uppercase tracking-widest"
      title="Return to previous section"
    >
      <span className="material-symbols-outlined text-sm">arrow_back</span>
      <span>Back</span>
    </button>
  );
}
