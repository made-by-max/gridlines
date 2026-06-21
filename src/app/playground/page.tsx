import Link from "next/link";
import { listContent } from "@/lib/content";

export default async function PlaygroundPage() {
  const entries = await listContent("playground");

  return (
    <main>
      <h1>Playground</h1>
      <ul>
        {entries.map((entry) => (
          <li key={entry.slug}>
            <Link href={`/playground/${entry.slug}`}>
              {entry.frontmatter.title}
            </Link>
            <p>{entry.frontmatter.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
