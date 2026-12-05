import { EVENTS } from "../content/sports";
import { FEE_SLABS, inr } from "../content/fees";
import { btn, Decor, Icon, PageHero, Reveal, SectionHead } from "../components/ui";
import { EVENT } from "../content/event";
import { Countdown } from "../components/Countdown";

/** The official fee sheet (letterhead, fee table, seal), made by scripts/make-fee-pdf.mjs from src/content/fees.ts. */
const FEE_PDF = "/docs/forms/16th-CENTIES-Championship-2027-Registration-Fee.pdf";

const STEPS = [
  { t: "Fill the online form", d: "College, Principal and Physical Director details — about 3 minutes, saved automatically." },
  { t: "Tick your teams", d: "Choose the men’s and women’s events. The fee is calculated as you go." },
  { t: "Pay securely", d: "UPI, cards or net banking. Gateway charges and GST are borne by CENTIES." },
  { t: "Get your registration ID", d: "Confirmation is emailed to the Physical Director and the Principal." },
];

export function ChampionshipPage() {
  return (
    <>
      <PageHero
        eyebrow="Championship 2027"
        title={
          <>
            {EVENT.edition}<sup className="relative top-[0.12em] ml-0.5 align-top text-[0.42em] normal-case leading-none">th</sup> Championship Fee
          </>
        }
        intro={`${EVENTS.M.length} events for men and ${EVENTS.W.length} for women.`}
        crumbs={[
          { to: "/championship/fee", label: "Championship 2027" },
          { to: "/championship/fee", label: "Fee" },
        ]}
      >
        {EVENT.registrationDeadline && (
          <div className="mt-6">
            <Countdown to={EVENT.registrationDeadline} label="Registration" />
          </div>
        )}
      </PageHero>

      <section className="relative isolate overflow-clip">
        <Decor name="wave" className="-right-20 -top-6 w-[380px]" />
        <div className="mx-auto max-w-6xl px-4 py-20">
          <SectionHead eyebrow="How to register" title="Four simple steps" />
          <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} className="border-t border-line pt-5">
                <span className="text-[13px] font-semibold text-royal-600 tabular-nums">Step {i + 1}</span>
                <p className="mt-1.5 font-semibold text-ink">{s.t}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Registration fee: the table alone, centred, with a faint CENTIES logo behind it (events, venues and dates are on /championship/events) */}
      <section className="relative isolate overflow-clip border-t border-line py-20">
        <Decor name="arrow" from="xl" className="-left-28 top-12 w-[180px] min-[1360px]:-left-20" />
        <div className="mx-auto max-w-md px-4">
          <div className="relative isolate overflow-hidden rounded-xl border border-line bg-white" data-aos="fade-up">
            <img src="/images/logo/centies-logo-512.png" alt="" width={512} height={512} loading="lazy" decoding="async" className="pointer-events-none absolute left-1/2 top-[55%] -z-10 w-64 -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.07]" />
            <p className="bg-royal-900 px-5 py-3 text-center font-semibold text-white">Registration fee</p>
            <table className="w-full text-[14.5px]">
              <caption className="sr-only">Registration fee by number of teams</caption>
              <tbody className="divide-y divide-line">
                {FEE_SLABS.map((s) => (
                  <tr key={s.label}>
                    <td className="px-5 py-2.5 text-muted">{s.label}</td>
                    <td className="px-5 py-2.5 text-right font-semibold text-ink tabular-nums">{inr(s.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-line px-5 py-3 text-center text-[12.5px] text-muted">Each event ticked for men or women counts as one team. No extra charges.</p>
            <div className="border-t border-line px-5 py-2 text-center">
              <a href={FEE_PDF} download className={btn("primary", "sm")}>
                <Icon name="download" className="size-4" /> Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
