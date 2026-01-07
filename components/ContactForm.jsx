'use client';

import { useSleekForm } from '@sleekcms/react';

export default function ContactForm() {
  const {
    submit,
    loading,
    success,
    error,
  } = useSleekForm({
    handle: 'contact_form', // 👈 EXACT form handle
  });

  async function handleSubmit(e) {
    e.preventDefault();

    await submit({
      name: e.target.name.value,
      email: e.target.email.value,
      subject: e.target.subject.value,
      description: e.target.description.value,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <input
        name="name"
        placeholder="Name"
        required
        className="w-full px-4 py-2 border rounded"
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className="w-full px-4 py-2 border rounded"
      />

      <input
        name="subject"
        placeholder="Subject"
        required
        className="w-full px-4 py-2 border rounded"
      />

      <textarea
        name="description"
        placeholder="Message"
        rows={4}
        required
        className="w-full px-4 py-2 border rounded"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-indigo-600 text-white rounded"
      >
        {loading ? 'Sending…' : 'Send Message'}
      </button>

      {success && (
        <p className="text-green-600">
          Message sent successfully!
        </p>
      )}

      {error && (
        <p className="text-red-600">
          Failed to send. Try again.
        </p>
      )}
    </form>
  );
}
