import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/data/brand";

interface BrandMarkProps {
  variant?: "light-surface" | "dark-surface";
  href?: string;
}

/**
 * Identidade visual oficial da marca fictícia Confeitaria Korona:
 * combina o selo vetorial autoral (coroa europeia e camadas folhadas)
 * com a tipografia editorial da página, com versões para fundo claro e escuro.
 */
export function BrandMark({
  variant = "light-surface",
  href = "/",
}: BrandMarkProps) {
  const isDark = variant === "dark-surface";
  const emblemSrc = isDark
    ? "/assets/brand/korona-emblem-dark.svg"
    : "/assets/brand/korona-emblem-light.svg";

  const content = BRAND_CONFIG.customLogoSrc ? (
    <Image
      src={BRAND_CONFIG.customLogoSrc}
      alt={BRAND_CONFIG.customLogoAlt}
      width={BRAND_CONFIG.customLogoWidth}
      height={BRAND_CONFIG.customLogoHeight}
      className="h-10 w-auto object-contain sm:h-12"
    />
  ) : (
    <span className="inline-flex min-w-0 items-center gap-2.5 sm:gap-3.5">
      <Image
        src={emblemSrc}
        alt=""
        width={48}
        height={48}
        priority
        className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11"
      />

      <span className="inline-flex min-w-0 flex-col leading-none">
        <span
          className={`font-serif text-lg font-semibold tracking-tight sm:text-2xl ${
            isDark ? "text-ivory-50" : "text-espresso-950"
          }`}
        >
          {BRAND_CONFIG.wordmark}
        </span>
        <span
          className={`mt-1 flex items-center gap-1.5 whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.11em] sm:gap-2 sm:text-[10px] sm:tracking-[0.2em] ${
            isDark ? "text-gold-400" : "text-burgundy-700"
          }`}
        >
          <span
            aria-hidden="true"
            className={`hidden h-px w-4 sm:inline-block ${
              isDark ? "bg-gold-400/70" : "bg-gold-500/80"
            }`}
          />
          <span>{BRAND_CONFIG.tagline}</span>
        </span>
      </span>
    </span>
  );

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-sm py-0.5 transition-opacity hover:opacity-85"
      aria-label={`${BRAND_CONFIG.wordmark} — Página inicial`}
    >
      {content}
    </Link>
  );
}
