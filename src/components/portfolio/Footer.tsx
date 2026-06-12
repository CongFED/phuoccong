import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="font-display font-bold text-lg">
          NPC<span className="text-brand">.</span>
        </div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Nguyen Phuoc Cong. All rights reserved.</p>
        <div className="flex items-center gap-4 text-muted-foreground">
          <a href="#" className="hover:text-brand transition-colors"><Github size={18} /></a>
          <a href="#" className="hover:text-brand transition-colors"><Linkedin size={18} /></a>
          <a href="mailto:cong.dev.it@gmail.com" className="hover:text-brand transition-colors"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
