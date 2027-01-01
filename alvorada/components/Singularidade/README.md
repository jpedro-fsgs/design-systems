# Singularidade
A cena 3D do site, feita em three.js: uma singularidade carmesim cercada por uma aura púrpura, com sólidos geométricos desenhados só com arestas e vértices em órbita, anéis finos e poeira estelar. Ela substitui um hero: é o primeiro contato com o site e a versão grande da marca.

**Uso:** `Alvorada.Singularidade.mount(elemento, { fallback: { noite, dia } })`. O elemento precisa ter `position: relative` e uma altura definida. A função devolve `{ destroy }`. Requer `window.THREE` (three.js 0.160, que este sistema carrega como biblioteca).

- **Núcleo:** uma esfera minúscula quase branca, com halo `sinal` em blending normal, para o carmesim não virar rosa.
- **Aura:** um sprite com degradê radial `ponte` → `marca` → transparente. No tema Noite o blending é aditivo; no Dia, é normal e mais fraco.
- **Sólidos:** icosaedro, octaedro, tetraedro, dodecaedro e cubo, como `EdgesGeometry` em `acento` com `Points` nos vértices. Só um deles tem vértices em `sinal`. Nada de faces preenchidas, sombras ou materiais com luz.
- **Órbitas:** anéis inclinados em `grade` e `ponte-escura`. A velocidade cai com a raiz do raio e os sentidos se alternam.
- **Movimento:** lento. Os sólidos giram, o halo pulsa de leve e a câmera deriva. Com `prefers-reduced-motion`, aparece um quadro só.
- **Cores:** vêm das variáveis CSS, e a cena se reconstrói quando o tema muda.
- **Fallback:** sem WebGL ou sem three.js, aparece a imagem `singularidade-escuro.svg` ou `singularidade-claro.svg`, de acordo com o tema.
- No site, importe o three.js como módulo ES e use o mesmo código. Sem pós-processamento (bloom): a aura é um sprite.
