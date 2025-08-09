import ContactForm from "@/components/forms/ContactForm";

export const metadata = {
  title: "İletişim",
  description:
    "Adres, telefon ve e-posta bilgilerimiz. İletişim formu ile bize ulaşın.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-2xl sm:text-3xl font-bold text-secondary text-center">
        İletişim
      </h1>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-3">
          <p className="text-foreground/80">
            Adres: <strong>İstanbul, Türkiye</strong>
          </p>
          <p className="text-foreground/80">
            Telefon: <strong>+90 555 555 55 55</strong>
          </p>
          <p className="text-foreground/80">
            E-posta: <strong>info@cncahsap.com</strong>
          </p>
          <div className="aspect-video rounded-lg overflow-hidden border border-black/5 dark:border-white/10">
            <iframe
              title="Google Maps"
              src="https://www.google.com/maps?q=Istanbul%2C%20Turkey&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}


