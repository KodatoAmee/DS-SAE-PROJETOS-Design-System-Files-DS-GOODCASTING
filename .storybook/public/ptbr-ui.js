/*
 * Tradução pt-BR da interface do Storybook (manager e blocos de docs).
 * O Storybook não tem i18n oficial: este script troca textos e atributos
 * (title, aria-label, placeholder) por correspondência exata, e observa o DOM
 * para traduzir o que o React renderizar depois. Carregado por
 * manager-head.html e preview-head.html. Textos do DS não passam por aqui.
 *
 * Regra: conteúdo do DS nunca é traduzido. No preview (iframe.html) o percurso
 * só traduz o que está dentro das áreas de interface do Storybook (lista UI):
 * barra e botões do Canvas nas docs, tabela de props e controles, "No Preview".
 * Histórias, prosa das docs e portais do DS no <body> (Modal, Drawer,
 * MenuDrawer, Toast) ficam de fora. Em todo lugar (manager e preview), as
 * áreas da lista DS nunca são traduzidas: histórias, código, nome, descrição,
 * tipo e padrão das props, opções e valor JSON dos controles.
 */
(function () {
  var D = {
    // Barra lateral e navegação
    "Skip to content": "Pular para o conteúdo",
    "Skip to sidebar": "Pular para a barra lateral",
    "Search for components": "Buscar componentes",
    "Find components": "Buscar componentes",
    "Stories": "Histórias",
    "Docs": "Documentação",
    "Recently opened": "Abertos recentemente",
    "Clear history": "Limpar histórico",
    "No components found": "Nenhum componente encontrado",
    "Tag filters": "Filtros de tag",
    "Create a new story": "Criar nova história",
    "Open context menu": "Abrir menu de contexto",
    "Collapse": "Recolher",
    "Expand": "Expandir",
    "Expand all": "Expandir tudo",
    "Collapse all": "Recolher tudo",
    "Sidebar resize handle": "Redimensionar barra lateral",
    "Settings": "Configurações",
    "Keyboard shortcuts": "Atalhos de teclado",
    "About your Storybook": "Sobre o Storybook",
    "Show sidebar": "Mostrar barra lateral",
    "Hide sidebar": "Ocultar barra lateral",
    "Show toolbar": "Mostrar barra de ferramentas",
    "Hide toolbar": "Ocultar barra de ferramentas",
    "Show addons panel": "Mostrar painel de complementos",
    "Hide addons panel": "Ocultar painel de complementos",
    "Learn what's new in Storybook": "Veja as novidades do Storybook",
    "Dismiss notification": "Dispensar notificação",
    "Open onboarding guide": "Abrir guia de introdução",
    "Expand onboarding guide": "Expandir guia de introdução",
    "Collapse onboarding guide": "Recolher guia de introdução",
    "Onboarding guide menu": "Menu do guia de introdução",
    "Open full guide": "Abrir guia completo",
    "Remove from sidebar": "Remover da barra lateral",
    "Get started": "Primeiros passos",
    "Level up": "Próximo nível",
    "Become an expert": "Torne-se especialista",
    "Filter the items shown in a sidebar based on the tags applied to them.":
      "Filtra os itens da barra lateral pelas tags aplicadas a eles.",
    "Done": "Concluído",
    "Skip": "Pular",

    // Barra de ferramentas
    "Toolbar": "Barra de ferramentas",
    "Main preview area": "Área de visualização",
    "Reload story": "Recarregar história",
    "Grid visibility": "Exibir grade",
    "Preview background": "Fundo da visualização",
    "Measure tool": "Ferramenta de medida",
    "Outline tool": "Ferramenta de contorno",
    "Viewport size": "Tamanho da tela",
    "Vision filter": "Filtro de visão",
    // Descrições das ferramentas (spans ocultos ligados por aria-describedby).
    "When enabled, this tool shows dimensions and whitespace (margin, padding, border) for the currently hovered element in the preview area. Does not work with keyboard focus.":
      "Quando ativa, mostra as dimensões e os espaços (margem, preenchimento, borda) do elemento sob o ponteiro na área de visualização. Não funciona com o foco do teclado.",
    "When enabled, this tool displays the outline of every element in the preview area, which helps understand their layout.":
      "Quando ativa, mostra o contorno de cada elemento na área de visualização, o que ajuda a entender o layout.",
    "Select a viewport among predefined options for the preview area, or reset to the default viewport.":
      "Escolha um tamanho de tela predefinido para a área de visualização ou volte ao tamanho padrão.",
    "Select a vision filter among predefined options, or reset to remove the filter.":
      "Escolha um filtro de visão predefinido ou redefina para remover o filtro.",
    "Changes the location of the addon panel to the bottom or right of the screen, but does not have any effect on its content.":
      "Muda o painel de complementos para baixo ou para a direita da tela, sem alterar o conteúdo dele.",
    "Open in isolation mode": "Abrir isolado",
    "Change zoom level": "Mudar zoom",
    "Zoom in": "Aproximar",
    "Zoom out": "Afastar",
    "Reset zoom": "Redefinir zoom",
    "Enter full screen": "Tela cheia",
    "Exit full screen": "Sair da tela cheia",
    "Open in editor": "Abrir no editor",
    "Copy canvas link": "Copiar link",
    "Open canvas in new tab": "Abrir em nova aba",
    "Copy story link": "Copiar link da história",

    // Painel de complementos
    "Addon panel": "Painel de complementos",
    "Available addons": "Complementos disponíveis",
    "Addon panel resize handle": "Redimensionar painel",
    "Move addon panel to right": "Mover painel para a direita",
    "Move addon panel to bottom": "Mover painel para baixo",
    "Hide addon panel": "Ocultar painel",
    "Show addon panel": "Mostrar painel",
    "Controls": "Controles",
    "Actions": "Ações",
    "Interactions": "Interações",
    "Accessibility": "Acessibilidade",
    "This story has no controls": "Esta história não tem controles",
    "Read docs": "Ler documentação",
    "Reset controls": "Redefinir controles",
    "Clear": "Limpar",
    "Pass": "Aprovado",
    "Fail": "Reprovado",
    // Selo e nota de status do teste de componente.
    "Wait": "Aguarde",
    "Runs": "Executando",
    "Bail": "Interrompido",
    "Story is rendering": "A história está renderizando",
    "Interactions are running": "As interações estão em execução",
    "Story ran successfully": "A história foi executada com sucesso",
    "Story failed to complete": "A história não terminou",
    "Interactions aborted due to file changes": "Interações interrompidas por mudança nos arquivos",
    // Anúncios do leitor de tela do teste de componente.
    "Component test is rendering.": "O teste do componente está renderizando.",
    "Component test is running.": "O teste do componente está em execução.",
    "Component test completed successfully.": "Teste do componente concluído com sucesso.",
    "Component test failed.": "O teste do componente falhou.",
    "Component test was aborted.": "O teste do componente foi interrompido.",
    "Scroll to end": "Rolar até o fim",
    "Interaction steps": "Etapas da interação",
    "Component test playback controls": "Controles de reprodução do teste",
    "Go to start": "Ir ao início",
    "Go back": "Voltar",
    "Go forward": "Avançar",
    "Go to end": "Ir ao fim",
    "Rerun": "Executar de novo",
    "Violations": "Violações",
    "Passes": "Aprovações",
    "Inconclusive": "Inconclusivos",
    "No accessibility violations found.": "Nenhuma violação de acessibilidade encontrada.",
    "Highlight elements with accessibility test results":
      "Destacar elementos com resultados de acessibilidade",
    "Collapse all results": "Recolher todos os resultados",
    "Rerun accessibility scan": "Refazer verificação de acessibilidade",
    "Accessibility scan in progress": "Verificação de acessibilidade em andamento",
    "Please wait while the accessibility scan is running...":
      "Aguarde enquanto a verificação de acessibilidade roda...",
    // Status de mudança na barra lateral (padrão "Change status: …")
    "New": "Novo",
    "Modified": "Modificado",
    "Affected": "Afetado",

    // Blocos de docs
    "Name": "Nome",
    "Description": "Descrição",
    "Default": "Padrão",
    "Control": "Controle",
    "Show code": "Mostrar código",
    "Hide code": "Ocultar código",
    "Copy code": "Copiar código",
    "Copy": "Copiar",
    "Copied": "Copiado",
    "Required": "Obrigatório",
    "Set string": "Definir texto",
    "Set object": "Definir objeto",
    "Set number": "Definir número",
    "Set boolean": "Definir booleano",
    "Choose option...": "Escolha uma opção...",
    "Edit JSON": "Editar JSON",
    "Edit string...": "Editar texto...",
    "Edit number...": "Editar número...",
    "Edit JSON string...": "Editar JSON...",
    // Rótulo oculto do campo JSON: o React gera "Edit ", o nome e " as JSON" em nós de texto separados.
    "Edit": "Editar",
    "as JSON": "como JSON",
    "No Preview": "Sem visualização",
    "Please check the Storybook config.": "Verifique a configuração do Storybook.",
    "Try reloading the page.": "Tente recarregar a página.",
    "Sorry, but you either have no stories or none are selected somehow.":
      "Não há histórias ou nenhuma está selecionada.",
    "If the problem persists, check the browser console, or the terminal you've run Storybook from.":
      "Se o problema continuar, veja o console do navegador ou o terminal onde o Storybook roda.",
  };

  var P = [
    [/^Story status: (.+)$/, function (_, s) { return "Status da história: " + (D[s] || s); }],
    [/^(\d+)% completed$/, function (_, n) { return n + "% concluído"; }],
    [/^Edit (.+) as JSON$/, function (_, n) { return "Editar " + n + " como JSON"; }],
    [/^Change status: (.+)$/, function (_, s) { return "Mudar status: " + (D[s] || s); }],
    // Filtro de mudanças da barra lateral: "Show|Showing <new|modified|new and modified> stories[ since last commit]".
    [/^(Show|Showing) (new and modified|new|modified) stories( since last commit)?$/, function (_, v, k, c) {
      var kinds = { "new and modified": "novas e modificadas", "new": "novas", "modified": "modificadas" };
      return (v === "Show" ? "Mostrar" : "Mostrando") + " histórias " + kinds[k] + (c ? " desde o último commit" : "");
    }],
    [/^Open onboarding guide for (.+)$/, function (_, s) { return "Abrir guia de introdução: " + s; }],
  ];

  function tr(s) {
    if (!s) return null;
    var t = s.trim();
    if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(D, t)) return s.replace(t, D[t]);
    for (var i = 0; i < P.length; i++) {
      if (P[i][0].test(t)) return s.replace(t, t.replace(P[i][0], P[i][1]));
    }
    return null;
  }

  var ATTRS = ["title", "aria-label", "placeholder"];
  // Não tocar no conteúdo das histórias: só a interface do Storybook. `data-gc-no-i18n` isola um bloco à mão.
  // DS: nunca traduzido, nem texto nem atributo, no manager e no preview. Histórias e código (pre/code).
  var DS = ["#storybook-root", '[id^="story--"]', "[data-gc-no-i18n]", "pre", "code"].join(",");
  // DS só para texto: na tabela de props, nome, descrição, tipo e padrão (todas as colunas menos a do controle),
  // legenda, rótulos e opções dos controles e o valor JSON. Os atributos dali ("Required", placeholders,
  // "Edit … as JSON") são do Storybook e seguem traduzidos.
  var DS_TEXT = [
    DS,
    ".docblock-argstable-body td:not(:last-child)",
    ".docblock-argstable-body legend",
    ".docblock-argstable-body label:not(.sb-sr-only)",
    ".docblock-argstable-body option[value]",
    ".docblock-argstable-body textarea",
  ].join(",");
  // Preview (iframe.html): só estas áreas são interface do Storybook. O resto (histórias, prosa das docs,
  // filhos diretos do <body> como os portais de Modal, Drawer, MenuDrawer e Toast) é do DS.
  var UI = [
    ".sb-nopreview", // "No Preview"
    ".sbdocs-preview", // barra do Canvas nas docs (recarregar, zoom, abrir em nova aba)
    ".sbdocs-preview-actions", // Mostrar/Ocultar código, Copiar código
    ".docblock-source", // bloco Source do MDX (o código em si está em DS)
    ".docblock-argstable", // tabela de props e controles
    ".sbdocs-content > h2#stories", // título "Stories" que o autodocs põe antes das histórias
  ].join(",");
  var IS_PREVIEW = /(^|\/)iframe\.html$/.test(location.pathname);

  function allowed(el, ds) {
    if (!el || !el.closest || el.closest(ds)) return false;
    return !IS_PREVIEW || !!el.closest(UI);
  }

  function fixText(node) {
    if (!allowed(node.parentElement, DS_TEXT)) return;
    var r = tr(node.nodeValue);
    if (r !== null && r !== node.nodeValue) node.nodeValue = r;
  }
  function fixAttrs(el) {
    if (!allowed(el, DS)) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      var r = tr(v);
      if (r !== null && r !== v) el.setAttribute(ATTRS[i], r);
    }
  }
  // Poda as subárvores do DS (histórias, código): o percurso nem entra nelas.
  var filter = {
    acceptNode: function (n) {
      return n.nodeType === 1 && n.matches(DS) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  };
  function walk(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || root.closest(DS)) return;
    fixAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, filter);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) fixText(n);
      else fixAttrs(n);
    }
  }

  function start() {
    walk(document.body);
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "characterData") fixText(m.target);
        else if (m.type === "attributes") fixAttrs(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  document.documentElement.lang = "pt-BR";
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
