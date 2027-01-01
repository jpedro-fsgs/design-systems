# design-systems

Fonte de verdade dos design systems de João Pedro Gonçalves. Se este repositório e qualquer cópia (artefato no Claude, pasta dentro de um app) divergirem, vale o que está aqui.

| Sistema | Para quê | Comece por | Artefato no Claude |
|---|---|---|---|
| [Alvorada](alvorada/) | Identidade visual: site pessoal, portfólio, marca | [`alvorada/README.md`](alvorada/README.md) | [abrir](https://claude.ai/artifact/VEod1cJu7C1M5rfLhbc2J6) |
| [Alvorada Apps](alvorada-apps/) | Interfaces de aplicações: painéis, formulários, apps de celular | [`alvorada-apps/README.md`](alvorada-apps/README.md) | [abrir](https://claude.ai/artifact/5ppojE3vcrGGm14XSirzRn) |

Os links dos artefatos só abrem para quem tem acesso a eles.

## Estrutura de cada sistema

| Caminho | Conteúdo |
|---|---|
| `README.md` | Princípios, cor, tipografia, marca, voz e regras de uso |
| `tokens.json` | Os tokens: cores por tema, tipografia, espaço, raios, sombras |
| `tokens.css` | Variáveis CSS geradas de `tokens.json` por `scripts/gerar_tokens_css.py`; não edite à mão |
| `components/<Nome>/` | Regras (`README.md`) e prévia (`preview.html`) de cada componente |
| `components/bundle.css`, `bundle.js` | Código dos componentes |
| `assets/<Grupo>/` | Logos e marcas em SVG |
| `guias/` | Guias de implementação (só no Alvorada Apps) |
| `design-system.json` | Índice usado pelo artefato no Claude |

As prévias foram feitas para a página do artefato, que injeta tokens, fontes e pacote. Abertas direto do disco, aparecem sem estilo.
