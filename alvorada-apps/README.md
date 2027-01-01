A versão de trabalho da **Alvorada**, a identidade visual de João Pedro Gonçalves, para interfaces de aplicações: painéis, formulários, tabelas, ferramentas internas e apps de celular. Mantém o DNA (o púrpura, o carmesim, a Lente, linha em vez de sombra, a mono para dados) e tira o que é cenário: a cena 3D, o grafismo de *Tron*, os colchetes animados e a voz de terminal no texto corrido.

**Púrpura conduz, carmesim é raro, o neutro trabalha.**

## O que muda em relação à Alvorada

| Na Alvorada (site e portfólio) | No Alvorada Apps |
|---|---|
| Noite é o tema padrão | **Escuro** continua o padrão; **Claro** é a opção para uso de dia, com paridade total |
| Fundo violeta profundo (#07060D) | Neutro frio, quase preto (`fundo` #0E0E12 no Escuro, #F7F7F9 no Claro) |
| Púrpura elétrico (#7C3AED) em ~22% da tela | `primaria` mais contido (#5E44C2), em ~5–10%: ações e seleção |
| Carmesim em títulos, horizonte, aba ativa | `sinal` só no ponto do nome do produto e no indicador "ativo" |
| Funnel Display em todos os títulos, com ponto | Geologica 600 nos títulos, sem ponto. Funnel Display só no nome do produto |
| Texto corrido em Geist Mono 300 | Texto em Geologica 400; mono só para dados e índices |
| Borda com colchetes e carmesim em movimento | Borda contínua de 1px; o colchete sobrevive como o canto de seleção |
| Cantos retos (0–4px) | Cantos vivos: 0 em cards, tabelas e badges; 2px em botões e campos; 4px só em modais |
| Erros e sinais em carmesim | `perigo`, um carmesim mais fechado, separado do `sinal` da marca |

## Princípios

1. **O neutro trabalha.** Cerca de 90% de qualquer tela é `fundo`, `superficie`, `linha` e as três cores de texto. A informação é o conteúdo; a interface fica quieta.
2. **Púrpura conduz.** `primaria` marca a ação principal e o que está selecionado. Uma ação principal por tela. `acento` é o mesmo púrpura em texto: links, aba ativa, foco.
3. **Carmesim é raro.** `sinal` só aparece em pontos e traços, nunca em área: o ponto final do nome do produto, o indicador redondo de "ativo / ao vivo" ou de novidade, o canto de seleção, a sombra do ícone na aba ativa da `TabBar` e o horizonte que marca o tempo do toast. Erro tem cor própria (`perigo`), para que o carmesim da marca nunca leia como problema.
4. **Linha, não sombra.** Profundidade vem de degraus de superfície (`superficie-baixa`, `superficie`) e de bordas. O que flutua ganha um eco de linha sem desfoque (`eco`, `eco-forte`), herdado da Alvorada. O desfoque tem só duas exceções, sempre pequenas: a linha de varredura dentro dos blocos do carregamento e a sombra da aba ativa.
5. **Mono é dado.** Geist Mono serve para IDs, datas ISO, códigos, hosts, números em tabela, índices (01, 02…) e a barra de status. Nunca para parágrafo, rótulo ou botão.
6. **Nada de verde.** A regra da Alvorada continua: "concluído" e "ok" usam o tom neutro ou `primaria`, sempre com texto. Atenção é `aviso` (âmbar), erro é `perigo`.
7. **Sem degradês, sem ilustração.** A interface não tem degradê, brilho nem partícula. A personalidade vem de detalhes pequenos e fixos (ver "Detalhes de assinatura") e, nas telas vazias, da Lente sobre a grade de pontos.
8. **O conteúdo não pula nem some.** O carregamento tem a forma do que vem, a reserva entra no lugar da mídia que falhou, e o que a pessoa digitou ou abriu continua lá quando ela volta.

## Cor

| Papel | Tokens |
|---|---|
| Neutros | `fundo`, `superficie`, `superficie-baixa`, `superficie-hover`, `linha`, `linha-forte` |
| Texto | `texto` (principal), `texto-2` (secundário), `texto-3` (metadados, ajuda, placeholder) |
| Ação e seleção | `primaria`, `primaria-hover`, `sobre-primaria`, `primaria-eco`, `acento`, `primaria-suave`, `primaria-borda` |
| Estado | `aviso`, `aviso-suave`, `perigo`, `perigo-hover`, `sobre-perigo`, `perigo-suave` |
| Marca | `sinal` |

Dois temas com os mesmos nomes de token: **Escuro** (o padrão, `data-theme="escuro"`) e **Claro** (opção para uso de dia e ambientes muito iluminados, `data-theme="claro"`).

Regras:
- O botão principal é `primaria` com texto `sobre-primaria`. O secundário é `superficie` com borda `linha-forte`. O fantasma não tem fundo até o hover.
- Fundos de estado são sempre os tons `-suave`, com o texto em `texto-2` e a cor forte só no ícone ou no rótulo do badge.
- Estado nunca depende só da cor: há sempre texto, e em alertas e erros, um ícone.
- Todos os pares de texto passam 4,5:1 nos dois temas; `linha-forte`, o anel de `foco` e os ícones passam 3:1.

## Tipografia

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@800&family=Geologica:wght@400;500;600&family=Geist+Mono:wght@400&display=swap">
```

| Família | Variável | Para quê |
|---|---|---|
| **Geologica** 400/500/600 | `--font-sans` | Toda a interface: títulos, texto, rótulos, botões, tabelas. |
| **Geist Mono** 400 | `--font-mono` | Dados: IDs, datas, códigos, hosts, contadores. |
| **Funnel Display** 800 | `--font-display` | Só o nome do produto (`nome-produto`), no cabeçalho, no login e na tela de boas-vindas. |

Por que Geologica: tem terminais cortados e quinas vivas, que conversam com os cantos retos, o chanfro do botão principal e os índices em mono. Mesmo assim é uma grotesca contida, legível a 12–14px, e bem menos vista em apps do que Geist, Inter ou Roboto. Ela tem eixos variáveis de nitidez (`SHRP`) e cursividade (`CRSV`); o sistema usa os valores padrão, sem mexer neles.

- A escala é compacta: `corpo` é 14px, a densidade de um painel. Use `corpo-l` (16px) em leitura longa e em telas de onboarding.
- Títulos (`titulo-pagina`, `titulo-secao`, `titulo-card`) não têm ponto final. O ponto carmesim fica para o nome do produto.
- `sobretitulo` (11px, caixa alta, `0.08em`) é em `texto-3`, não em púrpura: rotula grupos de navegação e colunas sem disputar atenção.
- Números em tabela e em indicadores usam `font-variant-numeric: tabular-nums`.

## A marca nos apps

- **A Lente** (`assets/Logos/marca-*.svg`) aparece em 24px no topo da barra lateral e em 40–64px no login. `favicon.svg` é o ícone da aba.
- **O nome do produto** segue a assinatura da Alvorada: Funnel Display 800, caixa baixa, ponto final em `sinal` (`<span>nome do app<span class="sinal">.</span></span>`; o `<span>` externo mantém o ponto colado ao nome dentro de contêineres flex).
- **jp.** (`jp-*.svg`) serve de ícone de app e de avatar padrão. A assinatura completa (`assinatura-linha-*.svg`) vai em "Sobre" e no rodapé de telas públicas.
- **Marca própria de um produto:** quando o app precisa de um símbolo seu, ele nasce da Lente, com as mesmas cores e o núcleo em `sinal`, lido no assunto do app. Um desenho só gera favicon, ícones de instalação e a versão de cada tema. A Lente continua nas telas vazias.
- A singularidade, a cena 3D e o Monolito ficam no sistema Alvorada, para o site. Não entram nos apps.

## Forma e espaço

- **Espaço** em passos de 4px (`space-1` a `space-8`). Cards e modais: 24px. Campos e linhas de tabela: 12–16px. Entre seções: 32px.
- **Cantos:** o padrão é o canto vivo. `radius-0` em cards, tabelas, badges, alertas, abas, checkbox e switch; `radius-1` (2px) em botões, campos e menus; `radius-2` (4px) só em modais e folhas. O círculo (`radius-sol`) continua reservado para avatar, radio, o indicador de status e a Lente.
- **Alturas:** controles de 36px (padrão), 28px (compacto, dentro de tabelas) e 44px (login, telas vazias) com mouse; no toque, 44, 36 e 52px. Tokens em `tamanho`.
- **Ícones:** traço de 1.5px em grade de 16px, `currentColor`, cantos vivos. Retas e diagonais de 45°, curva só onde o objeto é redondo. O traço continua em 1.5px em qualquer tamanho (`vector-effect: non-scaling-stroke`). Sem ícones preenchidos nem coloridos.

## Detalhes de assinatura

São pequenos, fixos e sempre iguais: é a repetição deles que faz um app parecer Alvorada.

1. **Canto de seleção.** O que está selecionado (card, linha de tabela, item da navegação lateral) ganha um colchete de 10px × 2px em `sinal` no canto inferior direito. É a Borda da Alvorada, parada. Na `TabBar`, a sombra carmesim sob o ícone faz esse papel.
2. **Chanfro.** O botão principal tem o canto superior direito cortado em 5px. Só ele: o chanfro marca a ação principal mesmo em escala de cinza.
3. **Índices em mono.** Navegação lateral, abas e etapas são numeradas `01`, `02`, `03` em Geist Mono. Só o que é sequência: `TabBar`, `Segmented` e `Filter` não têm índice.
4. **Barra de status.** Um rodapé de 26px, estilo tmux, com o chip `[jp]`, a conexão, o ambiente, o usuário e a versão.
5. **Eco que afunda.** Botões principal e secundário têm um eco de 2px; ao pressionar, descem 2px e o eco some.
6. **Varredura.** O carregamento é uma linha de 1px em `acento` que cruza a tela inteira. Fora dos blocos é nítida; dentro, esfumaçada, e cada bloco acende quando ela passa.
7. **Horizonte.** O tempo do toast é uma linha de 1px em `sinal` que encolhe na base.
8. **Lente na grade.** Telas vazias mostram a Lente sobre a grade de pontos de 24px.

## Toque e telas pequenas

O sistema é compacto com mouse e confortável no toque, sem duas bibliotecas.

- **Densidade de toque** (componente `Touch`): em telas de toque (`pointer: coarse`), todo alvo tocável tem no mínimo 44px (`alvo-toque`). Botões vão a 44px, campos a 44px com texto de 16px (sem o zoom do iOS), e escolhas, navegação, abas e botões de ícone também a 44px. `av-toque` no elemento raiz força essa densidade.
- **Hover só com mouse:** todo estado de hover está dentro de `@media (hover: hover)`, para não "grudar" depois de um toque. Nada depende de hover para funcionar: o toast também pausa no foco e sob o dedo.
- **Breakpoints da largura do app** (`.av-app`, por container queries): abaixo de `bp-m` (768px), a barra lateral vira gaveta, aparece a `TopBar` e o conteúdo usa 16px de margem; abaixo de `bp-s` (640px), tabelas `av-tabela--responsiva` viram lista e a barra de status fica só com o chip, a conexão e a hora. `bp-l` (1024px) marca o layout completo.
- **No HTML do app:** `<meta name="viewport" content="width=device-width, initial-scale=1">`, sem bloquear o zoom (o de app instalado está em `guias/app-de-celular.md`). Para o eco do botão afundar no iOS, registre uma vez `document.addEventListener("touchstart", function(){}, {passive:true})`.
- **Navegação no celular:** até cinco destinos de uso diário, `TabBar`, com uma pilha de telas por aba. Uma sexta aba, só para um recurso opcional que a pessoa liga. Mais que isso, `TopBar` com gaveta.
- Toques não têm duplo clique nem gesto escondido: toda ação de deslizar (fechar gaveta, dispensar toast) também tem um botão ou um toque simples.

## Elevação e foco

- `sombra-nenhuma` é o padrão de cards, campos, botões e tabelas: a borda `linha` já separa.
- `eco` (contorno + 3px sem desfoque) para menus, popovers, tooltips e toasts. `eco-forte` (6px) para modais, folhas e painéis laterais.
- `foco` é um anel de 2px em `acento` com 2px de folga, em todo elemento interativo com `:focus-visible`.
- A ordem do que fica por cima está nos tokens `camada-*`. Nenhum `z-index` solto.

## Movimento

Curto e funcional. As durações são tokens (`tempo-*`).

- **Estado:** 80ms no afundar do botão, 150ms em hover, toque e troca de cor.
- **Deslocamento:** telas, folhas e o que é solto depois de um gesto usam a `mola` em 450ms: saem rápido e assentam sem quicar. Durante o gesto, o elemento segue o dedo, sem atraso.
- **Contínuo:** só a varredura (enquanto carrega), o horizonte do toast e a mídia que é movimento por natureza, com botão de pausa.
- **Só `transform` e opacidade.** Nada anima altura, posição nem tamanho de letra.
- Sem animação de entrada em listas que carregam. Um item acrescentado a uma lista à vista pode surgir em 180ms.
- Com `prefers-reduced-motion`, nada se desloca: a varredura some, o horizonte fica parado, telas e folhas trocam na hora.

## Voz

Português direto, frases curtas, na segunda pessoa implícita ("Revise a lista antes de sexta-feira."). Botões são verbo e objeto ("Salvar rotina", "Excluir registros"), nunca "OK". Mensagens de erro dizem o que fazer. O humor seco e o "no fundo da pilha" da Alvorada ficam para o site; nos apps a voz é neutra e precisa.

## Estados

Toda área com dados tem carregando, vazio, pronto, erro e sem rede, desenhados antes do código. Ação destrutiva tem confirmação **ou** desfazer. Sair com alterações por salvar pergunta antes, e o rascunho fica no aparelho. As regras completas estão em `guias/estados-e-fluxos.md`.

## Componentes

Todos são classes CSS em `components/bundle.css`, com prefixo `av-`, sobre as variáveis de `tokens.css`. Coloque `class="av"` no `<body>` para herdar fonte, cor e o anel de foco, também em folhas e toasts.

- **Ações:** `Button` (principal com chanfro, secundária, fantasma, perigo; três tamanhos) e o link `av-link`.
- **Formulários:** `Field` (texto, seleção, área de texto, erro), `Choice` (checkbox, radio, switch), `Segmented` (uma entre poucas opções) e `Filter` (filtros que se somam).
- **Status:** `Badge` (com o indicador `av-ponto`), `Alert`, `Skeleton` (varredura na tela inteira) e `EmptyState` (Lente na grade).
- **Dados:** `Card` (conteúdo, indicador, selecionável), `Table` e `Media` (visualização principal com reserva).
- **Navegação:** `TabBar` (celular), `Sidebar`, `TopBar` (barra superior e gaveta em telas estreitas), `Tabs`, `Steps` e `StatusBar`.
- **Fundamentos:** `Touch` (densidade de toque).
- **Sobreposições:** `Dialog` (modal e menu), `Sheet` (folha inferior) e `Toast` (com o horizonte).

Estrutura: `av-app` (raiz e contêiner dos breakpoints), `av-app__corpo`, `av-app__principal`. Não use `av-app` num app com `TabBar` e camadas fixas: o contêiner prende os elementos `position: fixed`. Utilitários: `av-icone` (botão de ícone de 44px), `av-toque` (força a densidade de toque), `av-indice` (índice em mono), `av-selecionado` (canto de seleção em qualquer elemento), `av-depois` (só aparece depois de 150ms) e `av-so-escuro` / `av-so-claro` (mostrar algo, como uma versão da Lente, só num tema).

O único JavaScript é `components/bundle.js`, que mede os blocos do carregamento. O resto do comportamento (abrir modal, folha e gaveta, trocar aba, prender foco, remover o toast ao fim do horizonte) fica com o app.

## Guias

- `guias/implementacao.md`: levar o sistema para o código, temas, acessibilidade, desempenho e a lista de conferência.
- `guias/estados-e-fluxos.md`: estados, ações, destruir, rascunho e texto.
- `guias/app-de-celular.md`: navegação, gestos, teclado, sem rede e segundo plano.

## Origem

Derivado do sistema **Alvorada** (v4) para uso em aplicações. Mantém os nomes de token onde o papel é o mesmo (`fundo`, `superficie`, `linha`, `texto`, `acento`, `sinal`) e troca `marca` por `primaria`, já que nos apps o púrpura é ação, não grafismo.

## Versão

**6.1, de 02/01/2027.** A `TabBar` aceita uma sexta aba, de um recurso opcional, e ela some com ele desligado. Só mudou texto: nenhum token, classe ou exemplo.

**6, de 01/01/2027.** Traz o que foi provado no Gymmyo, o primeiro app de celular feito com o sistema: `TabBar`, `Sheet`, `Segmented`, `Filter`, `Media`, a varredura na tela inteira, os tokens de tempo e de camada, e os guias. Nenhum token da versão 5 mudou de nome ou de valor. No carregamento, `av-esqueleto` passou de `superficie-hover` para `linha`, porque sumia dentro de um card.
