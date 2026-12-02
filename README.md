# DS-GoodCasting

Storybook: <https://kodatoamee.github.io/DS-SAE-PROJETOS-Design-System-Files-DS-GOODCASTING/>

Design system da **Good Casting** em React 19 + Tailwind v4, documentado no Storybook 10. Identidade do brandbook Good Casting: preto, branco e Azul Tiffany `#81D8D0`, logotipo do brandbook; tipo do DS: Bodoni Moda + Public Sans. Tons de apoio e feedback herdados do app anterior da Good Casting.

## Rodar

```powershell
npm install              # dependências (não gera dist; use npm run build)
npm run dev              # Storybook em http://localhost:6017
npm run build            # biblioteca em dist/lib (JS + CSS + .d.ts)
npm run build-storybook  # Storybook estático em storybook-static
npm run typecheck
```

## Estrutura

```
tokens/tokens.json         fonte canônica (W3C DTCG)
src/styles/theme.css       tema: primitivas -> semânticas [data-theme] -> @theme
src/index.ts               API pública (o que o pacote exporta; os tipos saem daqui)
src/lib-entry.ts           entrada do build: index.ts + import do theme.css (vira dist/lib/ds-goodcasting.css)
src/lib/cn.ts              cn(), focusRing e focusOpaque (interno)
src/lib/env.ts             isDevEnv(): avisos só em desenvolvimento (interno, fora da API pública)
src/lib/overlay.ts         pilha de sobreposições, trava de scroll, foco preso, tema dos portais (usePortalTheme)
src/assets/brand           SVGs oficiais da marca (logotipo e monograma)
src/components/icon        Icon (React Icons: Circum + Phosphor Light, 20px)
src/components/brand       Logo, Monogram (vetores oficiais da marca em src/assets/brand)
src/components/actions     Button, IconButton, Link, ViewSelector, ButtonGroup
src/components/form        FormField, FieldMessage, TextField, TextArea, Select, SearchField, Checkbox, Radio, Switch, ChipSelector, NumberStepper
src/components/nav         Header, MenuDrawer, Tabs, Breadcrumbs, Pagination, Footer, SkipLink, Stepper
src/components/content     MediaPlaceholder, FeeLabel, StatusBadge, Tag, CastingCard, TalentCard, CardGrid, Carousel, Modal, Drawer, Accordion, Toast, Skeleton, Divider, Banner
src/stories                Introdução, Fundações (com Tema: ilhas e portais), Padrões/Telas (telas compostas)
.storybook/                configuração do Storybook; public/ptbr-ui.js traduz a interface para pt-BR
.github/workflows/         storybook-pages.yml (Storybook no GitHub Pages) e release.yml (.tgz na GitHub Release)
vite.config.ts             build da biblioteca em dist/lib; tipos com tsconfig.build.json (dts-bundle-generator)
CHANGELOG.md               mudanças por versão
CONTRATO.md                regras para quem escreve componente
GOVERNANCA.md              contribuição, versionamento, métricas
```

## Fundações

| | Valor |
|---|---|
| Marca | Azul Tiffany `#81D8D0` · preto `#000000` · branco; circuito `#00FFFF` (decorativo); azul-noite `#022330` (branco sobre ele 16,3:1) e azul-petróleo `#043C50` (branco sobre ele 11,9:1): fundo alternativo das versões em branco do logotipo; medidos no brandbook, não declarados |
| Texto de marca | `brand-text`: `#057571` no claro (5,5:1 sobre branco), Tiffany `#81D8D0` no escuro (12,7:1 sobre preto) |
| Tema escuro | espelho do claro: cinzas com o mesmo contraste contra o preto que os do claro têm contra o branco; Tiffany, feedback e cores do logotipo não invertem; overlay branco a 42%; sombra vira contorno de 1px. Tabela dos dois temas em Fundações › Cor |
| Contraste no Tiffany | texto só preto: `#000` sobre `#81D8D0` 12,7:1; branco sobre Tiffany 1,7:1 (proibido) |
| Feedback | preenchimento igual nos dois temas: erro `#DC3535` · sucesso `#2CA54E` · atenção `#BCAA09` · info `#3A75E9`. Texto no claro: `#C62828` · `#1E7E3E` · `#8A6D00` · `#2F62D0`; no escuro: `#FF6B63` · `#6FD08A` · `#CDBB2A` · `#7EBFFD` |
| Logotipo | mínimo 120 px (brandbook p. 15), recomendado 200 px. Abaixo disso (Header, avatar, favicon), use o `Monogram`. `Monogram`: `variant="simbolo"` (padrão, só a pílula GD) ou `"completa"` (com “Casting” e ®, só em tamanhos grandes). Mínimo do monograma: pendente da marca. |
| Tipo | Bodoni Moda (títulos) + Public Sans (resto); 10 · 12 · 13 · 14 · 15 · 16 · 18 · 20 · 28 px |
| Raio | 4 · 6 · 10 · 12 (controles) · 16 · 24 · pílula |
| Espaço | base 4px |
| Controles | botão 40 / 48 / 56, campo 40, toque 44 |
| Movimento | 200 · 300 · 500ms (`--gc-duration-fast`, `-base`, `-slow`), curva `ease-gc`; pulso 1600ms |
| Breakpoints | `md` 768 · `lg` 1024 · `xl` 1280 · `2xl` 1920 (não existe `sm`) |

## Consumir

Requisitos: React 19 (`react` e `react-dom` `^19.0.0`) e, só se usar `theme.css`, Tailwind v4.

O pacote é privado (não está no npm). Cada versão sai como `.tgz` anexado à GitHub Release da tag `vX.Y.Z`, já com `dist/lib`; a instalação não roda script nem baixa devDependencies:

```powershell
npm install https://github.com/KodatoAmee/DS-SAE-PROJETOS-Design-System-Files-DS-GOODCASTING/releases/download/v<versão>/ds-goodcasting-<versão>.tgz
```

No npm 12, a opção `allow-remote` passou a valer `none` por padrão e bloqueia dependência por URL. Libere com `allow-remote=root` (só as URLs declaradas no `package.json` do app), no `.npmrc` do app ou com `--allow-remote=root` no comando. Alternativa: guarde o `.tgz` em `vendor/` e instale como arquivo (`file:`; `allow-file` segue `all` no npm 12):

```powershell
npm install ./vendor/ds-goodcasting-<versão>.tgz
```

Instalação via git (`github:…`) não é suportada: o pacote viria sem `dist/lib`.

Importar `ds-goodcasting` traz só JS e tipos, nenhum CSS: o app importa o CSS explicitamente, por um dos dois caminhos abaixo. Os tipos são um único `dist/lib/index.d.ts` e funcionam com `moduleResolution` `bundler`, `node16` e `nodenext`, também com `skipLibCheck: false`. O pacote é só ESM: para usar a partir de CommonJS, veja ESM e CommonJS, no fim desta seção.

Sem Tailwind no app, importe o CSS compilado uma vez, na entrada do app:

```tsx
import "ds-goodcasting/styles.css";
import { Button } from "ds-goodcasting";
```

Em TypeScript com `noUncheckedSideEffectImports`, o `import "ds-goodcasting/styles.css"` dá erro TS2307 se o app não tiver tipos para CSS: adicione `declare module "*.css";` num `.d.ts` do app ou use os tipos `vite/client` (que já declaram `*.css`).

Com Tailwind v4 no app, use o `theme.css` no lugar do `styles.css`. Ele já importa o `tailwindcss`; o `@source` (relativo ao arquivo CSS) faz o Tailwind gerar as classes dos componentes:

```css
@import "ds-goodcasting/theme.css";
@source "../node_modules/ds-goodcasting/dist/lib";
```

**ESM e CommonJS.** O pacote é só ESM (`"type": "module"`, sem build CommonJS).

- **Node:** `require("ds-goodcasting")` funciona no Node ≥ 20.19 ou ≥ 22.12, que carregam ESM por `require`. Em versões anteriores, use `import()`.
- **Jest em CommonJS:** inclua o pacote na transformação, com `transformIgnorePatterns: ["/node_modules/(?!ds-goodcasting)"]` e um transform que converta ESM (por exemplo, `babel-jest` com `@babel/preset-env` num `babel.config.js`).
- **TypeScript:** com `module` `node16` ou `node18` (e `nodenext` antes do TypeScript 5.8), importar o pacote de um arquivo CommonJS do app dá TS1479: importe de um arquivo ESM (`.mts` ou pasta com `"type": "module"`). Com `nodenext` no TypeScript 5.8 ou mais novo, ou `node20` no 5.9, o import passa.

## Tema

O tema vai no `<html>`: `<html data-theme="light">` ou `<html data-theme="dark">`. Sem o atributo vale o claro. O DS não segue `prefers-color-scheme` sozinho: o tema é escolha do app.

- **Sem piscar o claro.** Grave o `data-theme` já no HTML inicial: no servidor (SSR) ou num script inline no `<head>`, antes do CSS e do JS do app. Aplicado só depois da hidratação, a página abre clara e troca.
- **Ilha de tema.** Um `data-theme` em outro elemento troca o tema só ali dentro. Tokens e `color-scheme` (barra de rolagem, lista nativa do `<select>`) seguem o `[data-theme]` mais próximo.
- **Portais.** `Modal`, `Drawer`, `MenuDrawer` e `ToastProvider` vão por portal para o `<body>`. Modal, Drawer e MenuDrawer repetem o tema do lugar onde estão na árvore (`usePortalTheme`): abertos numa ilha escura, saem escuros. O `ToastProvider` usa o tema da página (`data-theme` do `<html>`, depois do `<body>`, depois do ancestral temático mais externo), porque flutua sobre a página sem backdrop; só sem tema de página cai no da ilha. `container` muda onde o portal é montado, não o tema.
- **Escuro = espelho do claro.** Não escreva cor por tema no app: os tokens semânticos (`bg-base`, `text-content`, `border-line-field`…) já trocam. A variante `dark:` do Tailwind segue o sistema operacional, não o `data-theme`; não use.

```html
<!-- No <head>, antes do CSS e do JS do app: o tema salvo vale já na primeira pintura. -->
<script>
  document.documentElement.dataset.theme = localStorage.getItem("tema") === "dark" ? "dark" : "light";
</script>
```

## Fontes

Public Sans e Bodoni Moda (Google Fonts, OFL). O Storybook carrega as duas em `.storybook/preview-head.html`; no app, carregue-as você (no Expo: `@expo-google-fonts/public-sans` e `@expo-google-fonts/bodoni-moda`).
