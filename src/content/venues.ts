import { sportName, type Gender } from "./sports";

/** Shown while a date has not been fixed yet. */
export const YET_TO_BE_ANNOUNCED = "Yet to be announced";

/**
 * Venues of the 16th CENTIES Championship 2027, for the /championship/events table. Copy of the registration site's
 * list (form/content/venues.ts, whose host names come from the CENTIES college list): change both together, and run
 * the form's `npm run venues:pdf` so the Men / Women PDFs (copied into public/docs/forms) match.
 * - college: the host college's full name; null = not fixed yet.
 * - date: the event date(s); entryLast: the last date to enter players in the College Portal. null = yet to be announced.
 */
export const VENUES: { code: string; genders: Gender[]; college: string | null; place: string; date: string | null; entryLast: string | null }[] = [
  { code: "athletics", genders: ["M", "W"], college: "Erode Sengunthar Engineering College", place: "Thuduppathi", date: null, entryLast: null },
  { code: "badminton", genders: ["M"], college: "Kongu Engineering College", place: "Perundurai", date: null, entryLast: null },
  { code: "badminton", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "ball-badminton", genders: ["M"], college: "Bannari Amman Institute of Technology", place: "Sathy", date: null, entryLast: null },
  { code: "ball-badminton", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "basketball", genders: ["M"], college: "Kongu Engineering College", place: "Perundurai", date: null, entryLast: null },
  { code: "basketball", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "chess", genders: ["M", "W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "cricket", genders: ["M"], college: "Erode Sengunthar Engineering College", place: "Thuduppathi", date: null, entryLast: null },
  { code: "football", genders: ["M"], college: "Nehru Institute of Engineering and Technology", place: "Coimbatore", date: null, entryLast: null },
  { code: "football-five", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "handball", genders: ["M"], college: "Erode Sengunthar Engineering College", place: "Thuduppathi", date: null, entryLast: null },
  { code: "hockey", genders: ["M"], college: "Bannari Amman Institute of Technology", place: "Sathy", date: null, entryLast: null },
  { code: "kabaddi", genders: ["M"], college: "Kangeyam Institute of Technology (formerly Builders Engineering College)", place: "Kangeyam", date: null, entryLast: null },
  { code: "kabaddi", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "kho-kho", genders: ["M"], college: "Sri Ramakrishna Institute of Technology", place: "Coimbatore", date: null, entryLast: null },
  { code: "kho-kho", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "table-tennis", genders: ["M"], college: "Nandha Engineering College", place: "Perundurai", date: null, entryLast: null },
  { code: "table-tennis", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "tennis", genders: ["M"], college: "Kumaraguru College of Technology", place: "Coimbatore", date: null, entryLast: null },
  { code: "throwball", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
  { code: "volleyball", genders: ["M"], college: "Kangeyam Institute of Technology (formerly Builders Engineering College)", place: "Kangeyam", date: null, entryLast: null },
  { code: "volleyball", genders: ["W"], college: "Velalar College of Engineering and Technology", place: "Thindal", date: null, entryLast: null },
];

export const VENUE_ROWS = VENUES.map((v) => ({
  ...v,
  event: sportName(v.code),
  dateLabel: v.date ?? YET_TO_BE_ANNOUNCED,
  entryLastLabel: v.entryLast ?? YET_TO_BE_ANNOUNCED,
}));

/** The Men / Women venue sheets (letterhead, table, stamp), made on the registration site and copied here. */
export const VENUE_PDF: Record<Gender, string> = {
  M: "/docs/forms/16th-CENTIES-Championship-2027-Venues-Men.pdf",
  W: "/docs/forms/16th-CENTIES-Championship-2027-Venues-Women.pdf",
};
