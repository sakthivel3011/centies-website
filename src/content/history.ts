/**
 * Edition history taken from the official organisers and results PDFs (2010 – 2025), the 15th CENTIES Championship 2026
 * booklet and the organiser lists for 2023 – 2026 ("CENTIES ORGANISERS <year>.docx").
 */
export type Edition = {
  year: number;
  edition: number;
  /** Host colleges (empty when the list was not published). */
  hosts: string[];
  colleges?: number;
  note?: string;
  /** Events and dates each host college ran, keyed by the name in `hosts` (2023 onwards). */
  events?: Record<string, string>;
};

export const EDITIONS: Edition[] = [
  { year: 2010, edition: 1, hosts: ["Tamilnadu College of Engineering"], colleges: 23, note: "The first championship — Table Tennis and Volleyball for men and women." },
  { year: 2011, edition: 2, hosts: ["Nehru Institute of Engineering & Technology"], colleges: 32, note: "Badminton and Basketball join the programme." },
  { year: 2012, edition: 3, hosts: ["KPR Institute of Engineering & Technology"], colleges: 21, note: "Ball Badminton, Chess, Football, Handball and Kho-Kho added." },
  { year: 2013, edition: 4, hosts: ["KPR Institute of Engineering & Technology", "PSG College of Technology", "SVS College of Engineering"], colleges: 24 },
  {
    year: 2014,
    edition: 5,
    hosts: ["Erode Builders Educational Trust, Kangeyam", "Hindustan Institute of Technology", "Kalaivani College of Technology", "Ranganathar College of Engineering", "Sri Krishna College of Technology"],
    colleges: 35,
  },
  {
    year: 2015,
    edition: 6,
    hosts: ["Adithya Institute of Technology", "Coimbatore Institute of Technology", "Erode Builders Educational Trust, Kangeyam", "PSG College of Technology", "Sri Krishna College of Technology"],
    colleges: 35,
    note: "Athletics and women’s Throwball introduced.",
  },
  {
    year: 2016,
    edition: 7,
    hosts: ["Coimbatore Institute of Technology", "Erode Builders Educational Trust, Kangeyam", "PSG College of Technology", "Sri Sakthi Institute of Engineering & Technology", "United Institute of Technology"],
    colleges: 35,
    note: "Tennis joins the men’s events.",
  },
  {
    year: 2017,
    edition: 8,
    hosts: [
      "Coimbatore Institute of Technology",
      "Kumaraguru College of Technology",
      "Erode Builders Educational Trust, Kangeyam",
      "PSG College of Technology",
      "Sri Sakthi Institute of Engineering & Technology",
      "Sri Krishna College of Technology",
      "United Institute of Technology",
    ],
    colleges: 36,
  },
  {
    year: 2018,
    edition: 9,
    hosts: ["Bannari Amman Institute of Technology", "Coimbatore Institute of Technology", "PSG College of Technology", "SNS College of Technology", "Sri Sakthi Institute of Engineering & Technology", "United Institute of Technology"],
    colleges: 36,
    note: "Hockey added. The forum is renamed CENTIES on 3 May 2018.",
  },
  {
    year: 2019,
    edition: 10,
    hosts: ["Bannari Amman Institute of Technology", "Coimbatore Institute of Technology", "Kongu Engineering College", "SNS College of Technology", "Sriguru Institute of Technology", "Sri Sakthi Institute of Engineering & Technology"],
    colleges: 27,
    note: "Kabaddi added for men.",
  },
  { year: 2020, edition: 11, hosts: ["Bannari Amman Institute of Technology", "Kongu Engineering College", "PSG College of Technology", "SNS College of Technology"], colleges: 24 },
  {
    year: 2023,
    edition: 12,
    hosts: [
      "Arjun College of Technology",
      "Bannari Amman Institute of Technology",
      "Erode Sengunthar Engineering College",
      "Kongu Engineering College",
      "Nehru Institute of Engineering & Technology",
      "SNS College of Technology",
      "Sri Ramakrishna Institute of Technology",
    ],
    colleges: 27,
    note: "The first championship after 2020.",
    events: {
      "Arjun College of Technology": "Chess (M & W) · 9 – 10 Feb",
      "Bannari Amman Institute of Technology": "Ball Badminton (M), Tennis (M) · 27 Feb; Athletics (M & W) · 1 Mar",
      "Erode Sengunthar Engineering College": "Basketball, Hockey and Kabaddi (M) · 13 – 15 Feb",
      "Kongu Engineering College": "Handball (M), Table Tennis (M & W), Volleyball (W) · 17 – 18 Feb",
      "Nehru Institute of Engineering & Technology": "Football (M), Basketball (W), Volleyball (M) · 20 – 22 Feb",
      "SNS College of Technology": "Badminton (M & W), Ball Badminton, Kho-Kho and Throwball (W) · 23 – 24 Feb",
      "Sri Ramakrishna Institute of Technology": "Kho-Kho (M) · 15 – 16 Feb",
    },
  },
  {
    year: 2024,
    edition: 13,
    hosts: [
      "Bannari Amman Institute of Technology",
      "Coimbatore Institute of Technology",
      "Kongu Engineering College",
      "KPR Institute of Engineering & Technology",
      "Nehru Institute of Engineering & Technology",
      "SNS College of Technology",
      "Sri Ramakrishna Institute of Technology",
      "Sri Sakthi Institute of Engineering & Technology",
    ],
    colleges: 26,
    events: {
      "Bannari Amman Institute of Technology": "Ball Badminton (M), Tennis (M) · 20 Feb",
      "Coimbatore Institute of Technology": "Athletics (M & W) · 23 Feb",
      "Kongu Engineering College": "Basketball (M), Table Tennis (M & W), Volleyball (W) · 26 – 27 Feb",
      "KPR Institute of Engineering & Technology": "Badminton (M), Chess (M & W), Handball (M) · 16 – 19 Feb",
      "Nehru Institute of Engineering & Technology": "Football (M)",
      "SNS College of Technology": "Badminton, Ball Badminton, Basketball, Kho-Kho, Throwball and Volleyball (W) · 15 – 16 Feb",
      "Sri Ramakrishna Institute of Technology": "Kabaddi (M), Kho-Kho (M) · 21 – 22 Feb",
      "Sri Sakthi Institute of Engineering & Technology": "Hockey (M) · 28 – 29 Feb",
    },
  },
  {
    year: 2025,
    edition: 14,
    hosts: [
      "Bannari Amman Institute of Technology",
      "Coimbatore Institute of Technology",
      "Erode Sengunthar Engineering College",
      "Kongu Engineering College",
      "Nandha Engineering College",
      "SNS College of Technology",
      "Sri Ramakrishna Institute of Technology",
    ],
    colleges: 20,
    events: {
      "Bannari Amman Institute of Technology": "Ball Badminton (M), Tennis (M) · 24 Feb",
      "Coimbatore Institute of Technology": "Athletics (M & W) · 8 Mar",
      "Erode Sengunthar Engineering College": "Handball and Hockey (M) · 19 – 20 Feb",
      "Kongu Engineering College": "Badminton, Chess and Table Tennis (M & W), Volleyball (M) · 25 – 26 Feb",
      "Nandha Engineering College": "Kabaddi (M & W) · 21 – 22 Feb",
      "SNS College of Technology": "Ball Badminton, Basketball, Kho-Kho, Throwball and Volleyball (W) · 18 – 19 Feb",
      "Sri Ramakrishna Institute of Technology": "Basketball, Football and Kho-Kho (M) · 27 Feb – 1 Mar",
    },
  },
  {
    year: 2026,
    edition: 15,
    hosts: [
      "Bannari Amman Institute of Technology",
      "Erode Sengunthar Engineering College",
      "Kongu Engineering College",
      "KPR Institute of Engineering & Technology",
      "Kumaraguru College of Technology",
      "Nandha Engineering College",
      "Sri Ramakrishna Institute of Technology",
      "Velalar College of Engineering & Technology",
    ],
    colleges: 26,
    note: "Men’s Cricket added. 384 teams from 26 colleges — 14 events for men and 10 for women.",
    events: {
      "Bannari Amman Institute of Technology": "Tennis (M) · 14 Feb",
      "Erode Sengunthar Engineering College": "Cricket (M) · 13 – 17 Feb; Football and Handball (M) · 24 – 26 Feb",
      "Kongu Engineering College": "Badminton (M & W), Ball Badminton (M), Hockey (M) · 16 – 17 Feb",
      "KPR Institute of Engineering & Technology": "Volleyball (M) · 27 – 28 Feb",
      "Kumaraguru College of Technology": "Ball Badminton, Kho-Kho, Throwball and Volleyball (W) · 28 Feb",
      "Nandha Engineering College": "Kabaddi (M & W) · 23 – 24 Feb",
      "Sri Ramakrishna Institute of Technology": "Basketball (M), Kho-Kho (M) · 18 – 19 Feb",
      "Velalar College of Engineering & Technology": "Chess and Table Tennis (M & W) · 26 Feb; Athletics (M & W) · 4 Mar; Basketball (W) · 8 Mar",
    },
  },
];

/** The years with no championship (between the 11th, 2020, and the 12th, 2023). Shown as a row of their own in the lists. */
export const NOT_HELD = { label: "2021 – 2022", after: 2023, text: "The CENTIES Championship was not organised in 2021 and 2022 because of the COVID-19 (corona) pandemic." };

export const MILESTONES = [
  { year: "2009", title: "The idea", text: "On 22 November 2009, physical education directors of engineering colleges meet at a zonal athletic meet and decide to start a sports forum." },
  { year: "2010", title: "1st CENTIES Championship", text: "Two games — Table Tennis and Volleyball for men and women — with 23 colleges taking part." },
  { year: "2015", title: "Athletics arrives", text: "Athletics and women’s Throwball join a programme that now spans more than ten sports." },
  { year: "2018", title: "Renamed CENTIES", text: "On 3 May 2018 the general body renames the Engineering Colleges Physical Educationist Club (ECPEC) to CENTIES." },
  { year: "2021–22", title: "No championship", text: "The CENTIES Championship was not organised in 2021 and 2022 because of the COVID-19 (corona) pandemic. It returned in 2023 with the 12th edition." },
  { year: "2023", title: "Registered association", text: "CENTIES Association is registered under the Societies Act at Coimbatore — SRG/CBE/40/2023. The 12th Championship is held the same year." },
  { year: "2026", title: "15th Championship", text: "Men’s Cricket joins the programme: 14 events for men and 10 for women, with 384 teams from 26 colleges." },
  { year: "2027", title: "16th Championship", text: "Online registration for the first time." },
];
