import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/layout/Section";
import { OneColumn } from "@/components/layout/OneColumn";
import { Stack } from "@/components/layout/Stack";
import { BlogPostCard } from "@/components/ui/BlogPostCard";
import { getBlogPosts } from "@/lib/content";

export default async function BlogPage() {
  const posts = await getBlogPosts({ draft: false });

  return (
    <main>
      <ContentFrame>
        <Section label="Writing">
          <OneColumn>
            <Stack>
              {posts.map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </Stack>
          </OneColumn>
        </Section>
      </ContentFrame>
    </main>
  );
}
