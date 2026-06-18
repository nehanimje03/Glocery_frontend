import { Mail } from "lucide-react";

export default function NewsletterSection() {
  return (
    <section className="mx-auto mt-32 mb-20 rounded-3xl bg-white px-4 py-18 shadow-xs sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        {/* Icon */}
        <div className="flex-center mx-auto mb-6 h-16 w-16 rounded-xl bg-white shadow">
          <Mail
            className="h-8 w-8 text-app-green"
            strokeWidth={1.5}
          />
        </div>

        {/* Heading */}
        <h2 className="mb-4 text-3xl font-semibold text-app-green">
          Subscribe to our Newsletter
        </h2>

        <p className="mb-8 text-base text-app-text-light">
          Get weekly updates on fresh produce, seasonal offers, and exclusive
          discounts right to your inbox.
        </p>

        {/* Form */}
        <form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="flex-1 rounded-xl border border-app-border bg-white px-5 py-3.5 text-sm transition-all focus:border-app-green focus:ring"
          />

          <button
            type="submit"
            className="whitespace-nowrap rounded-xl bg-app-green px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-app-green-light active:scale-[0.98]"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
