import SmartImage from "@/components/SmartImage";

export const metadata = {
  title: "Hizmetler",
  description:
    "Ahşap mobilya, dekorasyon ürünleri ve tabela kesimi hizmetlerimiz hakkında detaylar.",
};

const services = [
  {
    title: "Ahşap Mobilya",
    desc:
      "Özel tasarım ahşap mobilyalar yapıyoruz. Fonksiyonel, dayanıklı ve estetik çözümler sunuyoruz.",
    img: "https://source.unsplash.com/1600x900/?wood,furniture,workshop",
  },
  {
    title: "Dekorasyon Ürünleri",
    desc:
      "Modern ve şık ahşap dekorasyon çözümleri. Mekanınıza uygun özgün tasarımlar üretiyoruz.",
    img: "https://source.unsplash.com/1600x900/?wood,decor,interior",
  },
  {
    title: "Tabela Kesimi",
    desc:
      "İşletmenize özel ahşap tabela üretimi. Kurumsal kimliğinizi yansıtan kaliteli kesimler.",
    img: "https://source.unsplash.com/1600x900/?wood,sign,engraving",
  },
];

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-2xl sm:text-3xl font-bold text-secondary text-center">
        Hizmetlerimiz
      </h1>
      <p className="mt-3 text-center text-foreground/80 max-w-2xl mx-auto">
        CNC teknolojisi ile yüksek hassasiyetli üretim kalitesi ve modern tasarım bir arada.
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-lg overflow-hidden border border-black/5 dark:border-white/10 bg-white dark:bg-black"
          >
            <div className="relative h-48">
              <SmartImage src={s.img} alt={s.title} label={s.title} fillParent />
            </div>
            <div className="p-5">
              <h2 className="text-lg font-semibold text-secondary">{s.title}</h2>
              <p className="mt-2 text-foreground/80">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


