/**
 * CENTIES general rules, from "16th CENTIES Championship 2027 — Rules & Regulations" (updated December 2026). They apply to every event.
 * Each rule has a short headline (for quick reading) and the full wording. Numbers follow the official document.
 * Keep in step with form/content/rules.ts.
 */
export type Rule = { n: number; title: string; text: string };

export const RULES: Rule[] = [
  { n: 1, title: "Full-time students only", text: "Every participant must be a full-time bonafide student of an engineering college participating in the CENTIES Championship." },
  {
    n: 2,
    title: "Management institutions can take part",
    text: "All standalone institutions offering Management Studies and located within the jurisdiction of CENTIES shall be permitted to participate in the forthcoming CENTIES events.",
  },
  {
    n: 3,
    title: "Deemed Universities: engineering students only",
    text: "Deemed Universities shall also be permitted to participate in the CENTIES Championship. However, only students pursuing Engineering programmes shall be eligible to participate. PSG Institute of Advanced Studies, being affiliated with a foreign university, shall be considered equivalent to a Deemed University for the purpose of participation in CENTIES events.",
  },
  {
    n: 4,
    title: "Signed Eligibility Form and college ID cards",
    text: "All teams participating in CENTIES events must submit a consolidated list of players (Eligibility Form), duly signed by the Principal and the Director of Physical Education (DPE) of the respective institution. The prescribed Eligibility Form shall be downloaded from the CENTIES website after completing the detailed team entry process. All participants must produce their original College Identity (ID) Cards for verification during the tournament. A photocopy of each participant’s ID Card must also be enclosed with the Eligibility Form.",
  },
  {
    n: 5,
    title: "DPE or a teaching faculty member must come with the team",
    text: "The Director of Physical Education (DPE) must accompany the participating team. In the absence of the DPE, a teaching faculty member from the respective institution must accompany the team. If neither the DPE nor a teaching faculty member accompanies the team, the team shall not be permitted to lodge any protest in the event of a dispute arising during the tournament.",
  },
  {
    n: 6,
    title: "Protest: ₹1,000 fee, within one hour",
    text: "Protests shall be entertained only on valid grounds. A written protest addressed to the Local Organising Secretary, along with a protest fee of ₹1,000 (Rupees One Thousand only), must be submitted within one hour of the completion of the match. The protest fee shall be refunded only if the protest is upheld by the competent authority.",
  },
  {
    n: 7,
    title: "Coaches and team managers",
    text: "Coaches shall be permitted to accompany teams participating in CENTIES events. However, coaches shall not be permitted to officiate in any of the tournament matches. In the absence of the Director of Physical Education, the coach or team manager must submit an authorisation letter bearing a photograph and duly issued by the Head of the Institution, authorising them to accompany and represent the team. However, such coaches or team managers shall not be permitted to lodge any protest in the event of a dispute arising during the tournament.",
  },
  {
    n: 8,
    title: "Outstation teams: inform 2 days before",
    text: "Outstation teams requiring accommodation must inform the Local Organising Secretary at least two days before the scheduled match date to facilitate the necessary arrangements.",
  },
  {
    n: 9,
    title: "Fixtures are fixed at the Fixtures Meeting",
    text: "The fixtures, including match dates and timings, shall be published in advance. All participating institutions must strictly adhere to the published schedule. Once the dates and timings of CENTIES events are finalised during the Fixtures Meeting, no changes shall ordinarily be permitted thereafter. Therefore, the organising colleges must propose their convenient dates before the Fixtures Meeting. However, changes in match dates may be considered under the following exceptional circumstances: (a) natural calamities, bandhs, riots and other similar unforeseen situations; (b) sudden changes in the University End-Semester Examination schedule, including both Theory and Practical examinations (Internal Assessment Examinations shall not be considered); (c) Government and competitive examinations such as GATE, CAT, MAT, TANCET, NET, SET, TET, Police Recruitment Examinations, etc.",
  },
  {
    n: 10,
    title: "Venue, date and time may change",
    text: "If necessary, the Local Organising Secretary, in consultation with and with the concurrence of the CENTIES Association Secretary, shall have the authority to modify the venue, date and time of the scheduled matches.",
  },
  {
    n: 11,
    title: "Report early — late teams are not entertained",
    text: "All participating teams are expected to report at the venue well in advance of their scheduled match time. Teams failing to report at the scheduled time shall not be entertained, and the decision regarding their participation shall rest with the tournament organisers in accordance with the applicable rules.",
  },
  {
    n: 12,
    title: "Qualified officials at every match",
    text: "The organising institution must ensure that suitably qualified and experienced officials are engaged to conduct the CENTIES Championship events in a fair and professional manner.",
  },
  {
    n: 13,
    title: "Trophies, certificates and E-Certificates",
    text: "The Winners and Runners-up of each event shall be honoured with Rolling Trophies and Certificates. The teams securing Third and Fourth Places shall receive Certificates. All other participants shall be awarded E-Certificates in recognition of their enthusiastic participation in the championship.",
  },
  {
    n: 14,
    title: "Executive Committee decides",
    text: "In all matters concerning the interpretation, implementation and enforcement of the above Rules and Regulations, the Executive Committee of CENTIES Association shall be the final deciding authority.",
  },
];

/** Full wording only, in the official order. */
export const GENERAL_RULES = RULES.map((r) => r.text);

/** The rules split by topic, for the rules page. Rule numbers refer to RULES. */
export const RULE_GROUPS: { title: string; sub: string; rules: number[] }[] = [
  { title: "Who can take part", sub: "Eligibility of players and institutions", rules: [1, 2, 3] },
  { title: "Team papers and officials", sub: "What to bring and who comes with the team", rules: [4, 5, 7] },
  { title: "Fixtures and match day", sub: "Schedule, reporting, venues and accommodation", rules: [9, 11, 10, 8] },
  { title: "Protests, awards and decisions", sub: "Disputes, officials, awards and final authority", rules: [6, 12, 13, 14] },
];

export const ruleByNumber = (n: number) => RULES.find((r) => r.n === n)!;

/** Closing line under the rules. */
export const RULES_CONTACT = "For further details and clarifications, please contact the respective Local Organising Secretary or the CENTIES Association Secretary.";

/** Guideline for the host institution when fixing matches. */
export const HOST_GUIDELINE =
  "For Basketball, Football, Hockey and Handball, the host institution should not fix more than one match per session for a team. For other games, a maximum of three matches per day may be fixed if necessary. There is no such restriction for Ball Badminton, Table Tennis and Chess.";

/** The official rules document, for download (files in public/docs). */
export const RULES_DOC = {
  title: "16th CENTIES Championship 2027 — Rules & Regulations",
  pdf: "/docs/forms/16th-CENTIES-Championship-2027-Rules-and-Regulations.pdf",
  pdfSize: "518 KB",
};
