import type { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
};

export default function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="rounded-lg border border-black/5 dark:border-white/10 bg-white dark:bg-black p-6 h-full">
      {icon && <div className="mb-4 text-primary">{icon}</div>}
      <h3 className="text-lg font-semibold text-secondary">{title}</h3>
      <p className="mt-2 text-foreground/80">{description}</p>
    </div>
  );
}


