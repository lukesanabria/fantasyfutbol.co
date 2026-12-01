import Link from 'next/link';
import type { Metadata } from 'next';
import CopyCodeButton from '@/components/join/CopyCodeButton';
import { APP_SCHEME, LEAGUE_CODE_PATTERN } from '@/lib/app-links';
import { APP_STORE_URL, WEB_APP_URL } from '@/lib/links';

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
    openGraph: { title, description },
  };
}

export default async function JoinPage({ params }: PageProps) {
  const code = normalizeCode((await params).code);
  const valid = LEAGUE_CODE_PATTERN.test(code);

  return (
    <div className="bg-[#1E1E1E] text-white min-h-screen flex flex-col">
      <nav className="border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl md:text-2xl font-bold hover:text-[#00FF87] transition-colors">
            Fantasy Fútbol
          </Link>
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              href="/knowledge-hub"
              className="text-[#828282] hover:text-white transition-colors text-sm font-medium"
            >
              Learn the Game
            </Link>
            <a
              href={WEB_APP_URL}
              title="Fantasy Fútbol Desk: your leagues on desktop"
              className="hidden sm:inline-block border border-[#00FF87] text-[#00FF87] px-4 md:px-6 py-[7px] rounded-full font-semibold hover:bg-[#00FF87]/10 transition-colors text-sm md:text-base"
            >
              Log in
            </a>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-xl mx-auto px-4 md:px-6 py-12 md:py-20 text-center">
        {valid ? (
          <>
            <p className="text-[#00FF87] text-sm font-bold tracking-widest uppercase mb-4">
              League invite
            </p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
              You&apos;re invited to a Fantasy Fútbol league.
            </h1>

            <div className="bg-[#2A2A2A] border border-white/5 rounded-2xl px-6 py-8 mb-8">
              <div className="text-[#828282] text-sm mb-2">League code</div>
              <div className="font-mono text-5xl md:text-6xl font-bold tracking-wider mb-4 break-all">
                {code}
              </div>
              <CopyCodeButton code={code} />
            </div>

            <div className="flex flex-col items-center gap-4 mb-12">
              <a
                href={`${APP_SCHEME}://join/${code}`}
                className="w-full sm:w-auto bg-[#00FF87] text-[#1E1E1E] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#00FF87]/90 transition-colors"
              >
                Open in the app
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-[#00FF87] text-[#00FF87] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#00FF87]/10 transition-colors"
              >
                Get the app on the App Store
              </a>
            </div>

            <div className="text-left bg-[#171717] border border-white/5 rounded-2xl p-6 space-y-4 text-[#ABABAB]">
              <p>
                <strong className="text-white">Have the app?</strong> Open Fantasy Fútbol, tap{' '}
                <strong className="text-white">Join a League</strong>, and enter{' '}
                <strong className="text-white">{code}</strong>.
              </p>
              <p>
                <strong className="text-white">New here?</strong> Download the app, create your
                account, then enter the code above to join.
              </p>
              <p>
                <strong className="text-white">On Android?</strong> Fantasy Fútbol is coming to
                Google Play.{' '}
                <Link href="/#waitlist" className="text-[#00FF87] hover:text-white transition-colors">
                  Get notified at launch →
                </Link>
              </p>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              This invite link doesn&apos;t look right.
            </h1>
            <p className="text-[#828282] text-lg mb-10">
              Ask whoever invited you for their league code. It&apos;s 3 letters and 3 numbers, like
              ABC-123. Then open the app, tap Join a League, and enter it.
            </p>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#00FF87] text-[#1E1E1E] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#00FF87]/90 transition-colors"
            >
              Get the app on the App Store
            </a>
          </>
        )}
      </main>

      <footer className="border-t border-[#2A2A2A] py-8 px-6 text-center text-sm text-[#828282]">
        <Link href="/" className="hover:text-white transition-colors">
          fantasyfutbol.co
        </Link>
      </footer>
    </div>
  );
}
