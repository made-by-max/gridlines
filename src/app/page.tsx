import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/sections/Section";
import { Stack } from "@/components/ui/Stack";
import { Columns } from "@/components/ui/Columns";
import { CardGrid } from "@/components/ui/CardGrid";
import { Text } from "@/components/ui/Text";
import { Image } from "@/components/ui/Image";

const Placeholder = ({ height = 120 }: { height?: number }) => (
  <div
    style={{
      height,
      background: "var(--paper-2)",
      border: "1px solid var(--line)",
    }}
  />
);

export default function HomePage() {
  return (
    <main style={{ padding: "var(--size-6)" }}>
      <ContentFrame>
        {/* 1. Single column of text with gutter */}
        <Section label="Outcomes">
          <Text>
            <p>
              Single column of text with gutter. The label rotates -90° and
              sticks to the top of the viewport while this section is in view.
            </p>
          </Text>
        </Section>

        {/* 2. Text beside an image, 2 columns */}
        <Section label="Research">
          <Columns widths={["1fr", "1fr"]}>
            <Text>
              <p>
                Text beside an image. Two equal columns inside the content area.
              </p>
            </Text>
            <Image src="" alt="placeholder" aspectRatio="4/3" />
          </Columns>
        </Section>

        {/* 3. Text beside a tall stack, left column sticky */}
        <Section label="Discovery">
          <Columns widths={["1fr", "1fr"]} sticky="left">
            <Text>
              <p>
                This column is sticky — pinned to the top while the taller
                right column scrolls past it.
              </p>
            </Text>
            <Stack gap="var(--size-3)">
              <Placeholder />
              <Placeholder />
              <Placeholder />
              <Placeholder />
              <Placeholder />
            </Stack>
          </Columns>
        </Section>

        {/* 4. Auto-fit card grid */}
        <Section label="Work">
          <CardGrid minItemWidth="200px" gap="var(--size-3)">
            <Placeholder height={160} />
            <Placeholder height={160} />
            <Placeholder height={160} />
            <Placeholder height={160} />
            <Placeholder height={160} />
          </CardGrid>
        </Section>

        {/* 5. Multiple layout blocks under one label */}
        <Section label="Process">
          <Stack gap="var(--size-5)">
            <Text>
              <p>
                Intro paragraph — multiple blocks stacked under one section
                label.
              </p>
            </Text>
            <Columns widths={["1fr", "1fr"]}>
              <Text>
                <p>A second block nested under the same label via Stack.</p>
              </Text>
              <Image src="" alt="placeholder" aspectRatio="16/9" />
            </Columns>
          </Stack>
        </Section>

        {/* 6. No gutter */}
        <Section label="Intro" hasGutter={false}>
          <Text>
            <p>
              No gutter. Content fills the full section width. No labeled
              column, no gutter borders.
            </p>
          </Text>
        </Section>
      </ContentFrame>
    </main>
  );
}
