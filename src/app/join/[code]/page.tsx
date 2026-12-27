import Link from 'next/link';
import type { Metadata } from 'next';
import DeviceFrame from '@/components/home/PhoneFrame';
import CopyCodeButton from '@/components/join/CopyCodeButton';
import SiteFooter from '@/components/site/SiteFooter';
import SiteNav from '@/components/site/SiteNav';
import { APP_SCHEME, LEAGUE_CODE_PATTERN } from '@/lib/app-links';
import { APP_STORE_URL } from '@/lib/links';
import { SOCIAL_IMAGE } from '@/lib/social';

// Fallback for https://fantasyfutbol.co/join/<CODE> invite links. With the
// app installed (1.0.8+), iOS and Android open the app directly and this page
// is never shown. Without it, the visitor sees the code and the store links:
// a fresh install can't carry the link through the store, so they type it.

interface PageProps {
  params: Promise<{ code: string }>;
}

function normalizeCode(raw: string): string {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    // Malformed escape sequence; validate the raw value instead.
  }
  return decoded.trim().toUpperCase();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const code = normalizeCode((await params).code);
  const valid = LEAGUE_CODE_PATTERN.test(code);
  const title = "You're invited to a Fantasy Fútbol league";
  const description = valid
    ? `Join league ${code} in the Fantasy Fútbol app. Draft real European clubs and play with friends.`
    : 'Join a league in the Fantasy Fútbol app. Draft real European clubs and play with friends.';

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images: [SOCIAL_IMAGE] },
  };
}

export default async function JoinPage({ params }: PageProps) {
  const code = normalizeCode((await params).code);
  const valid = LEAGUE_CODE_PATTERN.test(code);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />

      <main id="content" className="flex-1 flex flex-col">
        <section className="on-green bg-green text-ink overflow-hidden flex-1">
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-8 md:pt-14 grid md:grid-cols-12 gap-x-10 gap-y-12">
            {valid ? (
              <div className="md:col-span-7 md:pb-16">
                <h1 className="headline headline-accented text-[clamp(3rem,7vw,6.25rem)]">
                  You&apos;re invited to a Fantasy Fútbol league.
                </h1>

                <div className="mt-8 border-y-2 border-ink py-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                  <div>
                    <p className="font-semibold">League code</p>
                    <p className="headline text-[clamp(5rem,13vw,10rem)] whitespace-nowrap">{code}</p>
                  </div>
                  <CopyCodeButton code={code} />
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`${APP_SCHEME}://join/${code}`}
                    className="flex items-center justify-center h-14 px-7 bg-ink text-white border-2 border-ink text-lg font-semibold hover:bg-white hover:text-ink"
                  >
                    Open in the app
                  </a>
                  <a
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center h-14 px-7 border-2 border-ink text-lg font-semibold hover:bg-white"
                  >
                    Get the app on the App Store
                  </a>
                </div>

                <div className="mt-8 space-y-3 max-w-xl font-medium leading-relaxed">
                  <p>
                    <strong className="font-bold">Have the app?</strong> Open Fantasy Fútbol, tap{' '}
                    <strong className="font-bold">Join a League</strong>, and enter{' '}
                    <strong className="font-bold whitespace-nowrap">{code}</strong>.
                  </p>
                  <p>
                    <strong className="font-bold">New here?</strong> Download the app, create your account,
                    then enter the code above to join.
                  </p>
                  <p>
                    <strong className="font-bold">On Android?</strong> Fantasy Fútbol is coming to Google
                    Play.{' '}
                    <Link href="/#waitlist" className="underline decoration-2 underline-offset-4 hover:decoration-4">
                      Get notified at launch
                    </Link>
                  </p>
                </div>
              </div>
            ) : (
              <div className="md:col-span-7 md:pb-16">
                <h1 className="headline text-[clamp(3rem,7vw,6.25rem)]">
                  This invite link doesn&apos;t look right.
                </h1>
                <p className="mt-6 text-lg font-medium leading-relaxed max-w-xl">
                  Ask whoever invited you for their league code. It&apos;s 3 letters and 3 numbers, like
                  ABC-123. Then open the app, tap Join a League, and enter it.
                </p>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex sm:inline-flex items-center justify-center h-14 px-7 bg-ink text-white text-lg font-semibold hover:bg-white hover:text-ink"
                >
                  Get the app on the App Store
                </a>
              </div>
            )}

            <div className="md:col-span-5 relative h-[110vw] sm:h-[70vw] md:h-auto">
              <DeviceFrame
                screen="iphone-scores"
                sizes="(min-width: 768px) 420px, 86vw"
                className="absolute top-0 inset-x-0 mx-auto w-[86vw] sm:w-[50vw] md:w-full md:max-w-[420px]"
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
