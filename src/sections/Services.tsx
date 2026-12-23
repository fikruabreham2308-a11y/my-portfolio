import { CheckCircle2 } from "lucide-react";
import { services } from "../data/portfolio";
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">Services</p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          How I help clients ship faster
        </h2>
        <p className="mt-3 text-slate-300">
          Clear milestones, maintainable TypeScript code, and direct communication from kickoff to launch.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="flex flex-col justify-between rounded-2xl border border-purple-400/25 bg-[#110829]/80 p-6 backdrop-blur"
          >
            <div>
              <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
                {service.startingAt}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{service.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-200">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              Request this scope →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}