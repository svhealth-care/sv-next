import { BLOG_SLUGS } from "@/lib/blog-slugs";
import {
  blogPostContents,
  type BlogPostContent,
} from "@/lib/blog-content.generated";

export type BlogPost = BlogPostContent & {
  href: string;
};

function localizeContentHtml(html: string) {
  const known = new Set<string>([...BLOG_SLUGS]);
  const aliases: Record<string, string> = {
    "diabetes-in-2026-causes-symptoms-types-treatment-options-2":
      "diabetes-in-2026-causes-symptoms-types-treatment-options",
  };

  return html
    .replace(
      /https?:\/\/(?:www\.)?svhealthcare\.in\/([a-z0-9-]+)\/?(#[a-z0-9-]+)?/gi,
      (match, slug: string, hash = "") => {
        const target = aliases[slug] || slug;
        if (known.has(target)) return `/${target}/${hash || ""}`;
        return match;
      },
    )
    .replace(/\sstyle="[^"]*width:\d+px[^"]*"/gi, "")
    .replace(/\r\n/g, "\n");
}

export const blogPosts: BlogPost[] = blogPostContents.map((post) => ({
  ...post,
  contentHtml: localizeContentHtml(post.contentHtml),
  href: `/${post.slug}`,
}));

const PUBLISH_TIME_ZONE = "Asia/Kolkata";

export function getPublishDateIso(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PUBLISH_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isBlogPostPublished(
  post: Pick<BlogPost, "dateIso">,
  now = new Date(),
) {
  return post.dateIso <= getPublishDateIso(now);
}

export function getPublishedBlogPosts(now = new Date()) {
  return blogPosts.filter((post) => isBlogPostPublished(post, now));
}

export const featuredBlogPost = blogPosts[0];

export function getAllBlogSlugs() {
  return [...BLOG_SLUGS];
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPublishedBlogPostBySlug(slug: string, now = new Date()) {
  const post = getBlogPostBySlug(slug);
  if (!post || !isBlogPostPublished(post, now)) return undefined;
  return post;
}

export function getRelatedBlogPosts(slug: string, limit = 3, now = new Date()) {
  const published = getPublishedBlogPosts(now);
  const current = published.find((post) => post.slug === slug);
  if (!current) return published.slice(0, limit);

  const sameCategory = published.filter(
    (post) => post.slug !== slug && post.category === current.category,
  );
  const others = published.filter(
    (post) => post.slug !== slug && post.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, limit);
}
