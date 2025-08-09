"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Anasayfa" },
  { href: "/services", label: "Hizmetler" },
  { href: "/portfolio", label: "Portföy" },
  { href: "/about", label: "Hakkımızda" },
  { href: "/contact", label: "İletişim" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-secondary text-white border-b border-black/10">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg text-white">
          CNC Ahşap
        </Link>
        <button
          aria-label="Menüyü Aç/Kapat"
          className="md:hidden p-2 rounded hover:bg-white/10"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block w-6 h-0.5 bg-white mb-1" />
          <span className="block w-6 h-0.5 bg-white mb-1" />
          <span className="block w-6 h-0.5 bg-white" />
        </button>

        <ul className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`transition-colors hover:text-primary ${
                    isActive ? "text-primary" : "text-white/90"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden md:block">
          <Link
            href="/quote"
            className="inline-flex items-center justify-center rounded-md bg-primary text-white font-medium px-4 py-2 hover:opacity-90"
          >
            Teklif Al
          </Link>
        </div>
      </nav>
      {open && (
        <div className="md:hidden border-t border-black/10">
          <ul className="px-4 py-2 space-y-1 bg-secondary/95 text-white">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-2 py-2 rounded hover:bg-white/10 ${
                      isActive ? "text-primary" : "text-white/90"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}


