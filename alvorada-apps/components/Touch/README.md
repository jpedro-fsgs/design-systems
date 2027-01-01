# Touch

Densidade de toque: em telas de toque, os controles crescem sozinhos para alvos de 44px, sem mudar nada no HTML.

- **Automático:** com `@media (pointer: coarse)` (celular, tablet), dentro de um elemento `.av`. Com mouse ou trackpad, a densidade compacta continua.
- **Forçado:** `class="av-toque"` no elemento raiz liga a densidade de toque em qualquer aparelho, como em quiosques e tablets com mouse.
- **O que muda:** botões passam de 36 para 44px (pequeno de 28 para 36, grande de 44 para 52). Campos vão a 44px com texto de 16px, o que evita o zoom automático do iOS ao focar. Checkbox e radio passam a 20px dentro de uma linha de 44px, o switch a 44×26px, e itens de navegação, abas e botões de ícone (`av-icone`) a 44px.
- **Hover:** só existe com `@media (hover: hover)`. No toque não há hover "grudado" depois de tocar.
- **O que não muda:** cores, cantos, chanfro, eco e tipografia. A densidade é a única diferença.

Token: `alvo-toque` (44px). Recomendado no app: `<meta name="viewport" content="width=device-width, initial-scale=1">`, sem bloquear o zoom.
