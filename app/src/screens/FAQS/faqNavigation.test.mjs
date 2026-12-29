import test from "node:test";
import assert from "node:assert/strict";
import { faqNavigationTarget } from "./faqNavigation.mjs";

test("preserves the exact query string entering and leaving the FAQ", () => {
  const search = "?project=42&tag=one&tag=two&name=A%2BB";
  assert.equal(faqNavigationTarget("support", "/workspace/projects", search), `/workspace/support/faqs${search}`);
  assert.equal(faqNavigationTarget("projects", "/workspace/support/faqs", search), `/workspace/projects${search}`);
});

test("leaves unrelated sidebar destinations unchanged", () => {
  assert.equal(faqNavigationTarget("aispace", "/workspace", "?project=42"), "/workspace/aispace");
  assert.equal(faqNavigationTarget("", "/workspace/support/faqs", ""), "/workspace/");
});
