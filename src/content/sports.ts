export type Gender = "M" | "W";

export type Sport = {
  code: string;
  name: string;
  /** System of play (men's, or both when formatW is not set). */
  format: string;
  /** Women's system of play, when it differs from the men's (none since the 2027 rules; kept for later). */
  formatW?: string;
  squad: string;
  /** Most players a college may register for the team (not set for Athletics). */
  max?: number;
  /** Athletics asks for the number of athletes instead of being a single team. */
  needsCount?: boolean;
};

/** System of play and squad sizes from "16th CENTIES Championship 2027 — Rules & Regulations" (updated December 2026). */
const ALL: Record<string, Sport> = {
  athletics: { code: "athletics", name: "Athletics", format: "2 events + 2 relays per athlete", squad: "3 entries + 2 reserves per event", needsCount: true },
  badminton: { code: "badminton", name: "Badminton", format: "Singles, Doubles & Singles", squad: "Min 2, max 5 players", max: 5 },
  "ball-badminton": { code: "ball-badminton", name: "Ball Badminton", format: "Best of 3 sets", squad: "Max 10 players", max: 10 },
  basketball: { code: "basketball", name: "Basketball", format: "10–2–10–5–10–2–10 min", squad: "Max 12 players", max: 12 },
  chess: { code: "chess", name: "Chess", format: "Swiss system, team event", squad: "Max 5 players", max: 5 },
  cricket: { code: "cricket", name: "Cricket", format: "T20 rules", squad: "Max 16 players", max: 16 },
  football: { code: "football", name: "Football", format: "30–10–30 min, penalty shootout if tied", squad: "Max 20 players", max: 20 },
  "football-five": { code: "football-five", name: "5-A-side Football", format: "12–5–12 min, penalty shootout if tied", squad: "Max 10 players", max: 10 },
  handball: { code: "handball", name: "Handball", format: "20–10–20 min", squad: "Max 14 players", max: 14 },
  hockey: { code: "hockey", name: "Hockey", format: "30–10–30 min, penalty shootout if tied", squad: "Max 18 players", max: 18 },
  kabaddi: { code: "kabaddi", name: "Kabaddi", format: "20–5–20 min", squad: "Max 14 players", max: 14 },
  "kho-kho": { code: "kho-kho", name: "Kho-Kho", format: "9–3–9–6–9–3–9 min", squad: "Max 15 players", max: 15 },
  "table-tennis": { code: "table-tennis", name: "Table Tennis", format: "3 singles + 2 reverse singles", squad: "Min 3, max 5 players", max: 5 },
  tennis: { code: "tennis", name: "Tennis", format: "Singles, Doubles & Singles", squad: "Max 5 players", max: 5 },
  throwball: { code: "throwball", name: "Throwball", format: "Best of 3 sets", squad: "9 + 5 = 14 players", max: 14 },
  volleyball: { code: "volleyball", name: "Volleyball", format: "Best of 3 sets", squad: "Max 14 players", max: 14 },
};

/** System of play for one category. */
export function formatFor(sport: Sport, gender: Gender) {
  return gender === "W" && sport.formatW ? sport.formatW : sport.format;
}

/** System of play for every category the sport is held in: "Men: … · Women: …" when they differ. */
export function formatAll(sport: Sport, genders: Gender[]) {
  if (!sport.formatW || genders.length < 2) return genders.length === 1 ? formatFor(sport, genders[0]) : sport.format;
  return genders.map((g) => `${GENDER_LABEL[g]}: ${formatFor(sport, g)}`).join(" · ");
}

/** Most players a college may enter, the same label as the registration site ("Max 5 players"; Athletics "Max 3 + 2 reserves"). */
export function maxPlayersLabel(sport: Sport) {
  if (sport.max) return `Max ${sport.max} players`;
  return sport.needsCount ? "Max 3 + 2 reserves" : sport.squad;
}

/** Events for the 16th CENTIES Championship 2027 (14 men + 11 women), in the order of the paper form; 5-A-side Football (women) added in the updated 2027 rules. */
export const EVENTS: Record<Gender, Sport[]> = {
  M: ["athletics", "badminton", "ball-badminton", "basketball", "chess", "cricket", "football", "handball", "hockey", "kabaddi", "kho-kho", "table-tennis", "tennis", "volleyball"].map((c) => ALL[c]),
  W: ["athletics", "badminton", "ball-badminton", "basketball", "chess", "football-five", "kabaddi", "kho-kho", "table-tennis", "throwball", "volleyball"].map((c) => ALL[c]),
};

export const MAX_TEAMS = EVENTS.M.length + EVENTS.W.length;

export type AthleticEvent = { code: string; name: string };

/** The athletics events (Track / Field / Relays), the same list as the registration site's Athletic Entry Form
 *  (form/shared/sports.ts ATHLETIC_GROUPS): change both together. */
export const ATHLETIC_GROUPS: { key: string; label: string; events: AthleticEvent[] }[] = [
  { key: "track", label: "Track", events: [{ code: "100m", name: "100 m" }, { code: "400m", name: "400 m" }, { code: "800m", name: "800 m" }, { code: "1500m", name: "1500 m" }, { code: "5000m", name: "5000 m" }] },
  {
    key: "field",
    label: "Field",
    events: [{ code: "long-jump", name: "Long Jump" }, { code: "triple-jump", name: "Triple Jump" }, { code: "shot-put", name: "Shot Put" }, { code: "javelin", name: "Javelin Throw" }, { code: "discus", name: "Discus Throw" }],
  },
  { key: "relay", label: "Relays", events: [{ code: "4x100", name: "4 × 100 m Relay" }, { code: "4x400", name: "4 × 400 m Relay" }] },
];
export const ATHLETIC_EVENTS: AthleticEvent[] = ATHLETIC_GROUPS.flatMap((g) => g.events);

export const GENDER_LABEL: Record<Gender, string> = { M: "Men", W: "Women" };

export function entryKey(gender: Gender, code: string) {
  return `${gender}:${code}`;
}

export function isValidEntry(gender: Gender, code: string) {
  return EVENTS[gender].some((s) => s.code === code);
}

export function sportName(code: string) {
  return ALL[code]?.name ?? code;
}

/**
 * Sport illustration (transparent WebP, ≤640px) at /public/images/sports/<code>.webp.
 * To change one, replace that file — keep the same name.
 */
export function sportImage(code: string) {
  return `/images/sports/${code}.webp`;
}

/** Small copy for lists (shown at 44px). Made by scripts/make-small-images.mjs: run it after changing an illustration. */
export function sportThumb(code: string) {
  return `/images/sports/thumb/${code}.webp`;
}
