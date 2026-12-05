import { Fragment, useState } from "react";
import { Link } from "react-router";
import { EDITIONS, NOT_HELD } from "../content/history";
import { OPEN_TROPHIES, TROPHY_SPONSORS } from "../content/sponsors";
import { GENDER_LABEL, type Gender } from "../content/sports";
import { Switch } from "../components/Switch";
import { DOCS, fileSize } from "../content/data";
import { ButtonLink, Decor, DocRow, PageHero, Reveal, SectionHead } from "../components/ui";

const ORD = (n: number) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);

export function OrganizersPage() {
  const docs = DOCS.filter((d) => d.category === "organizers").sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  // Editions whose host list was published, newest first
  const hosted = EDITIONS.filter((e) => e.hosts.length > 0);
  const editions = [...hosted].reverse();
  const hostCount = new Set(hosted.flatMap((e) => e.hosts)).size;
  return (
    <>
      <PageHero
        eyebrow="Championship"
        title="Organisers"
        intro="The member colleges that have hosted CENTIES since 2010."
        crumbs={[
          { to: "/championship/fee", label: "Championship" },
          { to: "/championship/organizers", label: "Organisers" },
        ]}
      />

      <section className="relative isolate overflow-clip">
        <Decor name="ribbon" className="-right-20 top-10 w-[300px]" />
        <div className="mx-auto max-w-6xl px-4 py-20">
          <SectionHead
            eyebrow={`${EDITIONS[0].year} – ${EDITIONS.at(-1)!.year}`}
            title="Host colleges by year"
            intro={`${EDITIONS.length} editions so far, hosted by ${hostCount} different engineering colleges. Since 2013, each edition has been shared between several host colleges.`}
          />
          <div className="mt-10 overflow-hidden rounded-xl border border-slate-400 bg-white" data-aos="fade-up">
            <table className="w-full text-left text-[14.5px]">
              <caption className="sr-only">CENTIES host colleges and participating colleges for each year</caption>
              <thead className="bg-royal-900 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white">
                <tr>
                  <th scope="col" className="w-28 px-5 py-3 sm:w-40">
                    Year
                  </th>
                  <th scope="col" className="px-5 py-3">
                    Host colleges
                  </th>
                  <th scope="col" className="hidden w-32 px-5 py-3 text-right md:table-cell">
                    Colleges
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400">
                {editions.map((e) => (
                  <Fragment key={e.year}>
                  <tr className="align-top">
                    <th scope="row" className="px-5 py-4 font-normal">
                      <span className="block text-[17px] font-semibold tracking-tight text-ink tabular-nums">{e.year}</span>
                      <span className="block text-[13px] text-muted">{ORD(e.edition)} CENTIES</span>
                      {e.colleges && <span className="mt-1 block text-[13px] text-muted md:hidden">{e.colleges} colleges</span>}
                    </th>
                    <td className="px-5 py-4">
                      <ul className="space-y-0.5 text-ink/85">
                        {e.hosts.map((h) => (
                          <li key={h} className={e.events ? "py-0.5" : undefined}>
                            {h}
                            {e.events?.[h] && <span className="block text-[13px] text-muted">{e.events[h]}</span>}
                          </li>
                        ))}
                      </ul>
                      {e.note && <p className="mt-2 text-[13.5px] text-muted">{e.note}</p>}
                    </td>
                    <td className="hidden px-5 py-4 text-right text-ink/85 tabular-nums md:table-cell">{e.colleges ?? "—"}</td>
                  </tr>
                  {e.year === NOT_HELD.after && (
                    <tr className="align-top bg-slate-50/70">
                      <th scope="row" className="px-5 py-4 font-normal">
                        <span className="block text-[17px] font-semibold tracking-tight text-ink tabular-nums">{NOT_HELD.label}</span>
                        <span className="block text-[13px] text-muted">No championship</span>
                      </th>
                      <td className="px-5 py-4 text-muted">{NOT_HELD.text}</td>
                      <td className="hidden px-5 py-4 text-right text-muted md:table-cell">—</td>
                    </tr>
                  )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] text-muted">“Colleges” is the number of engineering colleges that took part that year. From 2023 the events and dates each college hosted are listed under its name (M = men, W = women).</p>
        </div>
      </section>


      <section className="mx-auto max-w-6xl border-t border-line px-4 pt-20">
        <SectionHead eyebrow="Documents" title="Organiser records" intro="Official lists with events and dates for each host college." />
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {docs.map((d) => (
            <DocRow key={d.file} title={d.title} file={d.file} size={fileSize(d.bytes)} type={d.type} />
          ))}
        </ul>
      </section>
    </>
  );
}

export function SponsorsPage() {
  const docs = DOCS.filter((d) => d.category === "sponsors").sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
  const [g, setG] = useState<Gender>("M");
  const [switched, setSwitched] = useState(false); // slide the table in only after the first tab change
  const rows = TROPHY_SPONSORS[g];
  const open = <span className="text-[13.5px] font-medium text-flame-600">Open for sponsorship</span>;
  return (
    <>
      <PageHero
        eyebrow="Championship"
        title="Sponsors"
        intro="The people and institutions behind CENTIES trophies."
        crumbs={[
          { to: "/championship/fee", label: "Championship" },
          { to: "/championship/sponsors", label: "Sponsors" },
        ]}
      />
      <section className="relative isolate overflow-clip">
        <Decor name="arc" className="-right-24 -top-6 w-[330px]" />
        <div className="mx-auto max-w-6xl px-4 py-20">
          <SectionHead eyebrow="Winner & runner-up trophies" title="Trophy sponsors" intro="Who sponsors the winner’s and runner-up trophies of every men’s and women’s event." />
          <Switch
            label="Category"
            className="mt-8"
            options={(["M", "W"] as Gender[]).map((k) => ({ key: k, label: `${GENDER_LABEL[k]} · ${TROPHY_SPONSORS[k].length}` }))}
            value={g}
            onChange={(k) => {
              if (k !== g) setSwitched(true);
              setG(k);
            }}
          />
          <div role="tabpanel" aria-label={`${GENDER_LABEL[g]} trophy sponsors`} className="mt-5 overflow-hidden rounded-xl border border-slate-400 bg-white" data-aos="fade-up">
            <table key={g} className={`w-full text-left text-[14px] sm:text-[14.5px] ${switched ? (g === "W" ? "animate-slide-from-right" : "animate-slide-from-left") : ""}`}>
              <caption className="sr-only">{GENDER_LABEL[g]}: trophy sponsors by event</caption>
              <thead className="bg-royal-900 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white">
                <tr>
                  <th scope="col" className="w-12 whitespace-nowrap px-3 py-3 text-center sm:w-20 sm:px-5">S. No.</th>
                  <th scope="col" className="px-3 py-3 sm:px-5">Event</th>
                  <th scope="col" className="px-3 py-3 sm:px-5">Sponsor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400">
                {rows.map((t, i) => (
                  <tr key={t.event} className="align-top">
                    <td className="px-3 py-3.5 text-center text-muted tabular-nums sm:px-5">{i + 1}</td>
                    <th scope="row" className="px-3 py-3.5 font-medium text-ink sm:px-5">
                      {t.event}
                    </th>
                    <td className="px-3 py-3.5 sm:px-5">
                      {t.winner === t.runner ? (
                        <>
                          {t.winner ? <span className="text-ink/85">{t.winner}</span> : open}
                          <span className="mt-0.5 block text-[12.5px] text-muted">Winner &amp; runner-up trophies</span>
                        </>
                      ) : (
                        <dl className="space-y-1.5">
                          <div>
                            <dt className="text-[12.5px] text-muted">Winner</dt>
                            <dd>{t.winner ? <span className="text-ink/85">{t.winner}</span> : open}</dd>
                          </div>
                          <div>
                            <dt className="text-[12.5px] text-muted">Runner-up</dt>
                            <dd>{t.runner ? <span className="text-ink/85">{t.runner}</span> : open}</dd>
                          </div>
                        </dl>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {docs.map((d) => (
              <DocRow key={d.file} title={d.title} file={d.file} size={fileSize(d.bytes)} type={d.type} />
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line p-6">
            <div>
              <p className="font-semibold text-ink">Sponsor a trophy</p>
              <p className="mt-1 max-w-xl text-[14.5px] text-muted">{OPEN_TROPHIES} winner and runner-up trophies are open for sponsorship. Support student athletes across four districts.</p>
            </div>
            <ButtonLink to="/contact">Talk to us</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function AwardsPage() {
  const awards = [
    { t: "Winner & runner-up trophies", d: "Rolling trophies and certificates for the winners and runners-up of every men’s and women’s event, sponsored by member colleges and well-wishers." },
    { t: "Certificates for 3rd and 4th", d: "The teams in third and fourth place receive certificates." },
    { t: "E-Certificates for every player", d: "All other participants receive an E-Certificate for taking part, which they can download and verify online." },
  ];
  return (
    <>
      <PageHero
        eyebrow="Championship"
        title="Awards"
        intro="How CENTIES rewards its champions."
        crumbs={[
          { to: "/championship/fee", label: "Championship" },
          { to: "/championship/awards", label: "Awards" },
        ]}
      />
      <section className="relative isolate overflow-clip">
        <Decor name="ribbon" className="-right-20 top-10 w-[300px]" />
        <div className="mx-auto max-w-6xl px-4 py-20">
          <SectionHead eyebrow="Recognition" title="Trophies and certificates" />
          <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {awards.map((a) => (
              <Reveal as="li" key={a.t} className="border-t border-line pt-5">
                <p className="text-[17px] font-semibold text-ink">{a.t}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{a.d}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 rounded-xl border border-line p-6">
            <p className="font-semibold text-ink">Grants for 2027</p>
            <p className="mt-1 text-[14.5px] text-muted">
              The grant for organising each event of the 16th CENTIES Championship is on the{" "}
              <Link to="/championship/grants" className="font-semibold text-royal-700 hover:underline">
                Grants
              </Link>{" "}
              page. Any prize money will be announced by the Executive Committee.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
