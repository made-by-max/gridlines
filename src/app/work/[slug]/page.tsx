import { listContent, getContent } from "@/lib/content";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const entries = await listContent("case-studies");
  return entries.map((entry) => ({ slug: entry.slug }));
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const { frontmatter, Content } = await getContent("case-studies", slug);

  return (
    <main>
      <Content />
    </main>
  );
}
