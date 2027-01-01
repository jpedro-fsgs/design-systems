# Skeleton

Estado de carregamento: blocos `av-esqueleto` com a forma do que vem e **uma linha de varredura** de 1px em `acento` que cruza a tela inteira, como o scan de um monitor.

- **Uma linha por tela.** Ela passa por cima de cabeçalho, margens e barra, sem parar na borda de um card. Fora dos blocos é nítida; dentro deles fica esfumaçada, como luz atrás de um vidro fosco, e cada bloco acende quando ela chega.
- **Como ligar:** `varrer(elemento)`, de `components/bundle.js`, quando os blocos entram; ela devolve a função que desliga. No container, `role="status"`, `aria-busy="true"` e um rótulo ("Carregando exames").
- **O contorno é o do conteúdo:** use o card, a linha e a miniatura de verdade, nas mesmas medidas, com blocos no lugar do texto (`--titulo`, `--kpi`, `--miniatura`, larguras variadas). Nada pula quando o conteúdo chega. Mudou o card? Mude o contorno junto.
- **Espere 150ms** (`av-depois`): o que responde antes disso não pisca.
- **Carregando não é vazio, nem sem rede.** Sem rede, mostre o que está guardado e o aviso de conexão. Um esqueleto que nunca acaba é um erro sem mensagem.
- Só `transform` e opacidade se movem. Nada de brilho deslizante nem degradê. O desfoque existe só nesta linha.
- Com `prefers-reduced-motion`, a linha some e os blocos ficam parados.
- `av-varredura` (a linha presa a um painel) fica para widgets embutidos na página de outro site. Não misture as duas.
