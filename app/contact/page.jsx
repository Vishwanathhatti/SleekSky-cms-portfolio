export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const success = params?.success === '1';

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-16">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Get in Touch
          </h1>
          <p className="mt-3 text-gray-600">
            Have a question or want to work together?  
            Fill out the form below.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            ✅ Your message has been sent successfully. I’ll get back to you soon.
          </div>
        )}

        {/* Form Card */}
        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <form
            method="POST"
            data-sleekcms="2azdb-mk30c2id"
            className="space-y-6"
          >
            <input
              type="hidden"
              name="_redirect"
              value="/contact?success=1"
            />

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                name="name"
                required
                placeholder="Your full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                name="subject"
                required
                placeholder="What is this about?"
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                name="description"
                rows="5"
                required
                placeholder="Write your message here..."
                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
