import { Section } from "./Section";
import { GraduationCap, BadgeCheck } from "lucide-react";

export function Education() {
  return (
    <Section id="education" eyebrow="My background" title="Education & Certifications">
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-2xl p-7 hover:border-brand transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-brand">
              <GraduationCap size={20} />
            </div>
            <h3 className="font-semibold">Education</h3>
          </div>
          <div className="text-sm text-brand font-medium">2020 — 2024</div>
          <h4 className="mt-1 font-semibold">HCMC University of Technology and Education</h4>
          <p className="text-sm text-muted-foreground mt-1">B.Sc in Software Engineering · GPA 3.1</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-7 hover:border-brand transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-brand">
              <BadgeCheck size={20} />
            </div>
            <h3 className="font-semibold">Certifications</h3>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              <span>Full Stack Web Development — ReactJS & NestJS</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              <span>Odoo Framework Development</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              <span>TypeScript & Modern JavaScript</span>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
