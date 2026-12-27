import Image from 'next/image';
import Link from 'next/link';
import logo from '@/app/icon.png';
import { APP_STORE_URL, WEB_APP_URL } from '@/lib/links';

// Masthead shared by every page.
export default function SiteNav() {
  return (
    <header className="on-ink bg-ink text-white border-b border-ink-line">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:text-ink focus:px-4 focus:py-3 focus:font-semibold"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="max-w-[1400px] mx-auto pl-4 md:pl-8 md:pr-8 h-14 md:h-16 flex items-stretch justify-between"
      >
        <Link href="/" className="flex items-center gap-3 font-bold text-lg md:text-xl whitespace-nowrap">
          <Image src={logo} alt="" width={41} height={34} className="hidden min-[360px]:block w-[34px] md:w-[41px] h-auto" />
          Fantasy Fútbol
        </Link>
        <div className="flex items-stretch text-sm md:text-base font-medium">
          <Link
            href="/knowledge-hub"
            className="hidden md:flex items-center px-5 hover:text-green"
          >
            How to play
          </Link>
          <a
            href={WEB_APP_URL}
            title="Fantasy Fútbol Desk: your leagues on desktop"
            className="flex items-center px-3 md:px-5 whitespace-nowrap hover:text-green"
          >
            Log in
          </a>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center px-4 md:px-6 md:ml-2 whitespace-nowrap bg-green text-ink font-semibold hover:bg-white"
          >
            Get the app
          </a>
        </div>
      </nav>
    </header>
  );
}
