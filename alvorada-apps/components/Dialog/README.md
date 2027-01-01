# Dialog

Modal (`av-modal`) e menu suspenso (`av-menu`), as duas camadas que flutuam.

- Elevação por linha, não por desfoque: o modal usa `eco-forte`, o menu usa `eco`.
- Modal: título que é uma pergunta ou uma ação ("Excluir 3 registros?"), uma ou duas frases de consequência e um rodapé com no máximo duas ações, a principal à direita.
- O botão de confirmação repete o verbo do título ("Excluir registros"), nunca "OK".
- No celular, use `Sheet`, com o mesmo texto.
- Ao sair de uma tela com alterações por salvar: "Sair sem salvar?", com "Descartar alterações" e "Cancelar" (ver `guias/estados-e-fluxos.md`).
- O véu (`av-veu`) escurece o fundo. O consumidor cuida do foco preso, do Esc e de devolver o foco ao gatilho.
