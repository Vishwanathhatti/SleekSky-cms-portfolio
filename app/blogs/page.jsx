import Link from 'next/link';
import { sleekClient } from '@/lib/sleekcms';
import { extractBlogList } from '@/lib/blogs';

export const revalidate = 60;

export default async function BlogsPage() {
  const content = await sleekClient.getContent();
  const blogs = extractBlogList(content);
  console.log(content)

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-bold">Blogs</h1>
        <p className="text-gray-600 mt-2">
          Articles on web development & programming
        </p>
      </header>

      {blogs.length === 0 && (
        <p className="text-center text-gray-500">
          No blogs found.
        </p>
      )}

      <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <article
            key={blog.slug}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {blog.blog_img?.url && (
              <img
                src={blog.blog_img.url}
                alt={blog.title}
                className="h-48 w-full object-cover"
              />
            )}

            <div className="p-6">
              <h2 className="text-lg font-semibold mb-2">
                {blog.title}
              </h2>

              {blog.publish_date && (
                <p className="text-sm text-gray-500 mb-4">
                  {new Date(blog.publish_date).toDateString()}
                </p>
              )}

              <Link
                href={`/blogs/${blog.slug}`}
                prefetch
                className="text-blue-600 font-medium hover:underline"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
