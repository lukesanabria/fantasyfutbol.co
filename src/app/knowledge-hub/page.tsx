import Link from 'next/link';
import type { Metadata } from 'next';
import { categories, getArticlesByCategory } from '@/lib/articles';
import { SOCIAL_LINKS } from '@/lib/links';
import { SOCIAL_IMAGE } from '@/lib/social';
import ContactTable from '@/components/site/ContactTable';
import PageSection from '@/components/site/PageSection';
import PageShell from '@/components/site/PageShell';
import QuestionList from '@/components/site/QuestionList';
import ScreenFigure from '@/components/site/ScreenFigure';

export const metadata: Metadata = {
  title: 'Support — Fantasy Fútbol',
  description: 'Get help with Fantasy Fútbol. Contact us, browse FAQs, and find guides in the Knowledge Hub.',
  openGraph: {
    title: 'Support — Fantasy Fútbol',
    description: 'Get help with Fantasy Fútbol. Contact us, browse FAQs, and find guides in the Knowledge Hub.',
    url: '/knowledge-hub',
    images: [SOCIAL_IMAGE],
  },
};

const SUBSTACK_PROFILE_URL = SOCIAL_LINKS.find((l) => l.icon === 'substack')?.url;
const X_URL = SOCIAL_LINKS.find((l) => l.icon === 'x')?.url;

const linkClass = 'font-medium underline decoration-2 underline-offset-4 decoration-green hover:text-paper-link';

const categoryDescriptions: Record<string, string> = {
  'Getting Started': 'New to the game? Start here.',
  'Gameplay': 'Scoring, lineups, moves and tables.',
  'App Guide': 'Finding your way around the app.',
};

const FAQS = [
  {
    q: 'How do I join a league?',
    a: "Get a League ID from whoever invited you, then tap \"Join a League\" and enter the code. You'll be added instantly.",
  },
  {
    q: 'How does scoring work?',
    a: 'You earn points from your Starting 5\'s match results: +1 per goal scored, -1 per goal conceded, plus bonus points for wins and draws (+3 for a league win; cup and European wins are worth more the deeper the round, from +3 up to +30 for a final).',
  },
  {
    q: 'How do I draft teams?',
    a: "Your League Admin will schedule the draft. When it's your turn, tap the green \"Draft\" button next to the team you want. You'll draft 10 teams total in a snake draft format.",
  },
  {
    q: "I didn't receive my verification email",
    a: "Check your spam/junk folder first. If it's not there, wait a few minutes and try again. Still nothing? Email us at hello@fantasyfutbol.co and we'll help.",
  },
  {
    q: 'Can I change my Starting 5?',
    a: 'Yes, but only for next week. Go to My Team, move to next week, and use the Move/Here buttons to swap teams. Changes lock Monday at 11:59 PM Pacific, shown in your local time in the app.',
  },
  {
    q: 'What if I miss the draft?',
    a: "If you don't pick within your allotted time, the system auto-drafts the highest-ranked available team based on last season's league standings.",
  },
  {
    q: 'Can I add, drop or trade clubs?',
    a: 'Yes. Open Waivers & Trades from the top right of My Team. Claims run every Monday at 9 AM Eastern, and moves count from the following week.',
  },
  {
    q: 'Is there a widget?',
    a: "Yes. Add the Fantasy Fútbol \"This week\" widget from your phone's home screen. On iPhone, Live Activities show the live draft on the Lock Screen, plus match-day cards for the clubs you follow under My Teams in your profile.",
  },
  {
    q: 'The app says I need to update.',
    a: 'Update from the App Store to keep playing. Older versions stop working once a new version is required.',
  },
];

export default function KnowledgeHubPage() {
  return (
    <PageShell>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <header className="pt-10 md:pt-14 pb-10 md:pb-14 grid lg:grid-cols-12 gap-x-12 gap-y-8 items-end">
          <div className="lg:col-span-7">
            <h1 className="headline text-[clamp(4.5rem,12vw,10.5rem)]">Knowledge Hub</h1>
            <p className="mt-6 text-xl max-w-xl">
              Twelve short guides to Fantasy Fútbol, from your first league to the last waiver run. If you need
              a person,{' '}
              <a href="#contact" className={linkClass}>
                here&apos;s how to reach us
              </a>
              .
            </p>
          </div>
          <ScreenFigure
            name="match-header"
            sizes="(min-width: 1024px) 540px, 100vw"
            className="lg:col-span-5 -mx-4 md:mx-0"
            caption="One match, two managers. Arsenal count for you; Kofi left Everton on the bench."
            captionClassName="text-paper-muted px-4 md:px-0"
          />
        </header>

        {categories.map((category) => (
          <section key={category} className="border-t-2 border-ink pt-6 pb-12 md:pb-16 grid lg:grid-cols-12 gap-x-12 gap-y-5">
            <div className="lg:col-span-4">
              <h2 className="headline text-[2.75rem] md:text-6xl lg:text-[3.25rem]">{category}</h2>
              <p className="mt-2 text-paper-muted">{categoryDescriptions[category]}</p>
            </div>
            <ul className="lg:col-span-8 border-t border-paper-line lg:border-t-0 lg:-mt-5">
              {getArticlesByCategory(category).map((article) => (
                <li key={article.slug} className="border-b border-paper-line">
                  <Link
                    href={`/knowledge-hub/${article.slug}`}
                    className="group grid md:grid-cols-[2fr_3fr] gap-x-10 gap-y-1.5 py-5 items-baseline"
                  >
                    <span className="text-xl md:text-2xl font-bold leading-tight underline decoration-transparent decoration-[3px] underline-offset-4 group-hover:decoration-green">
                      {article.title}
                    </span>
                    <span className="leading-relaxed text-paper-muted group-hover:text-ink">{article.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <PageSection title="Quick answers">
          <QuestionList items={FAQS} />
          <p className="mt-6">
            More in{' '}
            <Link href="/support" className={linkClass}>
              Support
            </Link>
            , including the full scoring tables and how to delete your account.
          </p>
        </PageSection>

        <PageSection id="contact" title="Contact">
          <ContactTable
            rows={[
              {
                label: 'Email',
                href: 'mailto:hello@fantasyfutbol.co',
                value: 'hello@fantasyfutbol.co',
                note: 'Response within 24–48 hours',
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

        <PageSection title="Bugs and ideas">
          <div className="max-w-3xl leading-relaxed">
            <p>
              Shake your phone on any screen in the app to report a bug or send feedback, with a screenshot
              attached. Or email{' '}
              <a href="mailto:hello@fantasyfutbol.co" className={linkClass}>
                hello@fantasyfutbol.co
              </a>
              . For a bug, tell us:
            </p>
            <ul className="mt-4 list-[square] pl-5 space-y-2 marker:text-green">
              <li>Your device (e.g., iPhone 14, iPad Pro)</li>
              <li>Your iOS or Android version</li>
              <li>What you were trying to do</li>
              <li>What happened instead</li>
              <li>Screenshots if possible</li>
            </ul>
            <p className="mt-4">We&apos;ll investigate and get back to you.</p>
          </div>
        </PageSection>
      </div>
    </PageShell>
  );
}
