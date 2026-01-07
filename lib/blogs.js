// lib/blogs.js

export function extractBlogList(content) {
  const homePage = content.pages?.find(
    (page) => page._path === '/'
  );

  if (!homePage || !Array.isArray(homePage.sitecontent)) {
    return [];
  }

  const blogBlock = homePage.sitecontent.find(
    (block) => block._block === 'blogdisplay'
  );

  return blogBlock?.blogs ?? [];
}

/**
 * ✅ FIXED: Match by `_slug`, not `_path`
 */
/**
 * Extract SINGLE BLOG by slug
 * Source: pages → /blogs/[slug] → blogs[0]
 */
export function extractBlogBySlug(content, slug) {
  if (!content?.pages) return null;

  const blogPage = content.pages.find(
    (page) =>
      page._slug === slug &&
      Array.isArray(page.blogs) &&
      page.blogs.length > 0
  );

  return blogPage?.blogs[0] ?? null;
}
