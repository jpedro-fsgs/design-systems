# Button

Botão de ação em quatro variantes: `primaria`, `secundaria`, `fantasma` e `perigo`.

- **Principal** (`av-btn--primaria`): tem um **chanfro** de 5px no canto superior direito e um **eco** de 2px em `primaria-eco`. Ao pressionar, o botão desce 2px e o eco some, como uma tecla. Uma por tela ou por modal.
- **Secundária**: borda `linha-forte` com o mesmo eco em `linha-forte`, que também afunda.
- **Fantasma**: sem fundo até o hover, sem eco.
- **Perigo**: plano, sem eco e sem afundar. Uma ação destrutiva não deve convidar ao clique; use de preferência dentro de uma confirmação.
- Tamanhos: `av-btn--p` (28px, em tabelas e barras), padrão (36px) e `av-btn--g` (44px, login e telas vazias). Em telas de toque, viram 36, 44 e 52px (ver Touch).
- Rótulos em Geologica 500, verbos no infinitivo ou substantivos curtos, sem ponto final: "Salvar", "Novo registro".
- Ícone opcional à esquerda, 16px, `stroke="currentColor"`.
- Links em texto usam `av-link` (sublinhado, cor `acento`).

```html
<button class="av-btn av-btn--primaria">Salvar</button>
<button class="av-btn av-btn--secundaria">Cancelar</button>
```

O consumidor fornece o `<button>` e o rótulo; as classes vêm de `components/bundle.css`. Com `prefers-reduced-motion`, o botão não se desloca. No Safari do iOS, o `:active` (e portanto o afundar) só funciona se a página tiver um ouvinte de toque; inclua uma vez no app: `document.addEventListener("touchstart", function(){}, {passive:true})`.
