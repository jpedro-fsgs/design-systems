# Sidebar

Navegação lateral fixa de 232px em `superficie-baixa`, com o nome do produto no topo.

- Topo: a Lente em 24px e o nome do produto em `nome-produto`: Funnel Display, caixa baixa, ponto final em `sinal`. Use as duas versões da Lente com `av-so-escuro` (`marca-escuro.svg`) e `av-so-claro` (`marca-claro.svg`); o tema troca sozinho.
- Grupos com rótulo em `sobretitulo`.
- Cada item termina com um índice em mono (`av-indice`: 01, 02, 03), na ordem da navegação. Ele substitui contadores: números de quantidade vão dentro da página, não no menu.
- Item ativo: `aria-current="page"`, fundo `primaria-suave`, texto e índice em `acento` e o **canto de seleção** carmesim no canto inferior direito.
- Ícones de 16px em traço de 1.5px, `currentColor`.
- Abaixo de 768px de largura do `.av-app`, a barra vira gaveta aberta pela `TopBar` (ver TopBar). Na gaveta, os itens têm 44px de altura.
