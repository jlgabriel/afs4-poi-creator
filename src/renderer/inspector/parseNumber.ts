// parseNumber.ts — reads what the user typed into a numeric field. A decimal comma counts as a decimal
// point ("0,6" → 0.6): with a comma locale that is what people type, and parseFloat alone would stop at
// the comma and silently commit 0. A comma is only read that way when the text has no point, so a value
// is never re-interpreted. Returns NaN for text that holds no number; callers check Number.isFinite.
export function parseNumberDraft(draft: string): number {
  const s = draft.trim();
  return Number.parseFloat(s.includes(".") ? s : s.replace(",", "."));
}
