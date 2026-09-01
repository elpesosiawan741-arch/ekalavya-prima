export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s talk about your next program
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
                Tell us about your training or consulting needs. We&apos;ll follow up to explore how
                Ekalavya Prima can support your team.
              </p>
              <div className="mt-8 space-y-3 text-sm">
                <p>
                  <span className="text-white/70">Email: </span>
                  <a
                    href="mailto:hello@ekalavyaprima.com"
                    className="font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    hello@ekalavyaprima.com
                  </a>
                </p>
                <p>
                  <span className="text-white/70">Phone: </span>
                  <a
                    href="tel:+620000000000"
                    className="font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    +62 000 0000 0000
                  </a>
                </p>
              </div>
            </div>

            <form
              className="space-y-4 rounded-2xl bg-white p-6 text-foreground shadow-lg sm:p-8"
              action="mailto:hello@ekalavyaprima.com"
              method="post"
              encType="text/plain"
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none ring-brand/30 transition focus:border-brand focus:ring-2"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none ring-brand/30 transition focus:border-brand focus:ring-2"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="How can we help?"
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none ring-brand/30 transition focus:border-brand focus:ring-2"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a81930]"
              >
                Send Message
              </button>
              <p className="text-center text-xs text-muted">
                Placeholder contact details—update with your real email and phone.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
