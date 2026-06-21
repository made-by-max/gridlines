import { listContent, getContent } from "@/lib/content";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const entries = await listContent("playground");
  return entries.map((entry) => ({ slug: entry.slug }));
}

export default async function PlaygroundEntryPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const { frontmatter, Content } = await getContent("playground", slug);

  return (
    <main>
      <h1>{frontmatter.title}</h1>
      {frontmatter.summary && <p>{frontmatter.summary}</p>}
      <Content />
    </main>
  );
}
