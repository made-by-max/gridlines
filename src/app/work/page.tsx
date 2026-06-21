import Link from "next/link";
import { listContent } from "@/lib/content";

export default async function WorkPage() {
  const entries = await listContent("case-studies");

  return (
    <main>
      <h1>Work</h1>
      <ul>
        {entries.map((entry) => (
          <li key={entry.slug}>
            <Link href={`/work/${entry.slug}`}>{entry.frontmatter.title}</Link>
            <p>{entry.frontmatter.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
