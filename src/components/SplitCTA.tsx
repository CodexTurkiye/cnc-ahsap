import Image from "next/image";
import Button from "@/components/Button";

type SplitCTAProps = {
  image: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
  reverse?: boolean;
};

export default function SplitCTA({ image, title, text, ctaLabel, ctaHref, reverse = false }: SplitCTAProps) {
  return (
    <section className="py-12">
      <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${reverse ? 'md:[&>div:first-child]:order-2' : ''}`}>
        <div className="relative h-72 sm:h-96 rounded-lg overflow-hidden border border-black/5 dark:border-white/10">
          <Image src={image} alt={title} fill className="object-cover" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-secondary">{title}</h3>
          <p className="mt-3 text-foreground/80">{text}</p>
          <div className="mt-6">
            <Button href={ctaHref}>{ctaLabel}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}


