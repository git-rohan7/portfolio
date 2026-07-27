/**
 * Tiny className combiner — avoids pulling in clsx/tailwind-merge as a
 * dependency for a project this size. Falsy values are filtered out.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
