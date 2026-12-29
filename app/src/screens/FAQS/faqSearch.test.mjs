import test from "node:test";
import assert from "node:assert/strict";
import { filterFaqs } from "./faqSearch.mjs";

const entries = [
  { question: "Create a project?", answer: "Ask about workflows.", category: "Projects" },
  { question: "Change a plan?", answer: "Ask about pricing.", category: "Billing" },
  { question: "Free plan?", answer: "Ask about pricing.", category: "Billing" },
];

test("searches question and answer text, ignoring case and surrounding whitespace", () => {
  assert.deepEqual(filterFaqs(entries, "  PROJECT  ", ""), [entries[0]]);
  assert.deepEqual(filterFaqs(entries, "  PRICING  ", ""), [entries[1], entries[2]]);
});

test("combines category and search and returns empty results", () => {
  assert.deepEqual(filterFaqs(entries, "pricing", "Billing"), [entries[1], entries[2]]);
  assert.deepEqual(filterFaqs(entries, "pricing", "Projects"), []);
  assert.deepEqual(filterFaqs(entries, "unknown", ""), []);
});

test("clearing search restores the current category or all questions", () => {
  assert.deepEqual(filterFaqs(entries, "  ", "Billing"), [entries[1], entries[2]]);
  assert.deepEqual(filterFaqs(entries, "", ""), entries);
});
