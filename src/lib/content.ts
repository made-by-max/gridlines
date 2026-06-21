// Server-only module — uses Node.js fs/path APIs resolved at build time.
// This is the single content API for the entire app. If content later moves
// to a CMS, only this file changes — page components stay untouched.

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { ComponentType } from "react";
import type {
  ContentType,
  ContentEntry,
  FrontmatterMap,
} from "@/types/content";

const CONTENT_ROOT = path.join(process.cwd(), "content");

// Returns slug + frontmatter for every entry of a given type, sorted
// newest-first. No MDX compilation — gray-matter reads only the YAML block.
export async function listContent<T extends ContentType>(
  type: T
): Promise<ContentEntry<T>[]> {
  const dir = path.join(CONTENT_ROOT, type);
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  const entries = files.map((filename): ContentEntry<T> => {
    const slug = filename.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
    const { data } = matter(raw);
    return { slug, frontmatter: data as FrontmatterMap[T] };
  });

  return entries.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime()
  );
}

// Returns compiled MDX component + parsed frontmatter for a single entry.
// To switch to a CMS: replace the fs.readFileSync + loadMDXComponent calls
// with a fetch() to your CMS API and a suitable serializer. The returned
// { frontmatter, Content } shape is the contract — callers never change.
export async function getContent<T extends ContentType>(
  type: T,
  slug: string
): Promise<{ frontmatter: FrontmatterMap[T]; Content: ComponentType }> {
  const filePath = path.join(CONTENT_ROOT, type, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data: frontmatter } = matter(raw);

  const Content = await loadMDXComponent(type, slug);

  return { frontmatter: frontmatter as FrontmatterMap[T], Content };
}

// Each branch has a fixed directory prefix so the bundler can statically
// analyze which .mdx files to compile. A single two-variable template literal
// is intentionally avoided — some bundlers require at least one fixed segment.
async function loadMDXComponent(
  type: ContentType,
  slug: string
): Promise<ComponentType> {
  if (type === "case-studies") {
    return (
      await import(`../../content/case-studies/${slug}.mdx`)
    ).default as ComponentType;
  }
  if (type === "blog") {
    return (
      await import(`../../content/blog/${slug}.mdx`)
    ).default as ComponentType;
  }
  if (type === "playground") {
    return (
      await import(`../../content/playground/${slug}.mdx`)
    ).default as ComponentType;
  }
  throw new Error(`Unknown content type: ${type}`);
}
