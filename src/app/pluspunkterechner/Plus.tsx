"use client";
import { track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { balance, decimal, format, signed } from "@/lib/schoolScores";
import GradeInput from "@/components/rechner/GradeInput";

const blank = (id: number) => ({ id, name: "", note: "" });
const initial = () => [1, 2, 3, 4].map(blank);
const grid = "grid grid-cols-[minmax(0,1fr)_3.5rem_4rem_2.5rem] items-center gap-2 sm:gap-4";
export default function Plus() {
  const [rows, setRows] = useState(initial);
  const [doubled, setDoubled] = useState(true);
  const next = useRef(5);
  const notes = rows.map((r) => decimal(r.note));
  const valid = (n: number) => n >= 1 && n <= 6;
  const invalid = rows.some((r, i) => r.note.trim() && !valid(notes[i]));
  const result = balance(notes, doubled);
  const count = notes.filter(valid).length;
  const update = (id: number, patch: { name?: string; note?: string }) =>
    setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const counted = useRef(false);
  useEffect(() => {
    if (!counted.current && count > 0 && !invalid) {
      counted.current = true;
      track("pluspunkterechner_first_result");
    }
  }, [count, invalid]);
  return (
    <div className="mt-6">
      <fieldset className="flex flex-wrap gap-x-6 gap-y-2 border-y border-line-2 py-3">
        <legend className="sr-only">Abzug für Noten unter 4</legend>
        <span className="font-semibold">Noten unter 4 zählen</span>
        {[true, false].map((v) => (
          <label key={String(v)} className="flex items-center gap-2">
            <input
              className="size-5 accent-brand-600"
              type="radio"
              name="abzug"
              checked={doubled === v}
              onChange={() => setDoubled(v)}
            />
            {v ? "doppelt" : "einfach"}
          </label>
        ))}
      </fieldset>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div>
          <div className={grid + " pb-2 text-sm text-slate-600"}>
            <span>Fach (optional)</span>
            <span className="text-center">Note</span>
            <span className="text-right">Punkte</span>
          </div>
          {rows.map((r, i) => (
            <div className={grid + " border-t border-line py-2"} key={r.id}>
              <input
                aria-label={"Fach " + (i + 1)}
                value={r.name}
                placeholder={["Mathe", "Deutsch", "Englisch", "Biologie"][i] ?? "Fach " + (i + 1)}
                onChange={(e) => update(r.id, { name: e.target.value })}
                className="h-11 min-w-0 rounded-thumb border border-line-2 px-2 placeholder:text-slate-500"
              />
              <GradeInput
                label={"Note Fach " + (i + 1)}
                step={0.5}
                value={r.note}
                parsed={valid(notes[i]) ? notes[i] : null}
                onChange={(note) => update(r.id, { note })}
              />
              <span className="tnum text-right font-semibold">{valid(notes[i]) ? signed(result.entries[i]) : "–"}</span>
              <button
                type="button"
                className="h-11 text-2xl disabled:opacity-40"
                aria-label={"Fach " + (i + 1) + " entfernen"}
                disabled={rows.length === 1}
                onClick={() => setRows(rows.filter((x) => x.id !== r.id))}
              >
                ×
              </button>
            </div>
          ))}
          <div className="flex justify-between border-t border-line py-2 text-sm">
            <button
              className="py-2 font-semibold text-brand-600 underline"
              type="button"
              onClick={() => setRows([...rows, blank(next.current++)])}
            >
              Fach hinzufügen
            </button>
            <button
              type="button"
              className="py-2 underline"
              onClick={() => {
                setRows(initial());
                setDoubled(true);
              }}
            >
              Zurücksetzen
            </button>
          </div>
          <p className="text-sm text-slate-600">Die Noten werden ohne Rundung übernommen. Leere Felder zählen nicht.</p>
        </div>
        <section aria-live="polite" className="rounded-card bg-brand-soft p-5 sm:p-7 lg:sticky lg:top-5">
          <h2 className="text-xl font-bold">Dein Notensaldo</h2>
          {invalid ? (
            <p className="mt-3">Gib Noten von 1 bis 6 mit höchstens zwei Nachkommastellen ein.</p>
          ) : !count ? (
            <p className="mt-3">
              Mit der ersten Note siehst du hier, wie viel dir zum Ausgleich fehlt oder wie viele Pluspunkte übrig
              bleiben.
            </p>
          ) : (
            <>
              <output className="tnum my-3 block text-5xl font-bold">{signed(result.total)}</output>
              <dl className="tnum space-y-1 border-y border-brand-600 py-3">
                {Object.entries({
                  Pluspunkte: signed(result.plus),
                  Minuspunkte: signed(result.minus),
                  "Noten unter 4": result.below,
                }).map(([label, value]) => (
                  <div key={label} className="flex justify-between">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3">
                {result.total < 0
                  ? result.total >= -2
                    ? "Ein weiteres Fach mit Note " + format(4 - result.total) + " würde den Saldo ausgleichen."
                    : "Zum Ausgleich fehlen " +
                      format(-result.total) +
                      " Punkte. Dafür brauchst du mindestens " +
                      Math.ceil(-result.total / 2) +
                      " weitere Fächer mit Pluspunkten."
                  : result.total === 0
                    ? "Dein Saldo ist ausgeglichen."
                    : "Du hast einen positiven Saldo."}
              </p>
              <p className="mt-3 text-sm">Der Saldo allein entscheidet nicht über die Promotion.</p>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
