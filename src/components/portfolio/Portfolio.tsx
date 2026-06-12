import { Section } from "./Section";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Doctor Check — CRM / HIS / Dashboard / Zalo Mini App",
    tag: "Healthcare Platform",
    desc: "Full-stack healthcare systems: CRM, appointment booking, dashboards, API integration, OTP, role-based access, and cross-system data synchronization.",
    stack: ["ReactJS", "NextJS", "TypeScript", "NestJS", "Node.js", "Odoo", "SQL Server", "PostgreSQL"],
  },
  {
    title: "DigiBird Corporate Website",
    tag: "Corporate Web",
    desc: "User-facing websites with API integrations to internal backend systems. Responsive, SEO-friendly, and performance-tuned.",
    stack: ["HTML", "CSS", "JavaScript", "ReactJS"],
  },
  {
    title: "WordPress Freelance Projects",
    tag: "Freelance",
    desc: "Built and customized WordPress websites and themes for a variety of small-business clients.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS"],
  },
];

export function Portfolio() {
  return (
    <Section id="portfolio" eyebrow="Most recent work" title="Portfolio">
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className={`group relative bg-card border border-border rounded-2xl p-7 hover:border-brand hover:-translate-y-1 hover:shadow-card transition-all ${
              i === 0 ? "md:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-wide text-brand font-medium">{p.tag}</div>
                <h3 className="mt-2 text-xl font-semibold leading-snug">{p.title}</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-foreground group-hover:bg-brand group-hover:text-brand-foreground group-hover:rotate-45 transition-all">
                <ArrowUpRight size={18} />
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
