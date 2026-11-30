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
      <header className="max-w-3xl mx-auto px-6 pt-12 pb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
          {frontmatter.title}
        </h1>
        <p className="text-[#828282]">Last updated: {frontmatter.lastUpdated}</p>
      </header>

      <div className="max-w-3xl mx-auto px-6">
        <div className="border-t border-[#2A2A2A]" />
      </div>

      <article className="max-w-3xl mx-auto px-6 py-10">{content}</article>
    </PageShell>
  );
}
