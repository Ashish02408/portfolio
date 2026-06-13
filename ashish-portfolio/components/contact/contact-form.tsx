"use client";

import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          company: "",
          message: "",
        });
      } else {
        alert("Failed to send message");
      }
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
      glass
      rounded-3xl
      p-8
      space-y-5
      "
    >
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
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
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        className="
        w-full
        bg-white/5
        rounded-xl
        p-4
        outline-none
        "
      />

      <input
        name="company"
        value={formData.company}
        onChange={handleChange}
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
        name="message"
        rows={6}
        value={formData.message}
        onChange={handleChange}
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
        disabled:opacity-50
        "
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}