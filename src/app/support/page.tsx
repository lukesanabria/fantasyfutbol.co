import Link from 'next/link';
import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';
import { CONTACT_EMAIL, FEEDBACK_FORM_URL, SOCIAL_LINKS } from '@/lib/links';

export const metadata: Metadata = {
  title: 'Support — Fantasy Fútbol',
  description: 'Contact Fantasy Fútbol, read the FAQ, see how scoring works, report a bug, or delete your account.',
};

const X_URL = SOCIAL_LINKS.find((l) => l.icon === 'x')?.url;
const SUBSTACK_PROFILE_URL = SOCIAL_LINKS.find((l) => l.icon === 'substack')?.url;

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
        <a href="#scoring" className="text-[#00FF87] hover:underline">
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
    a: 'On the Home tab, tap the profile icon next to your league name, then Notifications. You can turn Draft, Reminders, My Results, Trades & Waivers, Recaps, and (on iPhone) Live Activities on or off.',
  },
  {
    q: 'Is there a widget or Live Activity?',
    a: 'Yes, in app version 1.0.8 and later. The "This week" home-screen widget (iPhone and Android) shows your points this week, your league rank, and when lineups lock. On iPhone, Live Activities show live match-day scores and the live draft on your Lock Screen.',
  },
  {
    q: 'Is Fantasy Fútbol on Android?',
    a: 'Fantasy Fútbol is on the App Store for iPhone. Android is coming soon. Join the waitlist on our homepage to hear when it launches.',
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

const sectionHeading = 'text-2xl font-bold mb-6 pl-4 border-l-4 border-[#00FF87]';
const th = 'text-left py-3 px-3 text-[#828282] font-semibold text-xs uppercase tracking-wide whitespace-nowrap';
const td = 'py-3 px-3 text-[#ABABAB] whitespace-nowrap';

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-2 text-[#828282]">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="text-[#00FF87] mt-0.5">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const linkClass = 'text-[#00FF87] hover:underline';

export default function SupportPage() {
  return (
    <PageShell>
      <main className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Fantasy Fútbol Support</h1>
          <p className="text-[#828282] text-xl mb-6">
            Welcome to Fantasy Fútbol support. We&apos;re here to help you get the most out of the game.
          </p>
          <p className="bg-[#2A2A2A] rounded-2xl p-5 text-[#ABABAB]">
            Fantasy Fútbol is free to play, with no entry fees and no prizes. Just bragging rights.
          </p>
        </div>

        {/* Contact Us */}
        <section className="mb-16">
          <h2 className={sectionHeading}>Contact Us</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="bg-[#2A2A2A] rounded-2xl p-6 hover:bg-[#333333] transition-colors group"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[#00FF87] mb-3" aria-hidden="true">
                <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
              </svg>
              <div className="font-semibold mb-1">Email</div>
              <div className="text-[#828282] text-sm group-hover:text-[#00FF87] transition-colors break-all">
                {CONTACT_EMAIL}
              </div>
              <div className="text-[#828282] text-xs mt-2">We typically reply within 24–48 hours</div>
            </a>
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2A2A2A] rounded-2xl p-6 hover:bg-[#333333] transition-colors group"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#00FF87] mb-4" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <div className="font-semibold mb-1">X</div>
              <div className="text-[#828282] text-sm group-hover:text-[#00FF87] transition-colors">@fantfutbol</div>
              <div className="text-[#828282] text-xs mt-2">Follow for updates</div>
            </a>
            <a
              href={SUBSTACK_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2A2A2A] rounded-2xl p-6 hover:bg-[#333333] transition-colors group"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#00FF87] mb-4" aria-hidden="true">
                <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
              </svg>
              <div className="font-semibold mb-1">Substack</div>
              <div className="text-[#828282] text-sm group-hover:text-[#00FF87] transition-colors">
                The Commissioner&apos;s Report
              </div>
              <div className="text-[#828282] text-xs mt-2">News and game updates</div>
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className={sectionHeading}>Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="bg-[#2A2A2A] rounded-2xl p-6">
                <h3 className="font-semibold text-white mb-2">{q}</h3>
                <div className="text-[#828282] leading-relaxed">{a}</div>
                {q === 'Which competitions count?' && (
                  <dl className="mt-4 space-y-2">
                    {COMPETITIONS.map(({ group, names }) => (
                      <div key={group}>
                        <dt className="text-white text-sm font-semibold">{group}</dt>
                        <dd className="text-[#ABABAB] text-sm">{names}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Scoring */}
        <section id="scoring" className="mb-16 scroll-mt-24">
          <h2 className={sectionHeading}>Scoring at a Glance</h2>
          <div className="bg-[#2A2A2A] rounded-2xl p-6 space-y-8">
            <div>
              <p className="text-[#ABABAB] leading-relaxed mb-2">
                Only your Starting 5 score. For every match they play, you get:
              </p>
              <p className="text-white font-semibold">Goal differential + match result points</p>
              <p className="text-[#828282] text-sm mt-2">
                Goal differential is +1 per goal scored and −1 per goal conceded, in every competition. Losses earn
                0 result points, so a bad loss can cost you points overall.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Leagues</h3>
              <p className="text-[#ABABAB]">Win +3 · Draw +1 · Loss 0</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-3">
                Champions League, Europa League &amp; Conference League
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead className="border-b border-[#3A3A3A]">
                    <tr>
                      <th className={th}>Round</th>
                      <th className={th}>Win</th>
                      <th className={th}>Draw</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EUROPE_ROWS.map(([round, win, draw]) => (
                      <tr key={round} className="border-b border-[#3A3A3A] last:border-0">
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
              <h3 className="text-lg font-semibold text-white mb-3">Domestic cups (points for a win)</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead className="border-b border-[#3A3A3A]">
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
                      <tr key={cup} className="border-b border-[#3A3A3A] last:border-0">
                        <td className={`${td} text-white`}>{cup}</td>
                        {points.map((p, i) => (
                          <td key={i} className={td}>{p}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#828282] text-sm mt-3">
                Earlier rounds are +3 for a win. A draw is +2, except in rounds where a win is worth +3, where a draw
                is +1. Rounds are matched by stage, so the FA Cup&apos;s third, fourth and fifth rounds count as R64,
                R32 and R16, and the Carabao Cup&apos;s third and fourth rounds as R32 and R16.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Penalty shootouts</h3>
              <p className="text-[#ABABAB] leading-relaxed">
                When a knockout tie is decided on penalties, the winner gets the round&apos;s win points and the loser
                gets its draw points. Goal differential uses the score before the shootout; penalties add no goals.
              </p>
            </div>
          </div>
        </section>

        {/* Report a Bug */}
        <section className="mb-16">
          <h2 className={sectionHeading}>Report a Bug</h2>
          <div className="bg-[#2A2A2A] rounded-2xl p-6">
            <p className="text-[#ABABAB] mb-4">
              The fastest way: <strong className="text-white">shake your phone</strong> on any screen in the app.
              That opens a short form that sends us your note, a screenshot, and your app version and device details.
            </p>
            <p className="text-[#ABABAB] mb-4">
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
            <p className="text-[#828282] mt-4">We&apos;ll investigate and get back to you.</p>
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="mb-16">
          <h2 className={sectionHeading}>Troubleshooting</h2>
          <div className="space-y-4">
            <div className="bg-[#2A2A2A] rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-2">Match data</h3>
              <p className="text-[#828282] leading-relaxed">
                All match data is licensed from a paid provider,{' '}
                <a href="https://www.api-football.com/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                  API-Football
                </a>
                .
              </p>
            </div>
            <div className="bg-[#2A2A2A] rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-2">Scoring disputes</h3>
              <p className="text-[#828282] leading-relaxed">
                Think a score is wrong? Email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>{' '}
                with the match, your league, and what you expected, and we&apos;ll look into it.
              </p>
            </div>
          </div>
        </section>

        {/* Feedback */}
        <section className="mb-16">
          <h2 className={sectionHeading}>Feedback</h2>
          <div className="bg-[#2A2A2A] rounded-2xl p-6">
            <p className="text-[#ABABAB] mb-4">
              Have ideas to make Fantasy Fútbol better? We&apos;re actively developing and want to hear from you.
            </p>
            <Bullets
              items={[
                <>
                  <strong className="text-white">In the app:</strong> shake your phone and choose Feature
                </>,
                <>
                  <strong className="text-white">Feedback form:</strong>{' '}
                  <a href={FEEDBACK_FORM_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Share your feedback
                  </a>
                </>,
                <>
                  <strong className="text-white">Email:</strong>{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                    {CONTACT_EMAIL}
                  </a>
                </>,
                <>
                  <strong className="text-white">X:</strong>{' '}
                  <a href={X_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    @fantfutbol
                  </a>
                </>,
              ]}
            />
            <p className="text-[#828282] mt-4">Your input shapes the game. Thanks for playing.</p>
          </div>
        </section>

        {/* Knowledge Hub */}
        <section className="mb-16">
          <h2 className={sectionHeading}>Knowledge Hub</h2>
          <Link
            href="/knowledge-hub"
            className="block bg-[#2A2A2A] rounded-2xl p-6 hover:bg-[#333333] transition-colors group border border-transparent hover:border-[#00FF87]/20"
          >
            <div className="font-semibold text-white group-hover:text-[#00FF87] transition-colors mb-1">
              Browse the guides →
            </div>
            <div className="text-[#828282] text-sm">
              Step-by-step guides to leagues, the draft, lineups, and reading the app.
            </div>
          </Link>
        </section>

        {/* Delete your account */}
        <section id="delete-account" className="scroll-mt-24">
          <h2 className="text-2xl font-bold mb-6 pl-4 border-l-4 border-[#FF4D4D]">Delete Your Account</h2>
          <div className="rounded-2xl p-6 border border-[#FF4D4D]/40 bg-[#FF4D4D]/5">
            <p className="text-[#ABABAB] mb-4">
              On the Home tab, tap the profile icon next to your league name. Under Account, tap{' '}
              <strong className="text-white">Delete Account</strong> and confirm.
            </p>
            <p className="text-[#ABABAB] mb-4">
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
            <p className="text-[#828282] text-sm">
              More detail is in our <Link href="/privacy" className={linkClass}>Privacy Policy</Link>. Can&apos;t get
              into the app? Email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>{' '}
              from the address on your account.
            </p>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
