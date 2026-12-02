"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  GALLERY_IMAGES,
  type GalleryPastryItem,
} from "@/data/images";
import { IllustrativeMediaFrame } from "./IllustrativeMediaFrame";

export function GalleryGrid() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerIndexRef = useRef<number | null>(null);

  const activeItem: GalleryPastryItem | null =
    activeIndex !== null ? (GALLERY_IMAGES[activeIndex] ?? null) : null;

  const openAt = (index: number) => {
    lastTriggerIndexRef.current = index;
    setActiveIndex(index);
  };

  const closeModal = () => {
    setActiveIndex(null);
    const restoreIndex = lastTriggerIndexRef.current;
    if (restoreIndex !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[restoreIndex]?.focus();
      });
    }
  };

  const showPrevious = () => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    });
  };

  const showNext = () => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % GALLERY_IMAGES.length;
    });
  };

  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActiveIndex(null);
        const restoreIndex = lastTriggerIndexRef.current;
        if (restoreIndex !== null) {
          requestAnimationFrame(() => {
            triggerRefs.current[restoreIndex]?.focus();
          });
        }
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => {
          if (current === null) return null;
          return (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
        });
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) => {
          if (current === null) return null;
          return (current + 1) % GALLERY_IMAGES.length;
        });
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_IMAGES.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => {
              triggerRefs.current[index] = el;
            }}
            type="button"
            onClick={() => openAt(index)}
            className="patisserie-frame group flex flex-col overflow-hidden rounded-sm text-left transition-shadow duration-200 hover:shadow-patisserie"
            aria-label={`Ampliar imagem de ${item.title}`}
          >
            <div className="relative w-full border-b border-ivory-300">
              <IllustrativeMediaFrame
                imageId={item.id}
                aspectClass="aspect-[4/3]"
              />
              <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-espresso-950/75 text-ivory-50 opacity-90 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy-700">
                  {item.categoryTag}
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-espresso-950">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-espresso-800">
                  {item.caption}
                </p>
              </div>
              <p className="mt-4 text-xs font-medium text-burgundy-700">
                Clique ou pressione Enter para ampliar
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox acessível por teclado */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          aria-describedby="gallery-lightbox-caption"
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-gold-400/40 bg-ivory-50 shadow-2xl">
            <div className="flex items-center justify-between border-b border-ivory-300 bg-ivory-100 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="rounded-sm bg-ivory-200 px-2.5 py-1 text-xs font-semibold text-burgundy-800">
                  {activeItem.badgeText}
                </span>
                <span className="text-xs text-espresso-700">
                  {activeIndex + 1} de {GALLERY_IMAGES.length}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center gap-1.5 rounded-sm border border-ivory-300 bg-ivory-50 px-3 py-1.5 text-xs font-medium text-espresso-950 hover:border-burgundy-700 hover:text-burgundy-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Fechar (Esc)</span>
              </button>
            </div>

            <div className="bg-ivory-200/75">
              <IllustrativeMediaFrame
                imageId={activeItem.id}
                aspectClass="aspect-[16/10] max-h-[60vh] w-full"
                imageFit="contain"
                showBadge={false}
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-ivory-300 bg-ivory-100 p-5 sm:flex-row sm:items-end sm:p-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-burgundy-700">
                  {activeItem.categoryTag}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-serif text-2xl font-semibold text-espresso-950 sm:text-3xl"
                >
                  {activeItem.title}
                </h3>
                <p
                  id="gallery-lightbox-caption"
                  className="max-w-2xl text-sm leading-relaxed text-espresso-800"
                >
                  {activeItem.caption}
                </p>
                <p className="pt-1 text-xs text-espresso-700">
                  {activeItem.tastingLayersNote}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Imagem anterior"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory-300 bg-ivory-50 text-espresso-950 transition-colors hover:border-burgundy-700 hover:text-burgundy-700"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Próxima imagem"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory-300 bg-ivory-50 text-espresso-950 transition-colors hover:border-burgundy-700 hover:text-burgundy-700"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
