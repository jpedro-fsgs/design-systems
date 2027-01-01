# Card

Superfície com borda `linha`, canto vivo (`radius-0`) e sem sombra.

- `av-card` (24px de padding) para conteúdo; `av-card--compacto` (16px) para indicadores em grade.
- Indicador: rótulo em `av-card__meta`, número em `av-kpi` (números tabulares) e uma linha de contexto.
- Título em `av-card__titulo`, sem ponto final.
- Card selecionável: `aria-selected="true"` troca a borda para `linha-forte` e acende o **canto de seleção** carmesim no canto inferior direito.
- Cards não se aninham. Para agrupar dentro de um card, use uma divisória `linha`.
