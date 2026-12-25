export function filterFaqs(faqs, query, category) {
  const term = query.trim().toLowerCase();
  return faqs.filter((faq) =>
    (!category || faq.category === category) &&
    (faq.question.toLowerCase().includes(term) || faq.answer.toLowerCase().includes(term)),
  );
}
