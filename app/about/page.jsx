import { sleekClient } from '@/lib/sleekcms';
import { extractAbout } from '@/lib/about';
import { notFound } from 'next/navigation';

export const revalidate = 60;

export default async function AboutPage() {
  const content = await sleekClient.getContent();
  const about = extractAbout(content);

  if (!about) notFound();

  return (
    <main className="bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-4">

        {/* Title */}
        <header className="mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            About Me
          </h1>
        </header>

        {/* Content */}
        <section
          className="
            grid grid-cols-1
            gap-12
            md:grid-cols-2
            items-start
          "
        >
          {/* Image */}
          {about.profile_image?.url && (
            <div className="mx-auto w-full max-w-xs sm:max-w-sm">
              <img
                src={about.profile_image.url}
                alt="Profile"
                className="
                  w-full
                  rounded-2xl
                  shadow-xl
                  object-cover
                "
              />
            </div>
          )}

          {/* Text */}
          <div className="w-full overflow-hidden">
            <article
              className="
                prose prose-slate prose-base sm:prose-lg
                max-w-none
                break-words
                prose-p:break-words
                prose-pre:overflow-x-auto
                prose-code:break-words
                prose-img:max-w-full
                prose-img:h-auto
                prose-a:break-all
              "
              dangerouslySetInnerHTML={{
                __html: about.description,
              }}
            />
          </div>
        </section>

        {/* Contacts */}
        {about.contact?.length > 0 && (
          <section className="mt-16 text-center">
            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
              Connect with me
            </h2>

            <div className="flex flex-wrap justify-center gap-4">
              {about.contact.map((item) => (
                <a
                  key={item._id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    rounded-full
                    border border-gray-300
                    px-6 py-2
                    text-sm font-medium
                    text-gray-700
                    hover:border-indigo-500
                    hover:text-indigo-600
                    transition
                  "
                >
                  {item.platform_name}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
