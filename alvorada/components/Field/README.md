# Field
Campo de formulário para apps: rótulo, entrada, ajuda e status. Mostra o lado "aplicativo" do sistema, todo em Geist (`--font-sans`), mais legível que a mono para uso prolongado.

- O rótulo usa o estilo `ui-label` em `texto`. A ajuda usa `ui-body-s` em `texto-3`.
- A entrada fica dentro de um `<span class="alv-borda alv-borda--p" data-borda="foco">` com fundo `superficie`: o hover cresce o carmesim e, enquanto o campo está em edição, o perímetro fica todo carmesim. Valores técnicos (hosts, IDs, chaves) vão em Geist Mono.
- O foco usa a própria Borda, sem anel extra. No erro, a borda e a mensagem usam `sinal`, junto com um texto que explica o erro (nunca só a cor).
- O indicador de status é um ponto `sinal` (redondo, como o núcleo do sol) para "ativo/conectado".
