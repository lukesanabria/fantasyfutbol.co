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
    <nav aria-label="Support and legal">
      <ul>
        {LEGAL_PAGES.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="inline-block py-1.5 hover:text-green">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
