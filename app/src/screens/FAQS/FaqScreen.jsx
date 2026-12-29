"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Bug, ChevronRight, Clock, File, Folder, Lightbulb, Rocket, Upload, UserRound, X, Headset } from "lucide-react";
import { COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import FaqSearchBar from "@/screens/FAQS/FaqSearchBar";
import FaqAccordion from "@/screens/FAQS/FaqAccordion";
import { faqs } from "@/screens/FAQS/faqData";
import { filterFaqs } from "@/screens/FAQS/faqSearch.mjs";
import hero from "@/screens/FAQS/assets/hero.png";
import support from "@/screens/FAQS/assets/support.png";
import TopNav from "@/navigation/TopNav";

const categories = [
  { name: "Getting started", icon: Rocket, background: "#f1ecfb" },
  { name: "Projects & Editing", icon: File, background: "#ffb7c4" },
  { name: "Accounts & Billing", icon: UserRound, background: "#c9ffd7" },
  { name: "Technical issues", icon: Bug, background: "#ffdec2" },
  { name: "Workspace", icon: Folder, background: "#d8d5ff" },
];
const popular = [
  { label: "Getting started with Noviq", id: "about", icon: Rocket },
  { label: "Creating a new project", id: "create", icon: File },
  { label: "Exporting your videos", id: "export", icon: Upload },
];
const mail = "mailto:Niwatech.company@gmail.com";

export default function FaqScreen() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState("about");
  const matches = useMemo(() => filterFaqs(faqs, query, category), [category, query]);
  const reset = () => { setQuery(""); setCategory(""); };
  const showQuestion = (id) => { reset(); setOpen(id); document.getElementById("faq-questions")?.scrollIntoView({ behavior: "smooth" }); };

  const topnavtitlecomponent = (
    <div className="flex min-w-0 items-center gap-3">
      <span className="rounded-full p-[5px] text-white" style={{ backgroundColor: COLORS.primary }}><Headset size={18} aria-hidden="true" /></span>
      <div className="min-w-0"><h1 className="text-xl font-semibold">Help Center</h1><p className="text-xs" style={{ color: COLORS.textLight }}>Find answers and get the help you need</p></div>
    </div>
  )

  return (
    <div className="w-full max-w-[1238px] pb-8 text-sm xl:ml-[10px]" style={{ color: COLORS.text }}>
      <TopNav topnavtitlecomponent={topnavtitlecomponent} />

      <section id="faq-intro" className="relative overflow-hidden rounded-[10px] p-6 lg:h-[235px] lg:px-[23px] lg:pt-[34px]" style={{ backgroundColor: COLORS.surfaceAccent }}>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl font-semibold sm:text-3xl">Frequently Asked Questions</h2>
          <p className="mt-4 max-w-sm leading-6" style={{ color: COLORS.textMuted }}>Find answers to common questions about Noviq and how to make the most out of your experience.</p>
          <FaqSearchBar query={query} onQueryChange={setQuery} />
        </div>
        <Image src={hero} alt="" width={253} height={203} loading="eager" className="absolute right-6 top-4 hidden h-[203px] w-[253px] object-contain lg:block" />
      </section>
      <section id="faq-categories" className="mt-[30px]">
        <h2 className="mb-3 text-lg font-semibold">Browse by category</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:grid-cols-5 xl:gap-6">
          {categories.map(({ name, icon: Icon, background }) => <button key={name} type="button" onClick={() => setCategory(category === name ? "" : name)} aria-pressed={category === name} className={cn("flex min-h-[61px] min-w-0 items-center gap-3 rounded-[10px] border p-[10px] text-left focus-visible:outline-2 focus-visible:outline-offset-2", category === name && "ring-2")} style={{ borderColor: COLORS.border, color: COLORS.text, "--tw-ring-color": COLORS.primary }}><span className="shrink-0 rounded-lg p-[7px]" style={{ backgroundColor: background }}><Icon size={24} aria-hidden="true" /></span><span className="min-w-0 text-[13px] font-semibold">{name}</span></button>)}
        </div>
      </section>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
        <section id="faq-questions">
          <div className="mb-4 flex items-center justify-between gap-2"><h2 className="text-lg font-semibold">{category || "All questions"}</h2>{(category || query) && <button type="button" onClick={reset} className="flex items-center gap-1 underline focus-visible:outline-2"><X size={14} aria-hidden="true" />Clear filters</button>}</div>
          <p className="mb-2 text-[10px] leading-[1.2]" style={{ color: COLORS.textMuted }}>Draft FAQ content for product review. Details may change; contact support for confirmed information.</p>
          <FaqAccordion matches={matches} open={open} onOpenChange={setOpen} onReset={reset} />
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl p-5" style={{ backgroundColor: COLORS.surfaceAccent }}><Lightbulb size={25} aria-hidden="true" /><div className="flex-1"><h3 className="font-semibold">Have suggestions to improve our Help Center?</h3><p className="mt-1 text-xs" style={{ color: COLORS.textLight }}>Let us know how we can make it better for you.</p></div><a className="rounded-lg border bg-white px-4 py-2 font-semibold focus-visible:outline-2" style={{ color: COLORS.primary, borderColor: COLORS.primary }} href={`${mail}?subject=Noviq%20Help%20Center%20feedback`}>Share feedback</a></div>
        </section>
        <aside className="space-y-4 lg:pt-10">
          <div className="rounded-xl p-4 text-center" style={{ backgroundColor: COLORS.surfaceAccent }}><Image src={support} alt="" width={71} height={71} className="mx-auto h-[71px] w-[71px] object-contain" /><h2 className="font-bold">Still need help?</h2><p className="my-2 text-xs" style={{ color: COLORS.textMuted }}>Our support team is here for you.</p><a className="inline-block rounded-lg px-4 py-2 text-xs font-semibold text-white focus-visible:outline-2" style={{ backgroundColor: COLORS.primary }} href={mail}>Contact support</a></div>
          <div className="rounded-xl border p-5" style={{ borderColor: COLORS.border }}><h2 className="font-semibold">Popular questions</h2><div className="mt-3 space-y-3">{popular.map(({ label, id, icon: Icon }) => <button key={id} type="button" onClick={() => showQuestion(id)} className="flex w-full items-center gap-3 rounded-lg p-2 text-left font-semibold hover:underline focus-visible:outline-2" style={{ color: COLORS.primary }}><Icon size={20} aria-hidden="true" className="shrink-0" />{label}<ChevronRight size={20} aria-hidden="true" className="ml-auto shrink-0" /></button>)}<p className="px-2 text-xs" style={{ color: COLORS.textLight }}>Articles about editing and credits are not yet available.</p></div></div>
          <div className="flex gap-3 rounded-xl border p-5" style={{ borderColor: COLORS.border }}><Clock size={35} aria-hidden="true" className="shrink-0" /><div><h2 className="font-semibold">Support hours</h2><p className="mt-2 text-xs" style={{ color: COLORS.textLight }}>Hours and response times are awaiting confirmation.</p></div></div>
          <div className="rounded-xl border p-5" style={{ borderColor: COLORS.border }}><h2 className="font-semibold">Can’t find what you need?</h2><p className="my-3 text-xs" style={{ color: COLORS.textLight }}>Try searching or contact our support team directly.</p><a href={mail} className="inline-block rounded-lg border px-4 py-2 font-semibold focus-visible:outline-2" style={{ color: COLORS.primary, borderColor: COLORS.primary }}>Contact support</a></div>
        </aside>
      </div>
    </div>
  );
}
