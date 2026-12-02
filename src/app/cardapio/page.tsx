import type { Metadata } from "next";
import { MenuExplorer } from "@/components/MenuExplorer";

export const metadata: Metadata = {
  title: "Cardápio",
  description:
    "Explore os Clássicos da Casa, Tortas de Manteiga e Doces e Salgados Europeus da Confeitaria Korona.",
};

interface CardapioPageProps {
  searchParams: Promise<{ categoria?: string }>;
}

export default async function CardapioPage({ searchParams }: CardapioPageProps) {
  const resolvedParams = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl border-b border-ivory-300 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700">
          Catálogo de Produtos
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-espresso-950 sm:text-5xl">
          Cardápio de Doces &amp; Tortas
        </h1>
        <p className="mt-3 text-base leading-relaxed text-espresso-800">
          Navegue pelas três linhas da vitrine artesanal da Confeitaria Korona:
          clássicos individuais em camadas, tortas festivas de manteiga e
          especialidades europeias doces e salgadas.
        </p>
      </header>

      <div className="mt-10">
        <MenuExplorer
          key={resolvedParams.categoria ?? "all"}
          initialCategory={resolvedParams.categoria}
        />
      </div>
    </div>
  );
}
