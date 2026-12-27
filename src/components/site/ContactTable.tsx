// Contact routes as plain rows: channel, link, note.
export default function ContactTable({
  rows,
}: {
  rows: { label: string; href?: string; value: string; note: string }[];
}) {
  return (
    <ul className="border-t border-paper-line">
      {rows.map(({ label, href, value, note }) => (
        <li
          key={label}
          className="grid sm:grid-cols-[7rem_1fr_auto] gap-x-6 gap-y-0.5 py-4 border-b border-paper-line items-baseline"
        >
          <span className="font-bold">{label}</span>
          <a
            href={href}
            {...(href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="text-lg md:text-xl font-semibold underline decoration-2 underline-offset-4 decoration-green hover:text-paper-link break-words"
          >
            {value}
          </a>
          <span className="text-sm text-paper-muted">{note}</span>
        </li>
      ))}
    </ul>
  );
}
