// Required by @next/mdx for App Router.
// This is the central registry for custom MDX components — any element
// rendered inside an .mdx file can be overridden or extended here.
//
// TO ADD A COMPONENT:
//   1. Build it in src/components/mdx/<ComponentName>/
//   2. Import it below
//   3. Add it to the components map

import type { MDXComponents } from "mdx/types";

import { ContentFrame } from "@/components/layout/ContentFrame";
import { Section } from "@/components/sections/Section";
import { Stack } from "@/components/ui/Stack";
import { Row } from "@/components/ui/Row";
import { Columns } from "@/components/ui/Columns";
import { CardGrid } from "@/components/ui/CardGrid";
import { Text } from "@/components/ui/Text";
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
    Columns,
    CardGrid,
    Text,
    Image,

    ...components,
  };
}
