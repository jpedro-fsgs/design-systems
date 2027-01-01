# Toast

Aviso curto e temporário no canto da tela, com `eco` e canto de 2px.

- Na base, o **horizonte**: uma linha de 1px em `sinal` que encolhe da direita para a esquerda durante o tempo de vida do toast (`--av-duracao`, padrão 5s). Pausa no hover (com mouse), no foco e enquanto o dedo está sobre ele (no toque).
- O consumidor remove o toast quando a animação termina (`animationend` em `.av-toast__tempo`) e define a duração. Com `prefers-reduced-motion`, a linha fica parada e o toast some pelo tempo do app.
- Conteúdo: ícone em `acento`, título em `<strong>` e uma frase. No máximo uma ação, fantasma e pequena ("Desfazer").
- "Desfazer" vale para o que dá para desfazer de verdade. Quem oferece desfazer não pergunta antes.
- Enquanto sai, deixa passar o toque para o que está embaixo.
- Erros que exigem ação não são toast: use `Alert` na página.
- `role="status"`; um toast por vez.
