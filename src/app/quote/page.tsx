import QuoteForm from "@/components/forms/QuoteForm";

export const metadata = {
  title: "Teklif Al",
  description:
    "Projeleriniz için hızlı teklif formu: ad, e-posta, telefon ve proje detaylarını iletin.",
};

export default function QuotePage() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-2xl sm:text-3xl font-bold text-secondary text-center">Teklif Al</h1>
      <p className="mt-3 text-center text-foreground/80">
        Proje detaylarınızı paylaşın, en kısa sürede sizinle iletişime geçelim.
      </p>
      <QuoteForm />
    </section>
  );
}


