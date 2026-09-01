import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(43,43,143,0.08),_transparent_55%)]" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
            Training &amp; Consulting
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-brand sm:text-5xl lg:text-[3.25rem] lg:leading-tight">
            Grow your people.
            <br />
            Strengthen your business.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Ekalavya Prima partners with organizations to deliver practical training
            and strategic consulting—so teams perform better together.
          </p>
          <p className="mt-3 text-base italic text-accent">Sinergi dalam Kebersamaan</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Contact Us
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-brand/20 bg-white px-6 py-3 text-sm font-semibold text-brand transition hover:border-brand/40 hover:bg-brand/5"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
            <Image
              src="/logo.png"
              alt="Ekalavya Prima — Sinergi dalam Kebersamaan"
              width={420}
              height={160}
              className="h-auto w-full max-w-sm"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
