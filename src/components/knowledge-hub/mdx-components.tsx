import type { MDXComponents } from 'mdx/types';
import ScreenFigure, { ScreenImage } from '@/components/site/ScreenFigure';
import type { ScreenName } from '@/lib/screens';

// <Screen name="league-table" caption="..." /> in an article; string props
// only, because next-mdx-remote strips JS expressions. Names and alt
// text live in src/lib/screens.ts.
function Screen({
  wide,
  ...props
}: {
  name: ScreenName;
  phone?: ScreenName;
  caption: string;
  wide?: string;
}) {
  return (
    <ScreenFigure
      {...props}
      sizes={wide ? '(min-width: 1280px) 900px, (min-width: 768px) 740px, 100vw' : undefined}
      className={`my-8 -mx-4 md:mx-0 ${wide ? 'xl:-mr-40' : ''}`}
      captionClassName="text-paper-muted px-4 md:px-0"
    />
  );
}

// Two narrow crops of the same screen, side by side at every width.
function ScreenPair({ left, right, caption }: { left: ScreenName; right: ScreenName; caption: string }) {
  return (
    <figure className="my-8 -mx-4 md:mx-0">
      <div className="grid grid-cols-2 bg-ink">
        <ScreenImage name={left} sizes="(min-width: 768px) 370px, 50vw" />
        <ScreenImage name={right} sizes="(min-width: 768px) 370px, 50vw" />
      </div>
      <figcaption className="mt-3 text-sm leading-snug text-paper-muted px-4 md:px-0">{caption}</figcaption>
    </figure>
  );
}

export const mdxComponents: MDXComponents = {
  Screen,
  ScreenPair,
  h2: ({ children }) => (
    <h2 className="headline headline-accented !normal-case text-[2.5rem] md:text-5xl mt-12 mb-5 pt-5 border-t-2 border-ink">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="text-xl md:text-[1.375rem] font-bold leading-snug mt-9 mb-3">{children}</h3>,
  h4: ({ children }) => <h4 className="text-lg font-bold mt-6 mb-2">{children}</h4>,
  p: ({ children }) => <p className="text-[1.0625rem] leading-[1.7] mb-5">{children}</p>,
  strong: ({ children }) => <strong className="font-bold">{children}</strong>,
  em: ({ children }) => <em>{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium underline decoration-2 underline-offset-4 decoration-green hover:text-paper-link break-words"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="list-[square] pl-5 mb-6 space-y-2 marker:text-green">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6 mb-6 space-y-2 marker:font-bold">{children}</ol>,
  li: ({ children }) => <li className="text-[1.0625rem] leading-[1.6] pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-7 border-y border-paper-line pt-5 font-medium">{children}</blockquote>
  ),
  // Sections are already ruled off by their headings.
  hr: () => null,
  table: ({ children }) => (
    <div className="overflow-x-auto mb-8">
      <table className="w-full border-collapse tabular-nums text-[0.875rem] sm:text-[0.9375rem] md:text-base">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="border-b-2 border-ink">{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr className="border-b border-paper-line align-top">{children}</tr>,
  th: ({ children }) => <th scope="col" className="text-left py-2.5 pr-2.5 sm:pr-4 font-bold align-bottom">{children}</th>,
  td: ({ children }) => <td className="py-2.5 pr-2.5 sm:pr-4 leading-snug">{children}</td>,
  code: ({ children }) => <code className="font-sans font-semibold">{children}</code>,
  pre: ({ children }) => (
    <pre className="my-6 border-y border-paper-line py-4 whitespace-pre-wrap font-sans text-lg">{children}</pre>
  ),
};
