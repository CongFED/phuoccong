import { Section } from "./Section";
import { Code2, Server, Database, Wrench, Cloud, Sparkles } from "lucide-react";

const groups = [
  { icon: Code2, title: "Frontend", items: ["ReactJS", "NextJS", "TypeScript", "Redux", "Ant Design", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3", "SCSS"] },
  { icon: Server, title: "Backend", items: ["NestJS", "Node.js", "REST API", "MVC Architecture", "Web Services", "Odoo Python", "WordPress"] },
  { icon: Database, title: "Database", items: ["SQL Server", "PostgreSQL", "MongoDB", "Firebase"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "GitLab", "Bitbucket", "Vite", "Webpack", "Babel", "NPM", "Yarn"] },
  { icon: Cloud, title: "DevOps", items: ["VPS Hosting", "Env Setup", "Deployment", "Monitoring"] },
  { icon: Sparkles, title: "AI Tools", items: ["ChatGPT", "Claude"] },
];

export function Skills() {
  return (
    <Section id="skills" eyebrow="My technical level" title="Skills">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g) => (
          <div
            key={g.title}
            className="group bg-card border border-border rounded-2xl p-6 hover:border-brand hover:shadow-card transition-all"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-brand-foreground transition-colors">
                <g.icon size={18} />
              </div>
              <h3 className="font-semibold">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
