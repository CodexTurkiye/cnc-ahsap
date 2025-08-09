import type { ReactNode } from "react";

type SectionProps = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  muted?: boolean;
};

export default function Section({ title, subtitle, children, muted = false }: SectionProps) {
  return (
    <section className={muted ? "bg-muted/50" : ""}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {title && (
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary">{title}</h2>
            {subtitle && (
              <p className="mt-3 text-foreground/80">{subtitle}</p>
            )}
          </div>
        )}
        <div className={title ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}


