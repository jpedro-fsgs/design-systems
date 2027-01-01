/* @ds-bundle: {"format":4,"namespace":"AlvoradaApps","components":[]} */
(function(){
// Alvorada Apps — a linha de varredura do carregamento, uma por tela. É o único comportamento que o design system entrega: o resto é CSS.
//
//   import { varrer } from "./varredura.js";
//   const parar = varrer(elementoQueCarrega);   // quando os blocos `av-esqueleto` entram na tela
//   parar();                                    // quando o conteúdo chega
//
// Duas camadas do tamanho da tela, recortadas pelos blocos, mostram a linha nítida fora deles e esfumaçada dentro. O recorte fica
// parado, e só o `transform` das linhas anda: o compositor anima mesmo com o app ocupado montando a tela. Precisa de componentes.css.
const areas = new Set();
let camada = null, quadro = 0, tarde = 0, olho = null;

function medir() {
  quadro = 0;
  if (!camada) return;
  const w = innerWidth, h = innerHeight;
  // A barra de abas cobre o que passa por baixo dela: ali não há bloco à vista.
  const barra = document.querySelector(".av-barra, [data-av-barra]")?.getBoundingClientRect().top ?? h;
  let furos = "";
  for (const area of areas) {
    // Aba vizinha, tela coberta ou atrás de uma folha: não é o que a pessoa vê.
    if (area.closest("[inert],[aria-hidden=true]")) continue;
    const chao = area.closest("[role=dialog]") ? h : barra;
    for (const bloco of area.querySelectorAll(".av-esqueleto")) {
      const r = bloco.getBoundingClientRect(), fim = Math.min(r.bottom, chao);
      // O bloco acende quando a linha chega a ele.
      bloco.style.setProperty("--av-varre-em", (r.top / h).toFixed(3));
      if (r.left < w && r.right > 0 && r.top < fim && fim > 0) furos += `M${r.left} ${r.top}H${r.right}V${fim}H${r.left}Z`;
    }
    acertar(area);
  }
  camada.hidden = !furos;
  const [nitida, difusa] = camada.children;
  nitida.style.clipPath = `path(evenodd,"M0 0H${w}V${h}H0Z${furos}")`;
  difusa.style.clipPath = `path("${furos || "M0 0"}")`;
  acertar(camada);
}

/** Todas no mesmo relógio: a linha continua de onde estava quando uma tela carregando dá lugar a outra. */
function acertar(el) {
  for (const a of el.getAnimations({ subtree: true })) {
    if (/^av-(tela|acende)/.test(a.animationName ?? "") && a.startTime !== 0) a.startTime = 0;
  }
}

/** Mede no próximo quadro e de novo meio segundo depois, quando uma tela que entrava deslizando já parou. */
function logo() {
  quadro ||= requestAnimationFrame(medir);
  clearTimeout(tarde);
  tarde = setTimeout(medir, 500);
}

/** Liga a linha enquanto `area` carrega. Devolve a função que a desliga. */
function varrer(area) {
  areas.add(area);
  area.setAttribute("data-av-varrendo", "");
  if (!camada) {
    camada = document.createElement("div");
    camada.className = "av-tela-varredura";
    camada.setAttribute("aria-hidden", "true");
    camada.innerHTML = "<i></i><i></i>";
    document.body.append(camada);
    olho = new MutationObserver(logo);
    olho.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["inert", "aria-hidden"] });
    addEventListener("scroll", logo, { capture: true, passive: true });
    addEventListener("resize", logo);
  }
  logo();
  return () => {
    if (!areas.delete(area)) return;
    area.removeAttribute("data-av-varrendo");
    if (areas.size) return logo();
    camada?.remove();
    camada = null;
    olho?.disconnect();
    cancelAnimationFrame(quadro);
    quadro = 0;
    clearTimeout(tarde);
    removeEventListener("scroll", logo, { capture: true });
    removeEventListener("resize", logo);
  };
}

window.AlvoradaApps = { varrer };
})();
