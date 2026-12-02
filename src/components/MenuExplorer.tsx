"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { PASTRY_IMAGES } from "@/data/images";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { IllustrativeMediaFrame } from "./IllustrativeMediaFrame";
import { PastryCard } from "./PastryCard";

type FilterValue = "all" | MenuCategoryId;

interface MenuExplorerProps {
  initialCategory?: string;
}

const VALID_CATEGORIES = new Set<string>(
  MENU_CATEGORIES.map((category) => category.id),
);

export function MenuExplorer({ initialCategory }: MenuExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>(() =>
    initialCategory && VALID_CATEGORIES.has(initialCategory)
      ? (initialCategory as MenuCategoryId)
      : "all",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [glutenFreeOnly, setGlutenFreeOnly] = useState(false);
  const [inspectedItem, setInspectedItem] = useState<MenuItem | null>(null);
  const closeDialogRef = useRef<HTMLButtonElement | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterValue, number> = {
      all: MENU_ITEMS.length,
      "classicos-da-casa": 0,
      "tortas-de-manteiga": 0,
      "doces-e-salgados-europeus": 0,
    };
    for (const item of MENU_ITEMS) {
      counts[item.categoryId] += 1;
    }
    return counts;
  }, []);

  const categoryNameMap = useMemo(
    () =>
      Object.fromEntries(
        MENU_CATEGORIES.map((category) => [category.id, category.name]),
      ),
    [],
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== "all" && item.categoryId !== selectedCategory) {
        return false;
      }
      if (glutenFreeOnly && !item.dietaryNote) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = [
        item.name,
        item.description,
        item.flavorNote ?? "",
        item.dietaryNote ?? "",
        ...item.searchKeywords,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [selectedCategory, glutenFreeOnly, normalizedQuery]);

  const categoriesToDisplay = useMemo(() => {
    if (selectedCategory === "all") return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((cat) => cat.id === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!inspectedItem) return;
    closeDialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setInspectedItem(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectedItem]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setGlutenFreeOnly(false);
  };

  return (
    <div className="space-y-10">
      {/* Barra de busca e filtros */}
      <div className="patisserie-frame rounded-sm p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="menu-search-input" className="sr-only">
              Buscar doces ou tortas por nome ou ingrediente
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-700"
              aria-hidden="true"
            />
            <input
              id="menu-search-input"
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Buscar mil-folhas, dobos, linzer, nozes..."
              className="w-full rounded-sm border border-ivory-300 bg-ivory-50 py-2.5 pl-10 pr-10 text-sm text-espresso-950 placeholder:text-espresso-700/70 focus:border-burgundy-700"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-sm p-1 text-espresso-700 hover:bg-ivory-200 hover:text-espresso-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setGlutenFreeOnly((prev) => !prev)}
              aria-pressed={glutenFreeOnly}
              className={`rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                glutenFreeOnly
                  ? "border-burgundy-700 bg-burgundy-700 text-ivory-50"
                  : "border-ivory-300 bg-ivory-50 text-espresso-800 hover:border-burgundy-700"
              }`}
            >
              Naturalmente sem glúten
            </button>
            <span className="text-xs text-espresso-700" aria-live="polite">
              Exibindo {filteredItems.length} de {MENU_ITEMS.length} itens
            </span>
          </div>
        </div>

        {/* Botões de categoria */}
        <div
          role="group"
          aria-label="Filtrar cardápio por categoria"
          className="mt-4 flex flex-wrap gap-2 border-t border-ivory-300/80 pt-4"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-burgundy-700 text-ivory-50"
                : "border border-ivory-300 bg-ivory-50 text-espresso-800 hover:border-burgundy-700 hover:text-burgundy-700"
            }`}
          >
            Todas as categorias ({categoryCounts.all})
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={isSelected}
                className={`rounded-sm px-4 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-burgundy-700 text-ivory-50"
                    : "border border-ivory-300 bg-ivory-50 text-espresso-800 hover:border-burgundy-700 hover:text-burgundy-700"
                }`}
              >
                {category.name} ({categoryCounts[category.id]})
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de categorias e produtos */}
      {filteredItems.length === 0 ? (
        <div className="patisserie-frame rounded-sm p-10 text-center">
          <h2 className="font-serif text-2xl font-semibold text-espresso-950">
            Nenhum doce encontrado com esse filtro.
          </h2>
          <p className="mt-2 text-sm text-espresso-700">
            Tente limpar a busca ou voltar para todas as categorias da vitrine.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-outline-espresso mt-5"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {categoriesToDisplay.map((category) => {
            const itemsInCat = filteredItems.filter(
              (item) => item.categoryId === category.id,
            );
            if (itemsInCat.length === 0) return null;

            return (
              <section
                key={category.id}
                aria-labelledby={`cat-heading-${category.id}`}
                className="space-y-6"
              >
                <div className="border-b border-ivory-300 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-700">
                    {category.subtitle}
                  </p>
                  <h2
                    id={`cat-heading-${category.id}`}
                    className="mt-1 font-serif text-3xl font-semibold text-espresso-950"
                  >
                    {category.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-espresso-700">
                    {category.description}
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {itemsInCat.map((item) => (
                    <PastryCard
                      key={item.id}
                      item={item}
                      categoryLabel={category.name}
                      onInspect={setInspectedItem}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* Modal de detalhes do produto (focado exclusivamente no doce) */}
      {inspectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pastry-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setInspectedItem(null);
            }
          }}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-sm border border-gold-400/40 bg-ivory-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-ivory-300 bg-ivory-100 px-5 py-3.5">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy-700">
                {categoryNameMap[inspectedItem.categoryId]}
              </span>
              <button
                ref={closeDialogRef}
                type="button"
                onClick={() => setInspectedItem(null)}
                aria-label="Fechar detalhes do produto"
                className="inline-flex items-center gap-1.5 rounded-sm border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-xs font-medium text-espresso-950 hover:border-burgundy-700 hover:text-burgundy-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Fechar (Esc)</span>
              </button>
            </div>

            <div className="bg-ivory-200/70">
              <IllustrativeMediaFrame
                imageId={inspectedItem.imageId}
                aspectClass="aspect-[16/10] max-h-[50vh] w-full"
                imageFit="contain"
              />
            </div>

            <div className="space-y-4 border-t border-ivory-300 bg-ivory-100 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3
                  id="pastry-detail-title"
                  className="font-serif text-3xl font-semibold text-espresso-950"
                >
                  {inspectedItem.name}
                </h3>
                <div className="text-right">
                  <span className="inline-block rounded-sm bg-ivory-200 px-3 py-1 text-base font-semibold text-burgundy-800">
                    {inspectedItem.priceDisplay}
                  </span>
                  {inspectedItem.unitLabel && (
                    <p className="mt-1 text-xs text-espresso-700">
                      {inspectedItem.unitLabel}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-espresso-800">
                {inspectedItem.description}
              </p>

              <div className="rounded-sm border border-ivory-300 bg-ivory-50 p-3.5 text-xs text-espresso-800">
                <p className="font-semibold uppercase tracking-wider text-burgundy-700">
                  Camadas e notas sensoriais
                </p>
                <p className="mt-1">
                  {PASTRY_IMAGES[inspectedItem.imageId].tastingLayersNote}
                </p>
                {inspectedItem.flavorNote && (
                  <p className="mt-1.5 font-medium text-espresso-950">
                    {inspectedItem.flavorNote}
                  </p>
                )}
                {inspectedItem.dietaryNote && (
                  <p className="mt-1.5 font-medium text-burgundy-800">
                    {inspectedItem.dietaryNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
