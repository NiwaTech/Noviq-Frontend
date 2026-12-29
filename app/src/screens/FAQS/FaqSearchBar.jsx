"use client";

import { Search } from "lucide-react";
import { COLORS } from "@/lib/constants";

export default function FaqSearchBar({ query, onQueryChange }) {
  return (
    <form onSubmit={(event) => event.preventDefault()} role="search" className="mt-8 flex h-[39px] w-full max-w-[542px] rounded-[5px] bg-white">
      <label htmlFor="faq-search" className="sr-only">Search FAQ questions and answers</label>
      <Search size={17} aria-hidden="true" className="ml-3 self-center" />
      <input id="faq-search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Search for help..." className="min-w-0 flex-1 px-3 outline-none focus-visible:ring-2" style={{ "--tw-ring-color": "transparent" }} />
      <button className="w-[93px] rounded-[5px] px-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2" style={{ backgroundColor: COLORS.primary }}>Search</button>
    </form>
  );
}
