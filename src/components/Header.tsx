"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NAV_LINKS, PORTFOLIO_INFO } from "@/data/brand";

export function Header() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileMenuOpen = openPathname === pathname;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300 bg-ivory-50/95 backdrop-blur-md">
      {/* Faixa discreta de portfólio */}
      <div className="border-b border-ivory-300/70 bg-ivory-200/80 px-4 py-1.5 text-center text-xs text-espresso-800">
        <span>{PORTFOLIO_INFO.topNotice}</span>
      </div>

      {/* Navegação principal */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandMark variant="light-surface" />

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-burgundy-700"
                    : "text-espresso-800 hover:text-burgundy-700"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-burgundy-700"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cardapio"
            className="btn-burgundy hidden px-4 py-2.5 text-xs sm:inline-flex sm:text-sm"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Ver cardápio</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory-300 bg-ivory-100 text-espresso-950 transition-colors hover:border-burgundy-700 hover:text-burgundy-700 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-ivory-300 bg-ivory-100 px-4 py-5 shadow-patisserie lg:hidden"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-ivory-200 text-burgundy-700"
                      : "text-espresso-900 hover:bg-ivory-200/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-ivory-300 pt-4">
            <Link href="/cardapio" className="btn-burgundy w-full justify-center">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Explorar os 19 produtos</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
