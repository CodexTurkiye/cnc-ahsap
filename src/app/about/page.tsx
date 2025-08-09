export const metadata = {
  title: "Hakkımızda",
  description:
    "CNC Ahşap, 2020&apos;den beri ahşap CNC işlerinde uzman bir firmadır. Vizyonumuz ve ekibimiz hakkında bilgi edinin.",
};

const team = [
  { name: "Ali Yılmaz", role: "Kurucu & Üretim Sorumlusu" },
  { name: "Ayşe Demir", role: "Tasarım Uzmanı" },
  { name: "Mehmet Kaya", role: "Proje Yöneticisi" },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-2xl sm:text-3xl font-bold text-secondary text-center">
        Hakkımızda
      </h1>
      <div className="mt-6 space-y-4 max-w-3xl mx-auto text-foreground/85 leading-relaxed">
        <p>
          CNC Ahşap, 2020&apos;den beri ahşap CNC işlerinde uzman bir firmadır. Müşterilerimize
          kalite, hız ve esneklik sunarak, modern üretim teknolojileriyle estetik sonuçlar elde ediyoruz.
        </p>
        <p>
          <strong>Vizyon:</strong> Sürdürülebilir malzemelerle yüksek kalite standartlarında üretim yaparak
          sektörde yenilikçi çözümler sunmak.
        </p>
        <p>
          <strong>Misyon:</strong> Müşteri odaklı yaklaşım ile özgün tasarım ve titiz işçilikle uzun ömürlü
          ürünler üretmek.
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold text-secondary text-center">Ekibimiz</h2>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {team.map((m) => (
            <li key={m.name} className="rounded-lg border border-black/5 dark:border-white/10 p-6 text-center bg-white dark:bg-black">
              <p className="font-medium text-secondary">{m.name}</p>
              <p className="mt-1 text-foreground/70">{m.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


