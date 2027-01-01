"use client";
import { useState } from "react";
import Image from "next/image";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import { trackStoreClick } from "@/lib/analytics";

const fields = ["Bisheriger Schnitt", "Anzahl Noten", "Zielschnitt"];
const play = PLAY_STORE_URL + "&referrer=" + encodeURIComponent("utm_source=instagram&utm_campaign=ig_bio");
const ios = process.env.NEXT_PUBLIC_IG_APP_STORE_PT
  ? APP_STORE_URL + "?pt=" + encodeURIComponent(process.env.NEXT_PUBLIC_IG_APP_STORE_PT) + "&ct=ig_bio&mt=8"
  : APP_STORE_URL;

export default function Ziel() {
  const [values, setValues] = useState(["5.0", "1", "4.0"]);
  const [average, n, goal] = values.map(v => Math.round(Number(v.replace(",", ".")) * 100));
  const ok = values.every((v,i) => i === 1 ? /^[1-9]\d?$/.test(v) : /^[1-6]([.,]\d{1,2})?$/.test(v))
    && average <= 600 && goal <= 600;
  const needed = goal + (goal - average) * (n / 100);
  return (
    <>
      <div className="mt-6 grid items-center gap-5 tabular-nums sm:grid-cols-2 sm:gap-16">
        <fieldset>
          <legend className="mb-1 text-sm text-slate-600">Beispiel aus dem Reel zum Ändern</legend>
          {fields.map((label,i) => (
            <label key={label} className="flex items-center justify-between border-b border-line-2 py-1 font-semibold">
              {label}
              <input inputMode={i===1 ? "numeric" : "decimal"} value={values[i]} maxLength={i===1 ? 2 : 4}
                onFocus={e => e.currentTarget.select()}
                onChange={e => setValues(values.map((v,j) => i===j ? e.target.value : v))}
                className="w-24 rounded-md bg-brand-soft px-3 py-2 text-right text-xl font-bold caret-brand-600"/>
            </label>
          ))}
        </fieldset>
        <output aria-live="polite" className="block font-semibold">
          {!ok ? "Gib Noten von 1 bis 6 und eine Anzahl von 1 bis 99 ein." :
            needed > 600 ? "Mit einer einzigen weiteren Note ist dein Ziel nicht erreichbar." :
            <>Nächste Prüfung, mindestens
              <strong className="block text-7xl font-extrabold tracking-tight text-brand-600 sm:text-8xl">{(Math.max(100,needed)/100).toFixed(2)}</strong>
            </>}
        </output>
      </div>
      <p className="mt-4 text-sm text-slate-600">Alle Noten zählen gleich. Die Rechnung verwendet deinen eingegebenen Schnitt ohne Zeugnisrundung.</p>
      <section className="mt-6 border-t-2 border-ink pt-5">
        <h2 className="text-xl font-bold">Deine Noten in der App behalten</h2>
        <p className="mt-1">Speichere deine Noten pro Fach und prüfe dein Ziel nach jeder Prüfung. Kostenlos für iPhone und Android.</p>
        <div className="mt-3 flex max-w-sm items-center gap-2">
          <a href={ios} onClick={() => trackStoreClick("download","ios")}><Image src="/badges/app-store-badge.svg" width={162} height={54} alt="School Companion im App Store laden"/></a>
          <a href={play} onClick={() => trackStoreClick("download","android")}><Image src="/badges/google-play-badge.png" width={186} height={72} alt="School Companion bei Google Play laden"/></a>
        </div>
      </section>
    </>
  );
}
