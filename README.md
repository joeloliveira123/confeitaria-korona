# Confeitaria Korona — Vitrine Editorial para Portfólio

> Projeto conceitual de portfólio desenvolvido por **Joel Oliveira**.
> Marca, catálogo e imagens ilustrativas criados exclusivamente para demonstração de design e front-end, sem contatos comerciais ou processamento de pedidos.

**Demo online:** https://confeitaria-korona.vercel.app

![Página inicial da Confeitaria Korona](docs/previews/desktop-home.png)

---

## 1. Instalação e Execução Local

```bash
git clone https://github.com/joeloliveira123/confeitaria-korona.git
cd confeitaria-korona
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Build de Produção e Verificações

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## 2. Estrutura do Projeto

| Módulo | Arquivo | Descrição |
| :--- | :--- | :--- |
| Identidade da marca fictícia | `src/data/brand.ts` | Nome, slogan, links de navegação e avisos de portfólio |
| Catálogo de produtos | `src/data/menu.ts` | 3 categorias e 19 doces/tortas com preços em `R$` |
| Acervo de imagens `.webp` | `src/data/images.ts` | 22 fotografias ilustrativas únicas mapeadas em `public/images/pastries/` |
| Logo e favicon | `public/assets/brand/`, `src/app/icon.svg` | Brasão vetorial em SVG (claro, escuro e horizontal) |
| Tema e tokens CSS | `src/app/globals.css` | Paleta em marfim, expresso, borgonha e dourado suave |
| Páginas | `src/app/` | Início (`/`), Cardápio (`/cardapio`), Galeria (`/galeria`) |

---

## 3. Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · Lucide React · Vercel

---

## 4. Prévias

| Cardápio | Galeria | Mobile |
| :---: | :---: | :---: |
| ![Cardápio](docs/previews/desktop-cardapio.png) | ![Galeria](docs/previews/desktop-galeria.png) | ![Mobile](docs/previews/mobile-home.png) |

---

> As imagens de produtos são ilustrativas e foram geradas por IA para este conceito.
