// Posts live in ./blog-posts/*.json, one file per post, and are edited through
// Pages CMS (see /.pages.yml). The filename is the post's URL slug.
export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  author: string;
  publishDate: string;
  updatedDate: string;
  readTime: string;
  heroImage: string;
  intro: string;
  sections: BlogSection[];
  faqs: BlogFAQ[];
}

// Fields the editor may leave blank are optional or null in the files.
type BlogPostFile = Pick<
  BlogPost,
  'title' | 'excerpt' | 'category' | 'publishDate' | 'heroImage' | 'intro'
> & {
  metaTitle?: string | null;
  metaDescription?: string | null;
  author?: string | null;
  updatedDate?: string | null;
  readTime?: string | null;
  sections?: { heading: string; paragraphs?: string[] | null; list?: string[] | null }[] | null;
  faqs?: BlogFAQ[] | null;
};

const WORDS_PER_MINUTE = 200;

const estimateReadTime = (intro: string, sections: BlogSection[]): string => {
  const text = [
    intro,
    ...sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]),
  ].join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))} min read`;
};

const toPost = (slug: string, file: BlogPostFile): BlogPost => {
  const sections = (file.sections ?? []).map(({ heading, paragraphs, list }) => ({
    heading,
    paragraphs: paragraphs ?? [],
    ...(list?.length ? { list } : {}),
  }));

  return {
    slug,
    title: file.title,
    metaTitle: file.metaTitle || `${file.title} | Adnan Khan`,
    metaDescription: file.metaDescription || file.excerpt,
    excerpt: file.excerpt,
    category: file.category,
    author: file.author || 'Adnan Khan',
    publishDate: file.publishDate,
    updatedDate: file.updatedDate || file.publishDate,
    readTime: file.readTime || estimateReadTime(file.intro, sections),
    heroImage: file.heroImage,
    intro: file.intro,
    sections,
    faqs: file.faqs ?? [],
  };
};

const files = import.meta.glob<BlogPostFile>('./blog-posts/*.json', {
  eager: true,
  import: 'default',
});

// Newest first.
export const blogPosts: BlogPost[] = Object.entries(files)
  .map(([path, file]) => toPost(path.split('/').pop()!.replace(/\.json$/, ''), file))
  .sort((a, b) => b.publishDate.localeCompare(a.publishDate));

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

export const getOtherPosts = (slug: string, limit = 3): BlogPost[] =>
  blogPosts.filter((post) => post.slug !== slug).slice(0, limit);
