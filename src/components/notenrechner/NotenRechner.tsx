"use client";

import { useId, useMemo, useState } from "react";
import { parseGrade, roundHalf } from "@/lib/matura/engine";
import GradeInput from "@/components/rechner/GradeInput";
import { TOUCH } from "@/components/rechner/touch";

// The look is the app's, like the Matura and Promotion calculators:
// slop-ok: eyebrow - the app's section label (constants/theme.ts "overline": 11px, uppercase, 0.4 tracking)

/**
 * Notenrechner for the Swiss 1–6 scale. Three small tools on one page:
 *  - weighted average, and the Zeugnisnote it rounds to (half grades, a quarter rounds up),
 *  - the grade the next test needs for a target average,
 *  - points to grade with the linear formula Note = Punkte / Maximum × 5 + 1.
 * Nothing is stored or sent anywhere; the state lives in this component only.
 */

const EPS = 1e-9;
const label = "text-[11px] font-semibold uppercase tracking-[0.4px] text-ink-3";
const card = "flex flex-col gap-4 rounded-card border border-line bg-surface p-4";
const lab = "flex flex-col gap-1 text-xs font-medium text-ink-2";
const field = `tnum h-9 w-full rounded-thumb border border-line bg-surface px-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/40 ${TOUCH}`;

/** "2", "0,5", "1.5" → a positive weight; anything else → null. */
function parseWeight(raw: string): number | null {
  const s = raw.trim().replace(",", ".");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) && n > 0 && n <= 100 ? n : null;
}

function parsePositive(raw: string): number | null {
  const s = raw.trim().replace(",", ".");
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/** Up to two decimals, without trailing zeros: 4.625 → "4.63", 4.5 → "4.5", 5 → "5". */
const fmt = (n: number) => String(Math.round(n * 100 + EPS) / 100);
/** Round a needed grade up, never down: 4.2499 → 4.25. */
const ceilHundredth = (n: number) => Math.ceil(n * 100 - EPS) / 100;

type Row = { id: number; note: string; weight: string };

const START: Row[] = [1, 2, 3, 4].map((id) => ({ id, note: "", weight: "1" }));

export default function NotenRechner() {
  const [rows, setRows] = useState<Row[]>(START);
  const [nextId, setNextId] = useState(START.length + 1);
  const [target, setTarget] = useState("4");
  const [targetRounded, setTargetRounded] = useState(false);
  const [nextWeight, setNextWeight] = useState("1");
  const [points, setPoints] = useState("");
  const [maxPoints, setMaxPoints] = useState("");
  const ids = useId();

  const avg = useMemo(() => {
    let sum = 0;
    let weights = 0;
    let count = 0;
    for (const r of rows) {
      const g = parseGrade(r.note);
      const w = parseWeight(r.weight);
      if (g === null || w === null) continue;
      sum += g * w;
      weights += w;
      count += 1;
    }
    return count === 0 ? null : { mean: sum / weights, sum, weights, count };
  }, [rows]);

  const need = useMemo(() => {
    const t = parseGrade(target);
    const w = parseWeight(nextWeight);
    if (t === null || w === null) return null;
    // A rounded 4 in the Zeugnis starts at 3.75: quarters round up.
    const goal = targetRounded ? Math.max(1, t - 0.25) : t;
    const sum = avg?.sum ?? 0;
    const weights = avg?.weights ?? 0;
    return { value: (goal * (weights + w) - sum) / w, goal };
  }, [avg, target, targetRounded, nextWeight]);

  const pointsNote = useMemo(() => {
    const p = parsePositive(points);
    const m = parsePositive(maxPoints);
    if (p === null || m === null || m === 0 || p > m) return null;
    return { note: (p / m) * 5 + 1, four: m * 0.6 };
  }, [points, maxPoints]);

  const setRow = (id: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const addRow = () => {
    setRows((rs) => [...rs, { id: nextId, note: "", weight: "1" }]);
    setNextId((n) => n + 1);
  };
  const removeRow = (id: number) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));
  const reset = () => {
    setRows(START);
    setNextId(START.length + 1);
  };

  return (
    // grid-cols-1 is minmax(0,1fr): an auto track would grow to its longest unbroken row.
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-10">
      <aside className="order-first flex flex-col gap-7 lg:order-last lg:sticky lg:top-6">
        <section aria-live="polite" aria-labelledby={`${ids}-avg`} className="flex flex-col gap-[18px] rounded-card bg-surface p-5 shadow-[0_4px_8px_rgba(0,0,0,0.08)] sm:p-6">
          <h2 id={`${ids}-avg`} className={label}>
            Dein Durchschnitt
          </h2>
          {avg ? (
            <>
              <div className="flex items-end justify-between gap-4">
                <span className={`tnum text-[44px] font-bold leading-none tracking-[-0.8px] ${avg.mean < 4 ? "text-accent" : "text-brand-dark"}`}>
                  {fmt(avg.mean)}
                </span>
                <span className="flex flex-col items-end text-right">
                  <span className="text-xs font-medium text-ink-2">Zeugnisnote gerundet</span>
                  <span className="tnum text-2xl font-bold text-ink">{roundHalf(avg.mean).toFixed(1)}</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink-2">
                Aus {avg.count} {avg.count === 1 ? "Note" : "Noten"} mit zusammen <span className="tnum">{fmt(avg.weights)}</span>{" "}
                Gewicht. Gerundet auf eine halbe Note, ein genauer Viertel nach oben. Wie deine Schule rundet, kann
                abweichen.
              </p>
            </>
          ) : (
            <p className="text-[15px] leading-relaxed text-ink-2">
              Trag deine <strong className="font-semibold text-ink">Noten</strong> in die Liste ein. Zählt eine Prüfung doppelt,
              setz ihr Gewicht auf 2.
            </p>
          )}
        </section>

        <section aria-labelledby={`${ids}-need`} className={card}>
          <h2 id={`${ids}-need`} className={label}>
            Welche Note brauche ich?
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <label className={lab}>
              Zielschnitt
              <input className={field} inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} onFocus={(e) => e.currentTarget.select()} />
            </label>
            <label className={lab}>
              Gewicht nächste Prüfung
              <input className={field} inputMode="decimal" value={nextWeight} onChange={(e) => setNextWeight(e.target.value)} onFocus={(e) => e.currentTarget.select()} />
            </label>
          </div>
          <label className="flex items-start gap-2.5 text-sm text-ink">
            <input
              type="checkbox"
              checked={targetRounded}
              onChange={(e) => setTargetRounded(e.target.checked)}
              className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[#4ECDC4]"
            />
            Das Ziel ist die gerundete Zeugnisnote (für eine 4 reicht dann ein Schnitt von 3.75)
          </label>
          {need === null ? (
            <p className="text-sm text-ink-2">Gib einen Zielschnitt zwischen 1 und 6 und ein Gewicht an.</p>
          ) : need.value > 6 + EPS ? (
            <p className="text-sm leading-relaxed text-ink-2">
              Mit einer einzigen Prüfung reicht es nicht mehr: Du bräuchtest eine{" "}
              <strong className="tnum font-semibold text-accent">{fmt(ceilHundredth(need.value))}</strong>. Mit
              mehreren Prüfungen oder einem höheren Gewicht kann es noch klappen.
            </p>
          ) : need.value <= 1 + EPS ? (
            <p className="text-sm leading-relaxed text-ink-2">
              Dein Ziel von <span className="tnum">{fmt(need.goal)}</span> hältst du auch mit einer 1. Jede bessere Note
              hebt deinen Schnitt.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-ink-2">
              An der nächsten Prüfung brauchst du mindestens eine{" "}
              <strong className="tnum text-2xl font-bold text-ink">{fmt(ceilHundredth(need.value))}</strong>
              {avg ? "" : " (noch ohne bisherige Noten gerechnet)"}.
            </p>
          )}
        </section>
      </aside>

      <div className="flex flex-col gap-7">
        <section aria-labelledby={`${ids}-rows`} className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h2 id={`${ids}-rows`} className={label}>
              Deine Noten
            </h2>
            <button type="button" onClick={reset} className="-m-3 p-3 text-[13px] font-medium text-ink-2 hover:text-ink">
              Zurücksetzen
            </button>
          </div>
          <div className="overflow-hidden rounded-card border border-line bg-surface">
            <div className="flex items-center gap-3 border-b border-line px-4 py-2 text-xs font-medium text-ink-3">
              <span className="flex-1">Prüfung</span>
              <span className="w-14 text-center">Note</span>
              <span className="w-16 text-center">Gewicht</span>
              <span className="w-9" aria-hidden="true" />
            </div>
            {rows.map((r, i) => {
              const parsed = parseGrade(r.note);
              const weightInvalid = r.weight.trim() !== "" && parseWeight(r.weight) === null;
              return (
                <div key={r.id} className="flex items-center gap-3 border-b border-line px-4 py-2 last:border-b-0">
                  <span className="flex-1 text-sm text-ink">Prüfung {i + 1}</span>
                  <GradeInput
                    value={r.note}
                    parsed={parsed}
                    step={0.1}
                    label={`Note Prüfung ${i + 1}`}
                    kind="note"
                    onChange={(v) => setRow(r.id, { note: v })}
                  />
                  <input
                    aria-label={`Gewicht Prüfung ${i + 1}`}
                    inputMode="decimal"
                    value={r.weight}
                    aria-invalid={weightInvalid || undefined}
                    onChange={(e) => setRow(r.id, { weight: e.target.value })}
                    onFocus={(e) => e.currentTarget.select()}
                    className={`tnum h-9 w-16 shrink-0 rounded-thumb border bg-surface text-center text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand/40 ${TOUCH} ${weightInvalid ? "border-accent" : "border-line"}`}
                  />
                  <button
                    type="button"
                    onClick={() => removeRow(r.id)}
                    disabled={rows.length === 1}
                    aria-label={`Prüfung ${i + 1} entfernen`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-thumb text-ink-3 hover:bg-surface-2 hover:text-ink disabled:opacity-30"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            onClick={addRow}
            className="flex h-11 items-center justify-center rounded-control border border-line-2 bg-surface text-[15px] font-semibold text-ink transition hover:bg-surface-2"
          >
            Note hinzufügen
          </button>
          <p className="px-1 text-xs leading-relaxed text-ink-3">
            Noten von 1 bis 6, mit Komma oder Punkt (4,5 oder 4.5). Gewicht 1 ist normal, 2 zählt doppelt, 0.5 halb.
          </p>
        </section>

        <section aria-labelledby={`${ids}-pts`} className="flex flex-col gap-3">
          <h2 id={`${ids}-pts`} className={`px-1 ${label}`}>
            Punkte in Note umrechnen
          </h2>
          <div className={card}>
            <div className="grid grid-cols-2 gap-3">
              <label className={lab}>
                Erreichte Punkte
                <input className={field} inputMode="decimal" value={points} onChange={(e) => setPoints(e.target.value)} placeholder="36" />
              </label>
              <label className={lab}>
                Maximale Punkte
                <input className={field} inputMode="decimal" value={maxPoints} onChange={(e) => setMaxPoints(e.target.value)} placeholder="48" />
              </label>
            </div>
            {pointsNote ? (
              <p className="text-sm leading-relaxed text-ink-2">
                Note <strong className="tnum text-2xl font-bold text-ink">{fmt(pointsNote.note)}</strong>. Die 4 liegt bei{" "}
                <span className="tnum">{fmt(pointsNote.four)}</span> Punkten (60 Prozent).
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-ink-2">
                Gerechnet mit der linearen Formel Punkte / Maximum × 5 + 1. Deine Lehrperson kann eine andere Skala
                verwenden.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
