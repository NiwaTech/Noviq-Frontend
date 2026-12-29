"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COLORS } from "@/lib/constants";

export default function FaqAccordion({ matches, open, onOpenChange, onReset }) {
  if (!matches.length) return <div className="rounded-xl border p-6" style={{ borderColor: COLORS.border }}><p>No questions match your search.</p><button type="button" onClick={onReset} className="mt-2 underline focus-visible:outline-2" style={{ color: COLORS.primary }}>Clear search and filters</button></div>;
  return (
    <Accordion type="single" collapsible value={open} onValueChange={onOpenChange} className="space-y-3">
      {matches.map((faq) => <AccordionItem key={faq.id} value={faq.id} id={`faq-${faq.id}`} className="rounded-xl border px-5 data-[state=open]:bg-[var(--faq-open)]" style={{ borderColor: COLORS.border, "--faq-open": COLORS.surfaceAccent }}><AccordionTrigger className="py-[11px] text-left text-sm hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2">{faq.question}</AccordionTrigger><AccordionContent><p className="max-w-xl leading-6" style={{ color: COLORS.textMuted }}>{faq.answer}</p></AccordionContent></AccordionItem>)}
    </Accordion>
  );
}
