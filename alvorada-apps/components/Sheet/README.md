# Sheet

Folha inferior (`av-folha`): o `Dialog` do celular. Sobe da base, sobre o véu (`av-veu`), com `eco-forte` e raio de 4px só nos cantos de cima.

- **Quando:** opções de um item, uma escolha, um formulário de até três campos, uma confirmação. Tarefa longa ou com endereço próprio é uma tela, não uma folha.
- **Partes:** `av-folha__alca`, `av-folha__cabeca` (título e um botão "Fechar"), `av-folha__corpo` (é ele que rola) e, se houver ação, `av-folha__rodape` com as ações empilhadas na largura toda, a principal primeiro.
- **Lista de ações** (`av-folha__acao`): ícone, verbo e objeto ("Editar rotina"). A destrutiva vem por último, em `perigo`.
- **Fecha de quatro jeitos:** botão, toque no véu, arrasto para baixo e voltar do sistema. O Esc também.
- **Confirmação destrutiva:** o título nomeia o objeto ("Excluir Treino A?"), o texto diz o que se perde, o botão repete o verbo com o objeto e o foco começa em "Cancelar".
- O consumidor cuida de `role="dialog"`, `aria-modal`, foco preso e foco de volta ao gatilho.
- Acima de 768px, o mesmo conteúdo vira um `av-modal` centrado.
