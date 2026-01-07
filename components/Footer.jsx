export default function Footer({ footer }) {
  if (!footer) return null;

  const { copyright, social_links } = footer;

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12">

        {/* Top Section */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Copyright */}
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} {copyright}
          </p>

          {/* Social Links */}
          <div className="flex gap-6">
            {social_links?.map((link) => (
              <a
                key={link._id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium hover:text-white transition"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          Built with Next.js & SleekCMS
        </div>
      </div>
    </footer>
  );
}
