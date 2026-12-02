import Link from "next/link";
import { ArrowRight, Images, Sparkles } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menu";
import { GALLERY_IMAGES } from "@/data/images";
import { IllustrativeMediaFrame } from "@/components/IllustrativeMediaFrame";
import { PastryCard } from "@/components/PastryCard";

export default function HomePage() {
  const featuredItems = MENU_ITEMS.filter((item) => item.featuredOnHome);
  const categoryNameMap = Object.fromEntries(
    MENU_CATEGORIES.map((category) => [category.id, category.name]),
  );
  const galleryPreview = GALLERY_IMAGES.filter((img) =>
    [
      "napoleon-chocolate",
      "esterhazy-torte",
      "gerbeaud-bars",
      "european-pastry-table",
    ].includes(img.id),
  );

  return (
    <div>
      {/* 1. Hero Editorial */}
      <section className="relative overflow-hidden border-b border-ivory-300 bg-espresso-950 text-ivory-50">
        <div className="relative lg:min-h-[600px]">
          <div className="pointer-events-none hidden lg:absolute lg:inset-0 lg:block">
            <IllustrativeMediaFrame
              imageId="hero-napoleon-table"
              aspectClass="h-full w-full"
              imagePositionClass="object-[80%_52%]"
              badgePosition="bottom-right"
              priority
              className="bg-espresso-950"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  "linear-gradient(90deg, rgb(var(--color-espresso-950)) 0%, rgb(var(--color-espresso-950) / 0.94) 36%, rgb(var(--color-espresso-950) / 0.45) 56%, transparent 76%)",
              }}
            />
          </div>

          {/* Mobile e tablet 16:9 */}
          <div className="border-b border-ivory-200/15 lg:hidden">
            <IllustrativeMediaFrame
              imageId="hero-napoleon-table"
              aspectClass="aspect-[16/9] w-full"
              imagePositionClass="object-[72%_52%]"
              badgePosition="bottom-right"
              priority
              className="bg-espresso-950"
            />
          </div>

          <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex max-w-xl flex-col justify-center py-8 sm:py-14 lg:min-h-[600px] lg:py-20">
              <p className="inline-flex w-fit items-center gap-2 rounded-sm border border-gold-400/40 bg-espresso-900/85 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Vitrine Editorial · Confeitaria Artesanal</span>
              </p>

              <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.08] text-ivory-50 sm:mt-6 sm:text-5xl lg:text-[3.45rem]">
                Confeitaria Europeia em Camadas Artesanais.
              </h1>

              <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-ivory-200/95 sm:mt-5 sm:text-lg">
                Mil-folhas de creme de baunilha, tortas clássicas de manteiga e
                assados tradicionais apresentados em uma vitrine digital clara,
                acolhedora e pensada para destacar cada textura.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
                <Link
                  href="/cardapio"
                  className="btn-burgundy px-5 py-3 sm:px-6 sm:py-3.5"
                >
                  <span>Explorar o cardápio</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/galeria"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-ivory-200/45 bg-espresso-900/80 px-5 py-3 text-sm font-medium tracking-wide text-ivory-50 transition-colors hover:border-gold-400 hover:bg-espresso-900 sm:px-6 sm:py-3.5"
                >
                  <Images className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>Ver galeria</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Destaques da Vitrine */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-ivory-300 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700">
              Seleção da Vitrine
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso-950 sm:text-4xl">
              Clássicos Europeus em Destaque
            </h2>
          </div>
          <Link
            href="/cardapio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 transition-colors hover:text-burgundy-800"
          >
            <span>Explorar todos os 19 itens</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {featuredItems.map((item) => (
            <PastryCard
              key={item.id}
              item={item}
              categoryLabel={categoryNameMap[item.categoryId]}
            />
          ))}
        </div>
      </section>

      {/* 3. Técnica e Ofício dos Doces */}
      <section className="border-y border-ivory-300 bg-ivory-200/55">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="patisserie-frame-double overflow-hidden rounded-sm p-2">
              <IllustrativeMediaFrame
                imageId="napoleon-bistro"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700">
              Ofício de Confeitaria
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso-950 sm:text-4xl">
              Massa folhada laminada, cremes equilibrados e tortas festivas.
            </h2>
            <p className="text-base leading-relaxed text-espresso-800">
              Cada criação do catálogo da Confeitaria Korona valoriza técnicas
              clássicas de padaria europeia: massa folhada assada até
              caramelizar, cremes cozidos lentamente com baunilha natural,
              recheios generosos de nozes e papoula e merengues de amêndoas.
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              {MENU_CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={`/cardapio?categoria=${category.id}`}
                  className="patisserie-frame rounded-sm p-3.5 transition-colors hover:border-burgundy-700"
                >
                  <p className="font-serif text-base font-semibold text-espresso-950">
                    {category.name}
                  </p>
                  <p className="mt-1 text-xs text-espresso-700">
                    {category.subtitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Prévia da Galeria de Produtos */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-ivory-300 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700">
              Acervo Visual
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-espresso-950 sm:text-4xl">
              Galeria de Doces &amp; Tortas
            </h2>
          </div>
          <Link
            href="/galeria"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-700 hover:text-burgundy-800"
          >
            <span>Abrir galeria completa (22 fotos)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryPreview.map((img) => (
            <Link
              key={img.id}
              href="/galeria"
              className="patisserie-frame group overflow-hidden rounded-sm transition-shadow hover:shadow-card"
            >
              <IllustrativeMediaFrame
                imageId={img.id}
                aspectClass="aspect-[4/3]"
              />
              <div className="px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy-700">
                  {img.categoryTag}
                </p>
                <p className="mt-0.5 font-serif text-lg font-semibold text-espresso-950">
                  {img.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
