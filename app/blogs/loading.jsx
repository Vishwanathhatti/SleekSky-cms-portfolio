export default function Loading() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12 animate-pulse">
        <div className="h-10 bg-gray-200 rounded w-48 mx-auto mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
      </div>

      {/* Blog cards skeleton */}
      <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <article
            key={i}
            className="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse"
          >
            {/* Image */}
            <div className="h-52 bg-gray-200"></div>

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
