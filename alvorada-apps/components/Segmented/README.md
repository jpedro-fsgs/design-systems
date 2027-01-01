# Segmented

Escolha de uma entre poucas opções lado a lado, com o desenho das abas: troca a visão do mesmo conteúdo ("Conversa | Agentes", "3D | Fotos") ou a ordem de uma lista.

- `role="radiogroup"` com rótulo no container `av-abas`; cada opção é um `av-aba` com `role="radio"` e `aria-checked`. As setas do teclado andam entre elas.
- De duas a quatro opções, de uma ou duas palavras. Mais que isso, use um `Field` de seleção.
- `av-abas--iguais` dá a mesma largura a todas; sem ela, a largura é a do texto.
- Sem índice em mono: as opções não são uma sequência.
- Se a escolha é uma preferência, guarde-a no aparelho. Se ela muda o que a tela é, ponha-a na URL.
- Para ligar e desligar filtros que se somam, use `Filter`.
