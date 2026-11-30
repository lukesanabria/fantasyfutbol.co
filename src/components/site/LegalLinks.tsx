import Link from 'next/link';

// Support and legal pages, linked from every footer.
export const LEGAL_PAGES = [
  { href: '/support', label: 'Support' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/data-handling', label: 'Data Handling' },
] as const;

export default function LegalLinks() {
  return (
    <nav
      aria-label="Support and legal"
      className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#828282] mb-6"
    >
      {LEGAL_PAGES.map(({ href, label }) => (
        <Link key={href} href={href} className="hover:text-white transition-colors">
          {label}
        </Link>
      ))}
    </nav>
  );
}
