import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/layout/Section";
import { OneColumn } from "@/components/layout/OneColumn";
import { CardGrid } from "@/components/layout/CardGrid";
import { PlaygroundCard } from "@/components/ui/PlaygroundCard";
import { getPlaygroundProjects } from "@/lib/content";

export default async function PlaygroundPage() {
  const projects = await getPlaygroundProjects({ draft: false });

  return (
    <main>
      <ContentFrame>
        <Section label="Playground">
          <OneColumn>
            <CardGrid minItemWidth="500px">
              {projects.map((project) => (
                <PlaygroundCard key={project.slug} playground={project} />
              ))}
            </CardGrid>
          </OneColumn>
        </Section>
      </ContentFrame>
    </main>
  );
}
