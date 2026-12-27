import Link from 'next/link';
import DeviceFrame from '@/components/home/PhoneFrame';
import WaitlistForm from '@/components/home/WaitlistForm';
import { ScreenImage } from '@/components/site/ScreenFigure';
import SiteFooter from '@/components/site/SiteFooter';
import SiteNav from '@/components/site/SiteNav';
import { APP_STORE_URL, SUBSTACK_SUBSCRIBE_URL, SUBSTACK_URL } from '@/lib/links';
import { getLatestPosts } from '@/lib/substack';

const COMPETITIONS = [
  { group: 'Leagues', names: ['Premier League', 'La Liga', 'Bundesliga', 'Serie A', 'Ligue 1'] },
  {
    group: 'Domestic cups',
    names: ['FA Cup', 'Carabao Cup', 'Copa del Rey', 'DFB-Pokal', 'Coppa Italia', 'Coupe de France'],
  },
  { group: 'Europe', names: ['Champions League', 'Europa League', 'Conference League'] },
];

// Same values as /support#scoring and the scoring article.
const RESULT_POINTS = [
  ['League match', '+3', '+1'],
  ['European league stage', '+5', '+2'],
  ['European round of 16', '+10', '+2'],
  ['European semi-final', '+20', '+2'],
  ['European or domestic cup final', '+30', '+2'],
];

const COMPARISON = [
  ['You draft', 'Whole clubs', 'Players', 'Players'],
  ['Leagues covered', 'Five', 'One', 'One'],
  ['Cups and European matches', 'Count', 'Don’t count', 'Don’t count'],
];

const wrap = 'max-w-[1400px] mx-auto px-4 md:px-8';
const h2 = 'headline text-[clamp(3.25rem,7.5vw,6.5rem)]';
const inkLink = 'font-semibold underline decoration-2 underline-offset-4 decoration-green hover:text-green';
const paperLink = 'font-semibold underline decoration-2 underline-offset-4 decoration-green hover:text-paper-link';

export default async function Home() {
  const posts = await getLatestPosts();

  return (
    <>
      <SiteNav />
      <main id="content">
        {/* COVER */}
        <section className="on-green bg-green text-ink overflow-hidden">
          <div className={`${wrap} pt-6 md:pt-8`}>
            <h1 className="headline text-[20.5vw] sm:text-[20vw] md:text-[min(10.4vw,9.4rem)] md:whitespace-nowrap">
              <span className="whitespace-nowrap">Draft clubs,</span>{' '}
              <span className="whitespace-nowrap">not players.</span>
            </h1>
            <div className="mt-6 md:mt-8 grid md:grid-cols-12 gap-x-8 gap-y-10">
              <div className="md:col-span-5 lg:col-span-4 md:pb-16">
                <p className="text-lg md:text-xl lg:text-[1.625rem] leading-snug font-medium">
                  Fantasy Fútbol is a season-long league with your friends. Draft 10 clubs from
                  Europe&apos;s top five leagues, start five each week, and score from every match they
                  play: league, cup and Europe.
                </p>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex md:inline-flex items-center justify-center h-14 px-5 lg:px-7 whitespace-nowrap bg-ink text-white text-lg font-semibold hover:bg-white hover:text-ink"
                >
                  Download on the App Store
                </a>
                <p className="mt-4 font-medium">
                  Free on iPhone and iPad. On Android?{' '}
                  <a href="#waitlist" className="underline decoration-2 underline-offset-4 hover:decoration-4">
                    Join the waitlist
                  </a>
                  .
                </p>
              </div>
              <div className="md:col-span-7 lg:col-span-8 relative h-[135vw] sm:h-[110vw] md:h-[56vw] md:max-h-[800px]">
                <DeviceFrame
                  screen="ipad-scores"
                  device="tablet"
                  priority
                  sizes="(min-width: 1400px) 740px, (min-width: 768px) 54vw, 1px"
                  className="hidden md:block absolute top-0 right-[14%] w-[84%]"
                />
                <DeviceFrame
                  screen="iphone-hero"
                  priority
                  sizes="(min-width: 1400px) 330px, (min-width: 768px) 24vw, 1px"
                  className="hidden md:block absolute top-[14%] right-0 w-[37%]"
                />
                <DeviceFrame
                  screen="iphone-scores"
                  priority
                  sizes="(min-width: 768px) 1px, 86vw"
                  className="md:hidden absolute top-0 inset-x-0 mx-auto w-[86vw] sm:w-[70vw]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* STARTING FIVE */}
        <section id="how-it-works" className="on-ink bg-ink scroll-mt-4">
          <div className="max-w-[1400px] mx-auto pt-16 md:pt-28 pb-14 md:pb-24 grid lg:grid-cols-12 gap-x-8 gap-y-10">
            <div className="px-4 md:px-8 lg:pr-0 lg:col-span-5">
              <h2 className={h2}>Own ten clubs, start five</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                A snake draft splits up the 96 clubs: 10 each, and once a club is gone it&apos;s gone. Then
                every week you pick the five that count.
              </p>
              <p className="mt-4 text-lg leading-relaxed">
                Lineups lock Monday at 11:59 PM Pacific. Forget, and last week&apos;s five carry over.
              </p>
              <p className="mt-6">
                <Link href="/knowledge-hub/starting-5-vs-bench" className={inkLink}>
                  How to choose your five
                </Link>
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 md:px-4 lg:pl-0 lg:self-center">
              <ScreenImage name="lineup-starters" sizes="(min-width: 1400px) 400px, 50vw" />
              <ScreenImage name="lineup-bench" sizes="(min-width: 1400px) 400px, 50vw" />
            </div>
          </div>
        </section>

        {/* SCORING */}
        <section className="on-paper bg-paper text-ink">
          <div className={`${wrap} py-16 md:py-28 grid lg:grid-cols-12 gap-x-12 gap-y-12`}>
            <div className="lg:col-span-7">
              <h2 className={h2}>Every goal moves the table</h2>
              <p className="mt-6 text-lg leading-relaxed max-w-2xl">
                Your clubs earn a point for each goal they score and lose one for each they concede. Win or
                draw and there&apos;s more, and cup and European wins are worth more the deeper the round.
              </p>
              <table className="mt-10 w-full text-left tabular-nums">
                <thead>
                  <tr className="border-b-2 border-ink align-bottom">
                    <th scope="col" className="py-3 pr-4 font-semibold">Result</th>
                    <th scope="col" className="py-3 px-3 text-right font-semibold">Win</th>
                    <th scope="col" className="py-3 pl-3 text-right font-semibold">Draw</th>
                  </tr>
                </thead>
                <tbody>
                  {RESULT_POINTS.map(([label, win, draw]) => (
                    <tr key={label} className="border-b border-paper-line">
                      <th scope="row" className="py-3 pr-4 font-normal md:text-lg">{label}</th>
                      <td className="py-1 px-3 text-right headline text-4xl">{win}</td>
                      <td className="py-1 pl-3 text-right headline text-4xl">{draw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-6 max-w-2xl">
                So Bayern beating Freiburg 3–0 in the Bundesliga is +3 for the goals and +3 for the win: six
                points. A defeat earns nothing, and a heavy one costs you.{' '}
                <Link href="/knowledge-hub/how-points-are-scored" className={paperLink}>
                  Every round, every cup
                </Link>
              </p>
            </div>
            <div className="lg:col-span-5 -mx-4 sm:mx-auto lg:mx-0 sm:w-[420px] lg:w-auto">
              <DeviceFrame
                screen="iphone-match"
                sizes="(min-width: 1024px) 420px, (min-width: 640px) 420px, 92vw"
                className="w-[86vw] mx-auto sm:w-full lg:max-w-[420px] lg:ml-auto lg:mr-0"
              />
              <p className="mt-4 text-sm text-paper-muted px-4 sm:px-0 lg:max-w-[420px] lg:ml-auto">
                Each match shows what every goal was worth, and to whom.
              </p>
            </div>
          </div>
        </section>

        {/* COMPETITIONS */}
        <section className="on-green bg-green text-ink">
          <div className={`${wrap} py-14 md:py-20`}>
            <h2 className="headline text-[clamp(2.75rem,5vw,4.5rem)]">14 competitions, one score</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-x-8 gap-y-8">
              {COMPETITIONS.map(({ group, names }) => (
                <div key={group} className="border-t-2 border-ink pt-3">
                  <h3 className="font-semibold">{group}</h3>
                  <p className="mt-2 headline text-3xl md:text-4xl leading-none text-pretty">{names.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TABLE */}
        <section className="on-ink bg-ink overflow-hidden">
          <div className={`${wrap} pt-16 md:pt-28 grid lg:grid-cols-12 gap-x-10 gap-y-10`}>
            <div className="lg:col-span-5 lg:pb-28">
              <h2 className={h2}>One table all season</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                No head-to-head matchups. Everyone&apos;s points go into one table, and whoever is top at the
                end of the season wins the league. Until then, only first place knows ball.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-muted">
                Each manager&apos;s record keeps the rest: weeks won, biggest week, and the points you left on
                the bench.
              </p>
              <p className="mt-6">
                <Link href="/knowledge-hub/understanding-the-tables" className={inkLink}>
                  How the tables work
                </Link>
              </p>
            </div>
            <div className="lg:col-span-7 relative h-[128vw] sm:h-[90vw] lg:h-auto lg:min-h-[640px]">
              <DeviceFrame
                screen="ipad-table"
                device="tablet"
                sizes="(min-width: 1400px) 900px, (min-width: 1024px) 58vw, (min-width: 768px) 94vw, 1px"
                className="hidden md:block absolute top-0 left-0 w-full"
              />
              <DeviceFrame
                screen="iphone-record"
                sizes="86vw"
                className="md:hidden absolute top-0 left-0 right-0 mx-auto w-[86vw] sm:w-[60vw]"
              />
            </div>
          </div>
        </section>

        {/* TRADES AND WAIVERS */}
        <section className="on-paper bg-paper text-ink">
          <div className={`${wrap} py-16 md:py-28 grid md:grid-cols-2 lg:grid-cols-12 gap-x-10 gap-y-12 lg:items-end`}>
            <div className="md:col-span-2 lg:col-span-4 lg:self-start">
              <h2 className={h2}>Trades and waivers</h2>
              <p className="mt-6 text-lg leading-relaxed">
                Offer up to three clubs for up to three of theirs. Put in claims for clubs nobody owns; they
                run every Monday at 9 AM Eastern, and whatever is left is first come, first served.
              </p>
              <p className="mt-4 text-lg leading-relaxed">
                The league&apos;s owner or an admin can veto a trade. Trading closes at the end of March.
              </p>
              <p className="mt-6">
                <Link href="/knowledge-hub/waivers-and-trades" className={paperLink}>
                  Waivers and trades in full
                </Link>
              </p>
            </div>
            <div className="lg:col-span-4">
              <DeviceFrame
                screen="iphone-trades"
                sizes="(min-width: 768px) 400px, 86vw"
                className="mx-auto w-[86vw] max-w-[400px] md:w-full"
              />
            </div>
            <div className="lg:col-span-4">
              <DeviceFrame
                screen="iphone-waivers"
                sizes="(min-width: 768px) 400px, 86vw"
                className="mx-auto w-[86vw] max-w-[400px] md:w-full"
              />
            </div>
          </div>
        </section>

        {/* COMPARISON */}
        <section className="on-paper bg-paper text-ink">
          <div className={`${wrap} pb-16 md:pb-28`}>
            <div className="border-t-2 border-ink pt-8 grid lg:grid-cols-12 gap-x-10 gap-y-6">
              <h2 className="headline text-[clamp(2.5rem,4vw,3.75rem)] lg:col-span-4">
                If you already play something else
              </h2>
              <div className="lg:col-span-8">
                <table className="w-full text-left text-sm sm:text-base md:text-lg">
                  <thead>
                    <tr className="border-b-2 border-ink align-bottom">
                      <td className="py-3" />
                      <th scope="col" className="py-3 px-2 md:px-4 font-semibold">Fantasy Fútbol</th>
                      <th scope="col" className="py-3 px-2 md:px-4 font-semibold">FPL</th>
                      <th scope="col" className="py-3 pl-2 md:pl-4 font-semibold">Fantasy La Liga</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON.map(([label, us, fpl, liga]) => (
                      <tr key={label} className="border-b border-paper-line align-top">
                        <th scope="row" className="py-4 pr-2 font-normal">{label}</th>
                        <td className="py-4 px-2 md:px-4 font-bold">{us}</td>
                        <td className="py-4 px-2 md:px-4 text-paper-muted">{fpl}</td>
                        <td className="py-4 pl-2 md:pl-4 text-paper-muted">{liga}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* THE COMMISSIONER'S REPORT */}
        <section className="on-ink bg-ink">
          <div className={`${wrap} py-16 md:py-24 grid lg:grid-cols-12 gap-x-12 gap-y-10`}>
            <div className="lg:col-span-5">
              <h2 className="headline text-[clamp(3rem,6vw,5.25rem)]">The Commissioner&apos;s Report</h2>
              <p className="mt-5 text-lg text-ink-muted">
                News, strategy and game updates from the First Commissioner. Free on Substack.
              </p>
              <form action={SUBSTACK_SUBSCRIBE_URL} target="_blank" className="mt-7 flex flex-col sm:flex-row">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  aria-label="Email address for the Commissioner's Report"
                  className="sm:flex-1 min-w-0 h-14 px-4 bg-ink text-white border-2 border-white placeholder-ink-muted"
                />
                <button
                  type="submit"
                  className="h-14 px-6 bg-white text-ink border-2 border-white font-semibold hover:bg-green hover:border-green"
                >
                  Subscribe
                </button>
              </form>
            </div>
            <div className="lg:col-span-7">
              {posts.length > 0 ? (
                <ol className="border-t-2 border-white">
                  {posts.map((post) => (
                    <li key={post.link} className="border-b border-ink-line">
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid sm:grid-cols-[8rem_1fr] gap-x-6 gap-y-1 py-5 items-baseline hover:text-green"
                      >
                        <time className="text-sm text-ink-muted">{post.date}</time>
                        <span className="text-xl md:text-2xl font-semibold leading-snug">{post.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="border-t-2 border-white pt-5">
                  <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className={inkLink}>
                    Read the latest on Substack
                  </a>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* GET THE APP */}
        <section id="waitlist" className="on-green bg-green text-ink overflow-hidden">
          <div className={`${wrap} py-16 md:py-24 grid lg:grid-cols-2 gap-x-12 gap-y-12`}>
            <div>
              <h2 className="headline text-[clamp(4rem,10vw,9rem)]">Get your league together</h2>
            </div>
            <div className="lg:self-end space-y-10">
              <div>
                <h3 className="text-xl font-bold">iPhone and iPad</h3>
                <p className="mt-1">Three to nine managers. One of you starts the league and shares the code.</p>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex sm:inline-flex items-center justify-center h-14 px-7 bg-ink text-white text-lg font-semibold hover:bg-white hover:text-ink"
                >
                  Download on the App Store
                </a>
              </div>
              <div className="border-t-2 border-ink pt-6">
                <h3 className="text-xl font-bold">Android</h3>
                <p className="mt-1 mb-4">Not out yet. Leave your email and we&apos;ll tell you when it is.</p>
                <WaitlistForm />
              </div>
            </div>
          </div>
          <div className="md:hidden relative h-[118vw] overflow-hidden">
            <DeviceFrame
              screen="ipad-scores"
              device="tablet"
              sizes="(min-width: 768px) 1px, 170vw"
              className="absolute top-0 left-4 w-[170vw]"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
