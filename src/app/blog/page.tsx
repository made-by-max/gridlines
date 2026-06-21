import Link from "next/link";
import { listContent } from "@/lib/content";

export default async function BlogPage() {
  const entries = await listContent("blog");

  return (
    <main>
      <h1>Blog</h1>
      <ul>
        {entries.map((entry) => (
          <li key={entry.slug}>
            <Link href={`/blog/${entry.slug}`}>{entry.frontmatter.title}</Link>
            <p>{entry.frontmatter.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
