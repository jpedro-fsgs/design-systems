# Implementação

Como levar o sistema para o código sem que ele se desfaça.

## Base

- Carregue `tokens.css` e depois `componentes.css`. `data-theme` no `<html>` e `class="av"` no `<body>`, para alcançar folhas e toasts montados fora da raiz.
- **Não edite a cópia do sistema.** O que é só do app vai num arquivo próprio, por cima. Uma adaptação que se repete volta para o sistema.
- **As classes `av-*` ficam dentro da biblioteca de componentes do app.** As telas usam `<Button variant="primary">`, não `av-btn`. Assim o desenho muda num lugar só.
- **Nenhum valor solto:** cor, raio, sombra, duração e camada vêm dos tokens. Vale uma checagem automática que recuse hex, sombra com desfoque e tamanho de fonte fora da escala.
- **Variantes por propriedade** (`variant`, `size`, `tone`), não por classe passada de fora: duas classes que disputam a mesma propriedade dependem da ordem no CSS.
- Com Tailwind, aponte o tema para as variáveis e zere as escalas padrão:

```css
@layer theme, base, components, utilities;
@import "./design-system/tokens.css" layer(base);
@import "./design-system/componentes.css" layer(components);
@theme inline {
  --color-*: initial; --text-*: initial; --shadow-*: initial;
  --color-superficie: var(--superficie);
  --color-texto-2: var(--texto-2);
  --shadow-eco: var(--eco);
}
```

## Temas

Três camadas, de baixo para cima: o **tema base** (`data-theme="escuro"` ou `"claro"`), a **variante do app** (`data-theme-id`, que só sobrescreve tokens) e a **personalização da pessoa** (cores de ação, conferidas antes de aplicar).

- Aplique o tema num script pequeno no `<head>`, antes da primeira pintura, e mantenha `theme-color` igual ao `fundo`.
- Siga o sistema até a pessoa escolher.
- Cor de domínio (tipo de série, prioridade) é um token do app que aponta para um do sistema.
- Confira o contraste de cada tema por script: texto 4,5:1; bordas de controle, foco e ícones 3:1.

## Fontes e ícones

- Hospede as fontes com o app, só os caracteres usados, com `font-display: swap`. O link do Google Fonts serve para protótipo.
- Ícones num conjunto só: grade de 16px, traço de 1,5px em qualquer tamanho (`vector-effect: non-scaling-stroke`), `currentColor`, retas e 45°, curva só onde o objeto é redondo.
- Botão só com ícone tem nome acessível ("Opções de Treino A").

## Movimento

- Anime `transform` e opacidade. Nunca altura, `top` nem nada que refaça o layout.
- Nada de estado do framework por quadro: escreva no elemento, ou deixe com o CSS.
- Com `prefers-reduced-motion`, nada se desloca. Confira também as animações feitas por script, que o CSS não desliga.

## Acessibilidade

- Meta: WCAG 2.2 AA. HTML nativo primeiro (`button`, `a`, `label`, `dialog`), ARIA só no que falta.
- Foco visível em tudo que é interativo. Ao abrir uma tela, o foco vai para o título; ao fechar uma folha, volta a quem a abriu.
- O que está coberto fica `inert`. O que muda sozinho fica numa região viva que já existia antes.
- Estado nunca só pela cor. Tudo funciona por teclado, com zoom de 200% e a 320px de largura.

## Desempenho

- A tela inicial baixa só o que ela mostra. Mídia, gráficos e telas de detalhe vêm sob demanda, e um arquivo que não chega mostra erro com nova tentativa, nunca tela em branco.
- Imagem com largura, altura e tamanho certo para o lugar. Lista longa com `content-visibility: auto` ou paginada.
- Metas em celular comum: LCP até 2,5s, INP até 200ms, CLS até 0,1. Defina um limite para o JavaScript inicial e confira a cada entrega.
- Meça antes e depois; não otimize por palpite.

## Antes de entregar

- [ ] 375px no toque e 1280px com mouse, nos dois temas
- [ ] carregando, vazio, erro e sem rede, todos vistos
- [ ] só teclado, leitor de tela no fluxo principal, movimento reduzido
- [ ] texto longo, nome de 40 letras, zero e mil itens
- [ ] uma ação principal por tela; carmesim só em ponto e traço; nenhum verde
- [ ] CPU 4x mais lenta e rede lenta: a tela responde ao toque
- [ ] um teste automático para o fluxo novo
