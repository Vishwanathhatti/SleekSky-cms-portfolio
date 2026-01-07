import { sleekClient } from '@/lib/sleekcms';
import { extractHomeSections } from '@/lib/home';
import { notFound } from 'next/navigation';

export const revalidate = 60;

export default async function HomePage() {
  const content = await sleekClient.getContent();
  const sections = extractHomeSections(content);

  if (!sections) notFound();

  const { hero, about, experience, skills } = sections;

  return (
    <main className="overflow-x-hidden">

      {/* ================= HERO ================= */}
      {hero && (
        <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
          <div className="absolute inset-0 bg-black/30" />

          <div className="relative z-10 mx-auto max-w-6xl px-4 text-center">
            {hero.profile_image?.url && (
              <img
                src={hero.profile_image.url}
                alt={hero.name}
                className="mx-auto mb-8 h-36 w-36 rounded-full border-4 border-white/30 object-cover shadow-xl"
              />
            )}

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              {hero.name}
            </h1>

            <p className="mt-4 text-xl md:text-2xl text-white/90">
              {hero.role}
            </p>

            <div className="mt-10 flex justify-center gap-4">
              <a
                href="/#contact"
                className="rounded-full bg-white px-8 py-3 text-indigo-700 font-semibold hover:bg-white/90 transition"
              >
                Contact Me
              </a>

              <a
                href="/blogs"
                className="rounded-full border border-white/40 px-8 py-3 font-semibold hover:bg-white/10 transition"
              >
                View Blogs
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ================= ABOUT ================= */}
      {about && (
        <section className="relative bg-slate-50 py-24 px-4">
          <div className="mx-auto max-w-6xl grid gap-16 md:grid-cols-2 items-center">

            <div className="relative">
              {about.profile_image?.url && (
                <img
                  src={about.profile_image.url}
                  alt="About"
                  className="rounded-3xl shadow-2xl"
                />
              )}
            </div>

            <article
              className="
                prose prose-lg prose-slate max-w-none
                prose-p:break-words
                prose-pre:overflow-x-auto
              "
              dangerouslySetInnerHTML={{
                __html: about.description,
              }}
            />
          </div>
        </section>
      )}

      {/* ================= EXPERIENCE ================= */}
      {experience.length > 0 && (
        <section className="bg-white py-24 px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-16 text-center text-4xl font-bold">
              Experience
            </h2>

            <div className="relative border-l-2 border-indigo-200 space-y-12">
              {experience.map((item) => (
                <div
                  key={item._id}
                  className="relative pl-10"
                >
                  <span className="absolute -left-3 top-1 h-6 w-6 rounded-full bg-indigo-600" />

                  <div className="rounded-2xl bg-slate-50 p-6 shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold">
                      {item.role}
                    </h3>

                    <p className="mt-1 text-indigo-600 font-medium">
                      {item.company_name} · {item.location}
                    </p>

                    <p className="mt-2 text-sm text-gray-600">
                      {item.start_date} – {item.currently_working ? 'Present' : item.end_date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= SKILLS ================= */}
      {skills.length > 0 && (
        <section className="bg-gradient-to-b from-slate-50 to-white py-24 px-4">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-16 text-center text-4xl font-bold">
              Skills
            </h2>

            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill) => (
                <div
                  key={skill._id}
                  className="
                    group rounded-2xl bg-white p-6
                    shadow-md hover:shadow-xl
                    transition transform hover:-translate-y-1
                  "
                >
                  {skill.icon?.url && (
                    <img
                      src={skill.icon.url}
                      alt={skill.skill_name}
                      className="mb-4 h-12 w-12"
                    />
                  )}

                  <h3 className="font-semibold text-lg">
                    {skill.skill_name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {skill.category}
                  </p>

                  <div className="mt-4 h-2 w-full rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-indigo-600 transition-all"
                      style={{ width: `${skill.proficiency_level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </main>
  );
}
