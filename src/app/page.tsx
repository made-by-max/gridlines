import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/layout/Section";
import { OneColumn } from "@/components/layout/OneColumn";
import { Stack } from "@/components/layout/Stack";
import { CardGrid } from "@/components/layout/CardGrid";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { PlaygroundCard } from "@/components/ui/PlaygroundCard";
import { BlogPostCard } from "@/components/ui/BlogPostCard";
import {
  getCaseStudies,
  getPlaygroundProjects,
  getRecentBlogPosts,
} from "@/lib/content";

export default async function HomePage() {
  const [caseStudies, projects, posts] = await Promise.all([
    getCaseStudies({ featured: true, draft: false }),
    getPlaygroundProjects({ featured: true, draft: false }),
    getRecentBlogPosts(4, { draft: false }),
  ]);

  return (
    <main>
      <ContentFrame>
        <Section label="Case Studies">
          <OneColumn>
            <Stack>
              {caseStudies.map((cs) => (
                <CaseStudyCard key={cs.slug} caseStudy={cs} />
              ))}
            </Stack>
          </OneColumn>
        </Section>
        <Section label="Playground">
          <OneColumn>
            <CardGrid minItemWidth="500px">
              {projects.map((project) => (
                <PlaygroundCard key={project.slug} playground={project} />
              ))}
            </CardGrid>
          </OneColumn>
        </Section>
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
