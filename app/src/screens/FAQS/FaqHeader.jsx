"use client";

import { ArrowLeft, Bell, Headset, Search } from "lucide-react";
import { useState } from "react";
import { COLORS } from "@/lib/constants";
import { useNavigate } from "@/lib/hooks/router";

export default function FaqHeader() {
  const navigate = useNavigate();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <>
      <header className="relative flex items-center gap-3 py-[10px]">
        <span className="rounded-full p-[5px] text-white" style={{ backgroundColor: COLORS.primary }}><Headset size={18} aria-hidden="true" /></span>
        <div className="min-w-0"><h1 className="text-xl font-semibold">Help Center</h1><p className="text-xs" style={{ color: COLORS.textLight }}>Find answers and get the help you need</p></div>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <button type="button" onClick={() => document.getElementById("faq-search")?.focus()} className="flex h-[33px] w-[220px] items-center gap-2 rounded-lg border px-3 text-left text-[11px] focus-visible:outline-2" style={{ borderColor: COLORS.border, color: COLORS.textLight }}><Search size={17} aria-hidden="true" />Search FAQ</button>
          <button type="button" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen(!notificationsOpen)} className="rounded-lg p-2 focus-visible:outline-2" style={{ backgroundColor: COLORS.primaryLight, color: COLORS.primary }}><Bell size={17} aria-hidden="true" /></button>
          <span className="rounded-lg px-3 py-2 text-xs text-white" style={{ backgroundColor: COLORS.primary }}>Credits unavailable</span>
        </div>
        {notificationsOpen && <div role="status" className="absolute right-0 top-full z-20 rounded-lg border bg-white p-3 text-xs shadow-sm" style={{ borderColor: COLORS.border }}>Notifications are unavailable.</div>}
      </header>
      <div className="my-5 flex items-center gap-3 text-xs"><button type="button" aria-label="Go back" onClick={() => navigate.back()} className="rounded p-1 focus-visible:outline-2 focus-visible:outline-offset-2"><ArrowLeft size={18} aria-hidden="true" /></button><span>Help center &gt; <strong>FAQs</strong></span></div>
    </>
  );
}
