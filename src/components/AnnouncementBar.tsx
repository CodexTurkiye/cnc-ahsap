import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-primary text-white text-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center">
        <span className="font-medium tracking-wide">
          Yaz Fırsatı! CNC projelerinde avantajlı fiyatlar.
        </span>
        <Link
          href="/quote"
          className="underline underline-offset-2 hover:no-underline font-semibold"
        >
          Hemen Teklif Al →
        </Link>
      </div>
    </div>
  );
}


