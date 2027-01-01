# Field

Campo de formulário: rótulo, entrada (`input`, `select` ou `textarea`), ajuda e erro.

- Estrutura: `.av-campo` > `.av-campo__rotulo` + `.av-entrada` + `.av-campo__ajuda` ou `.av-campo__erro`.
- O rótulo fica sempre visível acima do campo. Placeholder não substitui rótulo.
- Erro: `aria-invalid="true"` na entrada, borda `perigo` e mensagem com ícone ligada por `aria-describedby`. A mensagem diz o que fazer ("Informe um e-mail válido."), não só o que deu errado.
- `av-entrada--mono` para IDs, códigos e hosts.
- Altura 36px, alinhada ao botão padrão. Em telas de toque, 44px com texto de 16px: abaixo de 16px o Safari do iOS dá zoom ao focar o campo.
- Foco: borda `acento` e anel `foco`.
