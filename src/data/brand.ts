export interface BrandConfig {
  wordmark: string;
  tagline: string;
  /**
   * Opcional: adicione um arquivo SVG ou PNG em `public/assets/brand/`
   * e informe o caminho abaixo para substituir o logotipo tipográfico + emblema.
   */
  customLogoSrc: string | null;
  customLogoAlt: string;
  customLogoWidth: number;
  customLogoHeight: number;
}

export const BRAND_CONFIG: BrandConfig = {
  wordmark: "Confeitaria Korona",
  tagline: "Doces Europeus Artesanais",
  customLogoSrc: null,
  customLogoAlt: "Logotipo da Confeitaria Korona",
  customLogoWidth: 220,
  customLogoHeight: 56,
};

export const PORTFOLIO_INFO = {
  creator: "Joel Oliveira",
  topNotice: "Projeto de portfólio por Joel Oliveira · Marca e catálogo fictícios",
  footerNotice:
    "Conceito visual e vitrine digital de produtos criado por Joel Oliveira para portfólio. Marca fictícia, sem atendimento comercial ou processamento de pedidos.",
  galleryDisclaimer:
    "Todas as fotografias exibidas neste projeto foram geradas por IA exclusivamente para apresentação visual dos produtos em portfólio.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Início" },
  { href: "/cardapio", label: "Cardápio" },
  { href: "/galeria", label: "Galeria" },
] as const;
