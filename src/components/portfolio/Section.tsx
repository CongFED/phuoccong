import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 md:mb-16 text-center">
          {eyebrow && (
            <p className="text-sm text-brand font-medium mb-3 tracking-wide uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
