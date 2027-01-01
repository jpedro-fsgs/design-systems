# StatusBar

Barra de 26px no rodapé do app, herdada da barra estilo tmux da Alvorada: contexto técnico sempre à vista, sem ocupar a tela.

- À esquerda: o chip `[jp]` em `primaria` (ou a sigla do produto), a conexão e o ambiente. À direita: usuário, versão e hora.
- Tudo em Geist Mono 11px, `texto-3`; o estado da conexão em `texto-2`.
- Conexão ativa leva o `av-ponto` carmesim (6px). Sem conexão: `av-ponto--neutro` e o texto "offline".
- Segmentos separados por `linha`, nunca por "|" digitado.
- Só informação; ações ficam fora dela.
- Telas estreitas: segmentos com `av-status__seg--opcional` somem abaixo de 768px; abaixo de 640px some também o usuário (`--fim`), e ficam o chip, a conexão e a hora (`--hora`).
