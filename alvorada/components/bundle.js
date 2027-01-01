/* @ds-bundle: {"format":4,"namespace":"Alvorada","components":[{"name":"Singularidade"},{"name":"Borda"}]} */
(function () {
  function hasGL() { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
  // Singularidade.mount(box, { fallback: { noite: url, dia: url } }) -> { destroy }
  function mount(box, opts) {
    opts = opts || {};
    var THREE = window.THREE;
    var fbImg = null;
    function showFallback() {
      if (!opts.fallback) return;
      var th = document.documentElement.getAttribute('data-theme') === 'dia' ? 'dia' : 'noite';
      if (!fbImg) { fbImg = document.createElement('img'); fbImg.alt = ''; fbImg.setAttribute('aria-hidden', 'true'); fbImg.style.cssText = 'position:absolute;inset:0;margin:auto;height:100%;display:block'; box.appendChild(fbImg); }
      fbImg.src = opts.fallback[th];
    }
    if (!THREE || !hasGL()) { showFallback(); return { destroy: function () {} }; }
    var canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', opts.label || 'Singularidade carmesim com aura púrpura e sólidos geométricos em órbita');
    canvas.style.cssText = 'position:absolute;inset:0;display:block;width:100%;height:100%';
    box.appendChild(canvas);
    try {
    
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim() || '#888';
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    camera.position.set(0, 1.6, 10); camera.lookAt(0, 0, 0);

    function glow(stops) {
      const c = document.createElement('canvas'); c.width = c.height = 256;
      const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      stops.forEach(([o, col]) => gr.addColorStop(o, col)); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    }
    function rgba(hex, a) { const c = new THREE.Color(hex); return `rgba(${c.r*255|0},${c.g*255|0},${c.b*255|0},${a})`; }

    let built = null;
    function build() {
      if (built) { scene.remove(built); built.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); }); }
      const dia = document.documentElement.getAttribute('data-theme') === 'dia';
      const C = { fundo: css('fundo'), marca: css('marca'), acento: css('acento'), sinal: css('sinal'), ponte: css('ponte'), grade: css('grade'), ponteEsc: css('ponte-escura'), texto3: css('texto-3') };
      scene.background = new THREE.Color(C.fundo);
      const blend = dia ? THREE.NormalBlending : THREE.AdditiveBlending;
      const g = new THREE.Group();

      // singularidade: núcleo + aura
      const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow([[0, rgba(C.ponte, dia ? .45 : .55)], [.2, rgba(C.marca, dia ? .4 : .6)], [.5, rgba(C.marca, dia ? .12 : .22)], [1, rgba(C.marca, 0)]]), blending: blend, depthWrite: false, transparent: true }));
      aura.scale.set(7, 7, 1); g.add(aura);
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow([[0, rgba(C.sinal, 1)], [.3, rgba(C.sinal, .7)], [1, rgba(C.sinal, 0)]]), blending: THREE.NormalBlending, depthWrite: false, transparent: true }));
      halo.scale.set(1.1, 1.1, 1); g.add(halo);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 16), new THREE.MeshBasicMaterial({ color: dia ? '#ffffff' : '#FFE0E8' }));
      g.add(core);

      // anéis
      const ring = (r, col, op, tilt) => {
        const pts = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
        const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op }));
        l.rotation.x = tilt[0]; l.rotation.z = tilt[1]; return l;
      };

      // sólidos em órbita: arestas + vértices
      const geos = [new THREE.IcosahedronGeometry(0.42), new THREE.OctahedronGeometry(0.36), new THREE.TetrahedronGeometry(0.34), new THREE.DodecahedronGeometry(0.38), new THREE.BoxGeometry(0.42, 0.42, 0.42)];
      const radii = [2.0, 2.8, 3.6, 4.4, 5.2];
      const orbits = [];
      geos.forEach((geo, i) => {
        const tilt = [0.32 + i * 0.07, (i % 2 ? -1 : 1) * (0.18 + i * 0.05)];
        g.add(ring(radii[i], i % 2 ? C.ponteEsc : C.grade, dia ? .9 : .8, tilt));
        const pivot = new THREE.Group(); pivot.rotation.x = tilt[0]; pivot.rotation.z = tilt[1];
        const solid = new THREE.Group();
        solid.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: C.acento })));
        solid.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: i === 1 ? C.sinal : C.acento, size: 0.07 })));
        solid.position.x = radii[i]; pivot.add(solid); g.add(pivot);
        orbits.push({ pivot, solid, speed: 0.22 / Math.sqrt(radii[i]) * (i % 2 ? -1 : 1), phase: i * 1.7 });
      });

      // poeira estelar
      const n = 700, pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const r = 14 + Math.random() * 26, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1); pos.set([r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t)], i * 3); }
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: C.texto3, size: 0.06, transparent: true, opacity: .8 })));

      scene.add(g); built = g; built.userData = { orbits, halo };
    }
    function size() { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
    build(); size();
    new ResizeObserver(size).observe(box);
    new MutationObserver(() => build()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    function frame() {
      const t = clock.getElapsedTime();
      const { orbits, halo } = built.userData;
      orbits.forEach(o => { o.pivot.rotation.y = o.phase + t * o.speed; o.solid.rotation.x = t * 0.3; o.solid.rotation.y = t * 0.2; });
      halo.scale.setScalar(1.1 + Math.sin(t * 1.4) * 0.07);
      camera.position.x = Math.sin(t * 0.05) * 1.2; camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      if (!still) requestAnimationFrame(frame);
    }
    frame();


    } catch (e) { canvas.remove(); showFallback(); }
    return { destroy: function () { try { renderer.dispose(); } catch (e) {} canvas.remove(); } };
  }

  // Borda: colchetes com o canto carmesim. modo: "selecao" (alterna), "acao" (pulso), "foco" (enquanto edita), "hover" (só hover)
  var CAMADAS = ['hb', 'hr', 'ac', 'at', 'al', 'ar', 'ab'];
  function prepara(el) {
    if (el.__alvBorda) return; el.__alvBorda = true;
    CAMADAS.forEach(function (c) { var i = document.createElement('i'); i.className = 'alv-b alv-' + c; i.setAttribute('aria-hidden', 'true'); el.appendChild(i); });
    var modo = el.getAttribute('data-borda') || 'hover';
    function liga(v) { el.classList.toggle('alv-ativo', v); }
    if (modo === 'selecao') {
      el.addEventListener('click', function () { var v = !el.classList.contains('alv-ativo'); liga(v); el.setAttribute('aria-pressed', String(v)); });
      el.addEventListener('keydown', function (ev) { if (ev.target === el && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); el.click(); } });
    } else if (modo === 'acao') {
      el.addEventListener('click', function () { liga(true); clearTimeout(el.__alvT); el.__alvT = setTimeout(function () { liga(false); }, 1100); });
    } else if (modo === 'foco') {
      el.addEventListener('focusin', function () { liga(true); });
      el.addEventListener('focusout', function () { liga(false); });
    }
  }
  function aplicar(raiz) { (raiz || document).querySelectorAll('.alv-borda').forEach(prepara); }
  window.Alvorada = { Singularidade: { mount: mount }, Borda: { aplicar: aplicar, preparar: prepara } };
  if (document.readyState !== 'loading') aplicar(); else document.addEventListener('DOMContentLoaded', function () { aplicar(); });
})();
