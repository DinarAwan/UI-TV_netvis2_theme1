export function getLocalizedContent<T extends { lang_id: number; content: string }>(
  details: T[],
  activeLangId: number | null
): string | null {
  if (!details || details.length === 0) return null;

  const preferred = details.find((d) => d.lang_id === activeLangId);
  if (preferred) return preferred.content;

  return details[0]?.content ?? null;
}