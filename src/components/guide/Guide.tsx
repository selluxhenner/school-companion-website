import type { ReactNode } from "react";

/**
 * Plain reading blocks for the explanations under each calculator: one column, the app's
 * ink colours, tables for anything that is a comparison. No cards (nothing here is picked up).
 */
export function Guide({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
        <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-8 flex flex-col gap-12">{children}</div>
      </div>
    </section>
  );
}

export function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{title}</h3>
      {children}
    </div>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="max-w-[68ch] leading-relaxed text-slate-600">{children}</p>;
}

export function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="flex max-w-[68ch] list-disc flex-col gap-2 pl-5 leading-relaxed text-slate-600 marker:text-brand-dark">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** A formula or a worked line, set apart by size, not by a coloured border. */
export function Formula({ children }: { children: ReactNode }) {
  return <p className="tnum rounded-control bg-surface-2 px-4 py-3 text-[15px] font-medium text-ink">{children}</p>;
}

export function Table({
  head,
  rows,
  foot,
  numeric = [],
  caption,
}: {
  head: string[];
  rows: ReactNode[][];
  foot?: ReactNode[];
  /** Column indexes set right-aligned in tabular figures. */
  numeric?: number[];
  caption?: string;
}) {
  const align = (i: number) => (numeric.includes(i) ? "tnum text-right" : "text-left");
  return (
    <div className="-mx-6 overflow-x-auto px-6">
      <table className="w-full min-w-[20rem] border-collapse text-sm">
        {caption && <caption className="pb-2 text-left text-xs text-ink-3">{caption}</caption>}
        <thead>
          <tr className="border-b border-line-2">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`py-2 pr-4 font-semibold text-ink last:pr-0 ${align(i)}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-b border-line">
              {r.map((c, i) => (
                <td key={i} className={`py-2 pr-4 align-top text-slate-600 last:pr-0 ${align(i)}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot>
            <tr>
              {foot.map((c, i) => (
                <td key={i} className={`py-2 pr-4 font-semibold text-ink last:pr-0 ${align(i)}`}>
                  {c}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

/** Sources as one plain line at the end. */
export function Sources({ children }: { children: ReactNode }) {
  return <p className="max-w-[68ch] text-xs leading-relaxed text-ink-3">{children}</p>;
}

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="underline decoration-line-2 underline-offset-2 hover:text-ink" rel="noopener">
      {children}
    </a>
  );
}
