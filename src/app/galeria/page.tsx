import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PORTFOLIO_INFO } from "@/data/brand";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Galeria visual ilustrativa dos doces, tortas e salgados europeus da Confeitaria Korona.",
};

export default function GaleriaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl border-b border-ivory-300 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700">
          Vitrine Fotográfica
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-espresso-950 sm:text-5xl">
          Galeria de Produtos
        </h1>
        <p className="mt-3 text-base leading-relaxed text-espresso-800">
          Selecione qualquer doce ou torta para abrir a visualização ampliada
          com navegação por teclado e notas de preparo.
        </p>
      </header>

      <div
        role="note"
        className="mt-8 flex items-start gap-3 rounded-sm border border-gold-500/45 bg-ivory-200/80 p-4 text-sm text-espresso-900"
      >
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-burgundy-700"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <strong>Nota de Portfólio:</strong> {PORTFOLIO_INFO.galleryDisclaimer}
        </p>
      </div>

      <div className="mt-10">
        <GalleryGrid />
      </div>
    </div>
  );
}
