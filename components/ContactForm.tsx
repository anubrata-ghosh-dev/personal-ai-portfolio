"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  function handleChange(field: keyof typeof formData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    // MVP behavior: no email is actually sent. This just confirms submission.
    // To send real emails in the future, replace this block with a call to
    // a free email service (e.g. Resend, EmailJS, or a Vercel serverless
    // function that forwards to an SMTP provider).
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-gray-200 bg-accent-light p-6 text-accent-dark">
        <p className="font-medium">Thanks for reaching out.</p>
        <p className="mt-1 text-sm">
          This is an MVP contact form, so no email was actually sent, but your message would be
          delivered here once a real email service is connected.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-medium text-accent hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-gray-200 p-6">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-900">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          value={formData.name}
          onChange={(event) => handleChange("name", event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-900">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={formData.email}
          onChange={(event) => handleChange("email", event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-900">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={formData.message}
          onChange={(event) => handleChange("message", event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-accent"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-accent px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
      >
        Send Message
      </button>
    </form>
  );
}
