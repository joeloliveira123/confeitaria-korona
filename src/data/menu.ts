import type { PastryImageId } from "./images";

export type MenuCategoryId =
  | "classicos-da-casa"
  | "tortas-de-manteiga"
  | "doces-e-salgados-europeus";

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  subtitle: string;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: MenuCategoryId;
  description: string;
  price: number;
  priceDisplay: string;
  unitLabel?: string;
  dietaryNote?: string;
  flavorNote?: string;
  imageId: PastryImageId;
  featuredOnHome?: boolean;
  searchKeywords: string[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "classicos-da-casa",
    name: "Clássicos da Casa",
    subtitle: "Doces Individuais & Cremes em Camadas",
    description:
      "Porções individuais de massa folhada, mousses suaves e barras clássicas inspiradas nas confeitarias da Europa Central.",
  },
  {
    id: "tortas-de-manteiga",
    name: "Tortas de Manteiga",
    subtitle: "Tortas Inteiras Artesanais",
    description:
      "Tortas festivas em finas camadas de pão de ló, merengues de castanhas e cremes de manteiga equilibrados.",
  },
  {
    id: "doces-e-salgados-europeus",
    name: "Doces e Salgados Europeus",
    subtitle: "Linzers, Rocamboles & Assados Tradicionais",
    description:
      "Tortinhas amanteigadas de frutas, rocamboles recheados em espiral, biscoitos folhados salgados e barras de vitrine.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Clássicos da Casa
  {
    id: "mil-folhas-kremes",
    name: "Mil-folhas (Krémes)",
    categoryId: "classicos-da-casa",
    description:
      "Lâminas crocantes de massa folhada caramelizada recheadas com creme de baunilha sedoso e chantilly leve, finalizadas com açúcar de confeiteiro.",
    price: 26.0,
    priceDisplay: "R$ 26,00",
    imageId: "napoleon-classic",
    featuredOnHome: true,
    searchKeywords: ["mil-folhas", "mil folhas", "kremes", "krémes", "baunilha", "creme", "folhada"],
  },
  {
    id: "mil-folhas-chocolate",
    name: "Mil-folhas de Chocolate",
    categoryId: "classicos-da-casa",
    description:
      "Versão intensa de cacau do clássico mil-folhas, unindo massa folhada crocante a creme de chocolate meio amargo e cobertura espelhada.",
    price: 26.0,
    priceDisplay: "R$ 26,00",
    imageId: "napoleon-chocolate",
    searchKeywords: ["chocolate", "mil-folhas", "cacau", "ganache", "folhada"],
  },
  {
    id: "taca-mousse-mocha",
    name: "Taça de Mousse Mocha",
    categoryId: "classicos-da-casa",
    description:
      "Mousse leve de café expresso e chocolate amargo servida em casquinha estriada de cacau com toque sutil de torra.",
    price: 26.0,
    priceDisplay: "R$ 26,00",
    dietaryNote: "Naturalmente sem glúten",
    imageId: "mocha-mousse-cup",
    searchKeywords: ["mocha", "mousse", "café", "cafe", "sem glúten", "sem gluten", "taça"],
  },
  {
    id: "gerbeaud",
    name: "Gerbeaud (Zserbó)",
    categoryId: "classicos-da-casa",
    description:
      "Clássica barra em camadas de massa macia, geleia artesanal de damasco e nozes tostadas moídas sob cobertura de chocolate amargo.",
    price: 22.0,
    priceDisplay: "R$ 22,00",
    imageId: "gerbeaud-bars",
    searchKeywords: ["gerbeaud", "zserbo", "damasco", "nozes", "chocolate", "barra"],
  },
  {
    id: "quadrado-chocolate-rum",
    name: "Quadrado de Chocolate ao Rum",
    categoryId: "classicos-da-casa",
    description:
      "Pão de ló úmido de cacau intercalado com ganache cremosa aromatizada ao rum e acabamento em raspas de chocolate.",
    price: 26.0,
    priceDisplay: "R$ 26,00",
    imageId: "chocolate-rum-square",
    searchKeywords: ["chocolate", "rum", "quadrado", "ganache"],
  },
  {
    id: "quadrado-amaretto",
    name: "Quadrado de Amaretto",
    categoryId: "classicos-da-casa",
    description:
      "Massa delicada de amêndoas em camadas com creme aveludado de amaretto e cobertura de lâminas de amêndoas tostadas.",
    price: 26.0,
    priceDisplay: "R$ 26,00",
    imageId: "amaretto-square",
    searchKeywords: ["amaretto", "amêndoa", "amendoa", "quadrado"],
  },

  // Tortas de Manteiga
  {
    id: "torta-creme-manteiga",
    name: "Torta de Creme de Manteiga",
    categoryId: "tortas-de-manteiga",
    description:
      "Pão de ló clássico em camadas envolvido por creme de manteiga europeu sedoso, preparado para celebrações e sobremesas em família.",
    price: 195.0,
    priceDisplay: "R$ 195,00",
    unitLabel: "torta inteira",
    flavorNote: "Sabores: chocolate, mocha e variações sazonais",
    imageId: "buttercream-torte",
    searchKeywords: ["torta", "creme de manteiga", "chocolate", "mocha", "sazonal"],
  },
  {
    id: "torta-dobos-hungara",
    name: "Torta Dobos Húngara",
    categoryId: "tortas-de-manteiga",
    description:
      "Ícone da confeitaria europeia com finas camadas douradas de massa, creme rico de chocolate e coroa crocante de caramelo âmbar.",
    price: 210.0,
    priceDisplay: "R$ 210,00",
    unitLabel: "torta inteira",
    imageId: "dobos-torte",
    featuredOnHome: true,
    searchKeywords: ["dobos", "torta", "caramelo", "chocolate", "húngara", "hungara"],
  },
  {
    id: "torta-esterhazy",
    name: "Torta Esterházy",
    categoryId: "tortas-de-manteiga",
    description:
      "Discos delicados de merengue de amêndoas e creme suave, finalizados com amêndoas laminadas tostadas e cobertura clássica marmorizada.",
    price: 210.0,
    priceDisplay: "R$ 210,00",
    unitLabel: "torta inteira",
    dietaryNote: "Naturalmente sem glúten",
    imageId: "esterhazy-torte",
    searchKeywords: ["esterhazy", "esterházy", "torta", "amêndoa", "sem glúten", "merengue"],
  },

  // Doces e Salgados Europeus
  {
    id: "selecao-linzers",
    name: "Seleção de Linzers",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Massa quebradiça tradicional de manteiga assada com compotas artesanais de frutas e castanhas tostadas em sabores clássicos.",
    price: 22.0,
    priceDisplay: "R$ 22,00",
    unitLabel: "cada barra",
    imageId: "linzer-selection",
    featuredOnHome: true,
    searchKeywords: ["linzer", "linzers", "frutas", "castanhas", "compota"],
  },
  {
    id: "linzer-maca",
    name: "Linzer de Maçã",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Base amanteigada recheada com maçãs caramelizadas e especiarias suaves sob treliça dourada polvilhada com açúcar fino.",
    price: 22.0,
    priceDisplay: "R$ 22,00",
    imageId: "apple-linzer",
    searchKeywords: ["maçã", "maca", "linzer", "especiarias"],
  },
  {
    id: "linzer-framboesa-avela",
    name: "Linzer de Framboesa e Avelã",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Compota ácida e vibrante de framboesa equilibrada com massa de avelãs tostadas e pedaços crocantes na cobertura.",
    price: 24.0,
    priceDisplay: "R$ 24,00",
    imageId: "raspberry-hazelnut-linzer",
    searchKeywords: ["framboesa", "avelã", "avela", "linzer", "frutas vermelhas"],
  },
  {
    id: "linzer-abacaxi-nozes",
    name: "Linzer de Abacaxi e Nozes",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Doce compota dourada de abacaxi combinada a nozes tostadas sobre massa tradicional de manteiga.",
    price: 24.0,
    priceDisplay: "R$ 24,00",
    imageId: "pineapple-walnut-linzer",
    searchKeywords: ["abacaxi", "nozes", "linzer"],
  },
  {
    id: "rocambole-nozes",
    name: "Rocambole de Nozes",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Pão doce europeu assado em espiral generosa com recheio abundante de nozes moídas e toque sutil de especiarias.",
    price: 68.0,
    priceDisplay: "R$ 68,00",
    unitLabel: "inteiro",
    imageId: "nut-roll",
    searchKeywords: ["rocambole", "nozes", "bejgli", "pão doce"],
  },
  {
    id: "rocambole-papoula",
    name: "Rocambole de Semente de Papoula",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Tradicional rocambole europeu de massa macia com espiral densa e úmida de sementes de papoula levemente adocicadas.",
    price: 68.0,
    priceDisplay: "R$ 68,00",
    unitLabel: "inteiro",
    imageId: "poppyseed-roll",
    searchKeywords: ["papoula", "rocambole", "bejgli", "semente"],
  },
  {
    id: "tepertos-pogacsa",
    name: "Tepertős Pogácsa",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Biscoitos salgados folhados tradicionais em camadas macias por dentro e topo quadriculado dourado por fora.",
    price: 54.0,
    priceDisplay: "R$ 54,00",
    unitLabel: "pacote com 6 unidades",
    imageId: "tepertos-pogacsa",
    searchKeywords: ["tepertos", "tepertős", "pogacsa", "pogácsa", "salgado", "biscoito"],
  },
  {
    id: "sos-stangli",
    name: "Sós Stangli",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Palitos salgados torcidos e crocantes de massa folhada assada, finalizados com flocos de flor de sal e sementes de cominho.",
    price: 14.0,
    priceDisplay: "R$ 14,00",
    unitLabel: "unidade",
    imageId: "sos-stangli",
    searchKeywords: ["sos", "sós", "stangli", "salgado", "palito", "flor de sal"],
  },
  {
    id: "quadrados-limao",
    name: "Quadrados de Limão",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Creme cítrico intenso de limão assado sobre base crocante amanteigada e polvilhado com açúcar de confeiteiro.",
    price: 22.0,
    priceDisplay: "R$ 22,00",
    imageId: "lemon-squares",
    searchKeywords: ["limão", "limao", "quadrado", "cítrico"],
  },
  {
    id: "brownie-chocolate-belga",
    name: "Brownie de Chocolate Belga",
    categoryId: "doces-e-salgados-europeus",
    description:
      "Quadrado denso e macio preparado com chocolate belga intenso e casquinha fina craquelada.",
    price: 22.0,
    priceDisplay: "R$ 22,00",
    imageId: "belgian-chocolate-brownie",
    searchKeywords: ["brownie", "chocolate belga", "cacau", "quadrado"],
  },
];
