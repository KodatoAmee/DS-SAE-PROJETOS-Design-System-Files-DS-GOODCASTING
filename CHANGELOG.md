# Changelog

Formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), versão [SemVer](https://semver.org/lang/pt-BR/).

## [Não lançado]

Inclui quebras de compatibilidade (marcadas abaixo). Pela GOVERNANCA (Versionamento), em 0.x a quebra sai em minor (SemVer §4) e fica registrada aqui: a próxima versão é a 0.2.0, publicada na release (tag e merge na `main`). Até lá o `package.json` segue em 0.1.0.

### Alterado
- **Quebra de compatibilidade:** `peerDependencies` `react` e `react-dom` de `>=18` para `^19.0.0` (NC-008). No React 18 o `ref` não chega às props e os componentes com `ref` deixavam de repassá-lo sem erro; `>=18` aceitava também um React 20 nunca testado. Com React 18 no app, o npm agora acusa o conflito de peer na instalação.
- `CastingCard`: raio de `rounded-lg` (16px) para `rounded-md` (10px), o raio de cartão do `CONTRATO.md` (NC-042, junto do NC-005).
- `MenuDrawer` sem nenhuma linha: sem o divisor vertical entre seções e links, sem o traço sob a seção ativa e sem a borda do rodapé. Seções e links destacam com fundo Azul Tiffany 20% (`bg-brand/20`) e raio de 4px (`rounded-xs`) no hover e no selecionado; a seção ativa e o link com `aria-current` também ficam em peso 500, porque o fundo sozinho não basta como sinal (WCAG 1.4.1). Pedido fora da revisão de 28/11.
- `Pagination` `dots`: indicadores em pílula horizontal de 18×6px (`h-1.5 w-[18px]`, `rounded-full`), antes pontos de 6×6px; o alvo segue 24×24 e as pílulas vizinhas ficam a 6px. Bordas em `tiffany-link` em todas, a ativa preenchida em `tiffany-link` e o hover das inativas em Azul Tiffany (`brand`). Pedido fora da revisão de 28/11.
- **Quebra de compatibilidade:** `MenuDrawer`: `className` e os demais atributos (`...rest`) vão para o diálogo, a camada de tela cheia e transparente que contém a navegação e o rodapé. Na 0.1.0 o diálogo era o próprio painel de navegação, então `className` estilizava o painel; para isso use agora `panelClassName` (ver Adicionado).
- **Quebra de compatibilidade:** `Logo` e `Monogram` têm um `<span>` como raiz (`block`, `w-fit`) em todos os tons, antes `<img>`. `className`, `style`, `id`, `ref`, `hidden`, `data-*`, `aria-*` e eventos vão para o `<span>`; as `<img>` recebem só `src`, `alt`, `width` e os atributos de imagem `loading`, `decoding`, `crossOrigin`, `referrerPolicy` e `fetchPriority`. `onLoad` e `onError` saíram das props. Tipos novos: `LogoImageProps`, `LogoWrapperProps`, `MonogramImageProps` e `MonogramWrapperProps`.
- **Quebra de compatibilidade:** `Logo` `tone="branco"` agora é a versão toda branca (brandbook p. 18). A versão anterior, branca com circuito ciano, passou a `tone="negativa"` (p. 17): quem usava `branco` e quer o circuito deve trocar para `negativa`.
- **Quebra de compatibilidade:** o padrão do `Logo` passou de `principal` a `tone="auto"`: principal no tema claro, negativa no escuro, pelo `[data-theme]` mais próximo (funciona em ilhas de tema). Em `auto` o `<span>` contém duas `<img>` e o tema decide qual aparece; a oculta sai da árvore de acessibilidade. O `Monogram` segue o mesmo modelo, com padrão `auto` (antes `preto`): preto no claro, branco no escuro.
- **Quebra de compatibilidade:** largura mínima do `Logo` de 84 para 120px (`LOGO_MIN_WIDTH = 120`, constante no componente que espelha o token `size.logo-min`; brandbook p. 15), o mesmo valor da 0.1.0. Larguras menores são elevadas a 120 e geram aviso no console em desenvolvimento: no Storybook do DS e em consumidores que definem `process.env.NODE_ENV` (webpack, Next.js); em consumidor Vite no navegador o aviso não aparece. Abaixo de 120px, use o `Monogram`.
- Stories do `Header` e padrão Timeline: `Monogram` a 56px no lugar do `Logo` `preto` a 84px. A tela Entrar usa o `Monogram` no tom padrão.
- Tokens: preto da marca `#000000` (`black`) em `content`, `line`, `inverse` e `on-brand` no tema claro e em `on-inverse` e `on-brand` no escuro, antes `ink` `#121212`. `ink` continua `#121212`, agora só como superfície elevada do tema escuro.
- Token `navy` (`night`): azul-noite de `#0d2b3a` para `#022330`, fundo alternativo das versões em branco do logotipo (p. 18).
- Degradê institucional (`bg-brand-gradient`): base de `#a3a3a3` para `#9b9b9b`.
- Assets: texto do logotipo principal de `#121212` para `#000000` em `src/assets/brand`. Os dois arquivos de `.storybook/public/brand`, cópias que nada referenciava, foram apagados.
- ~~Os SVGs de `Logo` e `Monogram` são "de referência" até a marca enviar os vetores oficiais; o monograma é provisório.~~ Substituído: `Logo` e `Monogram` usam os vetores oficiais da marca (ver Adicionado e Corrigido).
- Token `circuit` (`--gc-circuit`): de `#00FEFE` para `#00FFFF`, o valor do vetor oficial.
- `Logo`: viewBox recortado na arte, sem margens embutidas. `LOGO_MIN_WIDTH` (120px) passa a medir a arte; a área de proteção X segue regra de layout.
- `Logo` e `Monogram` usam os SVGs vetoriais oficiais da marca (contornados). Tons do `Logo`: `principal` = letras pretas com circuito ciano (fundo claro); `negativa` = letras brancas com circuito ciano (fundo escuro); `branco` e `preto` = uma cor só, circuito incluído.
- `Monogram`: o padrão `variant="simbolo"` é só a pílula GD (asset recortado na pílula, ≈618×358). X da área de proteção do monograma: 58% da largura (antes 53%, com folga lateral no SVG).
- Fundações › Marca: versões com os tons corretos (`negativa` sobre preto), ilhas de tema (`data-theme` com `text-content`) nas molduras para não virar preto sobre preto no tema escuro, X da área de proteção igual à altura do "G" (0,25 × a largura do logotipo, antes 0,14; no monograma, 0,58 × a largura), módulo de construção (p. 13) separado da área de proteção, fundos em azul-noite e azul-petróleo, área de proteção do monograma.
- Textos de componentes, stories, docs e tokens revisados para PT-BR (logotipo, grade, arquivos, tela, Entrar; cidades brasileiras nos exemplos). A story Fundações › Grelha virou Fundações › Grade.
- Exemplos de loja restantes (menus Mulher/Homem/Crianças, envio, devoluções, artigo) trocados por casting.
- Ícones `menu`, `search`, `bag`, `user`, `help`, `bookmark`, `filter`, `info`, `pin`, `calendar`, `clock`, `users`, `heart` e `star` agora vêm do Circum Icons (`react-icons/ci`); `react-icons` entra como dependência e fica externo no build.
- `Header`: mesmo layout em todos os breakpoints (menu, logo ao lado, ícones à direita, 48px); hambúrguer de 3 linhas. `MenuDrawer` acompanha a posição do X.
- `Tabs` verticais: a aba ativa ganha uma linha que corre até a linha vertical à esquerda do painel. O `MenuDrawer` não usa essas linhas (ver acima).
- Textos clicáveis deixam de sublinhar no hover (Button de texto, cards, TextField, Breadcrumbs, Footer, Header, MenuDrawer, Pagination, Tabs).
- `CastingCard`: no hover a capa amplia 1,15× (200ms, ease-in). `MediaPlaceholder`: cantos inferiores retos.
- `Accordion`: título do item aberto em negrito (600).
- `Tag`: padding igual ao do `StatusBadge` (`px-2.5 py-0.5`) nas variantes `outline` e `solid`.
- `Breadcrumbs`: o item atual nunca é clicável (`href`/`onClick` ignorados, sem ponteiro).
- Stories: foto de modelo no `CastingCard`, imagem conceitual no Detalhe do casting e fundo branco na Timeline.
- Novo token `tiffany-link` (#057571; #81D8D0 no escuro).
- Hover dos itens com contorno (`Button` e `IconButton` `outline`): borda Azul Tiffany.
- Cursor de mãozinha em todos os clicáveis (regra global em `theme.css`).
- `Radio`: círculo e ponto com `border-radius: 100%`; legenda e descrições ficam na cor de desabilitado; story Desabilitado.
- `Switch`: bolinha com `border-radius: 100%`.
- `Select`: valor, rótulo e seta com 4px de recuo interno.
- Ícones: todos do React Icons. Os que ainda eram desenhados à mão (`close`, `plus`, `minus`, `check`, `chevron-*`, `arrow-right`, `mask`) e `users` passam a Phosphor Light (`react-icons/pi`); o resto segue no Circum Icons.
- `Icon`: catálogo completo do Circum Icons (288) disponível com prefixo `ci-` (ex.: `ci-bag-1`), exportado como `circumIconNames` e exibido em Fundações › Iconografia. Gerado em `src/components/icon/circum.ts`.
- Coração de salvar (CastingCard, TalentCard): salvo fica com miolo Azul Tiffany (`brand`) e contorno Tiffany Link, na mesma forma do ícone não salvo (antes vermelho).
- `Logo`: novo tom `preto` (versão monocromática, `good-casting-logo-preto.svg`), em Fundações › Marca › Versão monocromática.
- Novo componente `Monogram` (monograma GD Casting®, tons `preto` e `branco`). Usado na tela Entrar e em Fundações › Marca (monograma e monograma em branco).
- Campos de linha (`TextField`, `TextArea`, `Select` e `SearchField`): linha inferior Azul Tiffany (`brand`) no hover, só sem foco e fora de erro e desabilitado. Antes só o `Select` tinha o hover, e com o ponteiro sobre o campo focado ele vencia a linha de foco. O `SearchField` passa a usar a linha compartilhada (`fieldLine` e `fieldLineState`), e os controles nativos dos campos trocam `outline-none` por `focus:outline-hidden`, que mantém um contorno no modo de alto contraste (NC-016, D-12).
- Fundações › Marca reescrita a partir do brandbook (p. 10–21): logotipo, monograma, conceito, construção e área de proteção (X), dimensão mínima (impressão e digital), versões, versões em branco, usos incorretos e uso correto.
- Tipografia do DS: **Bodoni Moda** (`font-display`, títulos) + **Public Sans** (`font-sans`, resto), no lugar de Playfair Display + Inter. Fundações ganha as comparações Tipografia - 1 a - 5.
- `ButtonGroup` `attached`: vão de 4px entre os botões (antes bordas sobrepostas); story Quantidade sem borda no número.
- **Quebra de compatibilidade:** no `tokens.json`, `shadow.card`, `shadow.overlay` e `gradient.brand` passam a ter um valor por tema (`light` e `dark`), em vez de um `$value` único. Saem as primitivas `ink`, `ink-soft`, `gray-dark-200`, `gray-dark-300` e `gray-dark-mid` (sem uso depois do espelho) e, do `theme.css`, `--gc-teal-text-dark` e `--gc-gray-050`, que não existiam no `tokens.json`.
- Tema escuro como espelho do claro (D-07): cada neutro escuro fica à mesma distância de contraste do preto que o do claro fica do branco, com o mesmo matiz, e os contrastes com a base se repetem nos dois temas. Mudam no escuro: `surface` `#000000` (antes `#121212`), `muted` `#0e0e0e` (antes `#262626`), `sheet` `#0f1313` (antes `#1b1b1b`), `canvas` `#151a1a` (antes `#000000`), `content-mid` e `content-low` `#808888` (antes `#b7b7b7`), `content-disabled` e `line-field` `#6b6b6b` (antes `#8b8b8b`), `line-subtle` `#2c2c2c` (antes `#3a3a3a`), `inverse-hover` `#c9c9c9` (antes `#d9f3f0`; o hover do primário passa de 1,16 para 1,66:1, DM-6), `brand-soft` `#051a18` (antes `#1f4f4b`), `success-text` `#6fd08a` e `warning-text` `#cdbb2a` (antes iguais ao preenchimento). O tema claro não muda.
- `overlay` do escuro: branco a 42% (`rgb(255 255 255 / 0.42)`), antes preto a 70%. Painel × fundo passa de 1,12:1 (1,00:1 no `MenuDrawer`) a 3,94:1, como no claro (3,95:1); o limite dos 80% do `MenuDrawer` aparece sem linha (D-08, DM-1).
- `shadow-card` e `shadow-overlay` trocam por tema (`--gc-shadow-card` e `--gc-shadow-overlay`): no claro, as sombras de antes; no escuro, contorno de 1px `#6b6b6b` (3,94:1 com a base), porque sombra some no preto (DM-5).
- Degradê `bg-brand-gradient` por tema (`--gc-gradient-from` e `--gc-gradient-to`): claro `#ffffff` → `#9b9b9b`, como antes; escuro `#000000` → `#545454`, espelho do claro. Texto `content` de 21 a 7,57:1 nos dois temas (D-10, DM-3).
- Paridade entre `tokens.json` e `theme.css` no escuro (DM-10): `brand-text` e `tiffany-link` apontam para `tiffany` também no `theme.css` (antes `teal-text-dark`, mesmo valor); `info-text`, `success-text` e `warning-text` usam primitivas próprias (antes um hex solto e as primitivas de preenchimento). `circuit` e `petrol` não são mais redeclarados com hex nos temas (NC-032).
- `tiffany-link` depreciado (`$deprecated` no `tokens.json`): use `brand-text`, que tem o mesmo valor nos dois temas. Sai na próxima quebra (NC-034a).
- `Pagination` `dots`: contorno e ativa em `brand-text`, hover em `brand-hover` (D-09). No escuro a ativa é Tiffany e o hover `#1f4f4b` (ativa × hover 5,56:1; antes 1:1).
- Coração salvo (`CastingCard`, `TalentCard`): contorno `brand-text` (NC-034c, DM-7). No claro nada muda; no escuro o coração fica Tiffany sólido.
- `Banner` `bottom`: borda superior `line-field` (antes `line-subtle`; DM-9): 3,41:1 no claro e 3,94:1 no escuro. É a única mudança visual do tema claro nesta fase.
- Storybook: as stories de Padrões passam ao título "Padrões/Telas", para Padrões ficar por último na barra lateral, depois de Conteúdo (com um nível só, o Storybook a desenhava no topo). Os ids mudaram de `padrões--*` para `padrões-telas--*` (ex.: `padrões-telas--timeline-de-castings`); links antigos para essas stories quebram.
- `content-mid` ganha degrau próprio, um acima do `content-low`: primitivas novas `gray-700` `#4a5252` e `gray-700-dark` `#9aa2a2`, com 8,02:1 sobre a base no claro e 8,06:1 no escuro (antes `gray-600` e `gray-600-dark`, 5,80:1, os mesmos do `content-low`). O `content-low` segue em `gray-600` (5,80:1) (ML-042, D-15).
- `Link`: prop `caps` depreciada e sem efeito (saiu do `linkVariants`); passá-la gera um aviso no console em desenvolvimento, uma vez por página: no Storybook do DS e em consumidores que definem `process.env.NODE_ENV` (webpack, Next.js); em consumidor Vite no navegador o aviso não aparece. Sai na próxima quebra (NC-017, D-05).
- `z-10` trocado pelos tokens de camada: o `Header` usa `z-sticky`; o item em hover ou foco do `ButtonGroup` `attached` e o botão de salvar dos cartões usam `z-raised` (NC-012b, NC-012c).
- `CastingCard` e `TalentCard`: o botão de salvar tem nome acessível fixo (`Salvar <título>`, `Favoritar <nome>`) e o estado vai só no `aria-pressed`. Antes o nome trocava para "Remover … dos salvos" e "Remover … dos favoritos" (NC-022).
- **Quebra de compatibilidade (só de tipo):** `TextField`, `TextArea`, `Checkbox`, `Radio`, `Icon`, `Divider`, `Skeleton`, `ViewSelector` e `SearchField` não aceitam mais `children` no tipo das props. Nenhum deles renderiza filhos: a prop era ignorada (no `Divider` e no `Skeleton`, só repassada ao `<div>` raiz). O `RadioGroup` segue com `children` (NC-024). O `linkVariants` exportado perdeu a variante `caps`: `linkVariants({ caps: true })` passa a ser erro de tipo; a classe gerada não muda, porque a variante já não tinha efeito (NC-017).

### Adicionado
- `Monogram` `variant="completa"`: pílula GD + “Casting” + ®, só para tamanhos grandes (“Casting” fica ilegível a 56px, o tamanho do Header). Fundações › Marca mostra símbolo e completa lado a lado.
- Tom `negativa` no `Logo` e arquivo `good-casting-logo-branco.svg` (versão toda branca).
- `LOGO_MIN_WIDTH` e o tipo `LogoTone`, exportados de `Logo`.
- Token `petrol` (azul-petróleo `#043c50`, classe `bg-petrol`): fundo das versões em branco (p. 20–21); branco sobre ele: 11,9:1.
- Token `gradient.brand` em `tokens.json` (`#ffffff` a `#9b9b9b`, 180deg), espelhado por `bg-brand-gradient`.
- Variáveis `--gc-show-on-light` e `--gc-show-on-dark` no tema, que alternam as versões de `Logo` e `Monogram` em `auto`.
- Stories `Marca/Logo` (principal, negativa, branco, preto, auto) e `Marca/Monograma` (`CompletaPreto`, `CompletaBranco` e `CompletaAuto`).
- Fundações › Marca: bloco Grafismos (malha hexagonal pendente, degradê) e régua do módulo de construção.
- Pacote: script `prepare` (`npm run build`) e campo `license: "UNLICENSED"`; segue `private: true` (NC-009). Antes o pacote saía sem `dist/lib` (`dist` está no `.gitignore`), e `main`, `types` e `./styles.css` apontavam para arquivos inexistentes. O `prepare` roda no `npm pack`, no `npm publish` e na instalação via git (com as dependências de desenvolvimento) e gera `dist/lib`. No repositório, `npm install` também passa a rodar o build.
- `MetaItem` (parte interna dos cartões): prop `wrap`, que quebra a linha em vez de cortar com reticências.
- `MenuDrawerLink.current`: marca a página atual com `aria-current="page"`, fundo Tiffany 20% e peso 500.
- `MenuDrawer`: prop `panelClassName`, mesclada com `cn` às classes do painel de navegação (Fechar, seções e links; máx. 80% da tela). Ex.: `bg-muted` troca o fundo. Não vale para o `footer`, que fica fora do painel.
- Novo componente `Stepper` (Navegação): indicador de etapas de um fluxo em vários passos, só em texto numerado ("1. Candidatura") com traço de 1×40px (`bg-line-subtle`) entre as etapas; referência: barra superior da candidatura do Contra. Concluída com ✓ e `text-content-mid`, atual em `text-content` peso 500 com `aria-current="step"`, pendente em `text-content-low`; cada etapa é anunciada como "Etapa 1 de 3: Candidatura, concluída". `onStepSelect` torna clicáveis só as etapas concluídas (voltar); ao voltar, o foco passa para a etapa que virou atual. Abaixo de `md` mostra só a atual ("Etapa 2 de 4 · Vídeo de apresentação"), em uma linha a 320px; as demais seguem para o leitor de tela.
- Token `brand-hover` (`bg-brand-hover`, `border-brand-hover` etc.): tom de marca intermediário entre a base e o `brand-text`. Claro `#81d8d0` (`tiffany`), escuro `#1f4f4b` (`tiffany-deep`). Usado no hover da `Pagination` (D-09).
- Primitivas do tema escuro: `gray-100-dark` `#0e0e0e`, `gray-150-dark` `#0f1313`, `gray-200-dark` `#151a1a`, `gray-300-dark` `#2c2c2c`, `gray-400-dark` `#545454`, `gray-500-dark` `#6b6b6b`, `gray-600-dark` `#808888`, `gray-800-dark` `#c9c9c9`, `tiffany-soft-dark` `#051a18`, `blue-text-dark` `#7ebffd`, `green-text-dark` `#6fd08a` e `yellow-text-dark` `#cdbb2a`; e `gray-400` `#9b9b9b`, o fim do degradê claro, que era hex literal.
- `MenuDrawer`: prop `container` (destino do portal), como `Modal`, `Drawer` e `ToastProvider` (DM-2).
- `usePortalTheme(active)` em `src/lib/overlay.ts` (interno, não exportado pelo pacote): lê o `data-theme` do ancestral mais próximo do lugar do componente e o repete na raiz do portal.
- Storybook: story Fundações › Tema (Ilha de tema e Pilha aninhada em ilha), com Modal, Drawer, MenuDrawer e Toast dentro de ilhas dos dois temas, e story Em ilha de tema no `MenuDrawer`.
- Storybook: `.storybook/docs-theme.ts`, temas claro e escuro das páginas de docs, montados a partir do `tokens.json`.
- Story `Conteúdo/Icon`: Área de testes com todos os nomes, galeria dos ícones semânticos, tamanhos e decorativo × com rótulo (NC-013).
- Stories `FormField` › FieldMessage (NC-018), `CastingCard` › Sem personagens nem vagas (NC-023) e `TalentCard` › Nome longo (EX-3).

### Removido
- Stories Fundações › Tipografia - 1 a - 4 (pares candidatos Cormorant Garamond + Jost, Fraunces + Alegreya Sans, Instrument Serif + Instrument Sans e Bodoni Moda + Josefin Sans) e as fontes que só elas carregavam no `.storybook/preview-head.html`. Ficam Tipografia (Bodoni Moda + Public Sans) e Tipografia - 5.
- Story "Com controle do DS" do `FormField` (NC-018).
- Story "Maiúsculas" e o controle `caps` das stories do `Link` (NC-017).
- `MenuDrawer`: o ajuste `[&>[aria-selected=true]]:font-medium`, que forçava o peso 500 da seção ativa; depois do EX-1 o peso vem do próprio `Tabs`.
- Script `build:tokens`, que apontava para `scripts/build-tokens.mjs`, arquivo inexistente (NC-030).
- `.d.ts` por arquivo em `dist/lib/components/**` e `dist/lib/lib/**`, que o `exports` já não deixava importar (NC-029).

### Corrigido
- `Modal`, `Drawer` e `MenuDrawer` renderizados já abertos no servidor (SSR) geravam erro de hidratação: a âncora do tema e o portal só existiam no cliente. Agora a âncora sai igual no servidor e na primeira renderização do cliente, e o portal entra depois da montagem (`usePortalTheme` devolve `ready`). Foco preso, Escape, devolução do foco e herança do tema da ilha seguem iguais.
- `ToastProvider` dentro de uma ilha de tema oposto ao da página sumia contra o fundo da página (o toast é fixo no viewport, sem backdrop). Agora a região usa o tema da página (`data-theme` do `<html>`, do `<body>` ou do ancestral temático mais externo); sem tema de página, mantém o da ilha. `Modal`, `Drawer` e `MenuDrawer` continuam herdando o tema da ilha.
- Storybook não pisca mais em branco ao carregar no tema escuro: um script inline em `.storybook/preview-head.html` aplica o tema antes da primeira pintura.
- Descrição de uma story do `MenuDrawer` sem o espaço em "·navegação".
- Arquivo oficial do logotipo principal, na cópia do DS: ® recolorido para a cor das letras (era branco, invisível no fundo claro) e preto rico `#231F20` normalizado para o preto da marca `#000000`. Os arquivos originais da marca ficam intocados.
- `IconButton`: com `badge` acima de 99, o nome acessível agora usa o mesmo texto exibido ("Salvos, 99+"), não o número bruto (WCAG 2.5.3).
- Contrastes declarados em tokens e docs: branco sobre Tiffany 1,7:1 (antes 1,6:1); preto sobre Tiffany 12,7:1 (antes 13:1); `teal-text` 5,5:1 (antes 5,6:1); `gray-500` 3,4:1 (antes 3,5:1); `gray-600` 5,8:1 (antes 5,9:1). Preto sobre a base do degradê: 7,6:1.
- Resíduos de pt-PT convertidos para PT-BR ("Secções", "Candidatar-me", "Seguinte", "Conte-nos sobre si", "O meu perfil", "rodar", "parcimónia"; Setúbal e Cascais trocadas por Salvador e Recife nos exemplos).
- Frases que prometiam resultado reescritas (Banner e padrão Timeline: "receber convites", "até 3x mais convites").
- Footer: "© 2026 Maison" trocado por "© 2026 Good Casting".
- Introdução: tabelas em JSX, porque o MDX do Storybook roda sem `remark-gfm` e tabela em Markdown não renderiza.
- Anel de foco (`focusRing`, `src/lib/cn.ts`) não era desenhado em nenhum componente (NC-001, WCAG 2.4.7): `outline-none` gravava `--tw-outline-style: none`, o `focus-visible:outline-2` herdava esse `none` e o `cn` descartava `focus-visible:outline`. A classe passa a `outline-hidden outline-brand-text focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2` (cor fora do prefixo desde o EX-6, abaixo; em repouso `outline-none` desde a correção do alto contraste, também abaixo), e o `outline-solid` sobrevive ao `cn`.
- `Toast`: o anel da ação e do Fechar (`inverseFocusRing`) tinha o mesmo defeito e 1px; agora aparece, com 2px em `on-inverse` (NC-004).
- `ChipSelector`: na escolha única, o selecionado se distinguia só pela cor (fundo `brand-soft` e borda Tiffany, abaixo de 1,2:1 contra o não selecionado; WCAG 1.4.1 e 1.4.11), e o hover do não selecionado ficava igual ao selecionado. Agora, nos dois modos, o selecionado tem ✓ e borda `inverse` (preta no claro, branca no escuro) sobre `brand-soft`; o hover do não selecionado escurece a borda para `line-field`. O padding cede espaço ao ✓ (`px-5` sem seleção, `pl-2 pr-3` com), e o chip não muda de largura ao alternar (NC-002).
- `Link`: no hover o texto virava Azul Tiffany sobre branco, 1,66:1 (WCAG 1.4.3). O texto fica sempre `brand-text` e o hover é o sublinhado na cor do texto (5,54:1 no claro, 12,67:1 no escuro): em `default` ele aparece no hover; em `underline` o traço passa de 1px a 2px (NC-003, NC-034b, EX-7, D-14).
- `CastingCard`: o `overflow-hidden` do `<article>` cortava o anel de foco do link do cartão (no `::after`). O recorte passa ao invólucro da mídia (`overflow-hidden rounded-t-[inherit]`) e o `::after` usa `rounded-md` (NC-005, WCAG 2.4.7).
- Botão de salvar dos cards (`SaveToggle`): anel de foco em dois tons, halo `base` de 2px e contorno `brand-text` por fora, visível sobre qualquer foto (5,54:1 no claro, 12,67:1 no escuro). Com `focus-visible:opacity-100`, o esmaecimento do hover não apaga o anel.
- `CardGrid` `kind="talents"`: a 320px a página rolava na horizontal e os cartões da 2ª coluna cobriam os da 1ª. O cartão agora encolhe com a coluna (`[&>*]:min-w-0` na `li`; NC-006, WCAG 1.4.10).
- `CastingCard`: o prazo era cortado com reticências a 320px ("Encerra hoje às 1…"). Agora quebra a linha (`MetaItem` com `wrap`), a linha prazo/cachê também quebra (`flex-wrap`) e o cachê fica à direita (NC-007, WCAG 1.4.10).
- `CastingCardSkeleton`: raio de `rounded-lg` (16px) para `rounded-md` (10px), o mesmo do `CastingCard` (NC-042). A capa segue sem raio próprio e é recortada pelo `overflow-hidden` do esqueleto.
- `package-lock.json` sincronizado com o `package.json`: o registro da raiz passa a ter `license: "UNLICENSED"` e os peers `react` e `react-dom` `^19.0.0` (antes `>=18`). Nenhuma versão de dependência mudou.
- Modal, Drawer, MenuDrawer e Toast numa ilha de tema (`data-theme` num ancestral, não no `<html>`) saíam com o tema do `<html>`, porque o portal fica fora da ilha. Agora Modal, Drawer e MenuDrawer repetem o tema do lugar onde estão na árvore (`usePortalTheme`); com mais de uma raiz, o `MenuDrawer` usa um invólucro `display: contents`. O Toast segue o tema da página, não o da ilha (ver Corrigido acima). `container` muda onde o portal é montado, não o tema (DM-2).
- Storybook: com o tema escuro na barra, as páginas de docs ficavam brancas e o `<html>` guardava o tema da última story aberta. Agora o contêiner de docs lê o tema global e troca na hora o tema do Storybook (fundo, texto, blocos de código, tabela de props e controles) e o `data-theme` do `<html>`, com o `color-scheme` junto (DM-4, DM-8). As listras das tabelas MDX usam `muted` nos dois temas.
- Storybook: as stories embutidas nas docs não ocupam mais a altura da tela; `min-h-screen` só vale na story isolada (ML-009).
- Storybook: a tabela de props passa a vir do `react-docgen-typescript` (`typescript.reactDocgen` em `.storybook/main.ts`), que lê as props pelo tipo. O `react-docgen` lia só a sintaxe de cada arquivo e deixava de fora as props vindas de outro tipo, como `variant` e `size` de `VariantProps` (`Button`, `IconButton`, `Link`, `ButtonGroup`, `Tag`, `StatusBadge`, `Divider`, `Header`, `FeeLabel`). Os atributos HTML herdados seguem fora da tabela, menos `children`, que entra mesmo sem JSDoc (`reactDocgenTypescriptOptions`) (NC-024).
- Padrões/Telas › Timeline de castings: o foco por teclado podia parar sob o `Header` sticky (WCAG 2.4.11). O `<html>` do iframe, que é quem rola, ganha `scroll-padding-top` de 48px, a altura do Header (`[html:has(&)]:scroll-pt-12` na raiz da tela) (NC-020b).
- `cn()` reconhece os tokens do DS no merge: `rounded-xs`, `-sm`, `-md`, `-control`, `-lg` e `-xl`; `shadow-card` e `shadow-overlay`; `ease-gc`; `animate-gc-*`; `z-overlay`, `z-toast`, `z-raised` e `z-sticky`; `bg-brand-gradient`. Antes `cn("rounded-md", "rounded-control")` mantinha as duas classes e `cn("bg-brand-gradient", "bg-base")` descartava o degradê (NC-011).
- Anéis de foco (`focusRing`, `inverseFocusRing` do `Toast` e link estendido dos cartões): a cor sai do prefixo `focus-visible:` (`outline-brand-text`, `outline-on-inverse`, `after:outline-brand-text`), e o `transition-colors` não anima mais o `outline-color` ao focar. Em repouso nada muda (EX-6).
- `z-raised` e `z-sticky` estavam no `tokens.json` mas não no `theme.css` e não geravam CSS. Agora `--z-index-raised: 1` e `--z-index-sticky: 10` estão no `@theme` (NC-012a).
- `Checkbox` e `Radio`: o foco visível passa a contorno sólido de 2px `brand-text`, deslocado 2px (antes 1px `content`), com a cor final já no 1º quadro (`choiceFocusRing`) (NC-014).
- `TextField`, `TextArea`, `Select` e `SearchField`: o foco engrossa a linha inferior para 2px `line` (21:1), sem mudar a altura; antes só trocava a cor da linha de 1px (NC-015, D-11).
- `Tabs`: a aba selecionada volta a peso 500. O `font-normal` saiu da base do `tabVariants` para `selected: false` (EX-1).
- `Header`: o `<a>` filho direto do slot `logo` recebe o anel de foco do sistema e envolve o monograma (`inline-flex`) (EX-2).
- `CastingCard`: não mostra mais um "0" solto quando `roles` ou `slots` valem 0 (NC-023).
- `Accordion`: o `ref` de quem usa não substitui mais o ref interno. Os dois apontam para a div raiz (`useMergedRefs`), e ↑, ↓, Home e End seguem funcionando (NC-021).
- `TalentCard`: o nome quebra a linha em vez de cortar com reticências; o selo de verificado fica alinhado à 1ª linha (EX-3).
- `CastingCard` e `TalentCard`: o link estendido e o botão de salvar não sobem mais acima do `Header` sticky (`isolate` nos cartões; botão com `z-raised`) (NC-020a, NC-012c).
- `dist/lib/index.d.ts` não importa mais `./styles/theme.css`, e o consumidor com `skipLibCheck: false` e `noUncheckedSideEffectImports` compila. O CSS segue em `dist/lib/ds-goodcasting.css`, pela entrada de build `src/lib-entry.ts` (NC-028).
- Tipos num único `dist/lib/index.d.ts`, sem imports relativos sem extensão: resolvem com `moduleResolution` `nodenext`, `node16` e `bundler`. O script `build` gera os tipos com o `dts-bundle-generator` (nova devDependency `^9.5.1`), no lugar de `tsc -p tsconfig.build.json` (NC-029).
- Anel de foco no modo de alto contraste (`forced-colors: active`): `focusRing`, o `inverseFocusRing` do `Toast` e o link do slot `logo` do `Header` usavam `outline-hidden` em repouso, que nesse modo vira `outline: 2px solid transparent`. O sistema pinta esse contorno, e todo elemento com o anel aparecia com o contorno de 2px também sem foco, igual ao focado (WCAG 2.4.7). Em repouso passam a `outline-none`; no foco nada muda (`outline-solid`, 2px, deslocado 2px). O `choiceFocusRing` não tinha o problema e não muda. Regra registrada no `CONTRATO.md` e no JSDoc do `focusRing`.
- `Header` `sticky`: com a página rolada, focar um controle do próprio Header (ex.: "Abrir menu") fazia a página pular para cima, porque o `scroll-padding-top` de 48px pedido no elemento que rola valia também para o Header. Agora todo descendente do Header `sticky` tem `scroll-margin-top: -48px` (`**:-scroll-mt-12`), que anula o recuo só para ele: a rolagem não muda, e o foco no conteúdo continua abaixo do Header (NC-020b). Regra registrada no JSDoc e nas stories do `Header` e no `CONTRATO.md`.
- `Link`: o aviso de depreciação do `caps` (ver Alterado) não usa mais `useRef` nem `useEffect`. Sai do corpo da função, uma vez por página (flag de módulo), e o `Link` volta a renderizar em Server Components.
- `npm run typecheck` não conferia `.storybook/*`: no `include` do `tsconfig.json`, a pasta `.storybook` não trazia nenhum arquivo. Agora o `include` lista `.storybook/*.ts` e `.storybook/*.tsx`. No `.storybook/main.ts`, o docgen exclui `.storybook/**` (além de `**/*.stories.tsx`), e o build do Storybook não avisa mais "Skipping docgen" para o `preview.tsx`.
- Padrões/Telas › Timeline de castings e Candidatos de um personagem: os títulos dos cartões passam a `h2` (`titleAs`, `nameAs`), logo abaixo do `h1` da tela; com o `h3` padrão a ordem de títulos pulava um nível (axe `heading-order`).

### Documentação
- Introdução: Propósito e Posicionamento; 6 traços de personalidade na ordem do brandbook (Inovadora, Humana, Confiável, Elegante, Visionária, Inclusiva; entrou Visionária); Valores, com a consequência de cada um no DS; Voz e texto.
- `CONTRATO.md`: regras de `Logo` e `Monogram` (mínimo de 120px, versões, `tone="auto"`, área de proteção), azul-noite (`night`) e azul-petróleo (`petrol`) só como fundo alternativo das versões em branco, `petrol` na lista de classes, vetores oficiais da marca em `src/assets/brand` e remissão a Introdução › Voz e texto.
- `README.md`: preto `#000000`, azul-noite `#022330` e azul-petróleo `#043C50`, contraste no Tiffany, mínimo do logotipo, `Monogram` e os vetores oficiais da marca em `src/assets/brand`.
- `README.md` (Consumir) e Introdução (Uso): instalação via git (`npm install github:KodatoAmee/DS-SAE-PROJETOS-Design-System-Files-DS-GOODCASTING#<tag-ou-branch>`; `#main` até existir tag), requisitos (React 19; Tailwind v4 só com `theme.css`), import do CSS e tema no `<html>` com `data-theme` (NC-010).
- Stories do `Link`: descrição e anatomia do hover novo; peso 400 (a descrição dizia 300).
- Stories do `Link`: a Acessibilidade dizia anel de foco de 1px; agora diz o anel do sistema (`focusRing`), de 2px `brand-text` deslocado 2px, como no `CONTRATO.md`.
- Stories do `MenuDrawer`: controle `panelClassName` e descrição da Área de testes (`panelClassName` no painel, `className` no diálogo).
- Stories do `ChipSelector`: descrição do selecionado; Estados com escolha única vazia e selecionada, várias, opção desabilitada e erro; nova story Área de testes.
- Fundações › Cor: tabela dos tokens nos dois temas lado a lado, com valor (lido do CSS), primitiva (do `tokens.json`) e contraste com a base; o princípio do espelho; amostras de sobreposição (`overlay` + `surface`) e de elevação (`shadow-card`) nos dois temas. Fundações › Marca › Grafismos mostra o degradê claro e o escuro.
- Introdução e `README.md` (Tema): o escuro como espelho do claro, tema no `<html>`, `data-theme` gravado no HTML inicial para não piscar o claro, ilhas de tema e portais seguindo a ilha. Sem `prefers-color-scheme` automático; não usar a variante `dark:` do Tailwind. No `README.md`, também texto de marca e feedback com os valores dos dois temas.
- `CONTRATO.md`: `brand-hover` na lista de classes; `tiffany-link` depreciado; regra dos tons de marca; sombras viram contorno no escuro; `container` e `usePortalTheme` em todo overlay; seção Tema escuro (sem cor por tema no componente, o que não inverte, cores sobre foto, degradê e pares proibidos).
- Stories e JSDoc: `container` e tema (da ilha em `Modal`, `Drawer` e `MenuDrawer`; da página em `ToastProvider`); cores por tema da `Pagination` `dots`; borda do `Banner` `bottom`; coração de `CastingCard` e `TalentCard` (Tiffany sólido no escuro e anel de foco em dois tons, DM-7).
- `CONTRATO.md`: camadas Z `z-raised` (1), `z-sticky` (10), `z-overlay` (1200) e `z-toast` (1300), no lugar de `z-10` (NC-012d).
- `CONTRATO.md` e `README.md`: ícones como funcionam hoje (NC-025). Componentes usam só os nomes semânticos do `Icon`; ícone novo entra no mapa `icons`, vindo do Circum Icons (`react-icons/ci`) ou do Phosphor Light (`react-icons/pi`); os nomes `ci-*` são para os apps. Sai a regra de desenhar o ícone à mão no componente, e `react-icons` fica registrado como exceção à regra de dependências.
- `GOVERNANCA.md`: o checklist de PR pedia raio 0 e nenhuma sombra, ao contrário do `CONTRATO.md`; agora pede raios, sombras e linhas só pelos tokens do `CONTRATO.md` (NC-026).
- `GOVERNANCA.md` (Versionamento): em 0.x, a mudança que quebra sai em minor (SemVer §4) e fica registrada no `CHANGELOG.md`. A próxima versão é a 0.2.0 (NC-027).
- Fundações › Cor: contraste novo do `content-mid` e a diferença entre `content-mid` e `content-low` (ML-042).
- `FormField`: indicado só para elemento nativo rotulável, com a função-filho; `FieldMessage` na tabela de props (NC-018).
- Docs, JSDoc e stories reescritos a partir das classes atuais, sem maiúsculas, peso 300, raio 0, 11px, 13:1 ou breakpoints que não existem: Formulário e Ações (NC-019a); `Tabs`, `Breadcrumbs`, `Footer`, `SkipLink`, `Header`, `Tag`, `Toast`, `Banner`, `StatusBadge`, `Modal`, `Drawer`, `Accordion`, `Skeleton`, `MediaPlaceholder` e `Carousel` (NC-019b).
- `Header`: `sticky` pede `scroll-padding-top` de 48px no elemento que rola (ex.: `scroll-pt-12` no `<html>`; WCAG 2.4.11) (NC-020a).
- `CONTRATO.md`: anel de foco (cor fora de `focus-visible:`, `choiceFocusRing`, `outline-on-inverse`, `::after` sem `outline-hidden`, `outline` sem número no `cn`); campo de linha (D-11, D-12); `Link` (D-14, no lugar da D-06); par proibido passa a `text-content-low` sobre `bg-brand/20`; `scroll-padding` do `Header` `sticky` e o link do slot `logo`; `isolate` e `z-raised` nos cartões; botão de alternância; `useMergedRefs`; `FormField` só com elemento nativo.
- `README.md` (Consumir): importar `ds-goodcasting` não traz CSS (`ds-goodcasting/styles.css` ou `ds-goodcasting/theme.css`, importados à parte); os tipos funcionam com `bundler`, `node16` e `nodenext`, também com `skipLibCheck: false` (NC-028, NC-029).

**Pendências (aguardando a marca):** vetores oficiais da malha hexagonal e das versões "Monograma | Logotipo" (horizontal), "Monograma sobre o logotipo" (com símbolo) e logotipo vertical, nomes das fontes, mínimo do monograma, regra de fotografia, X da área de proteção (o texto da p. 14 diz altura do "G", ≈ 0,25 × a largura; o desenho da mesma página sugere ≈ 0,16).

## [0.1.0] — 2026-11-25

### Adicionado
- Clone estrutural do DS-Zara 0.1.0 (componentes de Ações, Formulário, Navegação e Conteúdo; Storybook 10 em pt-BR; `CONTRATO.md`, `GOVERNANCA.md`; workflow de GitHub Pages).
- Identidade Good Casting: tokens do brandbook (Azul Tiffany `#81D8D0`, preto, branco, circuito `#00FEFE`, noite `#0D2B3A`), Playfair Display + Inter, escala de raios 4–24 + pílula, sombras `card` e `overlay`.
- Cores de apoio e feedback do GC-DS2 / app (`brand-text` `#057571`, sucesso, atenção, informação).
- Componente `Logo` (versões principal e branca, arquivos oficiais) e story Fundações › Marca.
- `Button` ganha `variant="brand"` e tamanhos 40 / 48 / 56.
- Prefixo `zr` trocado por `gc` em variáveis, easing e animações.

### Decisões
- Tiffany `#81D8D0` tem 1,6:1 com branco: nunca texto branco sobre ele. Texto preto sobre Tiffany: 13:1.
- Botão primário preto (como o logotipo); Tiffany reservado ao destaque de marca.
- Foco: anel de 2px `brand-text`.

### Casting (troca dos componentes de varejo)
- `CastingCard` (fonte: `TalentCastingCard` do app): capa 16:9, categoria, estado da candidatura, local · personagens · vagas, prazo (urgente em vermelho), cachê, "Seu personagem" e salvar.
- `TalentCard`: foto 3:4, compatibilidade em Tiffany, verificado, perfis (até 3 + "+N"), favoritar.
- `CardGrid` (substitui ProductGrid): `kind="castings" | "talents"`, densidades 1/2/3.
- `FeeLabel` (substitui PriceLabel): cachê, "até", "A definir" / "A combinar".
- `StatusBadge`: estados de candidatura (enviada, em análise, selecionado, não selecionado, convite, expirado) e tons.
- `ChipSelector` (substitui SizeSelector): escolha única (`radiogroup`) ou várias (`aria-pressed`, `max`).
- `NumberStepper` (substitui QuantityStepper): `unit` ("cm", "anos"), rótulos neutros.
- `CastingCardSkeleton` e `TalentCardSkeleton` (substituem ProductCardSkeleton).
- Ícones: pin, calendar, clock, users, heart, mask, star.
- Padrões: Timeline de castings, Detalhe do casting, Candidatos de um personagem, Completar perfil, Entrar.
- Textos de exemplo de loja (cesto, produto) trocados por casting em todas as stories.
