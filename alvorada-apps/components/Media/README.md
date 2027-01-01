# Media

Moldura de mídia (`av-midia`) para a visualização principal de um objeto, com a reserva no mesmo lugar: um modelo 3D com fotos, um vídeo com a capa, um mapa com o endereço.

- **Uma é a principal, e as outras são opção.** O conteúdo mais rico abre primeiro, e um `Segmented` na barra troca ("3D | Fotos"). Lembre a escolha da pessoa.
- **A reserva entra sozinha** quando a principal não vem: sem rede, com falha ou sem suporte no aparelho. Uma frase diz por quê, com "Tentar de novo". A área nunca fica vazia nem muda de tamanho (`--av-proporcao`).
- **Enquanto carrega,** mostre a imagem parada do mesmo objeto.
- **Movimento contínuo tem botão de pausa** (`av-midia__controle`), para fora da vista e com `prefers-reduced-motion` começa parado.
- **O gesto da tela vem antes.** Dentro da rolagem, arrastar sobre a mídia rola a página. Girar e aproximar ficam numa folha, aberta com um toque ou por um botão com nome.
- **Nas listas,** miniaturas paradas, nunca um player por linha.
- Carregue a mídia pesada só na tela que a mostra, e diga a origem e o crédito quando a licença pedir.
