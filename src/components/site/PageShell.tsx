import Link from 'next/link';
import { APP_STORE_URL } from '@/lib/links';
import LegalLinks from '@/components/site/LegalLinks';

// Navbar + footer for the standalone pages (Support and the legal pages).
// Mirrors the Knowledge Hub chrome.
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#1E1E1E] text-white min-h-screen">
      <nav className="sticky top-0 z-50 bg-[#1E1E1E]/95 md:bg-[#1E1E1E]/80 md:backdrop-blur-md border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:text-[#00FF87] transition-colors">
            Fantasy Fútbol
          </Link>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#00FF87] text-[#1E1E1E] px-6 py-2 rounded-full font-semibold hover:bg-[#00FF87]/90 transition-colors text-sm md:text-base"
          >
            Download App
          </a>
        </div>
      </nav>

      {children}

      <footer className="border-t border-[#2A2A2A] py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
            <div className="text-[#828282]">Fantasy Fútbol © 2026</div>
            <div className="flex gap-6 text-[#828282]">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/knowledge-hub" className="hover:text-white transition-colors">
                Knowledge Hub
              </Link>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Download
              </a>
            </div>
          </div>
          <LegalLinks />
          <p className="text-center text-sm text-[#828282]">
            Not affiliated with any football league or governing body.
          </p>
        </div>
      </footer>
    </div>
  );
}
