import Link from 'next/link';
import SocialLinks from '@/components/home/SocialLinks';
import LegalLinks from '@/components/site/LegalLinks';
import { APP_STORE_URL, SUBSTACK_URL, WEB_APP_URL } from '@/lib/links';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const link = 'inline-block py-1.5 hover:text-green';

export default function SiteFooter() {
  return (
    <footer className="on-ink bg-ink text-white border-t border-ink-line">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-12 md:py-16 grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-x-6 gap-y-10">
        <div className="col-span-2 md:col-span-1">
          <p className="headline headline-accented text-4xl md:text-5xl">Fantasy Fútbol</p>
          <p className="mt-4 text-sm text-ink-muted max-w-xs">
            Not affiliated with any football league or governing body.
          </p>
          <p className="mt-2 text-sm text-ink-muted">Fantasy Fútbol © 2026</p>
        </div>
        <nav aria-label="Site">
          <ul>
            <li><Link href="/" className={link}>Home</Link></li>
            <li><Link href="/#how-it-works" className={link}>How it works</Link></li>
            <li><Link href="/knowledge-hub" className={link}>Knowledge Hub</Link></li>
            <li><a href={APP_STORE_URL} {...external} className={link}>Download</a></li>
            <li><a href={WEB_APP_URL} className={link}>Log in</a></li>
          </ul>
        </nav>
        <LegalLinks />
        <nav aria-label="Social">
          <SocialLinks />
          <a href={SUBSTACK_URL} {...external} className={link}>The Commissioner&apos;s Report</a>
        </nav>
      </div>
    </footer>
  );
}
