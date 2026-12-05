/**
 * Grant the CENTIES Association gives the host college for organising each event of the 16th CENTIES Championship
 * 2027, from "CENTIES GRANT 2027.pdf" (Revision of grant for organising CENTIES events). The same list is in the
 * registration site (form/content/grants.ts): change both together.
 */
export type Grant = { event: string; category: "Men" | "Women" | "Men & Women"; amount: number };

export const GRANTS: Grant[] = [
  { event: "Athletics", category: "Men & Women", amount: 17000 },
  { event: "Badminton", category: "Men", amount: 8000 },
  { event: "Badminton", category: "Women", amount: 5000 },
  { event: "Ball Badminton", category: "Men", amount: 8000 },
  { event: "Ball Badminton", category: "Women", amount: 5000 },
  { event: "Basketball", category: "Men", amount: 16000 },
  { event: "Basketball", category: "Women", amount: 9000 },
  { event: "Chess", category: "Men & Women", amount: 9000 },
  { event: "Cricket", category: "Men", amount: 25000 },
  { event: "Football", category: "Men", amount: 22000 },
  { event: "Handball", category: "Men", amount: 10000 },
  { event: "Hockey", category: "Men", amount: 12000 },
  { event: "Kabaddi", category: "Men", amount: 12000 },
  { event: "Kabaddi", category: "Women", amount: 6000 },
  { event: "Kho-Kho", category: "Men", amount: 10000 },
  { event: "Kho-Kho", category: "Women", amount: 6000 },
  { event: "Table Tennis", category: "Men", amount: 4000 },
  { event: "Table Tennis", category: "Women", amount: 4000 },
  { event: "Tennis", category: "Men", amount: 6000 },
  { event: "Throwball", category: "Women", amount: 7000 },
  { event: "Volleyball", category: "Men", amount: 15000 },
  { event: "Volleyball", category: "Women", amount: 9000 },
];

/** The two meetings, after the events. */
export const MEETING_GRANTS = [
  { label: "Grant for GB Meeting (2 × ₹7,500)", amount: 15000 },
  { label: "Grant for Fixtures Meeting", amount: 5000 },
];

/** ₹2,45,000 in all. */
export const GRANT_TOTAL = [...GRANTS, ...MEETING_GRANTS].reduce((s, g) => s + g.amount, 0);

export const GRANT_NOTE = "The host institution should provide refreshments and food (lunch) for all the participants.";

/** The signed grant sheet as issued (letterhead, table, note). */
export const GRANT_PDF = "/docs/forms/16th-CENTIES-Championship-2027-Grants.pdf";
