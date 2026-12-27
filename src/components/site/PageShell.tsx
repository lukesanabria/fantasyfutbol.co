import SiteFooter from '@/components/site/SiteFooter';
import SiteNav from '@/components/site/SiteNav';

// Masthead, white page and footer for everything that is mostly reading.
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNav />
      <main id="content" className="on-paper bg-paper text-ink flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
