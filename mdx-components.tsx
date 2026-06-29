// Required by @next/mdx for App Router.
// This is the central registry for custom MDX components — any element
// rendered inside an .mdx file can be overridden or extended here.
//
// TO ADD A COMPONENT:
//   1. Build it in src/components/layout/ or src/components/ui/
//   2. Import it below
//   3. Add it to the components map

import type { MDXComponents } from "mdx/types";

import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/layout/Section";
import { Stack } from "@/components/layout/Stack";
import { Row } from "@/components/layout/Row";
import { OneColumn } from "@/components/layout/OneColumn";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { CardGrid } from "@/components/layout/CardGrid";
import { Text } from "@/components/layout/Text";
import { CaseStudyHero } from "@/components/layout/CaseStudyHero";
import { BlogPostHero } from "@/components/layout/BlogPostHero";
import { PlaygroundHero } from "@/components/layout/PlaygroundHero";
import { Image } from "@/components/ui/Image";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Native element overrides:
    // a: ...,
    // pre: ...,

    // Layout system:
    ContentFrame,
    Section,
    Stack,
    Row,
    OneColumn,
    TwoColumn,
    CardGrid,
    Text,
    Image,
    CaseStudyHero,
    BlogPostHero,
    PlaygroundHero,

    ...components,
  };
}
