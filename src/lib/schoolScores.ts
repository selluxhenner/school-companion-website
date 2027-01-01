import { saldoOf } from "./matura/engine";

// Decimal inputs only. Keep zero valid for a test with no points scored.
export function decimal(raw: string) {
  const s = raw.trim().replace(",", ".");
  return /^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(s) ? Number(s) : NaN;
}

export const format = (n: number) => String(Math.round(n * 100) / 100);
export const signed = (n: number) => (n > 0 ? "+" : "") + format(n);

export function scoreScale(max: number, passPercent: number, step: number, rounding: number) {
  // Work in integer hundredths of points. Merge adjacent scores with the same grade.
  const end = Math.round(max * 100);
  const tick = Math.round(step * 100);
  if (!(max > 0 && max <= 1000 && passPercent > 0 && passPercent < 100 && tick > 0 && end % tick === 0 && rounding > 0))
    return null;
  const cut = (end * passPercent) / 100;
  const bands: { min: number; max: number; grade: number }[] = [];
  for (let i = 0; i <= end; i += tick) {
    const raw = i <= cut ? 1 + (3 * i) / cut : 4 + (2 * (i - cut)) / (end - cut);
    const grade = Number((Math.round(raw / rounding + 1e-9) * rounding).toFixed(2));
    const last = bands[bands.length - 1];
    if (last && last.grade === grade) last.max = i / 100;
    else bands.push({ min: i / 100, max: i / 100, grade });
  }
  return bands.reverse();
}

export function balance(notes: number[], doubled: boolean) {
  const entries = notes.map((note) => (Number.isFinite(note) ? (doubled ? saldoOf(note) : note - 4) : 0));
  // Add signed hundredths to avoid displaying a non-zero residual for a balanced report.
  const plus = entries.reduce((sum, n) => sum + Math.max(0, Math.round(n * 100)), 0);
  const minus = entries.reduce((sum, n) => sum + Math.min(0, Math.round(n * 100)), 0);
  return {
    entries,
    plus: plus / 100,
    minus: minus / 100,
    total: (plus + minus) / 100,
    below: notes.filter((n) => n < 4).length,
  };
}
