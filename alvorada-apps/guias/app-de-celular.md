# App de celular

Regras para apps usados no telefone, inclusive web instalado (PWA). Painéis de computador seguem `Sidebar` e `TopBar`.

## Navegação

- **Uma pilha por aba.** Cada aba guarda as telas abertas nela. Um link empilha na aba atual; trocar de aba e voltar reencontra a tela como estava, com a rolagem.
- **Voltar desfaz um passo:** fecha a folha, depois a tela, depois leva à aba inicial, e só então sai do app. O botão Voltar leva à tela de onde a pessoa veio, não a um pai fixo.
- **Voltar do sistema na web:** uma entrada no histórico por tela, aba ou folha, criada no toque da pessoa. Não recrie uma entrada depois de um voltar: o Chrome passa a pular todas, e o app fecha.
- **Tarefa em andamento** (um treino, uma gravação) abre em tela cheia, pode ser minimizada e é retomada de onde parou, mesmo depois de o sistema fechar o app.
- **Profundidade por linha:** a tela que entra cobre a anterior com borda e véu, sem sombra nem degradê.

## Toque

- Alvos de 44px e campos com texto de 16px (`Touch`). Hover é só um extra.
- Todo gesto tem um botão que faz o mesmo.
- O gesto segue o dedo desde o primeiro movimento e assenta com a `mola`. Desistir no meio volta direto ao lugar.
- Ouvintes de toque e rolagem passivos, salvo quando precisam impedir a rolagem.
- Esconda as barras de rolagem só em telas de toque; com mouse, elas guiam.

## Teclado e áreas seguras

- `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">`, sem bloquear o zoom.
- `env(safe-area-inset-*)` na barra de abas, na folha e no topo.
- Com o teclado aberto, a barra de abas some por CSS e o campo em foco fica à vista.
- `inputmode`, `autocomplete` e `enterkeyhint` certos em cada campo.

## Sem rede e em segundo plano

- O app abre sem rede com o que já tem, e o login guardado continua valendo.
- O que a pessoa grava sem rede entra numa fila e é enviado depois. Mostre o que está pendente.
- O sistema congela o app fora de foco: relógios e sons do JavaScript param. Guarde horários de fim, não contagens, e use notificação do servidor para o que precisa avisar na hora.
- Peça permissão de notificação só depois que a pessoa liga o recurso, com um toque.
- Uma versão nova entra quando nada se perde: nunca no meio de uma edição ou de uma tarefa.
