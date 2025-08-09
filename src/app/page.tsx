import SmartImage from "@/components/SmartImage";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Button from "@/components/Button";
import Section from "@/components/Section";
import FeatureCard from "@/components/FeatureCard";
import PromoRow from "@/components/PromoRow";
import SplitCTA from "@/components/SplitCTA";
import GalleryStrip from "@/components/GalleryStrip";

export const metadata = {
  title: "Anasayfa",
  description:
    "CNC Ahşap işlerinde profesyonel çözümler. Ahşap CNC kesim, dekorasyon ve tabela üretimi.",
};

export default function Home() {
  return (
    <div className="font-sans">
      <AnnouncementBar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary">
        <div className="absolute inset-0 opacity-25">
          <SmartImage src="https://source.unsplash.com/1960x1080/?cnc,wood,workshop" alt="Ahşap işleme atölyesi" label="CNC Ahşap Atölye" fillParent />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-36 text-left">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl">
            CNC Ahşap İşlerinde Profesyonel Çözümler
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl">
            En kaliteli ahşap CNC kesim ve dekorasyon ürünleri ile fark yaratıyoruz.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-block bg-primary text-white px-6 py-3 rounded-md font-medium hover:opacity-90 transition"
            >
              Projenizi bizimle konuşun
            </Link>
          </div>
        </div>
      </section>

      {/* Highlight headline */}
      <section className="border-y border-black/5 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-xl sm:text-2xl font-semibold">
            <span className="text-foreground/80">Atölyeniz için</span>{" "}
            <span className="text-primary">üstün yükseltme</span>
          </h2>
        </div>
      </section>

      {/* Services Highlights */}
      <Section title="Öne Çıkan Hizmetler">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Ahşap Mobilya",
              description: "Özel tasarım ahşap mobilyalar yapıyoruz.",
            },
            {
              title: "Dekorasyon",
              description: "Modern ve şık ahşap dekorasyon çözümleri.",
            },
            {
              title: "Tabela Kesimi",
              description: "İşletmenize özel ahşap tabela üretimi.",
            },
          ].map((s) => (
            <FeatureCard key={s.title} title={s.title} description={s.description} />
          ))}
        </div>
      </Section>

      {/* Promo video + text */}
      <PromoRow />

      {/* Split CTA sections */}
      <SplitCTA
        image="https://source.unsplash.com/1200x800/?cnc,woodworking,machine"
        title="Endüstriyel Kalite, Ulaşılabilir Fiyat"
        text="Proje ölçeğinize göre esnek fiyatlandırma ve hızlı teslimat. Kurumsal müşteriler için özel anlaşmalar."
        ctaLabel="Fiyatlandırma"
        ctaHref="/quote"
      />
      <SplitCTA
        image="https://source.unsplash.com/1200x800/?wood,design,joinery,craft"
        title="Özel Tasarım Desteği"
        text="Tasarım ekibimizle birlikte fikrinizi üretime hazır hale getiriyoruz. 2D/3D modelleme ve malzeme danışmanlığı."
        ctaLabel="İletişime Geç"
        ctaHref="/contact"
        reverse
      />

      {/* Gallery preview */}
      <GalleryStrip />

      {/* Why Us */}
      <Section title="Neden Biz?" subtitle="Kalite, hız ve hassasiyet odaklı üretim anlayışı.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard title="Hassas CNC Kesim" description="Mükemmel yüzey kalitesi ve ölçü hassasiyeti." />
          <FeatureCard title="Dayanıklı Malzemeler" description="Uzun ömürlü, sürdürülebilir ve güvenilir." />
          <FeatureCard title="Zamanında Teslim" description="Söz verdiğimiz tarihte, beklediğiniz kalite." />
        </div>
      </Section>

      {/* Process */}
      <Section muted title="Üretim Süreci" subtitle="İhtiyacınızı anlayıp, tasarlayıp, üretiyoruz.">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          {[
            { step: "01", title: "Keşif", text: "İhtiyaç ve beklentilerin analizi" },
            { step: "02", title: "Tasarım", text: "3D/2D modelleme ve doğrulama" },
            { step: "03", title: "Üretim", text: "CNC kesim ve yüzey işlemleri" },
            { step: "04", title: "Teslim", text: "Kalite kontrol ve montaj" },
          ].map((p) => (
            <div key={p.step} className="rounded-lg border border-black/5 dark:border-white/10 p-6 bg-white dark:bg-black">
              <div className="text-primary font-bold">{p.step}</div>
              <div className="mt-2 font-semibold text-secondary">{p.title}</div>
              <p className="mt-1 text-foreground/80">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Stats + CTA */}
      <Section title="Rakamlara Dökülen Tecrübe">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "+150", label: "Tamamlanan Proje" },
            { value: "+50", label: "Kurumsal Müşteri" },
            { value: "%98", label: "Memnuniyet" },
            { value: "7/24", label: "Destek" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-secondary">{s.value}</div>
              <div className="text-foreground/70">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/quote" variant="primary">Teklif Al</Button>
        </div>
      </Section>
    </div>
  );
}
