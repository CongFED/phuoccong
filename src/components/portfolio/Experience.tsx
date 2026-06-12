import { Section } from "./Section";

const jobs = [
  {
    role: "Full Stack Developer",
    company: "Doctor Check",
    period: "07/2024 — Present",
    desc: "Building healthcare platforms: CRM, HIS, dashboards, Zalo Mini App. API integrations, OTP, role-based access, data synchronization across systems.",
  },
  {
    role: "Fresher Front End Developer",
    company: "DigiBird Corporation",
    period: "2023 — 2024",
    desc: "Developed user-facing websites and integrated APIs with backend systems for corporate clients.",
  },
  {
    role: "Intern Web Developer",
    company: "MID VN Company",
    period: "2022 — 2023",
    desc: "Assisted in building and maintaining web applications, learning production workflows and code review practices.",
  },
  {
    role: "Freelance WordPress Developer",
    company: "Self-employed",
    period: "2021 — 2022",
    desc: "Built and customized WordPress websites and themes for small business clients.",
  },
];

export function Experience() {
  return (
    <Section id="experience" eyebrow="My journey" title="Experience">
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-12">
          {jobs.map((j, i) => (
            <div key={j.role} className={`relative grid md:grid-cols-2 gap-6 ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}>
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-brand ring-4 ring-background" />
              <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 [direction:ltr]"}`}>
                <div className="text-xs font-medium text-brand">{j.period}</div>
                <h3 className="mt-1 font-semibold text-lg">{j.role}</h3>
                <div className="text-sm text-muted-foreground">{j.company}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{j.desc}</p>
              </div>
              <div className="hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
