# Estados e fluxos

Toda área que mostra dados tem quatro estados, desenhados antes do código: **carregando, vazio, pronto e erro**. O quinto é **sem rede**.

| Estado | O que mostrar | Componente |
|---|---|---|
| Carregando | O contorno do conteúdo, depois de 150ms | `Skeleton` |
| Vazio, primeira vez | Um convite e a ação que preenche a tela | `EmptyState` |
| Nada encontrado | "Nenhum exercício com esse filtro", com "Limpar filtros" | texto na lista |
| Erro ao carregar | O que houve e "Tentar de novo" | `Alert` de perigo |
| Sem rede | O que está guardado, e "Sem conexão" na barra | `TabBar` (aviso) |
| Sem acesso | Por quê, e quem pode liberar | `EmptyState` |

Uma lista vazia só é vazia se o servidor respondeu e a pessoa está autenticada. Falha de rede ou de sessão que vira "nenhum item" é o pior erro: parece perda de dados.

## Ações

- **Enviando:** o botão diz o que faz ("Salvando…") e fica desabilitado só durante o envio. Não desabilite antes da tentativa: deixe enviar e mostre o que falta.
- **Deu certo:** `Toast` curto, sem verde. Se a tela já mostra o resultado, nem isso.
- **Falhou:** o erro fica junto do que falhou, e o que foi digitado continua lá. Diga o que fazer.
- **A pessoa saiu antes da resposta:** ela fica onde está. A resposta não a leva a outra tela; se falhou, avise por toast.
- **Repetir é seguro:** mande um identificador por envio, para o toque duplo ou a nova tentativa não gravarem duas vezes.

## Destruir

Confirmação **ou** desfazer: nunca os dois, nunca nenhum.

- Dá para reverter (tirar um item da lista): faça na hora e ofereça "Desfazer" no toast.
- Não dá (excluir, revogar): confirme com o nome do objeto, diga o que se perde e repita o verbo no botão ("Excluir treino").
- Se o objeto tem histórico, prefira arquivar a apagar.

## Formulários com "Salvar"

- **Sair com alterações pergunta antes**, por qualquer caminho: botão, gesto, voltar do sistema, link. Quem barra é a navegação, não o botão Voltar. "Alterado" é ser diferente do que estava salvo; digitar e desfazer não conta.
- **O rascunho fica no aparelho** a cada edição. Ao voltar: "Continuando de onde você parou", com "Descartar alterações".
- **Mudou no servidor enquanto isso?** Diga, e deixe a pessoa escolher. Não junte versões sozinho.
- **Nunca guarde** senha nem chave em rascunho, e apague os rascunhos ao sair da conta.
- **Resposta atrasada não desfaz escolha.** O que a pessoa muda durante o envio vale mais que a resposta que chega depois.

## Texto

- Botão: verbo e objeto ("Salvar rotina"), nunca "OK" ou "Sim". Título sem ponto final. Sem emoji.
- Erro: o que houve e o que fazer, sem culpar a pessoa e sem código técnico à vista.
- O mesmo nome para a mesma coisa em toda tela, notificação e e-mail.
- Nas configurações, só o que muda algo para a pessoa. Uma opção que precisa de um parágrafo para ser explicada costuma ser uma decisão do app.
