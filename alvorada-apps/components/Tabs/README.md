# Tabs

Abas para alternar visões do mesmo objeto, com `role="tablist"` e `role="tab"`.

- Cada aba começa com um índice em mono (`av-indice`: 01, 02…), que na aba ativa fica em `acento`.
- A aba ativa tem `aria-selected="true"`, texto em `texto` e um traço de 2px em `acento` sobre a linha de base. Cantos vivos.
- Rótulos curtos, um substantivo. De duas a seis abas; mais que isso pede navegação lateral.
- Para escolher entre opções que não são seções (ordem, modo de ver), use `Segmented`. Para os destinos do app no celular, `TabBar`.
- O consumidor liga as abas aos painéis (`aria-controls`) e troca o conteúdo.
