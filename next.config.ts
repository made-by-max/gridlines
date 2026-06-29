import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Plugins passed as strings so Turbopack can serialize the loader options.
// @next/mdx resolves these strings to the actual modules via importPluginForPath.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-mdx-frontmatter"],
  },
});

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    loader: "custom",
    loaderFile: "./cloudinary-loader.ts",
  },
};

export default withMDX(nextConfig);
