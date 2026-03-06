import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      return "Please fill in all fields.";
    }

    const emailOk = /\S+@\S+\.\S+/.test(email);
    if (!emailOk) return "The email address is not valid.";

    if (message.trim().length < 10) {
      return "The message must contain at least 10 characters.";
    }

    return "";
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    setLoading(true);

    await new Promise((r) => setTimeout(r, 800));

    setLoading(false);
    setSuccess("Your message has been sent! (simulation)");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 min-h-[calc(100vh-8rem)] flex items-center justify-center">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200/60 bg-white/80 p-6 shadow backdrop-blur dark:border-slate-700 dark:bg-slate-900/70">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Contact
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Have a question or an opportunity? Send me a message.
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
              htmlFor="name"
            >
              Name
            </label>

            <input
              id="name"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
              htmlFor="email"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200"
              htmlFor="message"
            >
              Message
            </label>

            <textarea
              id="message"
              rows="5"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
            />

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Minimum 10 characters.
            </p>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && <p className="text-sm text-green-600">{success}</p>}

          <button
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;