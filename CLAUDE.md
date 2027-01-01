# Design systems

Este repositório é a fonte de verdade. Os artefatos "Design System" no Claude são cópias publicadas dele.

## Usar um sistema

- Site, portfólio ou peça de marca: `alvorada/`. Interface de aplicação: `alvorada-apps/`.
- Leia o `README.md` do sistema antes de desenhar, depois `tokens.json` e o `README.md` de cada componente usado.
- Use os valores e arquivos daqui. Não invente cores, não redesenhe logos e não misture os tokens dos dois sistemas.

## Mudar um sistema

- Mude aqui primeiro, nunca só no artefato.
- `tokens.json` manda. Ao mudar um token, rode `python3 scripts/gerar_tokens_css.py` para refazer `tokens.css` (nunca o edite à mão; `--conferir` só verifica) e atualize os trechos dos READMEs que citam o valor antigo.
- Os cinco logos de `alvorada-apps/assets/Logos/` são cópias idênticas dos de `alvorada/assets/Logos/`. Mude os dois.
- `alvorada/components/lib/three.min.js` é o three.js 0.160.0 do npm, sem alteração. Não edite.

## Publicar no artefato

Só quando for pedido. A pasta do sistema corresponde a `project/` no artefato:

| Pasta | Slug do artefato |
|---|---|
| `alvorada/` | `e4ad4859-eb36-49d1-8d0c-50dd166b405b` |
| `alvorada-apps/` | `2711f91d-dcbb-41b0-b75e-db2ab0a65f79` |

- Antes de publicar, compare com a versão no ar. Se alguém editou o artefato, mostre a diferença e pergunte; não sobrescreva em silêncio.
- Os SVGs de `assets/` são enviados como assets, e o `blob` de cada um fica em `design-system.json`. Um SVG alterado precisa de novo envio e novo `blob`. A prévia de `Singularidade` também cita dois deles por `/_blob/<id>`.
