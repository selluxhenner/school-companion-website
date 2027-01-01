"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { parseGrade } from "@/lib/matura/engine";
import GradeInput from "@/components/rechner/GradeInput";

type Row = { id: number; subject: string; note: string; weight: string };
const row = (id: number, percent: boolean): Row => ({ id, subject: "", note: "", weight: percent ? "" : "1" });
const initial = (percent: boolean) => [1, 2, 3].map((id) => row(id, percent));
const field =
  "h-11 w-full min-w-0 rounded-thumb border border-line-2 bg-white px-2 text-base placeholder:text-slate-500";
const layout = "grid grid-cols-[minmax(0,1fr)_3.5rem_4rem_2.5rem] items-center gap-2 sm:gap-4";
const fmt = (n: number) => String(Math.round(n * 100 + 1e-8) / 100);

function calculate(rows: Row[], percent: boolean) {
  let sum = 0,
    total = 0,
    count = 0;
  for (const r of rows) {
    if (!r.note.trim()) continue;
    const note = parseGrade(r.note);
    const input = r.weight.trim().replace(",", ".");
    const weight = Number(percent ? input.replace(/%$/, "") : input);
    if (note === null || !Number.isFinite(weight) || weight <= 0 || weight > 100)
      return {
        hint: percent
          ? "Gib zu jeder Note von 1 bis 6 einen Anteil über 0 bis 100 % ein."
          : "Prüfe deine Noten (1 bis 6) und Gewichte (über 0 bis 100).",
      };
    total += weight;
    sum += note * weight;
    count++;
  }
  if (!count)
    return {
      hint: percent
        ? "Trag deine Modulnoten und die Anteile aus deinem Bewertungsplan ein."
        : "Gib deine erste Fachnote ein. Leere Notenfelder zählen nicht.",
    };
  if (percent && total > 100 + 1e-8) return { hint: "Die Anteile ergeben mehr als 100 %. Prüfe die Gewichtung." };
  const missing = 100 - total;
  if (percent && missing > 1e-8) {
    const required = (400 - sum) / missing;
    const goal =
      required > 6 + 1e-8
        ? "Eine 4 im ungerundeten Schnitt ist selbst mit einer 6 nicht mehr möglich."
        : required <= 1 + 1e-8
          ? "Selbst mit einer 1 im Rest erreichst du einen Schnitt von mindestens 4."
          : "Für einen ungerundeten Schnitt von 4 brauchst du dort im Mittel mindestens " +
            fmt(Math.ceil(required * 100 - 1e-8) / 100) +
            ".";
    return { value: sum / total, partial: true, hint: "Noch offen sind " + fmt(missing) + " %. " + goal };
  }
  return {
    value: sum / total,
    hint: percent
      ? "Alle 100 % sind erfasst."
      : count + (count === 1 ? " Fach zählt." : " Fächer zählen.") + " Leere Notenfelder bleiben offen.",
  };
}

export default function Rechner() {
  const [percent, setPercent] = useState(false);
  const [sets, setSets] = useState(() => ({ school: initial(false), modules: initial(true) }));
  const next = useRef(4);
  const mode = percent ? "modules" : "school";
  const rows = sets[mode];
  const replace = (list: Row[]) => setSets({ ...sets, [mode]: list });
  const edit = (id: number, patch: Partial<Row>) => replace(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const result = calculate(rows, percent);
  const counted = useRef(false);
  useEffect(() => {
    if (result.value === undefined || counted.current) return;
    counted.current = true;
    track("zeugnis_first_result", { mode });
  }, [result.value, mode]);
  const unit = percent ? "Modul" : "Fach";
  return (
    <section aria-label="Zeugnisschnitt berechnen" className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
      <div className="flex gap-6 border-b border-line-2">
        {["Schule", "Berufsschule"].map((name, i) => (
          <button
            type="button"
            key={name}
            onClick={() => setPercent(i === 1)}
            aria-pressed={percent === (i === 1)}
            className="border-b-2 border-transparent py-3 font-semibold aria-pressed:border-brand-600 aria-pressed:text-brand-600"
          >
            {name}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-6 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div key={mode}>
          <div className={layout + " pb-2 text-sm font-medium text-slate-600"}>
            <span>{unit}</span>
            <span className="text-center">Note</span>
            <span className="text-center">{percent ? "Anteil %" : "Gewicht"}</span>
          </div>
          {rows.map((r, i) => (
            <div className={layout + " border-t border-line py-2"} key={r.id}>
              <input
                aria-label={unit + " " + (i + 1)}
                className={field}
                placeholder={
                  percent ? "Modul " + (i + 1) : (["Deutsch", "Mathematik", "Englisch"][i] ?? "Fach " + (i + 1))
                }
                value={r.subject}
                onChange={(e) => edit(r.id, { subject: e.target.value })}
              />
              <GradeInput
                label={"Note " + unit + " " + (i + 1)}
                step={0.1}
                value={r.note}
                parsed={parseGrade(r.note)}
                onChange={(note) => edit(r.id, { note })}
              />
              <input
                aria-label={(percent ? "Anteil in Prozent " : "Gewicht ") + (i + 1)}
                className={field + " tnum text-center"}
                inputMode="decimal"
                value={r.weight}
                onFocus={(e) => e.target.select()}
                onChange={(e) => edit(r.id, { weight: e.target.value })}
              />
              <button
                type="button"
                className="h-11 text-2xl disabled:opacity-40"
                aria-label={unit + " " + (i + 1) + " entfernen"}
                disabled={rows.length === 1}
                onClick={() => replace(rows.filter((item) => item.id !== r.id))}
              >
                ×
              </button>
            </div>
          ))}
          <div className="flex justify-between border-t border-line pt-2 text-sm">
            <button
              type="button"
              className="py-3 font-semibold text-brand-600 underline"
              onClick={() => replace([...rows, row(next.current++, percent)])}
            >
              {unit} hinzufügen
            </button>
            <button type="button" className="py-3 text-slate-600 underline" onClick={() => replace(initial(percent))}>
              Zurücksetzen
            </button>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {percent
              ? "Die Prozentanteile beziehen sich auf das ganze Semester. Bei gleich gewichteten Modulen kannst du die Ansicht Schule mit Gewicht 1 nutzen."
              : "Gewicht 1 zählt einfach, 2 doppelt und 0.5 halb. Die Namen kannst du ändern oder leer lassen."}
          </p>
        </div>
        <div className="self-start rounded-card bg-brand-soft p-5 sm:p-7" aria-live="polite" aria-atomic="true">
          <h2 className="text-lg font-semibold">
            {result.partial ? "Bisheriger Modulschnitt" : percent ? "Modulschnitt" : "Zeugnisdurchschnitt"}
          </h2>
          {result.value !== undefined && (
            <output className="tnum my-3 block text-5xl font-bold">{fmt(result.value)}</output>
          )}
          <p className="mt-2 leading-relaxed">{result.hint}</p>
          {result.value !== undefined && (
            <p className="mt-4 text-sm">
              Anzeige auf zwei Dezimalstellen. Für den Abschluss gelten die Regeln deiner Ausbildung.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
