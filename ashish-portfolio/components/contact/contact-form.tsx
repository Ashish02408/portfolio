"use client";

import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] =
    useState(false);

  return (
    <form
      className="
      glass
      rounded-3xl
      p-8
      space-y-5
      "
    >
      <input
        placeholder="Name"
        className="
        w-full
        bg-white/5
        rounded-xl
        p-4
        outline-none
        "
      />

      <input
        placeholder="Email"
        type="email"
        className="
        w-full
        bg-white/5
        rounded-xl
        p-4
        outline-none
        "
      />

      <input
        placeholder="Company"
        className="
        w-full
        bg-white/5
        rounded-xl
        p-4
        outline-none
        "
      />

      <textarea
        rows={6}
        placeholder="Message"
        className="
        w-full
        bg-white/5
        rounded-xl
        p-4
        outline-none
        "
      />

      <button
        type="submit"
        disabled={loading}
        className="
        w-full
        rounded-xl
        bg-indigo-600
        py-4
        hover:bg-indigo-500
        transition
        "
      >
        Send Message
      </button>
    </form>
  );
}