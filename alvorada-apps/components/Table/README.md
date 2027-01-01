# Table

Tabela de dados dentro de `av-tabela-caixa` (borda e cantos).

- Cabeçalho em `sobretitulo` (11px, caixa alta, `texto-3`) sobre `superficie-baixa`.
- A primeira coluna, que identifica a linha, usa `.forte`. IDs e datas usam `.mono`; números usam `.num` (à direita, tabulares).
- Hover em `superficie-hover`; linha selecionada com `aria-selected="true"` em `primaria-suave`, com o canto de seleção carmesim na última célula.
- Sem listras alternadas e sem bordas verticais.
- Valor ausente é "—", nunca célula vazia.

## Telas estreitas

Com `av-tabela--responsiva` e `data-rotulo` em cada `<td>`, a tabela vira uma lista abaixo de `bp-s` (640px de largura do `.av-app`). Cada linha vira um bloco, a primeira célula vira o título e as demais viram pares "RÓTULO valor". O cabeçalho continua no HTML para leitores de tela, e o canto de seleção passa para o bloco inteiro. Para tabelas com mais de 6 colunas, prefira mostrar só as essenciais no celular, em vez de rolagem lateral.
