import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Plugins passed as strings so Turbopack can serialize the loader options.
// @next/mdx resolves these strings to the actual modules via importPluginForPath.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter"],
  },
});

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: ["ts", "tsx", "mdx"],
};

export default withMDX(nextConfig);
