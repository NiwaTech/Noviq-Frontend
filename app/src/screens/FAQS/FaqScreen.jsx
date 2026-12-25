"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Bell, UserRound, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COLORS } from "@/lib/constants";
import { useNavigate } from "@/lib/hooks/router";
import { cn } from "@/lib/utils";
import { faqs } from "@/screens/FAQS/faqData";
import { filterFaqs } from "@/screens/FAQS/faqSearch.mjs";

const categories = [
  { name: "Getting started", icon: "rocket", size: 24, background: "#f1ecfb" },
  { name: "Projects & Editing", icon: "file", size: 24, background: "#ffb7c4" },
  { name: "Accounts & Billing", icon: "user", size: 24, background: "#c9ffd7" },
  { name: "Technical issues", icon: "bug", size: 28, background: "#ffdec2" },
  { name: "Workspace", icon: "folder", size: 24, background: "#d8d5ff" },
];
const mail = "mailto:Niwatech.company@gmail.com";

export default function FaqScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [open, setOpen] = useState("about");
  const [headerPanel, setHeaderPanel] = useState("");
  const matches = useMemo(() => filterFaqs(faqs, query, category), [category, query]);
  const reset = () => { setQuery(""); setCategory(""); };
  const showQuestion = (id) => { reset(); setOpen(id); document.getElementById("faq-questions")?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <div className="mx-auto max-w-[1238px] pb-[calc(6rem+env(safe-area-inset-bottom))] text-sm sm:pb-8 xl:ml-[16px] xl:mr-0" style={{ color: COLORS.text }}>
      <header className="relative flex items-center gap-3 py-[10px]">
        <span className="rounded-full p-[5px] text-white" style={{ backgroundColor: COLORS.primary }}><Image src="/faq/icons/headset.svg" alt="" width={18} height={18} /></span>
        <div className="min-w-0 max-sm:pr-12"><h1 className="text-xl font-semibold">Help Center</h1><p className="text-xs" style={{ color: COLORS.textLight }}>Find answers and get the help you need</p></div>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <button type="button" onClick={() => document.getElementById("faq-search")?.focus()} className="flex h-[33px] w-[220px] items-center gap-2 rounded-lg border px-3 text-left text-[11px]" style={{borderColor: COLORS.border, color: COLORS.textLight}}><Image src="/faq/icons/search.svg" alt="" width={17} height={17} />Search FAQ</button>
          <button type="button" aria-label="Notifications" aria-expanded={headerPanel === "notifications"} onClick={() => setHeaderPanel(headerPanel === "notifications" ? "" : "notifications")} className="rounded-lg p-2" style={{backgroundColor: COLORS.primaryLight, color: COLORS.primary}}><Bell size={17} /></button>
          <span className="rounded-lg px-3 py-2 text-xs text-white" style={{backgroundColor: COLORS.primary}}>Credits unavailable</span>
          <button type="button" aria-label="Account information" aria-expanded={headerPanel === "account"} onClick={() => setHeaderPanel(headerPanel === "account" ? "" : "account")} className="rounded-full p-2" style={{backgroundColor: COLORS.primaryLight, color: COLORS.primary}}><UserRound size={17} /></button>
        </div>
        {headerPanel && <div role="status" className="absolute right-0 top-full z-20 rounded-lg border bg-white p-3 text-xs shadow-sm" style={{borderColor: COLORS.border}}>{headerPanel === "account" ? "Account information is unavailable." : "Notifications are unavailable."}</div>}
      </header>
      <div className="my-5 flex items-center gap-3 text-xs"><button type="button" aria-label="Back to workspace" onClick={() => navigate.to('/workspace')} className="rounded p-1 focus-visible:outline-2 focus-visible:outline-offset-2"><Image src="/faq/icons/back.svg" alt="" width={18} height={18} /></button><span>Help center &gt; <strong>FAQs</strong></span></div>
      <section id="faq-intro" className="relative overflow-hidden rounded-[10px] p-6 lg:h-[235px] lg:px-[23px] lg:pt-[34px]" style={{ backgroundColor: COLORS.surfaceAccent }}>
        <div className="relative z-10 max-w-xl"><h2 className="text-2xl font-semibold sm:text-3xl">Frequently Asked Questions</h2><p className="mt-4 max-w-sm leading-6" style={{ color: COLORS.textMuted }}>Find answers to common questions about Noviq and how to make the most out of your experience.</p>
          <form onSubmit={(event) => event.preventDefault()} role="search" className="mt-8 flex h-[39px] w-full max-w-[542px] rounded-[5px] bg-white"><label htmlFor="faq-search" className="sr-only">Search FAQ questions</label><Image src="/faq/icons/search.svg" alt="" width={17} height={17} className="ml-3 self-center" /><input id="faq-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for help..." className="min-w-0 flex-1 px-3 outline-none focus-visible:ring-2" /><button className="w-[93px] rounded-[5px] px-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2" style={{ backgroundColor: COLORS.primary }}>Search</button></form>
        </div><Image src="/faq/hero.png" alt="" width={253} height={203} className="absolute right-6 top-4 hidden h-[203px] w-[253px] object-contain lg:block" />
      </section>
      <section id="faq-categories" className="mt-[30px]"><h2 className="mb-3 text-lg font-semibold">Browse by category</h2><div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:grid-cols-5 xl:gap-6">{categories.map(({name, icon, size, background}) => <button key={name} type="button" onClick={() => setCategory(category === name ? "" : name)} aria-pressed={category === name} className={cn("flex min-h-[61px] min-w-0 items-center gap-3 rounded-[10px] border p-[10px] text-left focus-visible:outline-2 focus-visible:outline-offset-2", category === name && "ring-2")} style={{ borderColor: COLORS.border, color: COLORS.text, "--tw-ring-color": COLORS.primary }}><span className="shrink-0 rounded-lg p-[7px]" style={{ backgroundColor: background }}><Image src={`/faq/icons/${icon}.svg`} alt="" width={size} height={size} /></span><span className="min-w-0 text-[13px] font-semibold">{name}</span></button>)}</div></section>
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]"><section id="faq-questions"><div className="mb-4 flex items-center justify-between gap-2"><h2 className="text-lg font-semibold">{category || "All questions"}</h2>{(category || query) && <button onClick={reset} className="flex items-center gap-1 underline"><X size={14} />Clear filters</button>}</div>
        <p className="mb-2 text-[10px] leading-[1.2]" style={{ color: COLORS.textMuted }}>Draft FAQ content for product review. Details may change; contact support for confirmed information.</p>
        {matches.length ? <Accordion type="single" collapsible value={open} onValueChange={setOpen} className="space-y-3">{matches.map((faq) => <AccordionItem key={faq.id} value={faq.id} id={`faq-${faq.id}`} className="rounded-xl border px-5 data-[state=open]:bg-[var(--faq-open)]" style={{ borderColor: COLORS.border, "--faq-open": COLORS.surfaceAccent }}><AccordionTrigger className="text-left text-sm hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2">{faq.question}</AccordionTrigger><AccordionContent><p className="max-w-xl leading-6" style={{ color: COLORS.textMuted }}>{faq.answer}</p></AccordionContent></AccordionItem>)}</Accordion> : <div className="rounded-xl border p-6" style={{ borderColor: COLORS.border }}><p>No questions match your search.</p><button onClick={reset} className="mt-2 underline" style={{ color: COLORS.primary }}>Clear search and filters</button></div>}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl p-5" style={{ backgroundColor: COLORS.surfaceAccent }}><Image src="/faq/icons/bulb.svg" alt="" width={25} height={25} /><div className="flex-1"><h3 className="font-semibold">Have suggestions to improve our Help Center?</h3><p className="mt-1 text-xs" style={{ color: COLORS.textLight }}>Let us know how we can make it better for you.</p></div><a className="rounded-lg border bg-white px-4 py-2 font-semibold" style={{ color: COLORS.primary, borderColor: COLORS.primary }} href={`${mail}?subject=Noviq%20Help%20Center%20feedback`}>Share feedback</a></div>
      </section><aside className="space-y-4 lg:pt-10"><div className="rounded-xl p-4 text-center" style={{ backgroundColor: COLORS.surfaceAccent }}><Image src="/faq/support.png" alt="" width={71} height={71} className="mx-auto h-[71px] w-[71px] object-contain" /><h2 className="font-bold">Still need help?</h2><p className="my-2 text-xs" style={{ color: COLORS.textMuted }}>Our support team is here for you.</p><a className="inline-block rounded-lg px-4 py-2 text-xs font-semibold text-white" style={{ backgroundColor: COLORS.primary }} href={mail}>Contact support</a></div>
        <div className="rounded-xl border p-5" style={{ borderColor: COLORS.border }}><h2 className="font-semibold">Popular questions</h2><div className="mt-3 space-y-3">{[{label:"Getting started with Noviq",id:"about",icon:"article-start",height:20},{label:"Creating a new project",id:"create",icon:"article-media",height:20},{label:"Exporting your videos",id:"export",icon:"article-export",height:19}].map((item) => <button key={item.id} onClick={() => showQuestion(item.id)} className="flex w-full items-center gap-3 rounded-lg p-2 text-left font-semibold hover:underline focus-visible:outline-2" style={{ color: COLORS.primary }}><Image src={`/faq/icons/${item.icon}.svg`} alt="" width={20} height={item.height} className="shrink-0" />{item.label}<Image src="/faq/icons/article-arrow.svg" alt="" width={20} height={18} className="ml-auto shrink-0" /></button>)}<p className="px-2 text-xs" style={{color: COLORS.textLight}}>Articles about editing and credits are not yet available.</p></div></div>
        <div className="flex gap-3 rounded-xl border p-5" style={{ borderColor: COLORS.border }}><Image src="/faq/icons/clock.svg" alt="" width={35} height={35} className="h-[35px] w-[35px] shrink-0" /><div><h2 className="font-semibold">Support hours</h2><p className="mt-2 text-xs" style={{color: COLORS.textLight}}>Hours and response times are awaiting confirmation.</p></div></div>
        <div className="rounded-xl border p-5" style={{ borderColor: COLORS.border }}><h2 className="font-semibold">Can’t find what you need?</h2><p className="my-3 text-xs" style={{color: COLORS.textLight}}>Try searching or contact our support team directly.</p><a href={mail} className="inline-block rounded-lg border px-4 py-2 font-semibold" style={{color: COLORS.primary,borderColor: COLORS.primary}}>Contact support</a></div>
      </aside></div>
    </div>
  );
}
