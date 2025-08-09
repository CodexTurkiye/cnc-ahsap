export default function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        <p className="text-foreground/80">© {new Date().getFullYear()} CNC Ahşap. Tüm hakları saklıdır.</p>
        <p className="text-foreground/60">Profesyonel CNC ahşap çözümleri.</p>
      </div>
    </footer>
  );
}


