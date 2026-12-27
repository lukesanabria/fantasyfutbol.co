// Every app screen on the site. Files come from the App Store captures
// (iOS 1.0.10 on iPhone, 1.0.11 on iPad); the managers shown are made up.
// Crops are straight cuts from those captures. Never edit what a screen shows.

export interface AppScreen {
  src: string;
  width: number;
  height: number;
  alt: string;
}

const PHONE = { width: 1320, height: 2604 };
const TABLET = { width: 2064, height: 2672 };

export const screens = {
  // Full screens, used inside a device frame.
  'iphone-hero': {
    src: '/hero-screenshot.webp',
    ...PHONE,
    alt: 'Table tab on iPhone: eight managers ranked by points, with Priya Shah first on 142 and Alex Moreno second on 138, above the club goal differential table.',
  },
  'ipad-scores': {
    src: '/app/ipad-scores.webp',
    ...TABLET,
    alt: "Scores tab on iPad: the league's points today, your clubs' matches and live Premier League scores on the left, with the Arsenal 2–1 Everton match page open on the right.",
  },
  'iphone-scores': {
    src: '/app/iphone-scores.webp',
    ...PHONE,
    alt: "Scores tab: every manager's points today, your clubs' matches, a feed of goals and live match cards.",
  },
  'iphone-match': {
    src: '/app/iphone-match.webp',
    ...PHONE,
    alt: 'Match page for Arsenal 2–1 Everton, with a timeline showing what each goal was worth to the managers who own the clubs.',
  },
  'iphone-record': {
    src: '/app/iphone-record.webp',
    ...PHONE,
    alt: "A manager's Record tab: weeks won, biggest week, longest run on top, points left on the bench and every week's score.",
  },
  'iphone-trades': {
    src: '/app/iphone-trades.webp',
    ...PHONE,
    alt: 'Trades page: an offer of Liverpool for Paris Saint-Germain with Decline and Accept buttons, and an accepted trade in the league with a Veto button.',
  },
  'iphone-waivers': {
    src: '/app/iphone-waivers.webp',
    ...PHONE,
    alt: 'Waivers page: clubs nobody owns, each marked Free agent with an Add button or Waivers with a Claim button.',
  },
  'ipad-table': {
    src: '/app/ipad-table.webp',
    ...TABLET,
    alt: 'Table tab on iPad: the league table above the club goal differential and club match results tables.',
  },

  // Crops, used as plain figures.
  'match-timeline': {
    src: '/app/match-timeline.webp',
    width: 1320,
    height: 990,
    alt: 'Match timeline. Saka and Havertz score for Arsenal, each marked +1 you. Calvert-Lewin scores for Everton, marked −1 you.',
  },
  'match-header': {
    src: '/app/match-header.webp',
    width: 1320,
    height: 728,
    alt: 'Match header: Arsenal 2–1 Everton after 71 minutes. Arsenal is marked My club, Counts. Everton belongs to Kofi, Bench.',
  },
  'league-table': {
    src: '/app/league-table.webp',
    width: 1320,
    height: 1281,
    alt: 'League Table with columns for rank, manager, Knows Ball?, PTS, GD and MR. Priya Shah leads with 142 points: +44 goal differential and 98 match result points.',
  },
  'scores-card': {
    src: '/app/scores-card.webp',
    width: 1260,
    height: 497,
    alt: 'Scores tab match card: Arsenal 2–1 Everton, live at 71 minutes, with scorers, a My club chip on Arsenal and a faded Kofi chip on Everton.',
  },
  'week-picker': {
    src: '/app/week-picker.webp',
    width: 1320,
    height: 345,
    alt: 'Top of My Team: a swap-arrows icon at the top right, and the week Dec 15 – Dec 21 with an arrow on either side.',
  },
  'lineup-starters': {
    src: '/app/lineup-starters.webp',
    width: 640,
    height: 665,
    alt: 'Starting 5 on My Team: Arsenal, Real Madrid, Inter, Bayern München and Paris Saint-Germain.',
  },
  'lineup-bench': {
    src: '/app/lineup-bench.webp',
    width: 640,
    height: 665,
    alt: 'Bench on My Team: Atalanta, Villarreal, Brighton, Lille and VfB Stuttgart.',
  },
  'trade-offer': {
    src: '/app/trade-offer.webp',
    width: 1320,
    height: 665,
    alt: 'A pending trade offer from Dani Okafor. You give Paris Saint-Germain, you get Liverpool. Buttons: Decline and Accept.',
  },
  'waiver-list': {
    src: '/app/waiver-list.webp',
    width: 1320,
    height: 1331,
    alt: 'Waivers page during free agency. Borussia Mönchengladbach and Brest are free agents with Add buttons; Celta Vigo and Hoffenheim are on waivers with Claim buttons.',
  },
  record: {
    src: '/app/record.webp',
    width: 1320,
    height: 1279,
    alt: "A manager's record: 4 weeks won of 17, biggest week 31 points, longest run on top 3 weeks, 23 points left on the bench, then a week-by-week list.",
  },
  'club-in-your-league': {
    src: '/app/club-in-your-league.webp',
    width: 1320,
    height: 1005,
    alt: 'Arsenal club page. Drafted round 1, pick 2, second overall. 61 points earned: +24 goal differential and 37 match result points.',
  },
  'starter-tags': {
    src: '/app/starter-tags.webp',
    width: 962,
    height: 860,
    alt: 'My Matches cards. Arsenal and Bayern München carry a green S tag; VfB Stuttgart carries a grey B tag.',
  },
  'match-cards': {
    src: '/app/match-cards.webp',
    width: 1896,
    height: 800,
    alt: 'Home tab match cards. Bayern München 3–0 SC Freiburg gives Alex Moreno +6. Dortmund 2–2 Stuttgart gives Dani Okafor +1; the benched side shows 0 in grey.',
  },
  'match-cards-phone': {
    src: '/app/match-cards-phone.webp',
    width: 1320,
    height: 790,
    alt: 'Home tab match cards. Arsenal 2–1 Everton is live. Bayern München 3–0 SC Freiburg gives Alex Moreno +6; the benched side shows 0 in grey.',
  },
  'club-tables': {
    src: '/app/club-tables.webp',
    width: 1896,
    height: 1210,
    alt: 'Club Goal Differential and Club Match Results tables. Bayern München leads both, with +31 and 38.',
  },
  'club-tables-phone': {
    src: '/app/club-tables-phone.webp',
    width: 938,
    height: 1130,
    alt: 'Club Goal Differential table. Bayern München leads with +31, then Arsenal with +24 and Paris Saint-Germain with +23.',
  },
  'club-results': {
    src: '/app/club-results.webp',
    width: 1530,
    height: 545,
    alt: "Arsenal's recent results: Premier League matches and a Champions League match in one list.",
  },
} satisfies Record<string, AppScreen>;

export type ScreenName = keyof typeof screens;
