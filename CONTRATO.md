# Contrato de componentes — DS-GoodCasting

Lido por todo agente antes de escrever componente. Fonte da verdade dos valores: `tokens/tokens.json` e `src/styles/theme.css`.

## Linguagem visual (brandbook Good Casting + app)

- Preto, branco e **Azul Tiffany `#81D8D0`** (`brand`). Tiffany nunca leva texto branco: texto sobre ele é `text-on-brand` (preto). Link, texto de marca e anel de foco: `brand-text` (`#057571` no claro, Tiffany no escuro; AA nos dois).
- Ciano do circuito (`circuit`, `#00FFFF`) só decorativo (traços, pontos). Azul-noite (`night`) e azul-petróleo (`petrol`) só como fundo alternativo das versões em branco do logotipo (brandbook: noite p. 18, petróleo p. 20–21).
- Botão primário = preto sólido (`bg-inverse`). Destaque de marca = `variant="brand"` (Tiffany + texto preto). Secundário = contorno 1px `border-line`.
- Hover de botão contornado (`Button` `secondary`, `IconButton` `outline`) = fundo `bg-brand/20`; a borda segue `line` (D-22). Tiffany em hover só como preenchimento; a exceção é a linha do campo (D-12, abaixo).
- Raios: `rounded-xs`(4) checkbox · `rounded-sm`(6) · `rounded-md`(10) cartões e mídia · `rounded-control`(12) botões e controles · `rounded-lg`(16) modais e folhas · `rounded-xl`(24) · `rounded-full` pílulas, radio, switch.
- Tons de marca: em cada tema, `brand-text` é o tom de maior contraste com a base (texto, link, foco) e `brand-hover` é o intermediário, entre a base e o `brand-text` (hover de indicador, como na Pagination). `brand` (Tiffany) é igual nos dois temas e nunca é texto.
- Sombra só `shadow-card` (cartão elevado) e `shadow-overlay` (sobreposição); no escuro elas viram contorno de 1px. Nunca sombra literal nem sombra no logotipo.
- Tipo: **Public Sans** (`font-sans`) em tudo; **Bodoni Moda** (`font-display`) só em títulos editoriais (`text-heading`, `text-display`). Pesos: 400 texto, 500 ações e selecionado, 600 títulos Public Sans. Caixa normal (sem maiúsculas forçadas).
- Títulos de componente: `Modal` e `Drawer` em `text-title-s` `font-semibold`; `Banner` em `text-label` `font-semibold`.
- Campo = só linha inferior 1px `border-line-field`, rótulo 13px `text-content-low`, altura 40. Campo de linha (`TextField`, `TextArea`, `Select`, `SearchField`; D-11, D-12): hover = linha `brand` (Tiffany), só sem foco; foco = linha inferior de 2px `line`, no lugar do anel; erro = linha `danger`, sem hover, e 2px no foco. Use `fieldLine` e `fieldLineState` de `src/components/form/FormField/field.ts`.
- Link (D-14, no lugar da D-06): texto sempre `brand-text`, que não muda no hover; sublinhado sempre na cor do texto, nunca `decoration-brand`. `default` ganha sublinhado no hover; `underline` engrossa de 1px para 2px. `caps` está depreciada e sem efeito (D-05).
- Movimento: durações de `--gc-duration-*` (`motion.*` do `tokens.json`): `fast` 200ms hover/opacidade, `base` 300ms e `slow` 500ms painéis, `pulse` 1600ms (pulso do `Skeleton` e do carregamento do `Button`); curva `ease-gc` (ease-in-out). Transição: `duration-200`, `duration-300`, `duration-500` (os mesmos valores). Animação (`--animate-gc-*`): sempre por variável, `var(--gc-duration-*)` e `var(--ease-gc)`, nunca duração escrita à mão.
- Mídia (`MediaPlaceholder`): `rounded-md` nos 4 cantos por padrão. Em cartão com moldura, os cantos de baixo ficam retos: o cartão passa `rounded-b-none` pelo `renderMedia` (`CastingCard`); foto sem moldura fica com os 4 cantos (`TalentCard`). A `className` passada nas props da mídia vence a do cartão. Zoom 1,15× só na capa do `CastingCard`, no hover do cartão (o único com `group/card`), 200ms, `ease-gc`, com `motion-reduce:transition-none`; a foto do `TalentCard` não amplia (ele não tem `group/card`, por desenho).
- Marca: só via componentes `Logo` e `Monogram` (vetores oficiais da marca, contornados). Não distorcer, recolorir, girar ou aplicar efeitos.
  - Logotipo: mínimo 120 px (brandbook p. 15), recomendado 200 px. Abaixo disso (Header, avatar, favicon), use o `Monogram`. A largura mede a arte (viewBox recortado, sem margens). Mínimo do monograma: pendente da marca.
  - Versão: `tone="auto"` por padrão (principal no tema claro, negativa no escuro). `principal` = letras pretas com circuito ciano (fundo claro); `negativa` = letras brancas com circuito ciano (sobre preto); `branco` (tudo branco, circuito incluído) só sobre preto, azul-noite ou azul-petróleo; `preto` (tudo preto, circuito incluído) quando a principal não garantir contraste sobre o fundo.
  - `Monogram`: `variant="simbolo"` (padrão) é só a pílula GD, para tamanhos pequenos (Header, avatar, favicon). `variant="completa"` acrescenta “Casting” e ®, só para tamanhos grandes (ilegível a 56 px). Mínimo do monograma: pendente da marca.
  - Área de proteção: X = altura do "G". Nada invade essa margem em volta do `Logo` ou do `Monogram` (texto, ícone, borda ou outra imagem).

## Classes Tailwind disponíveis (só estas — o resto da paleta e das escalas com nome do Tailwind foi zerado, D-25)

- Cor: `base surface muted sheet canvas content content-mid content-low content-disabled line line-subtle line-field inverse on-inverse inverse-hover brand on-brand brand-soft brand-text brand-hover circuit night petrol info info-text success success-text warning warning-text danger danger-text overlay black white transparent current`.
- Texto: `text-caption`(10/14) `text-label-s`(12/16) `text-label`(13/18) `text-action`(15/20) `text-body`(14/20) `text-title-s`(16/24) `text-title`(18/24) `text-heading`(20/28) `text-display`(28/34). **Não usar `text-sm`, `text-xs`, `text-lg` etc. — não existem.**
- Entrelinha: a de cada token `text-*` (o número depois da barra, acima). Fora dela, só `leading-none` e a escala numérica (`leading-5.5`, 22px, no `Header`). Não existem `leading-tight`, `leading-relaxed` etc.
- Fonte: `font-sans` (Public Sans), `font-display` (Bodoni Moda). Peso: `font-normal` (400), `font-medium` (500), `font-semibold` (600). Não existem `font-bold`, `font-light`, `font-mono`, `font-serif` etc.
- Espaçamento entre letras: `tracking-*` ainda é a escala padrão do Tailwind (`tracking-wide` etc.), até a ML-044.
- Espaço: escala numérica padrão do Tailwind (base 4px).
- Z: `z-raised` (1), `z-sticky` (10), `z-overlay` (1200), `z-toast` (1300).
- Animações: `animate-gc-fade-in`, `animate-gc-slide-up`, `animate-gc-pulse` (e `animate-none`). Não existem `animate-spin`, `animate-pulse`, `animate-ping`, `animate-bounce`. Fundo decorativo: `bg-brand-gradient`.
- Curva: `ease-gc` (a curva CSS `ease-in-out` do `tokens.json`) e `ease-linear`. Não existem as classes `ease-in`, `ease-out` e `ease-in-out`.
- Sombra: `shadow-card` e `shadow-overlay`. Não existem `drop-shadow-*`, `inset-shadow-*`, `text-shadow-*`, `blur-*`, `backdrop-blur-*` nem `perspective-*` com nome.
- Breakpoints: só `md:` 768, `lg:` 1024, `xl:` 1280, `2xl:` 1920. Não existe `sm:` (os padrões do Tailwind foram zerados).
- **Nunca** hex, `rgb()` ou valor arbitrário de cor (`bg-[#...]`). Valores arbitrários de tamanho só se o token não existir (ex.: `aspect-[3/4]`).
- Larguras e alturas de componente em classes da escala (rem), não em px arbitrário: `w-54` (216px), `md:w-100` (400px), `max-w-140` (560px), `h-3.25` (13px), no lugar de `w-[216px]` etc. Só a escala numérica: não existem larguras com nome (`max-w-sm`, `max-w-md`, `w-md`, `max-w-prose`…) nem consultas de contêiner por nome (`@sm:`, `@md:`…); use `max-w-96` (384px), `max-w-112` (448px), `max-w-140` (560px).
- **Nunca** classes dinâmicas em template (`text-${x}`): use mapa de literais ou `cva`.

## Padrões de código

- React 19 + TypeScript estrito. Componentes função, `forwardRef` não é necessário (React 19 aceita `ref` como prop): declare `ref?: React.Ref<HTMLButtonElement>` quando fizer sentido.
- Variantes com `cva` de `class-variance-authority`. Junte classes com `cn` de `src/lib/cn.ts`. Foco: `focusRing` de `src/lib/cn.ts` (anel de 2px `brand-text`). Exceções: campo de linha (linha de 2px, ver acima); `Checkbox` e `Radio` usam `choiceFocusRing` (`field.ts`), o mesmo anel na caixa; sobre fundo `inverse` o anel é `outline-on-inverse`.
- Anel de foco escrito à mão: a cor fica fora de `focus-visible:`, junto de `outline-none` (ex.: `outline-none outline-brand-text focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2`); dentro do prefixo, só estilo, largura e offset. Em repouso, `outline-none`, nunca `outline-hidden` sem prefixo: no modo de alto contraste (`forced-colors: active`) o `outline-hidden` vira `outline: 2px solid transparent`, o sistema pinta o contorno e o elemento em repouso fica igual ao focado (WCAG 2.4.7). `focus:outline-hidden` nos controles nativos dos campos continua valendo (D-12). Em `::after`, não use `outline-none` nem `outline-hidden` (zeram `--tw-outline-style` e o anel some): só a cor fora do prefixo. No `cn`, não junte `outline` sem número com `outline-<n>`: o merge descarta o `outline`.
- Pressionado (`active:`) igual ao hover, com o mesmo valor, em `Button` e `IconButton` (todas as variantes, D-26) e em todo elemento focável com hover por opacidade (`hover:opacity-60 active:opacity-60`, D-35): no Tailwind v4 o `hover:` só vale em `@media (hover: hover)`, e sem `active:` o toque fica sem retorno visual. Onde o hover se anula no desabilitado (`disabled:hover:`, `aria-disabled:hover:`), anule o pressionado igual (`disabled:active:`, `aria-disabled:active:`); `pointer-events-none` já anula os dois ao ponteiro. Se o hover for por opacidade, use também o `focusOpaque` (D-34, abaixo).
- Elemento focável com hover ou pressionado por opacidade (`hover:opacity-*`, `active:opacity-*`) mantém `opacity-100` com foco visível (D-34): a opacidade esmaece o anel junto (a 60%, `brand-text` cai a 2,6:1 sobre a base no claro, abaixo de 3:1, WCAG 1.4.11). Use `focusOpaque` de `src/lib/cn.ts` ao lado do anel. Ele traz também `focus-visible:active:opacity-100`, porque no CSS do Tailwind v4 o `active:` vem depois do `focus-visible:` e venceria com Espaço ou Enter. O clique de mouse, sem foco visível, mantém o retorno por opacidade.
- Ícones: `Icon` de `src/components/icon` (React Icons, 20px por padrão via `size`). Componentes do DS usam só os nomes semânticos (`name`: menu, close, search, bag, user, help, bookmark, filter, plus, minus, check, chevron-down/up/left/right, arrow-right, info, pin, calendar, clock, users, heart, mask, star; logos de marca: facebook, instagram, tiktok, google, apple). Logos de marca servem só para login social e links de redes, sempre monocromáticos, na cor do texto; não se recolorem com as cores das marcas. Ícone novo entra no mapa `icons` de `Icon.tsx`, com nome semântico, vindo do Circum Icons (`react-icons/ci`) ou, quando o Circum não tiver par sem moldura, do Phosphor Light (`react-icons/pi`). Os nomes `ci-*` (catálogo completo do Circum, `circumIconNames`) são para os apps, não para componentes do DS. Não crie outro sistema de ícones nem desenhe ícone à mão no componente.
- Aviso só de desenvolvimento (`console.warn`): teste com `isDevEnv()` de `src/lib/env.ts`, nunca `typeof process` nem `import.meta.env.DEV` sozinho.
- Sem dependências novas. Exceção: `react-icons`, usado só pelo `Icon` e externo no build. Sem Radix, sem Headless UI. Implementar foco, teclado e ARIA à mão.
- Props estendem os atributos HTML nativos do elemento raiz (`ComponentPropsWithoutRef<"button">` etc.) e repassam `...rest` e `className`.
- Textos padrão em **português** (rótulos ARIA incluídos): "Fechar", "Abrir menu", "Pesquisar", "Anterior", "Próximo".
- Redação de rótulos, mensagens e exemplos: siga Introdução › Voz e texto (`src/stories/Introducao.mdx`).
- Componente controlado **e** não controlado quando houver estado (`value`/`defaultValue`/`onValueChange`, `open`/`defaultOpen`/`onOpenChange`).
- Acessibilidade WCAG 2.2 AA: contraste já garantido pelos tokens; alvo mínimo 24x24 (AA 2.5.8), preferir 44 em toque; roles e `aria-*` corretos; `Escape` fecha sobreposições; foco preso em Modal/Drawer e devolvido ao gatilho; `prefers-reduced-motion` já tratado no tema.
- Overlays (Modal, Drawer, MenuDrawer): `createPortal` para `container ?? document.body` (prop `container?: Element | null`), backdrop `bg-overlay` **irmão** do painel, `aria-modal="true"`, `role="dialog"`, rótulo via `aria-labelledby`. **Sempre** usar `src/lib/overlay.ts` (`useOverlay`, ou `pushOverlay`/`isTopOverlay`/`lockScroll`): nunca pilha ou trava de scroll própria.
- Tema dos portais: todo portal usa `usePortalTheme(aberto)` de `src/lib/overlay.ts`. Renderize `<span hidden ref={anchorRef} />` no lugar do componente e ponha `data-theme={theme}` na raiz do portal; com mais de uma raiz, envolva-as num `<div data-theme={theme} className="contents">`. Assim o portal segue a ilha de tema onde o componente está, não o `<html>`.
- Exceção, Toast: fica fixo no viewport sobre o fundo da página, sem backdrop, então o portal usa o tema da PÁGINA (`usePortalTheme(aberto, "page")`: `data-theme` do `<html>`, do `<body>` ou do ancestral temático mais externo), não o da ilha; sem tema de página, cai no da ilha. Modal, Drawer e MenuDrawer seguem a ilha (têm backdrop próprio). Renderize a âncora sempre que aberto e o portal só com `ready` (SSR sem erro de hidratação).
- `Carousel`: setas em `rounded-control`. `Toast`: a ação tem altura mínima de 24px (`min-h-6`, WCAG 2.5.8); o anel invertido (`outline-on-inverse`) usa o offset padrão de 2px, sem exceção (inclusive no Fechar).
- Estado desabilitado em controles de navegação (Anterior/Próximo, pontas de carrossel, limites de stepper): `aria-disabled` + ignorar clique, não `disabled` nativo, para o foco não cair no body.
- Contêiner com `overflow-*` em volta de itens focáveis: dar `p-1 -m-1` para o anel de foco (offset 2px) não ser recortado.
- Camadas: cartão com link estendido ou botão sobreposto leva `isolate`, para o `z-index` de dentro não subir acima do Header `sticky`; botão sobre mídia usa `z-raised`, nunca `z-10`.
- `Header` `sticky`: quem consome aplica `scroll-padding-top` igual à altura do Header (48px, `scroll-pt-12`) no elemento que rola, em geral o `<html>`, para o foco não ficar escondido (WCAG 2.4.11). O Header compensa esse recuo nos próprios controles: com `sticky`, todo descendente ganha `scroll-margin-top: -48px` (`**:-scroll-mt-12`), e focar um controle do Header com a página rolada não a faz pular. Se a altura do Header ou o `scroll-padding-top` mudarem, os dois valores mudam juntos. Slot `logo`: só um `<a>` filho direto recebe o anel; com a imagem decorativa (`alt=""`), o link precisa de nome acessível (`aria-label`).
- Botão de alternância (salvar, favoritar): nome acessível fixo (`Salvar <título>`); o estado vai só em `aria-pressed`.
- Componente que declara `ref` e também usa um ref interno junta os dois com `useMergedRefs` (`field.ts`).
- `FormField`: só com elemento nativo rotulável (`input`, `select`, `textarea`) e a função-filho. Não envolva controles do DS: eles já trazem rótulo, ajuda e erro.

## Tema escuro

- O escuro é o espelho do claro: onde o claro usa branco, o escuro usa preto. Componente só usa tokens semânticos, que já trocam com o `[data-theme]` mais próximo. **Nunca** cor por tema no componente: nada de `dark:` (no Tailwind v4 ele segue o sistema operacional, não o `data-theme`) nem seletor `[data-theme="dark"]`.
- Não invertem: `brand`, `on-brand`, preenchimentos de feedback, `circuit`, `night`, `petrol`, logotipo e monograma (trocam de versão com `tone="auto"`, não de cor).
- Sobre foto, as cores não seguem o tema: a faixa `bg-black/75 text-white` e o fundo `bg-base/90` dos chips e do botão de salvar ficam como estão.
- Degradê (`bg-brand-gradient`): espelhado no escuro; texto sobre ele só `text-content`.
- Pares proibidos (abaixo do mínimo no escuro): `text-content-low` sobre o destaque `bg-brand/20` (4,07:1; use `text-content-mid`, que passa com 7,25:1 no claro e 5,67:1 no escuro, ou `text-content`); anel `brand-text` sobre `bg-inverse` (1,66:1; sobre `inverse` o anel é `on-inverse`, como o do `Toast`).
- Conferir os dois temas antes de entregar: troque o tema na barra do Storybook e veja a story e a página de docs.

## Estrutura de arquivos por componente

```
src/components/<frente>/<Nome>/<Nome>.tsx
src/components/<frente>/<Nome>/<Nome>.stories.tsx
src/components/<frente>/<Nome>/index.ts        // export { Nome, type NomeProps } from "./Nome";
src/components/<frente>/index.ts                // barril da frente: export * from "./Nome";
```

## Stories (Storybook 10, CSF3)

- `import type { Meta, StoryObj } from "@storybook/react-vite";`
- `title: "<Frente>/<Nome>"` com Frente ∈ `Marca`, `Ações`, `Formulário`, `Navegação`, `Conteúdo`. `<Nome>` é o nome do componente, em inglês, igual ao export (ex.: "Marca/Monogram", não "Marca/Monograma") (D-20).
- `tags: ["autodocs"]`. `parameters.docs.description.component` com, em português: **O que é**, **Quando usar**, **Quando não usar**, **Anatomia**, **Acessibilidade**. Markdown simples.
- Uma story por variante + uma de estados (hover/foco não dá para forçar; mostre desabilitado, erro, carregando, selecionado) + `Playground` com `args`.
- Stories que só usam `render` sem args: tipar `type Story = StoryObj;` e meta `satisfies Meta`, senão o TS exige props obrigatórias.
- Interface do Storybook em pt-BR: `.storybook/public/ptbr-ui.js` traduz só a interface do Storybook. Conteúdo do DS nunca é traduzido por ele: histórias, portais no `<body>` (`Modal`, `Drawer`, `MenuDrawer`, `Toast`), prosa das docs, código e, na tabela de props, nome, descrição, tipo, padrão e opções. No preview, o script só percorre as áreas de interface do Storybook (lista `UI` do script). Todo texto do DS sai em português da própria fonte; para excluir um bloco à mão, `data-gc-no-i18n`. Ao ampliar o dicionário, confira a área nova no navegador.
- Imagens: nada de fotos de pessoas reais nem imagens externas (URL) nas stories (D-17). Use `MediaPlaceholder` (com `label`) ou `<div className="aspect-[3/4] rounded-md bg-muted" />`; textura de exemplo, só em CSS com os tokens. Marca: só `Logo` e `Monogram`, no tom padrão (`auto`) salvo a regra de versão acima.

## Referência pronta

`src/components/actions/Button/Button.tsx` é o exemplo canônico: siga a forma dele.
