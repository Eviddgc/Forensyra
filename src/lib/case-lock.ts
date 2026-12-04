/**
 * One switch for the sealed case files.
 *
 * While true, Case Files 002 and 003 stay closed on the public site. Their
 * markdown is never put into page data: the content loader swaps in a short
 * sealed stub, so the list, home, search, feed, sitemap and the case page all
 * show the locked state. Set to false when Case File 001 closes.
 */
export const SEAL_LATER_CASES = true;

export const SEALED_SLUGS = ["case-file-002", "case-file-003"] as const;

export const SEALED_NOTE = "Opens after Case File 001 closes.";

export function isSealedSlug(slug: string): boolean {
  return SEAL_LATER_CASES && (SEALED_SLUGS as readonly string[]).includes(slug);
}
