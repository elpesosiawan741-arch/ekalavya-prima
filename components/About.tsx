export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">About us</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Ekalavya Prima
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            We are a training and consulting company dedicated to helping organizations unlock
            potential through learning and partnership. Our approach is collaborative, practical,
            and focused on results that last.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            From classroom workshops to advisory engagements, we work side by side with your teams
            so knowledge becomes action—and action becomes culture.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Our promise</p>
          <blockquote className="mt-4 border-l-4 border-accent pl-5">
            <p className="text-2xl font-semibold italic text-brand sm:text-3xl">
              Sinergi dalam Kebersamaan
            </p>
            <p className="mt-3 text-muted">
              Synergy in togetherness—because the best outcomes happen when people grow together.
            </p>
          </blockquote>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <dt className="text-sm text-muted">Focus</dt>
              <dd className="mt-1 font-semibold text-brand">Training &amp; Consulting</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Approach</dt>
              <dd className="mt-1 font-semibold text-brand">Collaborative</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
