import { sleekClient } from '@/lib/sleekcms';
import { extractBlogBySlug } from '@/lib/blogs';
import { notFound } from 'next/navigation';

export const revalidate = 60;
export const dynamicParams = true;

export default async function BlogDetailPage(props) {
  const { slug } = await props.params;

  const content = await sleekClient.getContent();
  const blog = extractBlogBySlug(content, slug);

  if (!blog) notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 py-14">
      <h1 className="text-4xl sm:text-5xl font-bold mb-6">
        {blog.title}
      </h1>

      {blog.publish_date && (
        <p className="text-gray-500 mb-8">
          {new Date(blog.publish_date).toDateString()}
        </p>
      )}

      {blog.blog_img?.url && (
        <img
          src={blog.blog_img.url}
          alt={blog.title}
          className="w-full rounded-2xl mb-10"
        />
      )}

      <article
        className="
          prose prose-lg max-w-none
          prose-img:max-w-full
          prose-img:h-auto
          prose-pre:overflow-x-auto
          prose-pre:rounded-xl
          prose-pre:bg-gray-900
          prose-pre:text-gray-100
          prose-code:break-words
          break-words
        "
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />
    </main>
  );
}
