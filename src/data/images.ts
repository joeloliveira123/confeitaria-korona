export type ImageAssetStatus = "ready" | "pending_asset";

export interface PastryImageAsset {
  id: string;
  title: string;
  categoryTag: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  tastingLayersNote: string;
  isAiGenerated: true;
  badgeText: string;
  featuredInGallery: boolean;
}

/**
 * Registro central de imagens ilustrativas da Confeitaria Korona (portfólio).
 * Cada item do cardápio e seção editorial utiliza uma imagem exclusiva em `.webp`.
 */
export const PASTRY_IMAGES = {
  "hero-napoleon-table": {
    id: "hero-napoleon-table",
    title: "Mil-folhas Krémes na Mesa de Confeitaria",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/hero-napoleon-table.webp",
    width: 1376,
    height: 768,
    alt: "Fatia de mil-folhas Krémes com massa folhada dourada, creme de baunilha e chantilly sobre mesa de madeira escura e mármore",
    caption:
      "Massa folhada crocante envolvendo creme de baunilha e chantilly leve sob luz natural lateral.",
    tastingLayersNote:
      "Massa folhada caramelizada · Creme de baunilha · Chantilly leve",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "napoleon-classic": {
    id: "napoleon-classic",
    title: "Mil-folhas (Krémes)",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/napoleon-classic.webp",
    width: 1200,
    height: 896,
    alt: "Mil-folhas clássico individual servido em prato de porcelana marfim sobre linho claro",
    caption:
      "Mil-folhas clássico individual: creme sedoso de baunilha entre lâminas crocantes de massa folhada.",
    tastingLayersNote:
      "Lâminas de massa folhada · Creme de baunilha · Açúcar de confeiteiro",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "napoleon-chocolate": {
    id: "napoleon-chocolate",
    title: "Mil-folhas de Chocolate",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/napoleon-chocolate.webp",
    width: 1200,
    height: 896,
    alt: "Mil-folhas de chocolate em camadas de massa folhada, creme de cacau e cobertura brilhante de ganache",
    caption:
      "Mil-folhas de chocolate: massa folhada crocante intercalada com creme intenso de cacau e glaçagem escura.",
    tastingLayersNote:
      "Massa folhada dourada · Creme de chocolate · Glaçagem de cacau",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "mocha-mousse-cup": {
    id: "mocha-mousse-cup",
    title: "Taça de Mousse Mocha",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/mocha-mousse-cup.webp",
    width: 1200,
    height: 900,
    alt: "Taça individual de mousse de café e chocolate em casquinha estriada de chocolate amargo",
    caption:
      "Taça de mousse mocha: mousse aerada de expresso e chocolate em casca estriada de cacau.",
    tastingLayersNote:
      "Casquinha de chocolate amargo · Mousse de café e chocolate · Cacau polvilhado",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "gerbeaud-bars": {
    id: "gerbeaud-bars",
    title: "Gerbeaud (Zserbó)",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/gerbeaud-bars.webp",
    width: 1200,
    height: 900,
    alt: "Barras de Gerbeaud empilhadas com camadas de damasco e nozes sob cobertura brilhante de chocolate amargo",
    caption:
      "Gerbeaud: camadas macias intercaladas com geleia de damasco e nozes moídas sob cobertura de chocolate.",
    tastingLayersNote:
      "Massa amanteigada · Geleia de damasco · Nozes moídas · Chocolate amargo",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "chocolate-rum-square": {
    id: "chocolate-rum-square",
    title: "Quadrado de Chocolate ao Rum",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/chocolate-rum-square.webp",
    width: 1200,
    height: 900,
    alt: "Quadrado individual de pão de ló de cacau com ganache ao rum, glaçagem espelhada e raspas de chocolate",
    caption:
      "Quadrado de chocolate ao rum: camadas de cacau e ganache aromática com acabamento espelhado.",
    tastingLayersNote:
      "Massa de cacau · Ganache ao rum · Cobertura espelhada e raspas",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "amaretto-square": {
    id: "amaretto-square",
    title: "Quadrado de Amaretto",
    categoryTag: "Clássicos da Casa",
    src: "/images/pastries/amaretto-square.webp",
    width: 1200,
    height: 900,
    alt: "Quadrado individual de massa de amêndoas em camadas com creme de amaretto e amêndoas laminadas tostadas",
    caption:
      "Quadrado de amaretto: camadas sutis de amêndoas com creme aveludado e amêndoas laminadas.",
    tastingLayersNote:
      "Massa de amêndoas · Creme de amaretto · Lâminas de amêndoas tostadas",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "buttercream-torte": {
    id: "buttercream-torte",
    title: "Torta de Creme de Manteiga",
    categoryTag: "Tortas de Manteiga",
    src: "/images/pastries/buttercream-torte.webp",
    width: 1200,
    height: 900,
    alt: "Torta inteira de creme de manteiga de chocolate e mocha sobre boleira com fatia servida ao lado",
    caption:
      "Torta de creme de manteiga europeu em espirais de chocolate e café mocha.",
    tastingLayersNote:
      "Pão de ló de chocolate · Creme de manteiga mocha · Rosetas clássicas",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "dobos-torte": {
    id: "dobos-torte",
    title: "Torta Dobos Húngara",
    categoryTag: "Tortas de Manteiga",
    src: "/images/pastries/dobos-torte.webp",
    width: 988,
    height: 668,
    alt: "Torta Dobos húngara inteira com cobertura de caramelo âmbar acompanhada de fatia em camadas",
    caption:
      "Torta Dobos húngara: finas camadas douradas alternadas com creme de chocolate e coroa de caramelo.",
    tastingLayersNote:
      "Camadas de pão de ló · Creme de manteiga de chocolate · Caramelo âmbar",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "esterhazy-torte": {
    id: "esterhazy-torte",
    title: "Torta Esterházy",
    categoryTag: "Tortas de Manteiga",
    src: "/images/pastries/esterhazy-torte.webp",
    width: 1200,
    height: 900,
    alt: "Torta Esterházy inteira e fatiada com discos de merengue de amêndoas, laterais em amêndoas laminadas e cobertura marmorizada",
    caption:
      "Torta Esterházy: merengue de amêndoas e creme suave envoltos em cobertura clássica marmorizada.",
    tastingLayersNote:
      "Merengue de amêndoas · Creme de avelã · Cobertura marmorizada e amêndoas",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "linzer-selection": {
    id: "linzer-selection",
    title: "Seleção de Linzers Artesanais",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/linzer-selection.webp",
    width: 1200,
    height: 900,
    alt: "Travessa com três barras de Linzer lado a lado: maçã à esquerda, framboesa com avelã ao centro e abacaxi com nozes à direita",
    caption:
      "Três combinações clássicas lado a lado: maçã com especiarias, framboesa com avelã e abacaxi com nozes.",
    tastingLayersNote:
      "Linzer de Maçã · Framboesa e Avelã · Abacaxi e Nozes",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "apple-linzer": {
    id: "apple-linzer",
    title: "Linzer de Maçã",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/apple-linzer.webp",
    width: 1200,
    height: 900,
    alt: "Barra individual de Linzer de maçã com maçãs caramelizadas e treliça de massa amanteigada polvilhada com açúcar",
    caption:
      "Linzer de maçã: massa amanteigada recheada com maçãs cozidas e especiarias suaves.",
    tastingLayersNote:
      "Massa quebradiça de manteiga · Maçãs caramelizadas · Trama dourada",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "raspberry-hazelnut-linzer": {
    id: "raspberry-hazelnut-linzer",
    title: "Linzer de Framboesa e Avelã",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/raspberry-hazelnut-linzer.webp",
    width: 1200,
    height: 900,
    alt: "Barra individual de Linzer de framboesa com avelãs tostadas sobre massa amanteigada em prato de porcelana",
    caption:
      "Linzer de framboesa e avelã: acidez vibrante da framboesa equilibrada por avelãs tostadas.",
    tastingLayersNote:
      "Massa com avelãs · Compota de framboesa · Avelãs tostadas inteiras",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "pineapple-walnut-linzer": {
    id: "pineapple-walnut-linzer",
    title: "Linzer de Abacaxi e Nozes",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/pineapple-walnut-linzer.webp",
    width: 1200,
    height: 900,
    alt: "Barra individual de Linzer de abacaxi dourado e nozes tostadas sobre prato de cerâmica",
    caption:
      "Linzer de abacaxi e nozes: compota dourada de abacaxi combinada a nozes tostadas crocantes.",
    tastingLayersNote:
      "Massa tradicional · Compota de abacaxi · Nozes tostadas",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "nut-roll": {
    id: "nut-roll",
    title: "Rocambole de Nozes",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/nut-roll.webp",
    width: 1200,
    height: 900,
    alt: "Rocambole europeu de nozes fatiado sobre papel manteiga exibindo espiral farta de recheio de nozes",
    caption:
      "Rocambole de nozes: espiral generosa de nozes moídas e especiarias envolta em massa dourada.",
    tastingLayersNote:
      "Massa assada brilhante · Espiral abundante de nozes temperadas",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "poppyseed-roll": {
    id: "poppyseed-roll",
    title: "Rocambole de Semente de Papoula",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/poppyseed-roll.webp",
    width: 1200,
    height: 900,
    alt: "Rocambole tradicional de semente de papoula fatiado revelando recheio denso escuro em espiral",
    caption:
      "Rocambole de semente de papoula: receita clássica de confeitaria centro-europeia com recheio rico e úmido.",
    tastingLayersNote:
      "Massa dourada tradicional · Recheio adocicado de sementes de papoula",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "tepertos-pogacsa": {
    id: "tepertos-pogacsa",
    title: "Tepertős Pogácsa",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/tepertos-pogacsa.webp",
    width: 1200,
    height: 900,
    alt: "Biscoitos salgados folhados Tepertős Pogácsa dourados e quadriculados no topo em prato de cerâmica",
    caption:
      "Tepertős Pogácsa: biscoitos salgados em camadas folhadas com topo quadriculado crocante.",
    tastingLayersNote:
      "Massa folhada salgada · Superfície quadriculada assada",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "sos-stangli": {
    id: "sos-stangli",
    title: "Sós Stangli",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/sos-stangli.webp",
    width: 1200,
    height: 900,
    alt: "Palitos salgados torcidos Sós Stangli assados até dourar com flocos de sal marinho e cominho",
    caption:
      "Sós Stangli: palitos salgados crocantes finalizados com flor de sal e sementes aromáticas.",
    tastingLayersNote:
      "Massa folhada torcida · Flocos de sal e sementes de cominho",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "lemon-squares": {
    id: "lemon-squares",
    title: "Quadrados de Limão",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/lemon-squares.webp",
    width: 1200,
    height: 900,
    alt: "Quadrados de creme de limão sobre base amanteigada polvilhados com açúcar de confeiteiro",
    caption:
      "Quadrados de limão: equilíbrio cítrico vibrante sobre base crocante amanteigada.",
    tastingLayersNote:
      "Base amanteigada · Creme cítrico de limão · Açúcar de confeiteiro",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "belgian-chocolate-brownie": {
    id: "belgian-chocolate-brownie",
    title: "Brownie de Chocolate Belga",
    categoryTag: "Doces e Salgados Europeus",
    src: "/images/pastries/belgian-chocolate-brownie.webp",
    width: 1200,
    height: 900,
    alt: "Quadrados densos de brownie de chocolate belga com casquinha craquelada sobre prato de cerâmica",
    caption:
      "Brownie de chocolate belga: textura úmida e intensa de cacau com casquinha fina crocante.",
    tastingLayersNote:
      "Chocolate belga intenso · Miolo úmido · Casquinha craquelada",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "european-pastry-table": {
    id: "european-pastry-table",
    title: "Mesa de Confeitaria Europeia",
    categoryTag: "Vitrine Editorial",
    src: "/images/pastries/european-pastry-table.webp",
    width: 1200,
    height: 900,
    alt: "Mesa posta com variedade de doces europeus: Gerbeaud, taças de mousse, quadrados de chocolate, quadrados de limão e café expresso",
    caption:
      "Composição editorial reunindo clássicos de vitrine servidos em porcelana europeia.",
    tastingLayersNote:
      "Gerbeaud · Taças de Mousse · Quadrados de Chocolate · Limão",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
  "napoleon-bistro": {
    id: "napoleon-bistro",
    title: "Pausa de Café e Krémes",
    categoryTag: "Ofício Artesanal",
    src: "/images/pastries/napoleon-bistro.webp",
    width: 1376,
    height: 768,
    alt: "Mesa de confeitaria europeia com mil-folhas em prato rústico, guardanapo de linho com borda bordô e luz natural de manhã",
    caption:
      "Atmosfera tranquila de confeitaria clássica destacando textura folhada e preparo cuidadoso.",
    tastingLayersNote:
      "Mesa de madeira e mármore · Linho com acabamento bordô · Luz lateral",
    isAiGenerated: true,
    badgeText: "Imagem ilustrativa",
    featuredInGallery: true,
  },
} as const satisfies Record<string, PastryImageAsset>;

export type PastryImageId = keyof typeof PASTRY_IMAGES;

export interface GalleryPastryItem extends PastryImageAsset {
  id: PastryImageId;
}

export const GALLERY_IMAGES: GalleryPastryItem[] = (
  Object.keys(PASTRY_IMAGES) as PastryImageId[]
)
  .filter((id) => PASTRY_IMAGES[id].featuredInGallery)
  .map((id) => ({
    ...PASTRY_IMAGES[id],
    id,
  }));
