const services = [
  {
    title: "Training",
    description:
      "Interactive programs designed to build skills, align teams, and turn learning into everyday performance—across leadership, operations, and soft skills.",
    points: ["Customized learning paths", "Workshops & facilitation", "Capability assessments"],
  },
  {
    title: "Consulting",
    description:
      "Practical advisory support to clarify goals, improve processes, and implement change that sticks—with a focus on collaboration and measurable outcomes.",
    points: ["Organizational development", "Process improvement", "Strategy & change support"],
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">What we offer</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand sm:text-4xl">
            Services built for lasting impact
          </h2>
          <p className="mt-4 text-lg text-muted">
            Whether you need hands-on training or strategic guidance, we help your organization grow with clarity and confidence.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-surface p-8 transition hover:border-brand/25 hover:shadow-sm"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white">
                {service.title[0]}
              </div>
              <h3 className="text-xl font-semibold text-brand">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-5 space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
