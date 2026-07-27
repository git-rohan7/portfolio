/**
 * Smoothly scrolls to an element by id, accounting for the sticky navbar
 * height so the section title isn't hidden underneath it.
 */
export function scrollToId(id, offset = 84) {
  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
