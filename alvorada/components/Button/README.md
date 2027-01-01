# Button
Botões de cantos retos. No site, o rótulo vai em Geist Mono, em caixa baixa, como se fosse um comando. Nos apps, vai em Geist 500 (`ui-label`) com `radius-1`.

- **Principal:** fundo `marca`, texto `sobre-marca`, padding 14×22, envolto num `<span class="alv-borda alv-borda--p" data-borda="acao">` com 4px de folga. No máximo um por tela.
- **Secundário:** `alv-borda alv-borda--p` com `data-borda="acao"` (trilho e colchetes), texto `texto`. No site, o rótulo pode imitar um arquivo (`contato.sh`, `projetos/`).
- **Texto:** só `acento`, sem borda, para ações terciárias.
- Nunca use `sinal` em botão. O foco é um contorno de 2px `acento` com offset de 2px.
