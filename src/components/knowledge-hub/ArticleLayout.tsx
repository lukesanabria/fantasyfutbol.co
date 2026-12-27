import Link from 'next/link';
import PageShell from '@/components/site/PageShell';
import { articles, getArticlesByCategory } from '@/lib/articles';

interface ArticleFrontmatter {
  title: string;
  category: string;
  description: string;
}

interface ArticleLayoutProps {
  frontmatter: ArticleFrontmatter;
  slug: string;
  children: React.ReactNode;
}

export default function ArticleLayout({ frontmatter, slug, children }: ArticleLayoutProps) {
  const siblings = getArticlesByCategory(frontmatter.category);
  const next = articles[(articles.findIndex((a) => a.slug === slug) + 1) % articles.length];

  return (
    <PageShell>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <header className="pt-8 md:pt-12 pb-6 md:pb-8 border-b-2 border-ink">
          <nav aria-label="Breadcrumb" className="text-sm font-medium">
            <Link
              href="/knowledge-hub"
              className="underline decoration-2 underline-offset-4 decoration-green hover:text-paper-link"
            >
              Knowledge Hub
            </Link>
            <span className="text-paper-muted"> / {frontmatter.category}</span>
          </nav>
          <h1 className="headline headline-accented mt-5 text-[clamp(3.25rem,9vw,7.5rem)] max-w-[14em]">
            {frontmatter.title}
          </h1>
        </header>

        <div className="lg:grid lg:grid-cols-[14rem_minmax(0,46rem)] gap-x-20">
          {siblings.length > 1 ? (
            <nav aria-label={frontmatter.category} className="hidden lg:block pt-10">
              <p className="font-bold pb-3">{frontmatter.category}</p>
              <ul className="border-t border-paper-line">
                {siblings.map((a) => (
                  <li key={a.slug} className="border-b border-paper-line text-sm leading-snug">
                    {a.slug === slug ? (
                      <span aria-current="page" className="block py-3 font-bold">{a.title}</span>
                    ) : (
                      <Link href={`/knowledge-hub/${a.slug}`} className="block py-3 text-paper-muted hover:text-paper-link">
                        {a.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <div className="hidden lg:block" />
          )}
          <article className="article pt-8 md:pt-10 pb-16 max-w-[46rem]">{children}</article>
        </div>
      </div>

      <Link href={`/knowledge-hub/${next.slug}`} className="on-green block bg-green text-ink hover:bg-ink hover:text-white">
        <span className="block max-w-[1400px] mx-auto px-4 md:px-8 py-8 md:py-10">
          <span className="block font-semibold">Next</span>
          <span className="headline headline-accented block mt-1 text-[clamp(2.5rem,5vw,4.5rem)]">{next.title}</span>
        </span>
      </Link>
    </PageShell>
  );
}
