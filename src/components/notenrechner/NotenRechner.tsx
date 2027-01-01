"use client";

import { track } from "@/lib/analytics";
import { useEffect, useRef, useId, useMemo, useState } from "react";
import { ceilToStep, parseGrade, roundHalf } from "@/lib/matura/engine";
import GradeInput from "@/components/rechner/GradeInput";
import { TOUCH } from "@/components/rechner/touch";

// The look is the app's, like the Matura and Promotion calculators:

/**
 * Notenrechner for the Swiss 1–6 scale. Three small tools on one page:
 *  - weighted average, and the Zeugnisnote it rounds to (half grades, a quarter rounds up),
 *  - the grade the next test needs for a target average,
 *  - points to grade with the linear formula Note = Punkte / Maximum × 5 + 1.
 * Grades stay in this component. Analytics only receives the calculation mode.
 */

const EPS = 1e-9;
const label = "text-lg font-bold tracking-tight text-ink";
const card = "flex flex-col gap-4 rounded-card border border-line bg-surface p-4";
const lab = "flex flex-col gap-1 text-xs font-medium text-slate-600";
const field = `tnum h-9 w-full rounded-thumb border border-line bg-surface px-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-600 ${TOUCH}`;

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

const START: Row[] = [1, 2, 3].map((id) => ({ id, note: "", weight: "1" }));

export default function NotenRechner() {
  const [rows, setRows] = useState<Row[]>(START);
  const [nextId, setNextId] = useState(START.length + 1);
  const [target, setTarget] = useState("4");
  const [targetRounded, setTargetRounded] = useState(false);
  const [nextWeight, setNextWeight] = useState("1");
  const [points, setPoints] = useState("");
  const [maxPoints, setMaxPoints] = useState("");
  const [rounding, setRounding] = useState(0);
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

  const invalidRow = rows.some((r) => r.note.trim() && (parseGrade(r.note) === null || parseWeight(r.weight) === null));

  const need = useMemo(() => {
    const t = parseGrade(target);
    const w = parseWeight(nextWeight);
    if (t === null || w === null) return null;
    // A rounded 4 in the Zeugnis starts at 3.75: quarters round up.
    const goal = targetRounded ? Math.max(1, ceilToStep(t, 0.5) - 0.25) : t;
    const sum = avg?.sum ?? 0;
    const weights = avg?.weights ?? 0;
    return { value: (goal * (weights + w) - sum) / w, goal };
  }, [avg, target, targetRounded, nextWeight]);

  const pointsNote = useMemo(() => {
    const p = parsePositive(points);
    const m = parsePositive(maxPoints);
    if (p === null || m === null || m === 0 || p > m) return null;
    const raw = (p / m) * 5 + 1;
    const note = rounding ? Math.round(raw / rounding + EPS) * rounding : raw;
    const threshold = (m * (3 - rounding / 2)) / 5;
    return { note, threshold, p, m };
  }, [points, maxPoints, rounding]);

  const counted = useRef(false);
  useEffect(() => {
    if (counted.current || ((!avg || invalidRow) && !pointsNote)) return;
    counted.current = true;
    track("notenrechner_first_result", { mode: avg && !invalidRow ? "average" : "points" });
  }, [avg, invalidRow, pointsNote]);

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
      <section id="schnitt" tabIndex={-1} aria-labelledby={`${ids}-rows`} className="flex flex-col gap-3">
        <div className="flex items-center justify-between px-1">
          <h2 id={`${ids}-rows`} className={label}>
            Noten eingeben
          </h2>
          <button
            type="button"
            onClick={reset}
            className="-m-3 p-3 text-[13px] font-medium text-slate-600 hover:text-ink"
          >
            Zurücksetzen
          </button>
        </div>
        <div className="overflow-hidden rounded-card border border-line bg-surface">
          <div className="flex items-center gap-3 border-b border-line px-4 py-2 text-xs font-medium text-slate-600">
            <span className="flex-1">Prüfung</span>
            <span className="w-14 text-center">Note</span>
            <span className="w-16 text-center">Gewicht</span>
            <span className="w-9" aria-hidden="true" />
          </div>
          {rows.map((r, i) => {
            const parsed = parseGrade(r.note);
            const weightInvalid = !!r.note.trim() && parseWeight(r.weight) === null;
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
                  className={`tnum h-9 w-16 shrink-0 rounded-thumb border bg-surface text-center text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-600 ${TOUCH} ${weightInvalid ? "border-accent" : "border-line"}`}
                />
                <button
                  type="button"
                  onClick={() => removeRow(r.id)}
                  disabled={rows.length === 1}
                  aria-label={`Prüfung ${i + 1} entfernen`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-thumb text-slate-600 hover:bg-surface-2 hover:text-ink disabled:opacity-30"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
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
        <p className="px-1 text-xs leading-relaxed text-slate-600">
          Gewicht 1 zählt einfach, 2 doppelt und 0.5 halb. Du kannst 4,5 oder 4.5 eingeben.
        </p>
      </section>

      <aside className="flex flex-col gap-5 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-6">
        <section
          aria-live="polite"
          aria-labelledby={`${ids}-avg`}
          className="flex flex-col gap-[18px] rounded-card bg-surface p-5 shadow-[0_4px_8px_rgba(0,0,0,0.08)] sm:p-6"
        >
          <h2 id={`${ids}-avg`} className={label}>
            Dein Notendurchschnitt
          </h2>
          {invalidRow ? (
            <p>Prüfe deine Eingaben. Jede Note von 1 bis 6 braucht ein Gewicht über 0 bis 100.</p>
          ) : avg ? (
            <>
              <div className="flex items-end justify-between gap-4">
                <span
                  className={`tnum text-[44px] font-bold leading-none tracking-[-0.8px] ${avg.mean < 4 ? "text-red-700" : "text-brand-600"}`}
                >
                  {fmt(avg.mean)}
                </span>
                <span className="flex flex-col items-end text-right">
                  <span className="text-xs font-medium text-slate-600">Zeugnisnote gerundet</span>
                  <span className="tnum text-2xl font-bold text-ink">{roundHalf(avg.mean).toFixed(1)}</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                Aus {avg.count} {avg.count === 1 ? "Note" : "Noten"} mit zusammen{" "}
                <span className="tnum">{fmt(avg.weights)}</span> Gewicht. Gerundet auf eine halbe Note, ein genauer
                Viertel nach oben. Wie deine Schule rundet, kann abweichen.
              </p>
            </>
          ) : (
            <p className="text-[15px] leading-relaxed text-slate-600">
              Sobald du eine Note eingibst, siehst du hier deinen Schnitt und die gerundete Zeugnisnote.
            </p>
          )}
        </section>

        <section id="ziel" tabIndex={-1} aria-labelledby={`${ids}-need`} className={card}>
          <h2 id={`${ids}-need`} className={label}>
            Welche Note brauche ich?
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <label className={lab}>
              Zielschnitt
              <input
                className={field}
                inputMode="decimal"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                onFocus={(e) => e.currentTarget.select()}
              />
            </label>
            <label className={lab}>
              Gewicht nächste Prüfung
              <input
                className={field}
                inputMode="decimal"
                value={nextWeight}
                onChange={(e) => setNextWeight(e.target.value)}
                onFocus={(e) => e.currentTarget.select()}
              />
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
          <div aria-live="polite">
            {invalidRow ? null : need === null ? (
              <p className="text-sm text-slate-600">Gib einen Zielschnitt zwischen 1 und 6 und ein Gewicht an.</p>
            ) : need.value > 6 + EPS ? (
              <p className="text-sm leading-relaxed text-slate-600">
                Mit einer einzigen Prüfung reicht es nicht mehr: Du bräuchtest eine{" "}
                <strong className="tnum font-semibold text-red-700">{fmt(ceilHundredth(need.value))}</strong>. Mit
                mehreren Prüfungen oder einem höheren Gewicht kann es noch klappen.
              </p>
            ) : need.value <= 1 + EPS ? (
              <p className="text-sm leading-relaxed text-slate-600">
                Dein Ziel von <span className="tnum">{fmt(need.goal)}</span> hältst du auch mit einer 1.
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-slate-600">
                An der nächsten Prüfung brauchst du mindestens eine{" "}
                <strong className="tnum text-2xl font-bold text-ink">{fmt(ceilHundredth(need.value))}</strong>
                {avg ? "" : " (noch ohne bisherige Noten gerechnet)"}.
              </p>
            )}
          </div>
        </section>
      </aside>

      <section id="punkte" tabIndex={-1} aria-labelledby={`${ids}-pts`} className="flex flex-col gap-3">
        <h2 id={`${ids}-pts`} className={`px-1 ${label}`}>
          Punkte in Note umrechnen
        </h2>
        <div className={card}>
          <div className="grid grid-cols-2 gap-3">
            <label className={lab}>
              Erreichte Punkte
              <input
                className={field}
                inputMode="decimal"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                placeholder="36"
              />
            </label>
            <label className={lab}>
              Maximale Punkte
              <input
                className={field}
                inputMode="decimal"
                value={maxPoints}
                onChange={(e) => setMaxPoints(e.target.value)}
                placeholder="48"
              />
            </label>
          </div>
          <label className={lab}>
            Rundung der Prüfungsnote
            <select className={field} value={rounding} onChange={(e) => setRounding(Number(e.target.value))}>
              <option value="0">Ohne Rundung (Anzeige auf 2 Stellen)</option>
              <option value="0.1">Zehntelnoten</option>
              <option value="0.25">Viertelnoten</option>
              <option value="0.5">Halbe Noten</option>
            </select>
          </label>
          <div aria-live="polite">
            {pointsNote ? (
              <p className="text-sm leading-relaxed text-slate-600">
                Note <strong className="tnum text-2xl font-bold text-ink">{fmt(pointsNote.note)}</strong>
                <span className="block tnum">
                  {pointsNote.p} / {pointsNote.m} × 5 + 1 ≈ {fmt((pointsNote.p / pointsNote.m) * 5 + 1)}
                </span>
                Für eine 4 brauchst du mit dieser Einstellung mindestens {fmt(ceilHundredth(pointsNote.threshold))}{" "}
                Punkte (auf Hundertstel aufgerundet).
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-slate-600">
                {points.trim() && maxPoints.trim()
                  ? "Das Maximum muss grösser als 0 sein. Die erreichten Punkte müssen zwischen 0 und dem Maximum liegen."
                  : "Gib deine Punkte und das Maximum ein, um die Note und die Grenze für eine 4 zu sehen."}
              </p>
            )}
          </div>
          <p className="text-sm text-slate-600">
            Die lineare Skala geht von 1 bis 6. Bei genau einem halben Rundungsschritt wird aufgerundet. Deine
            Lehrperson kann einen anderen Notenschlüssel verwenden.
          </p>
        </div>
      </section>
    </div>
  );
}
