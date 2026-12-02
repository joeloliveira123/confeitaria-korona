import type { MenuItem } from "@/data/menu";
import { PASTRY_IMAGES } from "@/data/images";
import { IllustrativeMediaFrame } from "./IllustrativeMediaFrame";

interface PastryCardProps {
  item: MenuItem;
  categoryLabel?: string;
  onInspect?: (item: MenuItem) => void;
}

export function PastryCard({
  item,
  categoryLabel,
  onInspect,
}: PastryCardProps) {
  const tastingNotes = PASTRY_IMAGES[item.imageId].tastingLayersNote;

  return (
    <article className="patisserie-frame group flex h-full flex-col justify-between overflow-hidden rounded-sm transition-shadow duration-200 hover:shadow-patisserie">
      <div>
        <IllustrativeMediaFrame
          imageId={item.imageId}
          aspectClass="aspect-[4/3]"
          className="border-b border-ivory-300"
        />

        <div className="p-5 sm:p-6">
          {categoryLabel && (
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy-700">
              {categoryLabel}
            </p>
          )}

          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
            <h3 className="min-w-0 font-serif text-2xl font-semibold leading-snug text-espresso-950">
              {item.name}
            </h3>
            <div className="shrink-0">
              <span className="inline-block rounded-sm bg-ivory-200/90 px-2.5 py-1 text-sm font-semibold text-burgundy-800">
                {item.priceDisplay}
              </span>
              {item.unitLabel && (
                <p className="mt-1 text-right text-[11px] text-espresso-700">
                  {item.unitLabel}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-espresso-800">
            {item.description}
          </p>

          {(item.flavorNote || item.dietaryNote) && (
            <div className="mt-4 space-y-2 border-t border-ivory-300/80 pt-3 text-xs">
              {item.flavorNote && (
                <p className="font-medium text-espresso-900">{item.flavorNote}</p>
              )}
              {item.dietaryNote && (
                <p className="inline-block rounded-sm border border-gold-500/40 bg-ivory-50 px-2.5 py-1 font-medium text-espresso-900">
                  {item.dietaryNote}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-ivory-300/70 bg-ivory-50/70 px-5 py-3.5 sm:px-6">
        <span className="line-clamp-1 text-xs text-espresso-700">
          {tastingNotes}
        </span>
        {onInspect && (
          <button
            type="button"
            onClick={() => onInspect(item)}
            className="shrink-0 text-xs font-semibold text-burgundy-700 underline decoration-burgundy-700/40 underline-offset-4 transition-colors hover:text-burgundy-800"
          >
            Detalhes
          </button>
        )}
      </div>
    </article>
  );
}
