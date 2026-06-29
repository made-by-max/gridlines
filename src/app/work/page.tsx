import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/layout/Section";
import { OneColumn } from "@/components/layout/OneColumn";
import { Stack } from "@/components/layout/Stack";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { getCaseStudies } from "@/lib/content";

export default async function WorkPage() {
  const caseStudies = await getCaseStudies({ draft: false });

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
      </ContentFrame>
    </main>
  );
}
