/* Estudos · mapa da trilha sugerida (SVG): cada parte da TRILHA é uma faixa, e as setas seguem a ordem de leitura.
   No computador as faixas são horizontais e vão em serpentina; no celular viram blocos de duas colunas. */
Estudos.mapa = (() => {
  "use strict";
  const { T, app, dica, trilha, parteDe, parteNome, capa, unidade } = Estudos;

  const R = 36;                                          // raio de cada estudo no desenho
  const estreito = matchMedia("(max-width: 640px)");     // celular: o mapa vira vertical em vez de só encolher
  const rotuloParte = i => `${String(i + 1).padStart(2, "0")} · ${parteNome(i)}`;

  /* tamanho do desenho (W, H), posição de cada estudo (p) e as faixas do fundo */
  const layout = () => estreito.matches ? layoutVertical() : layoutDeitado();

  function layoutDeitado() {
    const W = 1000, ALTURA_FAIXA = 165, p = {};
    const H = 540 + Math.max(0, TRILHA.length - 3) * ALTURA_FAIXA;   // 3 faixas cabem em 540
    let fundo = "";
    TRILHA.forEach((parte, li) => {
      // serpentina: as faixas pares voltam da direita para a esquerda
      const y = 110 + li * ALTURA_FAIXA, n = parte.ids.length, ida = li % 2 === 0;
      const passo = Math.min(215, 640 / Math.max(1, n - 1));
      const x0 = (W - passo * (n - 1)) / 2 + 40;
      parte.ids.forEach((id, i) => {
        const x = x0 + i * passo;
        p[id] = { x: ida ? x : W + 80 - x, y };
      });
      fundo += `<rect x="20" y="${y - 62}" width="${W - 40}" height="124" rx="22" class="faixa"/>
                <text x="40" y="${y - 40}" class="faixa-rot">${rotuloParte(li)}</text>`;
    });
    return { W, H, p, fundo };
  }

  function layoutVertical() {
    const W = 400, COL = [110, 290], p = {};
    let y = 10, fundo = "";
    TRILHA.forEach((parte, li) => {
      // cada parte é um bloco com os estudos em linhas de 2, em zigue-zague
      const topo = y, linhas = Math.ceil(parte.ids.length / 2);
      parte.ids.forEach((id, k) => {
        const l = Math.floor(k / 2), c = l % 2 ? 1 - (k % 2) : k % 2;
        p[id] = { x: COL[c], y: topo + 92 + l * 150 };
      });
      const alt = 190 + (linhas - 1) * 150;
      fundo += `<rect x="10" y="${topo}" width="${W - 20}" height="${alt}" rx="22" class="faixa"/>
                <text x="26" y="${topo + 28}" class="faixa-rot">${rotuloParte(li)}</text>`;
      y += alt + 16;
    });
    return { W, H: y - 6, p, fundo };
  }

  // seta curva de a até b, parando na borda dos círculos
  function curva(a, b, dobra) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    const s = { x: a.x + ux * (R + 6), y: a.y + uy * (R + 6) };
    const e = { x: b.x - ux * (R + 10), y: b.y - uy * (R + 10) };
    const mx = (s.x + e.x) / 2 - uy * d * dobra, my = (s.y + e.y) / 2 + ux * d * dobra;
    return `M${s.x},${s.y} Q${mx},${my} ${e.x},${e.y}`;
  }

  // uma seta de cada estudo para o seguinte; a que muda de faixa curva mais
  const setas = p => trilha.slice(1).map((b, i) => {
    const a = trilha[i];
    return { a, b, d: curva(p[a], p[b], parteDe[a] !== parteDe[b] ? 0.35 : 0.12) };
  });

  function quebrar(txt, max) {
    const out = [""];
    txt.split(" ").forEach(p => {
      const l = out[out.length - 1];
      if ((l + " " + p).trim().length > max && l) out.push(p); else out[out.length - 1] = (l + " " + p).trim();
    });
    return out;
  }

  function svg() {
    const { W, H } = layout();
    const nos = Object.values(Estudos.porId).map(e => {
      const cor = EIXOS[e.eixo].cor;
      return `
      <g class="no" data-id="${e.id}" tabindex="0" role="link" aria-label="${e.titulo}">
        <circle class="halo" r="${R + 10}" fill="${cor}"/>
        <clipPath id="cl-${e.id}"><circle r="${R}"/></clipPath>
        <image href="${capa(e)}" x="${-R}" y="${-R}" width="${R * 2}" height="${R * 2}"
               preserveAspectRatio="xMidYMid slice" clip-path="url(#cl-${e.id})"/>
        <circle class="aro" r="${R}" stroke="${cor}"/>
        <g class="selo"><circle cx="${R * 0.72}" cy="${-R * 0.72}" r="12" fill="${cor}"/>
          <text class="num" x="${R * 0.72}" y="${-R * 0.72 + 4}">${trilha.indexOf(e.id) + 1}</text></g>
        <text class="no-rotulo" y="${R + 22}">${quebrar(e.curto, 18).map((l, i) => `<tspan x="0" dy="${i ? 15 : 0}">${l}</tspan>`).join("")}</text>
      </g>`;
    }).join("");
    return `
    <svg viewBox="0 0 ${W} ${H}" class="grafo" aria-label="${T("Mapa dos estudos", "Map of the studies")}">
      <defs>
        <marker id="seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#6f7685"/></marker>
      </defs>
      <g class="fundo"></g>
      <g class="arestas"></g>
      <g class="nos">${nos}</g>
    </svg>`;
  }

  // posiciona estudos, faixas e setas (de novo quando a tela troca entre celular e computador)
  function posicionar(primeiro) {
    const grafo = app.querySelector(".grafo");
    if (!grafo) return;
    const { W, H, p, fundo } = layout();
    grafo.setAttribute("viewBox", `0 0 ${W} ${H}`);
    grafo.dataset.forma = estreito.matches ? "vertical" : "deitado";
    if (primeiro) grafo.classList.add("pronto");
    grafo.querySelectorAll(".no").forEach(g => {
      const { x, y } = p[g.dataset.id];
      g.style.transform = `translate(${x}px, ${y}px)`;
    });
    grafo.querySelector(".fundo").innerHTML = fundo;
    const arestas = grafo.querySelector(".arestas");
    arestas.innerHTML = setas(p).map(s => `
      <g class="aresta" data-a="${s.a}" data-b="${s.b}"><path d="${s.d}" marker-end="url(#seta)"/></g>`).join("");
    arestas.classList.remove("entra");
    requestAnimationFrame(() => arestas.classList.add("entra"));
  }

  // passar o mouse: acende o estudo, os vizinhos na trilha e mostra a dica
  function destacar(id, ligado) {
    const grafo = app.querySelector(".grafo");
    const e = Estudos.porId[id];
    grafo.classList.toggle("focando", ligado);
    const vizinhos = new Set([id]);
    grafo.querySelectorAll(".aresta").forEach(a => {
      const toca = a.dataset.a === id || a.dataset.b === id;
      a.classList.toggle("acesa", ligado && toca);
      if (toca) { vizinhos.add(a.dataset.a); vizinhos.add(a.dataset.b); }
    });
    grafo.querySelectorAll(".no").forEach(g => g.classList.toggle("aceso", ligado && vizinhos.has(g.dataset.id)));
    if (ligado) {
      const r = grafo.querySelector(`.no[data-id="${id}"]`).getBoundingClientRect();
      dica.innerHTML = `<span class="mono">${e.tipo} · ${unidade(e)}</span><b>${e.titulo}</b><p>${e.linha}</p>`;
      dica.style.left = `${r.left + r.width / 2 + scrollX}px`;
      dica.style.top = `${r.top + scrollY - 12}px`;
      dica.classList.add("visivel");
    } else {
      dica.classList.remove("visivel");
    }
  }

  function montar() {
    app.querySelector("#grafo-legenda").textContent = T(
      "Uma ordem sugerida, do mais básico ao mais aplicado: primeiro entender e usar a IA, depois fazer jogos, por fim construir mundos. A base técnica fica à mão para consultar quando precisar.",
      "A suggested order, from the basics to the applied: first understand and use AI, then make games, and finally build worlds. The technical basics are there to look up whenever you need them.");
    app.querySelectorAll(".grafo .no").forEach(g => {
      const id = g.dataset.id;
      const abrir = () => { location.hash = `#/estudo/${id}`; };
      g.addEventListener("click", abrir);
      g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); abrir(); } });
      g.addEventListener("mouseenter", () => destacar(id, true));
      g.addEventListener("mouseleave", () => destacar(id, false));
      g.addEventListener("focus", () => destacar(id, true));
      g.addEventListener("blur", () => destacar(id, false));
    });
    posicionar(true);
  }

  estreito.addEventListener("change", () => posicionar());

  return { svg, montar };
})();
