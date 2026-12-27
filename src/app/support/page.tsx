import Link from 'next/link';
import type { Metadata } from 'next';
import ContactTable from '@/components/site/ContactTable';
import PageSection from '@/components/site/PageSection';
import PageShell from '@/components/site/PageShell';
import { CONTACT_EMAIL, FEEDBACK_FORM_URL, SOCIAL_LINKS } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Support — Fantasy Fútbol',
  description: 'Contact Fantasy Fútbol, read the FAQ, see how scoring works, report a bug, or delete your account.',
};

const X_URL = SOCIAL_LINKS.find((l) => l.icon === 'x')?.url;
const SUBSTACK_PROFILE_URL = SOCIAL_LINKS.find((l) => l.icon === 'substack')?.url;

const linkClass = 'font-medium underline decoration-2 underline-offset-4 decoration-green hover:text-paper-link';

const COMPETITIONS = [
  { group: 'Leagues', names: 'Premier League, La Liga, Bundesliga, Serie A, Ligue 1' },
  { group: 'Domestic cups', names: 'FA Cup, Carabao Cup, Copa del Rey, DFB-Pokal, Coppa Italia, Coupe de France' },
  { group: 'European', names: 'Champions League, Europa League, Conference League' },
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How do I join a league?',
    a: "Ask whoever invited you for the League ID. Enter it when the app asks right after you sign up. If you're already in a league, tap your league name at the top of the screen, choose Join a League, and enter the ID.",
  },
  {
    q: 'How does scoring work?',
    a: (
      <>
        Each week, your Starting 5 earn points from every match they play. Goal differential is +1 for every
        goal scored and −1 for every goal conceded. On top of that, a league win is +3 and a draw +1. Cup and
        European matches are worth more the deeper the round: a European league-stage win is +5, rising to +30
        for winning a final. Losses earn no result points. See{' '}
        <a href="#scoring" className={linkClass}>
          Scoring at a glance
        </a>{' '}
        below.
      </>
    ),
  },
  {
    q: 'Which competitions count?',
    a: 'All 14 below. Every match your starting clubs play in any of them counts.',
  },
  {
    q: 'How does the draft work?',
    a: "Your League Admin schedules the draft. It's a snake draft, so the order reverses every round, and every manager drafts 10 clubs. When it's your turn, tap Draft next to the club you want. You have 2 minutes per pick.",
  },
  {
    q: 'What if I miss my pick?',
    a: "If you don't pick within 2 minutes, the app auto-drafts the highest-ranked club still available.",
  },
  {
    q: "I didn't receive my verification email",
    a: `We email you a code when you sign up or reset your password. Check your spam or junk folder first. Codes expire after 20 minutes, so if it's been longer, try again for a new one. Still nothing? Email us at ${CONTACT_EMAIL}.`,
  },
  {
    q: 'Can I change my Starting 5?',
    a: "Yes, for next week. Go to My Team, switch to next week, tap Move on a club, then Here where you want it to go. Lineups lock Monday at 11:59 PM Pacific. If you don't make changes, your Starting 5 carries over.",
  },
  {
    q: 'Can I trade or pick up clubs?',
    a: "Yes, once the draft is done. Open Waivers & Trades from the My Team screen to propose trades or pick up clubs nobody owns. Free agents are first come, first served. A club that was just dropped goes on waivers, and claims are decided in a weekly waiver run before the lineup lock. New clubs join your roster from the next week.",
  },
  {
    q: 'How do I manage notifications?',
    a: 'On the Home tab, tap the profile icon next to your league name, then Notifications & Live Activities. You can turn Draft, Reminders, My Results, Trades & Waivers, Recaps, My Club\'s Lineup, and (on iPhone) Live Activities on or off.',
  },
  {
    q: 'Is there a widget or Live Activity?',
    a: 'Yes, in app version 1.0.8 and later. The "This week" home-screen widget (iPhone and Android) shows your points this week, your league rank, and when lineups lock. On iPhone, Live Activities put two things on your Lock Screen: the live draft, and match-day cards for the clubs you follow under My Teams in your profile.',
  },
  {
    q: 'Is Fantasy Fútbol on Android?',
    a: 'Fantasy Fútbol is on the App Store for iPhone and iPad. Android is coming soon. Join the waitlist on our homepage to hear when it launches.',
  },
];

// Match result points by round (CompetitionStagePoint in the app's backend).
const EUROPE_ROWS = [
  ['Qualifying rounds', '+3', '+1'],
  ['League stage', '+5', '+2'],
  ['Knockout play-off', '+7', '+2'],
  ['Round of 16', '+10', '+2'],
  ['Quarter-final', '+15', '+2'],
  ['Semi-final', '+20', '+2'],
  ['Final', '+30', '+2'],
];

const CUP_ROWS = [
  ['FA Cup', '+5', '+7', '+10', '+15', '+20', '+30'],
  ['DFB-Pokal', '+5', '+7', '+10', '+15', '+20', '+30'],
  ['Coupe de France', '+5', '+7', '+10', '+15', '+20', '+30'],
  ['Carabao Cup', '+3', '+5', '+7', '+15', '+15', '+30'],
  ['Copa del Rey', '+3', '+5', '+7', '+15', '+15', '+30'],
  ['Coppa Italia', '+3', '+5', '+7', '+15', '+15', '+30'],
];

const th = 'text-left py-2.5 pr-2.5 sm:pr-4 font-bold whitespace-nowrap';
const td = 'py-2.5 pr-2.5 sm:pr-4 whitespace-nowrap';
const subheading = 'text-xl font-bold mb-3';
const table = 'w-full border-collapse tabular-nums text-sm sm:text-base';

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-[square] pl-5 space-y-2 marker:text-green">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function SupportPage() {
  return (
    <PageShell>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <header className="pt-10 md:pt-14 pb-10 md:pb-14">
          <h1 className="headline headline-accented text-[clamp(3.25rem,9vw,7.5rem)]">Fantasy Fútbol Support</h1>
          <p className="mt-5 text-xl max-w-3xl">
            Welcome to Fantasy Fútbol support. We&apos;re here to help you get the most out of the game.
          </p>
          <p className="mt-4 max-w-3xl">
            Fantasy Fútbol is free to play, with no entry fees and no prizes. Just bragging rights.
          </p>
        </header>

        <PageSection title="Contact Us">
          <ContactTable
            rows={[
              {
                label: 'Email',
                href: `mailto:${CONTACT_EMAIL}`,
                value: CONTACT_EMAIL,
                note: 'We typically reply within 24–48 hours',
              },
              { label: 'X', href: X_URL, value: '@fantfutbol', note: 'Follow for updates' },
              {
                label: 'Substack',
                href: SUBSTACK_PROFILE_URL,
                value: "The Commissioner's Report",
                note: 'News and game updates',
              },
            ]}
          />
        </PageSection>

        <PageSection title="Frequently Asked Questions">
          <div className="border-t border-paper-line">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="py-5 border-b border-paper-line max-w-3xl">
                <h3 className="font-bold text-lg mb-1.5">{q}</h3>
                <div className="leading-relaxed">{a}</div>
                {q === 'Which competitions count?' && (
                  <dl className="mt-4 space-y-2">
                    {COMPETITIONS.map(({ group, names }) => (
                      <div key={group}>
                        <dt className="font-bold">{group}</dt>
                        <dd>{names}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            ))}
          </div>
        </PageSection>

        <PageSection id="scoring" title="Scoring at a Glance">
          <div className="space-y-10">
            <div>
              <p className="leading-relaxed mb-2 max-w-3xl">
                Only your Starting 5 score. For every match they play, you get:
              </p>
              <p className="text-xl font-bold">Goal differential + match result points</p>
              <p className="text-paper-muted mt-2">
                Goal differential is +1 per goal scored and −1 per goal conceded, in every competition. Losses earn
                0 result points, so a bad loss can cost you points overall.
              </p>
            </div>

            <div>
              <h3 className={subheading}>Leagues</h3>
              <p>Win +3 · Draw +1 · Loss 0</p>
            </div>

            <div>
              <h3 className={subheading}>
                Champions League, Europa League &amp; Conference League
              </h3>
              <div className="overflow-x-auto">
                <table className={table}>
                  <thead className="border-b-2 border-ink">
                    <tr>
                      <th className={th}>Round</th>
                      <th className={th}>Win</th>
                      <th className={th}>Draw</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EUROPE_ROWS.map(([round, win, draw]) => (
                      <tr key={round} className="border-b border-paper-line">
                        <td className={td}>{round}</td>
                        <td className={td}>{win}</td>
                        <td className={td}>{draw}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className={subheading}>Domestic cups (points for a win)</h3>
              <div className="overflow-x-auto">
                <table className={table}>
                  <thead className="border-b-2 border-ink">
                    <tr>
                      <th className={th}>Cup</th>
                      <th className={th}>R64</th>
                      <th className={th}>R32</th>
                      <th className={th}>R16</th>
                      <th className={th}>QF</th>
                      <th className={th}>SF</th>
                      <th className={th}>Final</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CUP_ROWS.map(([cup, ...points]) => (
                      <tr key={cup} className="border-b border-paper-line">
                        <td className={`${td} font-semibold`}>{cup}</td>
                        {points.map((p, i) => (
                          <td key={i} className={td}>{p}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-paper-muted mt-3">
                Earlier rounds are +3 for a win. A draw is +2, except in rounds where a win is worth +3, where a draw
                is +1. Rounds are matched by stage, so the FA Cup&apos;s third, fourth and fifth rounds count as R64,
                R32 and R16, and the Carabao Cup&apos;s third and fourth rounds as R32 and R16.
              </p>
            </div>

            <div>
              <h3 className={subheading}>Penalty shootouts</h3>
              <p className="leading-relaxed">
                When a knockout tie is decided on penalties, the winner gets the round&apos;s win points and the loser
                gets its draw points. Goal differential uses the score before the shootout; penalties add no goals.
              </p>
            </div>
          </div>
        </PageSection>

        <PageSection title="Report a Bug">
          <div className="max-w-3xl leading-relaxed">
            <p className="mb-4">
              The fastest way: <strong>shake your phone</strong> on any screen in the app.
              That opens a short form that sends us your note, a screenshot, and your app version and device details.
            </p>
            <p className="mb-4">
              Or email us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              with:
            </p>
            <Bullets
              items={[
                'Your device (e.g., iPhone 15)',
                'Your iOS or Android version (e.g., iOS 26.1)',
                'What you were trying to do',
                'What happened instead',
                'Screenshots if possible',
              ]}
            />
            <p className="mt-4">We&apos;ll investigate and get back to you.</p>
          </div>
        </PageSection>

        <PageSection title="Troubleshooting">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-1.5">Match data</h3>
              <p className="leading-relaxed">
                All match data is licensed from a paid provider,{' '}
                <a href="https://www.api-football.com/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  API-Football
                </a>
                .
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1.5">Scoring disputes</h3>
              <p className="leading-relaxed">
                Think a score is wrong? Email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>{' '}
                with the match, your league, and what you expected, and we&apos;ll look into it.
              </p>
            </div>
          </div>
        </PageSection>

        <PageSection title="Feedback">
          <div className="max-w-3xl leading-relaxed">
            <p className="mb-4">
              Have ideas to make Fantasy Fútbol better? We&apos;re actively developing and want to hear from you.
            </p>
            <Bullets
              items={[
                <>
                  <strong>In the app:</strong> shake your phone and choose Feature
                </>,
                <>
                  <strong>Feedback form:</strong>{' '}
                  <a href={FEEDBACK_FORM_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Share your feedback
                  </a>
                </>,
                <>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                    {CONTACT_EMAIL}
                  </a>
                </>,
                <>
                  <strong>X:</strong>{' '}
                  <a href={X_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    @fantfutbol
                  </a>
                </>,
              ]}
            />
            <p className="mt-4">Your input shapes the game. Thanks for playing.</p>
          </div>
        </PageSection>

        <PageSection title="Knowledge Hub">
          <Link
            href="/knowledge-hub"
            className="group block"
          >
            <div className="text-xl font-semibold underline decoration-2 underline-offset-4 decoration-green group-hover:text-paper-link mb-2">
              Browse the guides →
            </div>
            <div className="text-paper-muted">
              Step-by-step guides to leagues, the draft, lineups, and reading the app.
            </div>
          </Link>
        </PageSection>

        <PageSection id="delete-account" title="Delete Your Account">
          <div className="max-w-3xl leading-relaxed">
            <p className="mb-4">
              On the Home tab, tap the profile icon next to your league name. Under Account, tap{' '}
              <strong>Delete Account</strong> and confirm.
            </p>
            <p className="mb-4">
              This can&apos;t be undone. Your email address and display name are removed, your password stops working,
              and your sign-in codes are deleted. You leave all your leagues right away, and your clubs return to free
              agency from the next week. A league you run passes to its longest-standing admin or, if it has none, its
              longest-standing member. If one of your leagues is in the middle of its draft, the draft finishes first,
              with your remaining picks made automatically straight away. All notifications and Live Activities stop
              immediately, so there&apos;s no need to turn them off in your phone&apos;s settings. Your notification
              settings and in-app usage history are deleted. Bug reports you sent are kept with your name, email
              address, and account link removed, and their screenshots are deleted. Your past picks, trades, and points
              stay in your leagues&apos; history as &quot;DELETED USER&quot;.
            </p>
            <p className="text-paper-muted">
              More detail is in our <Link href="/privacy" className={linkClass}>Privacy Policy</Link>. Can&apos;t get
              into the app? Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              from the address on your account.
            </p>
          </div>
        </PageSection>
      </div>
    </PageShell>
  );
}
