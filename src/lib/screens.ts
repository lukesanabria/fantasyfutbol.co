// Every app screen on the site. Files come from the App Store captures
// (iOS 1.0.11) and show one made-up league on Saturday, Dec 19, 2026. Crops are
// straight cuts from those captures. Never edit what a screen shows.
// Images are cached by URL, so new captures go in a new dated folder.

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
    src: '/app/2026-12-27/iphone-table.webp',
    ...PHONE,
    alt: 'Table tab on iPhone: eight managers ranked by points, with Priya Shah first on 413 and Alex Moreno second on 408, above the club goal differential table.',
  },
  'ipad-scores': {
    src: '/app/2026-12-27-c/ipad-scores.webp',
    ...TABLET,
    alt: "Scores tab on iPad: the league's points today, your clubs' matches and live Premier League scores on the left, with the Arsenal 2–1 Everton match page open on the right.",
  },
  'iphone-scores': {
    src: '/app/2026-12-27-c/iphone-scores.webp',
    ...PHONE,
    alt: "Scores tab: every manager's points today, your clubs' matches, a feed of goals and live match cards.",
  },
  'iphone-match': {
    src: '/app/2026-12-27-c/iphone-match.webp',
    ...PHONE,
    alt: 'Match page for Arsenal 2–1 Everton, with a timeline showing what each goal was worth to the managers who own the clubs.',
  },
  'iphone-record': {
    src: '/app/2026-12-27/iphone-record.webp',
    ...PHONE,
    alt: "A manager's Record tab: weeks won, biggest week, longest run on top, points left on the bench and every week's score.",
  },
  'iphone-trades': {
    src: '/app/2026-12-27/iphone-trades.webp',
    ...PHONE,
    alt: 'Trades page: an offer of Liverpool for Paris Saint-Germain with Decline and Accept buttons, and an accepted trade in the league with a Veto button.',
  },
  'iphone-waivers': {
    src: '/app/2026-12-27/iphone-waivers.webp',
    ...PHONE,
    alt: 'Waivers page: claims are open until Monday, Dec 21 at 9 AM ET, and every club nobody owns has a Claim button.',
  },
  'ipad-table': {
    src: '/app/2026-12-27/ipad-table.webp',
    ...TABLET,
    alt: 'Table tab on iPad: the league table above the club goal differential and club match results tables.',
  },

  // Crops, used as plain figures.
  'match-timeline': {
    src: '/app/2026-12-27-c/match-timeline.webp',
    width: 1320,
    height: 990,
    alt: 'Match timeline. Saka and Havertz score for Arsenal, each marked +1 you. Barry scores for Everton, marked −1 you.',
  },
  'match-header': {
    src: '/app/2026-12-27-c/match-header.webp',
    width: 1320,
    height: 728,
    alt: 'Match header: Arsenal 2–1 Everton after 71 minutes. Arsenal is marked My club, Counts. Everton belongs to Kofi, Bench.',
  },
  'league-table': {
    src: '/app/2026-12-27/league-table.webp',
    width: 1320,
    height: 1281,
    alt: 'League Table with columns for rank, manager, Knows Ball?, PTS, GD and MR. Priya Shah leads with 413 points: +127 goal differential and 286 match result points.',
  },
  'scores-card': {
    src: '/app/2026-12-27-c/scores-card.webp',
    width: 1260,
    height: 497,
    alt: 'Scores tab match card: Arsenal 2–1 Everton, live at 71 minutes, with scorers, a My club chip on Arsenal and a faded Kofi chip on Everton.',
  },
  'week-picker': {
    src: '/app/2026-12-27/week-picker.webp',
    width: 1320,
    height: 345,
    alt: 'Top of My Team: a swap-arrows icon at the top right, and the week Dec 15 – Dec 21 with an arrow on either side.',
  },
  'lineup-starters': {
    src: '/app/2026-12-27/lineup-starters.webp',
    width: 928,
    height: 665,
    alt: 'Starting 5 on My Team, with points, goal differential and match result points: Arsenal 7, Real Madrid 8, Inter 4, Bayern München 10 and Paris Saint-Germain 5.',
  },
  'lineup-starters-phone': {
    src: '/app/2026-12-27/lineup-starters-phone.webp',
    width: 1320,
    height: 967,
    alt: 'Starting 5 on My Team, with points, goal differential and match result points: Arsenal 7, Real Madrid 8, Inter 4, Bayern München 10 and Paris Saint-Germain 5.',
  },
  'lineup-bench': {
    src: '/app/2026-12-27/lineup-bench.webp',
    width: 928,
    height: 665,
    alt: 'Bench on My Team, with the same columns: Atalanta 4, Villarreal 1, Brighton 4, Lille −1 and VfB Stuttgart 1.',
  },
  'lineup-bench-phone': {
    src: '/app/2026-12-27/lineup-bench-phone.webp',
    width: 1320,
    height: 962,
    alt: 'Bench on My Team, with the same columns: Atalanta 4, Villarreal 1, Brighton 4, Lille −1 and VfB Stuttgart 1.',
  },
  'trade-offer': {
    src: '/app/2026-12-27/trade-offer.webp',
    width: 1320,
    height: 665,
    alt: 'A pending trade offer from Dani Okafor. You give Paris Saint-Germain, you get Liverpool. Buttons: Decline and Accept.',
  },
  'waiver-list': {
    src: '/app/2026-12-27/waiver-list.webp',
    width: 1320,
    height: 1267,
    alt: "Waivers page. Claims are open and are processed Monday, Dec 21 at 9 AM ET. You're #7 of 8 in the waiver order. Hoffenheim, Angers and Celta Vigo are each marked Waivers with a Claim button.",
  },
  record: {
    src: '/app/2026-12-27/record.webp',
    width: 1320,
    height: 1279,
    alt: "A manager's record: 5 weeks won of 17, biggest week 54 points, longest run on top 5 weeks, 180 points left on the bench, then a week-by-week list.",
  },
  'club-in-your-league': {
    src: '/app/2026-12-27/club-in-your-league.webp',
    width: 1320,
    height: 1005,
    alt: 'Arsenal club page. Drafted round 1, pick 2, second overall. 70 points earned: +23 goal differential and 47 match result points.',
  },
  'starter-tags': {
    src: '/app/2026-12-27/starter-tags.webp',
    width: 1896,
    height: 840,
    alt: 'My Matches cards. Arsenal and Bayern München carry a green S tag, with 0 and +6 points; VfB Stuttgart carries a grey B tag, with +1.',
  },
  'starter-tags-phone': {
    src: '/app/2026-12-27/starter-tags-phone.webp',
    width: 962,
    height: 860,
    alt: 'My Matches cards. Arsenal and Bayern München carry a green S tag; VfB Stuttgart carries a grey B tag.',
  },
  'match-cards': {
    src: '/app/2026-12-27/match-cards.webp',
    width: 1896,
    height: 800,
    alt: 'Home tab match cards. Bayern München 3–0 SC Freiburg gives Alex Moreno +6. Dortmund 2–2 Stuttgart gives Dani Okafor +1; the benched side shows 0 in grey.',
  },
  'match-cards-phone': {
    src: '/app/2026-12-27/match-cards-phone.webp',
    width: 1320,
    height: 790,
    alt: 'Home tab match cards. Arsenal 2–1 Everton is live. Bayern München 3–0 SC Freiburg gives Alex Moreno +6; the benched side shows 0 in grey.',
  },
  'club-tables': {
    src: '/app/2026-12-27/club-tables.webp',
    width: 1896,
    height: 1210,
    alt: 'Club Goal Differential and Club Match Results tables. Barcelona leads the first with +34, RB Leipzig the second with 66.',
  },
  'club-tables-phone': {
    src: '/app/2026-12-27/club-tables-phone.webp',
    width: 938,
    height: 1130,
    alt: 'Club Goal Differential table. Barcelona leads with +34, then Real Madrid and Manchester City with +30 each.',
  },
  'club-results': {
    src: '/app/2026-12-27-b/club-results.webp',
    width: 1530,
    height: 545,
    alt: "Arsenal's recent results: Premier League matches and a Champions League match in one list.",
  },
} satisfies Record<string, AppScreen>;

export type ScreenName = keyof typeof screens;
