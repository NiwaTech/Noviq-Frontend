export function faqNavigationTarget(value, pathname, search) {
  const isFaq = pathname === "/workspace/support/faqs";
  const path = value === "support" ? "/workspace/support/faqs" : `/workspace/${value}`;
  return `${path}${value === "support" || isFaq ? search : ""}`;
}
