import { Section } from "./Section";
import { Award, Briefcase, GraduationCap } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "3+", label: "Years\nExperience" },
  { icon: Award, value: "10+", label: "Completed\nProjects" },
  { icon: GraduationCap, value: "B.Sc", label: "Software\nEngineering" },
];

export function About() {
  return (
    <Section id="about" eyebrow="My introduction" title="About me">
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
        <div>
          <p className="text-muted-foreground leading-relaxed">
            I'm a Full Stack Developer currently building healthcare platforms at Doctor Check.
            I work across the stack — from pixel-perfect React UIs to robust NestJS APIs,
            Odoo customizations, and WordPress solutions — turning complex business problems into clean, reliable software.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            I care about maintainable code, thoughtful UX, and shipping things that actually
            make people's work easier.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 bg-primary text-primary-foreground px-5 py-3 rounded-xl text-sm font-medium hover:bg-brand transition-colors"
          >
            Get in touch
          </a>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-card border border-border rounded-2xl p-5 text-center hover:border-brand hover:-translate-y-1 transition-all"
            >
              <s.icon size={22} className="mx-auto text-brand" />
              <div className="mt-3 text-xl font-bold">{s.value}</div>
              <div className="mt-1 text-xs text-muted-foreground whitespace-pre-line leading-tight">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
