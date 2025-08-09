import Button from "@/components/Button";

export default function PromoRow() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="aspect-video w-full rounded-lg overflow-hidden border border-black/5 dark:border-white/10 bg-black">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/0KFGfJ1V0v8?rel=0&modestbranding=1"
            title="CNC Projects"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-secondary">Fikirlerinizi Hayata Geçirin</h3>
          <p className="mt-3 text-foreground/80">
            CNC makinelerimizle sadece kesim yapmıyorsunuz; mekânları dönüştüren, hikâye anlatan
            parçalar üretiyorsunuz. Tasarım, üretim ve teslim süreçlerinde yanınızdayız.
          </p>
          <ul className="mt-4 space-y-2 text-foreground/80 list-disc list-inside">
            <li>Yüksek hassasiyetli CNC kesim</li>
            <li>Hızlı prototipleme ve seri üretim</li>
            <li>Proje bazlı danışmanlık</li>
          </ul>
          <div className="mt-6">
            <Button href="/services">Hizmetleri İncele</Button>
          </div>
        </div>
      </div>
    </section>
  );
}


