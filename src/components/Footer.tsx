import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { NAV_LINKS, PORTFOLIO_INFO } from "@/data/brand";
import { MENU_CATEGORIES } from "@/data/menu";

export function Footer() {
  return (
    <footer className="border-t border-espresso-800 bg-espresso-950 text-ivory-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <BrandMark variant="dark-surface" />
            <p className="max-w-md text-sm leading-relaxed text-ivory-200/85">
              {PORTFOLIO_INFO.footerNotice}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-ivory-50">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory-200/85 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-ivory-50">
              Vitrine de Produtos
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MENU_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/cardapio?categoria=${category.id}`}
                    className="text-ivory-200/85 transition-colors hover:text-gold-400"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ivory-200/15 pt-6 text-xs text-ivory-200/75 sm:flex-row sm:items-center">
          <p>{PORTFOLIO_INFO.topNotice}</p>
          <p>Vitrine exclusiva de produtos · Sem coleta de dados ou pedidos.</p>
        </div>
      </div>
    </footer>
  );
}
