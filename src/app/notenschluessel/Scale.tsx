"use client";
import { track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { decimal, format, scoreScale } from "@/lib/schoolScores";

const input = "mt-1 h-11 w-full rounded-control border border-line-2 bg-white px-2 text-base font-normal text-ink";
export default function Scale() {
  const [maximum, setMaximum] = useState("50");
  const [boundary, setBoundary] = useState("60");
  const [tick, setTick] = useState(1);
  const [round, setRound] = useState(0.5);
  const [points, setPoints] = useState("");
  const max = decimal(maximum),
    cut = decimal(boundary),
    score = decimal(points);
  const bands = scoreScale(max, cut, tick, round);
  const match = Number.isInteger(score / tick) ? bands?.find((b) => score >= b.min && score <= b.max) : undefined;
  const first = bands?.filter((b) => b.grade >= 4).pop();
  const error = !(max > 0 && max <= 1000)
    ? "Gib ein Maximum über 0 bis 1000 ein."
    : !(cut > 0 && cut < 100)
      ? "Die Grenze muss zwischen 0 und 100 % liegen."
      : "Wähle einen Punkteschritt, der das Maximum genau teilt.";
  const counted = useRef(false);
  useEffect(() => {
    if (!counted.current && (match || (!points.trim() && bands?.length && (maximum !== "50" || boundary !== "60" || tick !== 1 || round !== 0.5)))) {
      counted.current = true;
      track("notenschluessel_first_result");
    }
  }, [match, points, bands, maximum, boundary, tick, round]);
  return (
    <div className="mt-7 grid items-start gap-7 lg:grid-cols-[21rem_1fr] lg:gap-14 print:block">
      <div className="space-y-5 lg:sticky lg:top-5 print:hidden">
        <div className="grid grid-cols-2 gap-4 text-sm font-semibold">
          <label>
            Maximale Punkte
            <input
              className={input}
              inputMode="decimal"
              value={maximum}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setMaximum(e.target.value)}
            />
          </label>
          <label>
            4 vor Rundung (%)
            <input
              className={input}
              inputMode="decimal"
              value={boundary}
              onFocus={(e) => e.target.select()}
              onChange={(e) => setBoundary(e.target.value)}
            />
          </label>
          <label>
            Punkteschritt
            <select className={input} value={tick} onChange={(e) => setTick(+e.target.value)}>
              {[1, 0.5, 0.25].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label>
            Notenrundung
            <select className={input} value={round} onChange={(e) => setRound(+e.target.value)}>
              <option value="0.5">Halbe Noten</option>
              <option value="0.25">Viertelnoten</option>
              <option value="0.1">Zehntelnoten</option>
              <option value="1">Ganze Noten</option>
            </select>
          </label>
        </div>
        <label className="block text-sm font-semibold">
          Erreichte Punkte (optional)
          <input
            className={input}
            inputMode="decimal"
            placeholder="z. B. 36"
            value={points}
            onChange={(e) => setPoints(e.target.value)}
          />
        </label>
        <div aria-live="polite" className="rounded-card bg-brand-soft p-4 leading-relaxed">
          {!bands ? (
            error
          ) : points.trim() && !match ? (
            "Prüfe die erreichten Punkte. Sie müssen zur Schrittweite passen und zwischen 0 und dem Maximum liegen."
          ) : (
            <>
              {match && <strong className="mb-1 block text-2xl">Note {format(match.grade)}</strong>}
              Mindestens eine 4 gibt es ab{" "}
              <strong>
                {first?.min} von {max} Punkten
              </strong>
              .
            </>
          )}
        </div>
        {bands && (
          <button
            type="button"
            className="font-semibold text-brand-600 underline underline-offset-4"
            onClick={() => window.print()}
          >
            Tabelle drucken oder als PDF sichern
          </button>
        )}
      </div>
      {bands && (
        <div>
          <h2 className="text-xl font-bold">Notentabelle für {max} Punkte</h2>
          <p className="my-2 text-sm leading-relaxed text-slate-600">
            Die ungerundete 4 liegt bei {cut} %. Punkteschritt {tick}, Notenschritt {round}. Genau in der Mitte wird
            aufgerundet.
          </p>
          <table className="tnum w-full text-left print:text-xs">
            <thead>
              <tr className="border-b border-ink">
                <th className="py-2">Note</th>
                <th className="text-right">Punkte von</th>
                <th className="text-right">bis und mit</th>
              </tr>
            </thead>
            <tbody>
              {bands.map((b) => (
                <tr
                  key={b.grade}
                  className={`break-inside-avoid border-b border-line ${match === b ? "bg-ink text-white print:text-ink" : b === first ? "bg-brand-soft" : ""}`}
                >
                  <th scope="row" className="px-1 py-2 print:py-0.5">
                    {format(b.grade)}
                  </th>
                  <td className="text-right">{b.min}</td>
                  <td className="pr-1 text-right">{b.max}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
