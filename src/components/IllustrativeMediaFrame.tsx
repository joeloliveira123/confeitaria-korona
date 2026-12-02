import Image from "next/image";
import { PASTRY_IMAGES, type PastryImageId } from "@/data/images";

interface IllustrativeMediaFrameProps {
  imageId: PastryImageId;
  aspectClass?: string;
  imageFit?: "cover" | "contain";
  imagePositionClass?: string;
  badgePosition?: "bottom-left" | "bottom-right";
  priority?: boolean;
  showBadge?: boolean;
  className?: string;
}

/**
 * Renderiza imagem ilustrativa em WebP com dimensões explícitas e selo discreto.
 */
export function IllustrativeMediaFrame({
  imageId,
  aspectClass = "aspect-[4/3]",
  imageFit = "cover",
  imagePositionClass = "object-center",
  badgePosition = "bottom-left",
  priority = false,
  showBadge = true,
  className = "",
}: IllustrativeMediaFrameProps) {
  const asset = PASTRY_IMAGES[imageId];

  return (
    <div
      className={`relative overflow-hidden bg-ivory-200 ${aspectClass} ${className}`}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        priority={priority}
        className={`h-full w-full ${
          imageFit === "contain"
            ? "object-contain p-2 sm:p-4"
            : `object-cover ${imagePositionClass} transition-transform duration-500 ease-out group-hover:scale-[1.03]`
        }`}
      />
      {showBadge && (
        <span
          className={`pointer-events-none absolute bottom-3 z-20 rounded-sm bg-espresso-950/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-ivory-50 backdrop-blur-sm ${
            badgePosition === "bottom-right" ? "right-3" : "left-3"
          }`}
        >
          {asset.badgeText}
        </span>
      )}
    </div>
  );
}
