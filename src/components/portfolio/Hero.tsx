import { Send, Github, Linkedin, Mail, MouseIcon, ArrowDown } from "lucide-react";
import profile from "@/assets/profileNPC.jpg.asset.json";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 md:pt-40 pb-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_auto_1.1fr] gap-10 md:gap-16 items-center">
        <aside className="hidden md:flex flex-col gap-6 items-center text-muted-foreground">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand transition-colors"><Github size={18} /></a>
          <a href="https://facebook.com/npcong2704" target="_blank" rel="noreferrer" className="hover:text-brand transition-colors"><Linkedin size={18} /></a>
          <a href="mailto:cong.dev.it@gmail.com" className="hover:text-brand transition-colors"><Mail size={18} /></a>
        </aside>

        <div className="md:order-2 order-1 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95]">
            CONG<span className="inline-block ml-2 animate-in">👋</span>
          </h1>
          <div className="flex items-center gap-3 mt-6">
            <span className="h-px w-10 bg-foreground" />
            <p className="text-lg font-medium">Full Stack Developer</p>
          </div>
          <p className="mt-6 max-w-md text-muted-foreground leading-relaxed">
            My fullname is Nguyen Phuoc Cong. I build CRM systems, healthcare platforms,
            and business dashboards with ReactJS, NextJS, NestJS, Node.js, and WordPress — based in Ho Chi Minh City.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-medium hover:bg-brand transition-colors"
            >
              Say Hello
              <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href="#portfolio" className="text-sm font-medium hover:text-brand transition-colors">
              View work →
            </a>
          </div>
        </div>

        <div className="md:order-3 order-0 flex justify-center md:justify-end animate-in fade-in zoom-in-95 duration-700">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-brand/10 blur-2xl" />
            <div className="relative w-64 h-72 md:w-80 md:h-96 overflow-hidden rounded-[42%_58%_46%_54%/55%_44%_56%_45%] ring-1 ring-border shadow-soft">
              <img src={profile.url} alt="Nguyen Phuoc Cong" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="mt-16 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <MouseIcon size={18} />
        Scroll Down
        <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  );
}
