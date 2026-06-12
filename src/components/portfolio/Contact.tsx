import { Section } from "./Section";
import { Mail, MapPin, Phone, Send, Calendar, User, Facebook } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Message sent! I'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact me">
      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <div className="space-y-4">
          <ContactItem icon={Calendar} title="Date of Birth" value="27/04/2002" />
          <ContactItem icon={User} title="Gender" value="Nam" />
          <ContactItem icon={Phone} title="Phone" value="0869154692" />
          <ContactItem icon={Mail} title="Email" value="cong.dev.it@gmail.com" />
          <ContactItem icon={Facebook} title="Facebook" value="facebook.com/npcong2704/" />
          <ContactItem icon={MapPin} title="Address" value="186/78 Nguyễn Sơn, Tân Phú, TP Hồ Chí Minh" />
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <Field label="Message" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} />
          <button
            type="submit"
            className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-sm font-medium hover:bg-brand transition-colors"
          >
            Send Message
            <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </form>
      </div>
    </Section>
  );
}

function ContactItem({ icon: Icon, title, value }: { icon: typeof Mail; title: string; value: string }) {
  return (
    <div className="flex items-start gap-4 p-5 rounded-2xl border border-border hover:border-brand transition-colors">
      <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-brand">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground mt-0.5">{value}</div>
      </div>
    </div>
  );
}

function Field({
  label, value, onChange, type = "text", textarea = false,
}: { label: string; value: string; onChange: (v: string) => void; type?: string; textarea?: boolean }) {
  const cls =
    "w-full bg-card border border-border rounded-xl px-4 py-3 text-sm outline-none focus:border-brand transition-colors";
  return (
    <label className="block">
      <span className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</span>
      {textarea ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />
      )}
    </label>
  );
}
