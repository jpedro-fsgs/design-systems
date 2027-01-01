# Borda
O tratamento de borda de todo o sistema: um trilho fino em `linha`, colchetes nos quatro cantos (três em `acento`, o inferior direito em `sinal`) e um carmesim que se move com a interação. Vale para cards, botões, tags, campos e blocos de código.

**Uso:** classe `alv-borda` no elemento, mais `Alvorada.Borda.aplicar(raiz)` uma vez (o pacote também aplica sozinho quando a página carrega). A função insere sete camadas `<i aria-hidden>` dentro do elemento, então ele não pode ser um `<input>` nem `<img>`: nesses casos, envolva com um `<span class="alv-borda">`.

- **Repouso:** trilho e colchetes. O colchete inferior direito é o único carmesim, e ele faz o papel do ponto final.
- **Hover e foco pelo teclado:** o carmesim do canto inferior direito cresce pela base e pela lateral direita e para onde começam os colchetes vizinhos, sem entrar no púrpura.
- **Ação** (classe `alv-ativo`): o colchete superior esquerdo vira carmesim e percorre o perímetro em duas frentes, pelo topo e depois pela direita, e pela esquerda e depois pela base. As frentes se encontram no canto inferior direito e cobrem tudo, inclusive os colchetes.
- **Em paralelo:** hover e ação são camadas independentes. Se acontecem em sequência, as duas crescem ao mesmo tempo até se encontrarem, e ao sair cada uma recolhe por conta própria.
- **Recolhimento da ação:** rápido e de uma vez. Os quatro trechos voltam juntos em 0,14 s (`--alv-dr`), em vez de refazer o caminho ao contrário. Crescer devagar e recolher rápido deixa o clique com cara de resposta, não de animação.
- **Modos** (`data-borda`):
  - `selecao`: um clique ou Enter alterna a ação e atualiza `aria-pressed`. Para cards e tags de filtro.
  - `acao`: um clique liga a ação por cerca de 1 s. Para botões.
  - `foco`: a ação fica ligada enquanto algo dentro do elemento tem foco. Para campos.
  - sem atributo: só hover. Para blocos de código e elementos não interativos.
- **Tamanhos:** colchetes de 12px por padrão; `alv-borda--p` (7px) para botões e campos; `alv-borda--pp` (5px) para tags.
- **Ritmo:** 0,36 s por trecho ao crescer, com desaceleração (`--alv-d`), e 0,14 s ao recolher a ação (`--alv-dr`). Com `prefers-reduced-motion`, os estados trocam sem animação.
- **Botão cheio:** envolva o botão num `<span class="alv-borda alv-borda--p">` com 3–4px de padding, para os colchetes ficarem por fora do preenchimento.
- O estado ativo também pode vir do app: basta pôr ou tirar a classe `alv-ativo`, por exemplo no item da rota atual.
