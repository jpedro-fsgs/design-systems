# TabBar

Barra de abas inferior (`av-barra`), a navegação principal de um app usado no celular.

- **Quando:** de três a cinco destinos do mesmo nível, usados todo dia, ao alcance do polegar. Um painel de gestão, usado no computador, continua com `Sidebar` e `TopBar`. Nunca as duas ao mesmo tempo.
- **Aba:** ícone de 22px e rótulo de uma palavra, sempre visível. Sem índice em mono: não cabe. A atual tem `aria-current="page"`: cor `acento`, um traço de 2px no topo e a sombra carmesim sob o ícone.
- **A sombra** (`1.5px 1.5px 1px` em `sinal`) substitui aqui o canto de seleção. É a única sombra com desfoque do sistema.
- **Novidade:** `av-ponto` no canto do ícone, com o texto ("há novidades") para leitor de tela. Sem número.
- **Aviso** (`av-barra__aviso`): uma faixa de 24px acima das abas, para "Sem conexão". Deixe a região viva (`role="status"`) sempre montada e troque só o texto.
- **Toque na aba atual** volta à raiz dela; já na raiz, rola ao topo. Trocar de aba guarda o que estava aberto na outra (ver `guias/app-de-celular.md`).
- **Teclado aberto:** esconda a barra por CSS e deixe o campo encostar no teclado.
- Uma aba não some nem aparece conforme o estado da conta. Sem acesso ao recurso, ela mostra um convite.
