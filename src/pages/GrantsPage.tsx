import type { ReactNode } from "react";
import { inr } from "../content/fees";
import { GRANT_NOTE, GRANT_PDF, GRANT_TOTAL, GRANTS, MEETING_GRANTS, type Grant } from "../content/grants";
import { btn, Decor, Icon, PageHero } from "../components/ui";
import { EVENT } from "../content/event";

const sum = (list: { amount: number }[]) => list.reduce((s, g) => s + g.amount, 0);
const MEN = GRANTS.filter((g) => g.category === "Men");
const WOMEN = GRANTS.filter((g) => g.category === "Women");
/** Athletics and Chess: one grant for the men's and women's events together. */
const BOTH = GRANTS.filter((g) => g.category === "Men & Women");

/** One list of grants in a white card (title bar, faint logo behind), with its subtotal at the foot. */
function GrantCard({ title, rows, total, totalLabel, children }: { title: string; rows: { label: ReactNode; amount: number; strong?: boolean }[]; total: number; totalLabel: string; children?: ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden rounded-xl border border-line bg-white" data-aos="fade-up">
      <img src="/images/logo/centies-logo-512.png" alt="" width={512} height={512} loading="lazy" decoding="async" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-56 -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.06]" />
      <p className="bg-royal-900 px-5 py-3 text-center font-semibold text-white">{title}</p>
      <table className="w-full text-[14.5px]">
        <caption className="sr-only">{title}: grant for each event</caption>
        <thead className="border-b border-line text-left text-[12.5px] font-semibold text-muted">
          <tr>
            <th scope="col" className="w-14 px-4 py-2.5 text-center">S.No.</th>
            <th scope="col" className="px-2 py-2.5">Event</th>
            <th scope="col" className="px-5 py-2.5 text-right">Grant</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="px-4 py-2 text-center text-muted tabular-nums">{i + 1}</td>
              <td className={`px-2 py-2 text-ink ${r.strong ? "font-semibold" : ""}`}>{r.label}</td>
              <td className="px-5 py-2 text-right font-semibold text-ink tabular-nums">{inr(r.amount)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t-2 border-line">
          <tr>
            <th scope="row" colSpan={2} className="px-5 py-3 text-right font-semibold text-ink">{totalLabel}</th>
            <td className="px-5 py-3 text-right font-bold text-royal-700 tabular-nums">{inr(total)}</td>
          </tr>
        </tfoot>
      </table>
      {children}
    </div>
  );
}

const eventRows = (list: Grant[]) => list.map((g) => ({ label: g.event, amount: g.amount }));

/**
 * /championship/grants — the grant the association gives the host college for organising each event (from
 * "CENTIES GRANT 2027.pdf"): Men and Women side by side, then the events with one grant for both (Athletics, Chess)
 * with the two meetings and the total of all; the note for host colleges and the PDF download.
 */
export function GrantsPage() {
  return (
    <>
      <PageHero
        eyebrow="Championship 2027"
        title={
          <>
            {EVENT.edition}<sup className="relative top-[0.12em] ml-0.5 align-top text-[0.42em] normal-case leading-none">th</sup> Championship Grants
          </>
        }
        intro="The grant the CENTIES Association gives the host college for organising each event."
        crumbs={[
          { to: "/championship/fee", label: "Championship 2027" },
          { to: "/championship/grants", label: "Grants" },
        ]}
      />

      <section className="relative isolate overflow-clip py-20">
        {/* Colourful accents in the side space, as on the other Championship pages */}
        <Decor name="wave" className="-right-24 -top-6 w-[380px]" />
        <Decor name="arrow" from="xl" className="-left-28 top-40 w-[180px] min-[1360px]:-left-16" />
        <Decor name="swells" from="xl" className="-right-32 bottom-24 w-[360px]" />
        <Decor name="streaks" className="-left-36 -bottom-10 w-[300px]" />

        <div className="mx-auto max-w-5xl px-4">
          <div className="grid items-start gap-6 md:grid-cols-2">
            <GrantCard title="Men" rows={eventRows(MEN)} total={sum(MEN)} totalLabel="Men total" />
            <GrantCard title="Women" rows={eventRows(WOMEN)} total={sum(WOMEN)} totalLabel="Women total" />
          </div>

          <div className="mx-auto mt-6 max-w-xl">
            <GrantCard
              title="Men & Women, and meetings"
              rows={[
                ...BOTH.map((g) => ({ label: <>{g.event} <span className="text-[13px] text-muted">(men &amp; women)</span></>, amount: g.amount })),
                ...MEETING_GRANTS.map((m) => ({ label: m.label, amount: m.amount, strong: true })),
              ]}
              total={GRANT_TOTAL}
              totalLabel="Total amount (all grants)"
            >
              <p className="border-t border-line px-5 py-3 text-center text-[12.5px] text-muted">Note: {GRANT_NOTE}</p>
              <div className="border-t border-line px-5 py-2 text-center">
                <a href={GRANT_PDF} download className={btn("primary", "sm")}>
                  <Icon name="download" className="size-4" /> Download PDF
                </a>
              </div>
            </GrantCard>
          </div>
        </div>
      </section>
    </>
  );
}
