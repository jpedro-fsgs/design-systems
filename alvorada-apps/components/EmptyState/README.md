# EmptyState

Tela ou área sem dados: a Lente em 64px sobre a grade de pontos da Alvorada (1px a cada 24px, em `linha-forte`). É o único lugar dos apps em que o grafismo da marca volta.

- Estrutura: Lente (`av-so-escuro` / `av-so-claro`), título em `titulo-secao` sem ponto final, uma frase em `texto-2` e até duas ações.
- O título diz o que falta ("Nenhum paciente cadastrado"); a frase diz como resolver.
- Para resultados de busca vazios, sem Lente e sem grade: só texto, dentro da própria tabela.
- A grade de pontos é um padrão, não um degradê: não use `radial-gradient` para outra coisa.
