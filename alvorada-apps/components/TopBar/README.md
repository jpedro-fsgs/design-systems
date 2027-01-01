# TopBar

Barra superior de 52px que aparece quando o app fica estreito (abaixo de `bp-m`, 768px) e abre a barra lateral como gaveta.

- **Estrutura do app:** `.av-app` (raiz, contêiner das container queries) > `.av-topo` + `.av-app__corpo` (> `.av-lateral` + `.av-gaveta-veu` + `.av-app__principal`) + `.av-status`.
- **Os breakpoints medem a largura do `.av-app`, não a da janela.** Num app de tela cheia dá no mesmo; num painel embutido, o layout responde ao espaço que de fato tem.
- **Topo:** botão de menu à esquerda (`av-icone`, 44px), a Lente e o nome do produto, e até duas ações de ícone à direita.
- **Gaveta:** `data-aberta="true"` na `.av-lateral` desliza a barra (até 280px ou 85% da largura) com `eco-forte` e mostra o véu logo depois dela. O consumidor alterna o atributo, atualiza `aria-expanded` no botão, fecha com Esc, com toque no véu e ao navegar, e devolve o foco ao botão.
- É para painéis, com muitos destinos. Um app de uso diário no celular, com até cinco (seis, no caso previsto no guia dela), usa a `TabBar`.
- Acima de 768px a barra superior some e a lateral volta a ser fixa, sem mudar o HTML.
