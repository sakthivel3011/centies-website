import { useState } from "react";
import { useSearchParams } from "react-router";
import { ATHLETIC_EVENTS, ATHLETIC_GROUPS, EVENTS, formatAll, GENDER_LABEL, sportThumb, type Gender, type Sport } from "../content/sports";
import { VENUE_PDF, VENUE_ROWS } from "../content/venues";
import { btn, Icon, PageHero } from "../components/ui";

/**
 * /championship/events — the same page as the registration site's /events (form/src/pages/EventsPage.tsx), without its
 * picture hero: every event as picture cards (grid) or a compact list (rows), filtered by Men / Women, the athletics
 * events, and the Championship venues table with the Men / Women PDFs. The events are not links (no hover): this page
 * only lists them. The filter and layout are kept in the address (?for=W&view=rows), like there.
 */

/** Every sport, with the categories (men / women) it is held in. */
const ALL_EVENTS: { sport: Sport; genders: Gender[] }[] = [...new Map([...EVENTS.M, ...EVENTS.W].map((s) => [s.code, s])).values()]
  .map((sport) => ({ sport, genders: (["M", "W"] as Gender[]).filter((g) => EVENTS[g].some((s) => s.code === sport.code)) }))
  .sort((a, b) => a.sport.name.localeCompare(b.sport.name));

const FILTERS = [
  { key: "all", label: "All events" },
  { key: "M", label: "Men" },
  { key: "W", label: "Women" },
] as const;

const VIEWS = [
  { key: "grid", label: "Grid", icon: <path d="M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z" /> },
  { key: "rows", label: "Rows", icon: <path d="M3 4h14M3 10h14M3 16h14" /> },
] as const;

/** "Men · Women" in grey text. */
const genderText = (genders: Gender[]) => <span className="text-[12px] leading-snug text-muted sm:text-[12.5px]">{genders.map((g) => GENDER_LABEL[g]).join(" · ")}</span>;

/** Blue highlight that glides behind the selected option of an equal-width pill switch. */
function SlidingPill({ index, count }: { index: number; count: number }) {
  return (
    <span
      aria-hidden
      className="absolute inset-y-1 left-1 rounded-full bg-royal-700 shadow-[0_6px_16px_-8px_rgb(31_46_140/0.7)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ width: `calc((100% - 8px) / ${count})`, transform: `translateX(${Math.max(0, index) * 100}%)` }}
    />
  );
}

export function EventsPage() {
  const [params, setParams] = useSearchParams();
  const filter = (["M", "W"].includes(params.get("for") ?? "") ? params.get("for") : "all") as "all" | Gender;
  const view = params.get("view") === "rows" ? "rows" : "grid";
  const list = ALL_EVENTS.filter((e) => filter === "all" || e.genders.includes(filter));

  /** Changes one setting (filter or layout) and keeps the other, so the choice survives a refresh or a shared link. */
  const setParam = (key: "for" | "view", value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Championship 2027"
        title="Events"
        intro={`${EVENTS.M.length} events for men and ${EVENTS.W.length} for women.`}
        crumbs={[
          { to: "/championship/fee", label: "Championship 2027" },
          { to: "/championship/events", label: "Events" },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="Show events for" className="relative grid w-full grid-cols-3 rounded-full bg-white p-1 ring-1 ring-line sm:w-auto">
            <SlidingPill index={FILTERS.findIndex((f) => f.key === filter)} count={FILTERS.length} />
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => setParam("for", f.key === "all" ? null : f.key)}
                className={`relative z-10 min-h-10 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-bold transition-colors duration-300 sm:px-4 sm:text-sm ${filter === f.key ? "text-white" : "text-muted hover:text-royal-700"}`}
              >
                {f.key === "all" ? (
                  <>
                    <span className="sm:hidden">All</span>
                    <span className="hidden sm:inline">{f.label}</span>
                  </>
                ) : (
                  f.label
                )}
                <span className={`ml-1.5 transition-colors duration-300 ${filter === f.key ? "text-gold-300" : "text-muted"}`}>{f.key === "all" ? ALL_EVENTS.length : EVENTS[f.key].length}</span>
              </button>
            ))}
          </div>

          {/* Grid (picture cards) or rows (compact list, no pictures) */}
          <div role="group" aria-label="Layout" className="relative grid grid-cols-2 rounded-full bg-white p-1 ring-1 ring-line">
            <SlidingPill index={view === "grid" ? 0 : 1} count={VIEWS.length} />
            {VIEWS.map((v) => (
              <button
                key={v.key}
                type="button"
                aria-pressed={view === v.key}
                onClick={() => setParam("view", v.key === "grid" ? null : v.key)}
                className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition-colors duration-300 ${view === v.key ? "text-white" : "text-muted hover:text-royal-700"}`}
              >
                <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {v.icon}
                </svg>
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {view === "grid" ? (
          <ul key={`grid-${filter}`} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {list.map(({ sport, genders }) => (
              <li key={sport.code} data-aos="fade-up">
                <div className="flex h-full items-center gap-2 rounded-xl border border-slate-400 bg-white p-2 sm:gap-3 sm:p-2.5">
                  <img src={sportThumb(sport.code)} alt="" loading="lazy" decoding="async" width={44} height={44} className="size-9 shrink-0 object-contain sm:size-11" />
                  <span className="min-w-0">
                    <span className="block text-[14px] font-medium leading-snug text-ink [overflow-wrap:anywhere] sm:text-[14.5px]">{sport.name}</span>
                    <span className="block">{genderText(genders)}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <ul key={`rows-${filter}`} className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {list.map(({ sport, genders }, i) => (
              <li key={sport.code} data-aos="fade-up">
                <div className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-x-4 gap-y-1 px-4 py-3.5 sm:grid-cols-[28px_minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,1fr)_132px] sm:px-5">
                  <span className="text-sm font-bold tabular-nums text-muted">{i + 1}</span>
                  <span className="font-display text-lg font-bold uppercase leading-tight tracking-wide text-ink">{sport.name}</span>
                  <span className="col-start-2 text-[13px] text-muted sm:col-start-auto">{formatAll(sport, genders)}</span>
                  <span className="col-start-2 text-[13px] text-muted sm:col-start-auto">{sport.squad}</span>
                  <span className="col-start-2 sm:col-start-auto sm:justify-self-end">{genderText(genders)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Athletics is one entry in the list above; these are its events (held for men and for women) */}
        <section aria-labelledby="ath-events" data-aos="fade-up" className="mt-10 rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 id="ath-events" className="font-display text-2xl font-bold uppercase tracking-wide text-royal-700">
            Athletics events
          </h2>
          <p className="mt-1 text-[15px] text-muted">
            {ATHLETIC_EVENTS.length} events, held for men and women.
          </p>
          <dl className="mt-3 border-t border-slate-300">
            {ATHLETIC_GROUPS.map((grp) => (
              <div key={grp.key} className="grid gap-2 border-b border-slate-300 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
                <dt className="pt-1 text-sm text-muted">
                  {grp.label} <span className="tabular-nums">({grp.events.length})</span>
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {grp.events.map((ev) => (
                    <span key={ev.code} className="inline-flex h-8 items-center rounded-full border border-line bg-white px-3 text-[14px] font-medium text-ink">
                      {ev.name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <VenuesTable />
      </div>
    </>
  );
}

/** A date in the venues table: the date, or "Yet to be announced" in grey italics. */
function DateText({ value, label }: { value: string | null; label: string }) {
  return value ? <span className="font-medium text-ink">{label}</span> : <span className="italic text-muted">{label}</span>;
}

/**
 * Championship venues: a Men / Women switch (Men by default); the table glides in from the side of the tab picked.
 * Events held for both (Athletics, Chess) show in both lists. On phones the two dates sit under the venue, so the
 * table fits the page width. "Download PDF: Men / Women" gives each list on the CENTIES letterhead with the stamp.
 */
function VenuesTable() {
  const [g, setG] = useState<Gender>("M");
  const rows = VENUE_ROWS.filter((v) => v.genders.includes(g));
  return (
    <section id="venues" aria-labelledby="venues-title" data-aos="fade-up" className="mt-10 scroll-mt-32">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="venues-title" className="font-display text-3xl font-bold uppercase tracking-wide text-ink sm:text-4xl">
            Championship venues
          </h2>
          <p className="mt-1 text-[15px] text-muted">Where and when each event of the 16th CENTIES Championship is held.</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="text-[13px] font-semibold text-muted">Download PDF:</span>
            {(["M", "W"] as Gender[]).map((k) => (
              <a key={k} href={VENUE_PDF[k]} download className={btn("primary")}>
                <Icon name="download" className="size-4" />
                {GENDER_LABEL[k]}
              </a>
            ))}
          </p>
        </div>
        <div role="tablist" aria-label="Category" className="relative grid w-full grid-cols-2 rounded-full bg-white p-1 ring-1 ring-line sm:w-64">
          <SlidingPill index={g === "M" ? 0 : 1} count={2} />
          {(["M", "W"] as Gender[]).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={g === k}
              aria-controls="venues-panel"
              onClick={() => setG(k)}
              className={`relative z-10 h-10 rounded-full text-sm font-bold transition-colors duration-300 ${g === k ? "text-white" : "text-muted hover:text-royal-700"}`}
            >
              {GENDER_LABEL[k]} <span className={`ml-1 text-xs ${g === k ? "text-gold-300" : ""}`}>{VENUE_ROWS.filter((v) => v.genders.includes(k)).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div id="venues-panel" role="tabpanel" aria-label={`${GENDER_LABEL[g]} venues`} className="mt-5 overflow-hidden rounded-2xl border border-slate-300 bg-white">
        <table key={g} className={`w-full border-collapse text-left text-[14px] sm:text-[14.5px] ${g === "M" ? "animate-slide-from-left" : "animate-slide-from-right"}`}>
          <thead>
            <tr className="border-b border-slate-300 bg-royal-50 text-[11.5px] font-bold uppercase tracking-[0.08em] text-royal-700 sm:text-[12px]">
              <th scope="col" className="w-12 whitespace-nowrap px-3 py-3 text-center sm:w-20 sm:px-4">S. No.</th>
              <th scope="col" className="px-3 py-3 sm:px-4">Event</th>
              <th scope="col" className="px-3 py-3 sm:px-4">Venue</th>
              <th scope="col" className="hidden px-3 py-3 md:table-cell md:px-4">Event date</th>
              <th scope="col" className="hidden px-3 py-3 md:table-cell md:px-4">Player entry last date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((v, i) => (
              <tr key={v.code}>
                <td className="px-3 py-2.5 text-center tabular-nums text-muted sm:px-4">{i + 1}</td>
                <td className="px-3 py-2.5 sm:px-4">
                  <span className="font-semibold text-ink">{v.event}</span>
                  {v.genders.length === 2 && <span className="block text-[12px] text-muted sm:ml-2 sm:inline">Men &amp; Women</span>}
                </td>
                <td className="px-3 py-2.5 sm:px-4">
                  {v.college ? (
                    <>
                      <span className="block font-medium text-ink">{v.college}</span>
                      {v.place && <span className="block text-[12.5px] text-muted">{v.place}</span>}
                    </>
                  ) : (
                    <span className="font-medium text-muted">To be announced</span>
                  )}
                  {/* Phones: the dates under the venue */}
                  <span className="mt-1 block text-[12px] text-muted md:hidden">
                    Event date: <DateText value={v.date} label={v.dateLabel} />
                    <br />
                    Player entry last date: <DateText value={v.entryLast} label={v.entryLastLabel} />
                  </span>
                </td>
                <td className="hidden px-3 py-2.5 md:table-cell md:px-4">
                  <DateText value={v.date} label={v.dateLabel} />
                </td>
                <td className="hidden px-3 py-2.5 md:table-cell md:px-4">
                  <DateText value={v.entryLast} label={v.entryLastLabel} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
