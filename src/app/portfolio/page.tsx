import SmartImage from "@/components/SmartImage";

export const metadata = {
  title: "Portföy",
  description:
    "Ahşap CNC projelerimizden seçkiler: yüksek kaliteli işçilik ve müşteri memnuniyeti.",
};

const projects = [
  "https://source.unsplash.com/1600x900/?cnc,woodworking&sig=1",
  "https://source.unsplash.com/1600x900/?wood,carving&sig=2",
  "https://source.unsplash.com/1600x900/?furniture,wood&sig=3",
  "https://source.unsplash.com/1600x900/?joinery,wood&sig=4",
  "https://source.unsplash.com/1600x900/?laser,engraving,wood&sig=5",
  "https://source.unsplash.com/1600x900/?workshop,wood&sig=6",
];

const testimonials = [
  {
    name: "Müşteri A",
    text: "Hızlı teslimat ve kaliteli işçilik. Kesinlikle tavsiye ederim.",
  },
  { name: "Müşteri B", text: "Beklentilerimizi fazlasıyla karşıladılar." },
  { name: "Müşteri C", text: "Profesyonel ekip ve harika sonuçlar." },
];

export default function PortfolioPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-secondary text-center">
          Portföy
        </h1>
        <p className="mt-3 text-center text-foreground/80 max-w-2xl mx-auto">
          Gerçekleştirdiğimiz projelerden örnekler.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((src, idx) => (
            <div key={idx} className="rounded-lg overflow-hidden border border-black/5 dark:border-white/10">
              <div className="relative h-56">
                <SmartImage src={src} alt={`Proje ${idx + 1}`} label={`Proje ${idx + 1}`} fillParent />
              </div>
              <div className="p-4">
                <p className="text-foreground/80">Ahşap CNC çalışması #{idx + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-xl sm:text-2xl font-semibold text-secondary text-center">
            Müşteri Yorumları
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-lg border border-black/5 dark:border-white/10 bg-white dark:bg-black p-6">
                <p className="text-foreground/80">“{t.text}”</p>
                <p className="mt-4 font-medium text-secondary">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


