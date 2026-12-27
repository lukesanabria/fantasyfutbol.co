import { readFile } from 'fs/promises';
import path from 'path';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import PageShell from '@/components/site/PageShell';
import { mdxComponents } from '@/components/knowledge-hub/mdx-components';

interface LegalFrontmatter {
  title: string;
  lastUpdated: string;
}

// Renders src/content/legal/<slug>.mdx with the Knowledge Hub's prose styles.
// The text lives in MDX so it can be edited without touching components.
export default async function LegalDocument({ slug }: { slug: string }) {
  const source = await readFile(
    path.join(process.cwd(), 'src/content/legal', `${slug}.mdx`),
    'utf8'
  );

  const { content, frontmatter } = await compileMDX<LegalFrontmatter>({
    source,
    options: { parseFrontmatter: true, mdxOptions: { remarkPlugins: [remarkGfm] } },
    components: mdxComponents,
  });

  return (
    <PageShell>
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pb-16 md:pb-24">
        <header className="pt-10 md:pt-14 pb-6 border-b-2 border-ink">
          <h1 className="headline headline-accented text-[clamp(3rem,7vw,5.5rem)]">{frontmatter.title}</h1>
          <p className="mt-4 text-paper-muted">Last updated: {frontmatter.lastUpdated}</p>
        </header>
        <article className="pt-8 max-w-[44rem]">{content}</article>
      </div>
    </PageShell>
  );
}
