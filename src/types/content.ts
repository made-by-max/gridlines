export type ContentType = "case-studies" | "blog" | "playground";

export interface BaseFrontmatter {
  title: string;
  slug: string;
  date?: string;
  intro?: string;
  description?: string;
  tags: string[];
  image?: string;
  featured: boolean;
  draft: boolean;
}

export interface CaseStudyFrontmatter extends BaseFrontmatter {
  role?: string;
  year?: string;
  client?: string;
}

// publishDate: string for consistency with BaseFrontmatter.date (avoids
// gray-matter Date auto-parsing). content.ts sorts by date; publishDate
// is for display only. Blog MDX files should include both fields.
export interface BlogFrontmatter extends BaseFrontmatter {
  publishDate: string;
}

export interface PlaygroundFrontmatter extends BaseFrontmatter {
  demo?: string;
  tech?: string[];
}

export type FrontmatterMap = {
  "case-studies": CaseStudyFrontmatter;
  blog: BlogFrontmatter;
  playground: PlaygroundFrontmatter;
};

export interface ContentEntry<T extends ContentType> {
  slug: string;
  frontmatter: FrontmatterMap[T];
}
