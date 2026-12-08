/* Blog de estudos · roteamento por hash (#/ e #/estudo/<id>), grafo em SVG e páginas dos estudos.
   Idioma: textos da página via T("pt", "en"); dados dos estudos em inglês no estudos-ingles.js.
   Artigo: o estudo que tem js/artigos/<id>.js é lido na própria página (ver ferramentas/atualizar_estudos.py). */
(() => {
  "use strict";

  const T = Idioma.t;
  // o mesmo ?v= da página (posto no <script> do estudos.js a cada publicação) vale para o que é carregado depois
  const VERSAO = (document.currentScript && document.currentScript.src.match(/[?&]v=(\d+)/) || [])[1];
  const comVersao = url => VERSAO ? `${url}?v=${VERSAO}` : url;
  // cada estudo com os textos no idioma atual (refeito ao trocar o idioma)
  let porId = {};
  const localizar = () => {
    porId = Object.fromEntries(ESTUDOS.map((e, i) =>
      [e.id, { ...e, ordem: i + 1, ...(Idioma.ingles && ESTUDOS_EN[e.id] || {}) }]));
  };
  localizar();
  const eixoNome = k => T(EIXOS[k].nome, EIXOS_EN[k]);
  const parteNome = i => T(TRILHA[i].parte, TRILHA_EN[i]);
  const conexRot = (a, b, rot) => T(rot, CONEXOES_EN[`${a}>${b}`]);
  const cronologia = ESTUDOS.map(e => e.id);
  const trilha = TRILHA.flatMap(p => p.ids);
  const parteDe = Object.fromEntries(TRILHA.flatMap((p, i) => p.ids.map(id => [id, i])));
  const app = document.getElementById("app");
  const dica = document.getElementById("dica");
  const MESES = { pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
                  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const mes = m => MESES[Idioma.ingles ? "en" : "pt"][m - 1];
  const data = iso => { const [a, m, d] = iso.split("-"); return Idioma.ingles ? `${mes(m)} ${+d}, ${a}` : `${+d} ${mes(m)} ${a}`; };
  const dataCurta = iso => { const [, m, d] = iso.split("-"); return Idioma.ingles ? `${mes(m)} ${+d}` : `${+d} ${mes(m)}`; };
  // estudos com tradução completa (js/artigos/ingles.js, gerado pela ferramenta): em inglês usam capa, PDF e texto em inglês
  const traduzido = id => Idioma.ingles && (window.ESTUDOS_TRADUZIDOS || []).includes(id);
  const capa = e => e.id === "level" ? `img/level/post1${Idioma.ingles ? "-en" : ""}.jpg`
    : `img/estudos/${e.id}-capa${traduzido(e.id) ? "-en" : ""}.jpg`;
  const pdfDe = id => `pdf/${id}${traduzido(id) ? "-en" : ""}.pdf`;
  const unidade = e => `${e.paginas} ${e.unidade || T("páginas", "pages")}`;
  const totalPaginas = ESTUDOS.filter(e => !e.unidade).reduce((s, e) => s + e.paginas, 0);
  let modoGrafo = "trilha";
  let ordemLista = "trilha";
  let filtroEixo = null;

  /* ---------- Início ---------- */

  function inicio() {
    app.innerHTML = `
      <section class="heroi">
        <div class="heroi-texto">
          <p class="rotulo">${T("Estudos de caso", "Case studies")} · ${ESTUDOS.length} ${T("publicações", "publications")}</p>
          <h1>${T('Jogos, IA e o<br><span class="grad">ofício de fazer.</span>', 'Games, AI and the<br><span class="grad">craft of making.</span>')}</h1>
          <p class="lead">${T(`Estudos ilustrados que abrem a caixa das ferramentas: como a IA funciona por dentro,
          o que os bons designers ensinam e como um mundo 3D é construído, da matemática ao jogo.`,
          `Illustrated studies that open up the toolbox: how AI works inside, what good designers teach,
          and how a 3D world is built, from the math to the game.`)}</p>
          <div class="numeros">
            <div><b>${ESTUDOS.length - 1}</b><span>${T("estudos em PDF", "studies")}</span></div>
            <div><b>${totalPaginas}</b><span>${T("páginas", "pages")}</span></div>
            <div><b>10</b><span>${T("posts de level design", "level design posts")}</span></div>
          </div>
          <div class="acoes">
            <a class="botao primario" href="#/estudo/${trilha[0]}">${T("Começar pela trilha", "Start the path")}</a>
            <a class="botao" href="#/" data-ancora="grafo">${T("Ver o mapa", "See the map")}</a>
          </div>
        </div>
        <figure class="retrato">
          <img src="img/livia.jpg" alt="Lívia Souza">
          <figcaption><b>Lívia Souza</b><span>${T("game dev · artista · estudos", "game dev · artist · studies")}</span></figcaption>
        </figure>
      </section>

      ${blocoSugestao()}

      <section id="grafo" class="bloco">
        <div class="bloco-cabeca">
          <div>
            <p class="rotulo">${T("Mapa dos estudos", "Map of the studies")}</p>
            <h2>${T("Como ler", "How to read")}</h2>
            <p class="sub" id="grafo-legenda"></p>
          </div>
          <div class="seletor filtros-sobrios" role="tablist" aria-label="${T("Modo do mapa", "Map mode")}">
            <button data-modo="trilha" role="tab">${T("Trilha sugerida", "Suggested path")}</button>
            <button data-modo="cronologia" role="tab">${T("Cronologia", "Timeline")}</button>
            <button data-modo="conexoes" role="tab">${T("Conexões", "Connections")}</button>
          </div>
        </div>
        <div class="grafo-caixa">${svgGrafo()}</div>
        <div class="legenda-eixos">${Object.keys(EIXOS).map(k =>
          `<span><i style="background:${EIXOS[k].cor}"></i>${eixoNome(k)}</span>`).join("")}</div>
      </section>

      <section id="estudos" class="bloco">
        <div class="bloco-cabeca">
          <div>
            <p class="rotulo">${T("Arquivo", "Archive")}</p>
            <h2>${T("Todos os estudos", "All studies")}</h2>
          </div>
          <div class="controles">
            <div class="chips filtros-sobrios" id="chips">
              <button data-eixo="">${T("Todos", "All")}</button>
              ${Object.keys(EIXOS).map(k => `<button data-eixo="${k}">${eixoNome(k)}</button>`).join("")}
            </div>
            <div class="seletor pequeno filtros-sobrios" id="ordem">
              <button data-ordem="trilha">${T("Trilha", "Path")}</button>
              <button data-ordem="cronologia">${T("Cronologia", "Timeline")}</button>
            </div>
          </div>
        </div>
        <div class="grade" id="grade"></div>
      </section>

      <section id="sobre" class="bloco apresentacao">
        <img class="apresentacao-foto" src="img/livia.jpg" alt="">
        <div>
          <p class="rotulo">${T("Sobre", "About")}</p>
          <h2>${T("Oi, eu sou a Lívia.", "Hi, I'm Lívia.")}</h2>
          ${T(`<p>Faço jogos e arte. Estes estudos nasceram da vontade de entender por dentro as ferramentas que uso:
          como a inteligência artificial funciona de verdade, o que designers experientes ensinam e como um mundo
          3D sai de um número e chega a uma engine.</p>
          <p>Cada estudo é ilustrado, com um caso para acompanhar, capítulos, referências e créditos das imagens.
          Dá para ler aqui no site ou baixar em PDF, na ordem em que foram escritos ou seguindo a trilha, do mais básico ao mais aplicado.</p>
          <p>A pesquisa e o texto foram feitos com apoio de inteligência artificial, e isso vem dito na capa de cada estudo.</p>`,
          `<p>I make games and art. These studies grew out of wanting to understand the tools I use from the inside:
          how artificial intelligence really works, what experienced designers teach, and how a 3D world goes
          from a number to an engine.</p>
          <p>Each study is illustrated, with a case to follow, chapters, references and image credits. They were written in Portuguese
          and translated into English; you can read them here on the site or download them as PDFs, in the order they were written or along the path, from the basics to the applied.</p>
          <p>The research and writing were done with the support of artificial intelligence, and the cover of each study says so.</p>`)}
          <div class="acoes">
            <a class="botao" href="index.html">${T("Portfólio", "Portfolio")}</a>
            <a class="botao" href="criativo.html">${T("Criativo", "Creative")}</a>
            <a class="botao" href="https://github.com/Foxylyv" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
      </section>`;

    montarGrafo();
    montarLista();
  }

  /* ---------- Grafo ---------- */

  const R = 36;
  // tela estreita (celular): o mapa vira vertical em vez de só encolher
  const estreito = matchMedia("(max-width: 640px)");
  const dias = () => cronologia.reduce((out, id) => {
    const d = porId[id].criado, ult = out[out.length - 1];
    if (ult && ult.d === d) ult.ids.push(id); else out.push({ d, ids: [id] });
    return out;
  }, []);
  const rotuloParte = i => `${String(i + 1).padStart(2, "0")} · ${parteNome(i)}`;

  /* Layout do mapa: tamanho do desenho (W, H), posição de cada estudo e o fundo do modo. */
  function layout(modo) {
    return estreito.matches ? layoutVertical(modo) : layoutDeitado(modo);
  }

  function layoutDeitado(modo) {
    // altura: 3 faixas da trilha cabem em 540; cada faixa a mais acrescenta 165
    const W = 1000, H = 540 + Math.max(0, TRILHA.length - 3) * 165, p = {};
    let fundo = "";
    if (modo === "cronologia") {
      // estudos em zigue-zague (2 alturas; 3 quando são muitos, para os nomes não encostarem)
      // e um vão entre um dia e outro, para cada dia ter a sua faixa sem invadir a vizinha
      const ds = dias(), n = cronologia.length, fileiras = n > 10 ? 3 : 2;
      const vao = 45, passo = (860 - vao * (ds.length - 1)) / Math.max(1, n - 1);
      const alto = 140 * (fileiras - 1), y0 = Math.round((H - alto) / 2) - 30;
      let x = 70, i = 0;
      ds.forEach((dia, di) => {
        if (di) x += vao;
        dia.ids.forEach(id => { p[id] = { x, y: y0 + (i % fileiras) * 140 }; x += passo; i++; });
      });
      const yEixo = y0 + alto + 125;
      fundo = `<line x1="40" x2="${W - 40}" y1="${yEixo}" y2="${yEixo}" class="eixo-tempo"/>` + ds.map(dia => {
        const xs = dia.ids.map(id => p[id].x);
        const x0 = Math.min(...xs) - 50, x1 = Math.max(...xs) + 50;
        return `<rect x="${x0}" y="${y0 - 70}" width="${x1 - x0}" height="${alto + 175}" rx="22" class="faixa"/>
                <text x="${(x0 + x1) / 2}" y="${yEixo + 32}" class="dia">${dataCurta(dia.d)}</text>`;
      }).join("");
    } else if (modo === "trilha") {
      // serpentina: cada parte é uma faixa; as faixas pares voltam da direita para a esquerda
      const linhas = TRILHA.map((_, i) => 110 + i * 165);
      TRILHA.forEach((parte, li) => {
        const n = parte.ids.length, ida = li % 2 === 0;
        const passo = Math.min(215, 640 / Math.max(1, n - 1));
        const x0 = (W - passo * (n - 1)) / 2 + 40;
        parte.ids.forEach((id, i) => {
          const x = x0 + i * passo;
          p[id] = { x: ida ? x : W + 80 - x, y: linhas[li] };
        });
        fundo += `<rect x="20" y="${linhas[li] - 62}" width="${W - 40}" height="124" rx="22" class="faixa"/>
                  <text x="40" y="${linhas[li] - 40}" class="faixa-rot">${rotuloParte(li)}</text>`;
      });
    } else {
      Object.assign(p, posConexoes());
    }
    return { W, H, p, fundo };
  }

  // posições do modo Conexões (desenhadas à mão no formato deitado; o vertical é a transposta)
  const CONEXOES_POS = {
    ia: { x: 110, y: 170 }, arquitas: { x: 300, y: 80 }, ninguem: { x: 160, y: 400 },
    engines: { x: 450, y: 270 }, wyatt: { x: 570, y: 80 }, level: { x: 760, y: 110 },
    geometria: { x: 650, y: 340 }, cenarios: { x: 910, y: 110 },
    gestao: { x: 340, y: 450 }, linux: { x: 540, y: 450 },
    estruturas: { x: 760, y: 610 }, analise: { x: 480, y: 620 }, grafos: { x: 200, y: 600 }, java: { x: 920, y: 450 },
  };
  // estudo novo sem posição desenhada: entra na fileira de baixo, da direita para a esquerda (nunca fica sem lugar)
  function posConexoes() {
    const p = { ...CONEXOES_POS };
    ESTUDOS.filter(e => !p[e.id]).forEach((e, i) => { p[e.id] = { x: 910 - i * 170, y: 470 }; });
    return p;
  }

  function layoutVertical(modo) {
    const W = 400, p = {};
    const COL = [110, 290];          // duas colunas
    let H, fundo = "";
    if (modo === "trilha") {
      // cada parte é uma faixa com os estudos em linhas de 2, em zigue-zague
      let y = 10;
      TRILHA.forEach((parte, li) => {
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
      H = y - 6;
    } else if (modo === "cronologia") {
      // linha do tempo descendo pelo meio; estudos alternando dos dois lados; a data fica no eixo
      cronologia.forEach((id, i) => { p[id] = { x: COL[i % 2], y: 70 + i * 125 }; });
      H = 70 + (cronologia.length - 1) * 125 + 110;
      fundo = `<line x1="${W / 2}" x2="${W / 2}" y1="30" y2="${H - 30}" class="eixo-tempo"/>` +
        cronologia.map(id => `<circle cx="${W / 2}" cy="${p[id].y}" r="4" class="marco"/>`).join("") +
        dias().map(dia => {
          const y = p[dia.ids[0]].y;
          return `<rect x="${W / 2 - 34}" y="${y - 13}" width="68" height="26" rx="13" class="dia-fundo"/>
                  <text x="${W / 2}" y="${y + 4}" class="dia">${dataCurta(dia.d)}</text>`;
        }).join("");
    } else {
      // transposta do desenho deitado: o que era esquerda→direita vira cima→baixo
      // a faixa de cima (y até 470) vira a coluna; o que fica abaixo dela no desenho deitado
      // não cabe na largura do celular e desce para fileiras em zigue-zague no fim (da direita do desenho para a esquerda)
      const pos = Object.entries(posConexoes());
      pos.filter(([, q]) => q.y <= 470).forEach(([id, q]) => {
        p[id] = { x: 70 + (q.y - 80) * (260 / 370), y: 60 + (q.x - 110) * 1.05 };
      });
      H = 60 + 800 * 1.05 + 100;
      pos.filter(([, q]) => q.y > 470).sort((a, b) => b[1].x - a[1].x).forEach(([id], k) => {
        p[id] = { x: COL[k % 2], y: H + 70 + k * 140 };
      });
      H = Math.max(H, ...Object.values(p).map(q => q.y + 110));
    }
    return { W, H, p, fundo };
  }

  function curva(a, b, dobra = 0.18) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    const s = { x: a.x + ux * (R + 6), y: a.y + uy * (R + 6) };
    const e = { x: b.x - ux * (R + 10), y: b.y - uy * (R + 10) };
    const mx = (s.x + e.x) / 2 - uy * d * dobra, my = (s.y + e.y) / 2 + ux * d * dobra;
    return { d: `M${s.x},${s.y} Q${mx},${my} ${e.x},${e.y}`, mx: (s.x + 2 * mx + e.x) / 4, my: (s.y + 2 * my + e.y) / 4 };
  }

  function arestas(modo, p) {
    if (modo === "conexoes") {
      return CONEXOES.map(([a, b, rot]) => ({ a, b, rot: conexRot(a, b, rot), ...curva(p[a], p[b], 0.12) }));
    }
    const seq = modo === "trilha" ? trilha : cronologia;
    return seq.slice(1).map((b, i) => {
      const a = seq[i];
      return { a, b, ...curva(p[a], p[b], modo === "trilha" && parteDe[a] !== parteDe[b] ? 0.35 : 0.12) };
    });
  }

  function svgGrafo() {
    const { W, H } = layout(modoGrafo);
    const nos = Object.values(porId).map(e => {
      const cor = EIXOS[e.eixo].cor;
      const linhas = quebrar(e.curto, 18);
      return `
      <g class="no" data-id="${e.id}" tabindex="0" role="link" aria-label="${e.titulo}">
        <circle class="halo" r="${R + 10}" fill="${cor}"/>
        <clipPath id="cl-${e.id}"><circle r="${R}"/></clipPath>
        <image href="${capa(e)}" x="${-R}" y="${-R}" width="${R * 2}" height="${R * 2}"
               preserveAspectRatio="xMidYMid slice" clip-path="url(#cl-${e.id})"/>
        <circle class="aro" r="${R}" stroke="${cor}"/>
        <g class="selo"><circle cx="${R * 0.72}" cy="${-R * 0.72}" r="12" fill="${cor}"/>
          <text class="num" x="${R * 0.72}" y="${-R * 0.72 + 4}">${0}</text></g>
        <text class="no-rotulo" y="${R + 22}">${linhas.map((l, i) => `<tspan x="0" dy="${i ? 15 : 0}">${l}</tspan>`).join("")}</text>
      </g>`;
    }).join("");
    return `
    <svg viewBox="0 0 ${W} ${H}" class="grafo" aria-label="${T("Mapa dos estudos", "Map of the studies")}">
      <defs>
        <marker id="seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#6f7685"/></marker>
      </defs>
      <g class="fundo-modo"></g>
      <g class="arestas"></g>
      <g class="nos">${nos}</g>
    </svg>`;
  }

  function quebrar(txt, max) {
    const out = [""];
    txt.split(" ").forEach(p => {
      const l = out[out.length - 1];
      if ((l + " " + p).trim().length > max && l) out.push(p); else out[out.length - 1] = (l + " " + p).trim();
    });
    return out;
  }

  function montarGrafo() {
    const svg = app.querySelector(".grafo");
    svg.querySelectorAll(".no").forEach(g => {
      const id = g.dataset.id;
      const abrir = () => { location.hash = `#/estudo/${id}`; };
      g.addEventListener("click", abrir);
      g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); abrir(); } });
      g.addEventListener("mouseenter", () => destacar(id, true));
      g.addEventListener("mouseleave", () => destacar(id, false));
      g.addEventListener("focus", () => destacar(id, true));
      g.addEventListener("blur", () => destacar(id, false));
    });
    app.querySelectorAll("#grafo .seletor button").forEach(b =>
      b.addEventListener("click", () => aplicarModo(b.dataset.modo)));
    aplicarModo(modoGrafo, true);
  }

  const LEGENDAS = {
    trilha: () => T("Uma ordem sugerida, do mais básico ao mais aplicado: primeiro entender e usar a IA, depois fazer jogos, por fim construir mundos. A base técnica fica à mão para consultar quando precisar.",
      "A suggested order, from the basics to the applied: first understand and use AI, then make games, and finally build worlds. The technical basics are there to look up whenever you need them."),
    cronologia: () => {
      const ini = ESTUDOS[0].criado, fim = ESTUDOS[ESTUDOS.length - 1].criado;
      return T(`Na ordem em que foram escritos, de ${data(ini)} a ${data(fim)}.`,
               `In the order they were written, from ${data(ini)} to ${data(fim)}.`);
    },
    conexoes: () => T("Como um estudo puxa o outro: continuações, casos em comum e temas que se cruzam. Passe o mouse num estudo para ver as ligações dele.",
      "How one study leads to another: sequels, shared cases and overlapping themes. Hover over a study to see its links."),
  };

  function aplicarModo(modo, primeiro) {
    modoGrafo = modo;
    const svg = app.querySelector(".grafo");
    if (!svg) return;
    app.querySelectorAll("#grafo .seletor button").forEach(b => {
      b.classList.toggle("ativo", b.dataset.modo === modo);
      b.setAttribute("aria-selected", b.dataset.modo === modo);
    });
    app.querySelector("#grafo-legenda").textContent = LEGENDAS[modo]();
    svg.dataset.modo = modo;

    const L = layout(modo), p = L.p;
    svg.setAttribute("viewBox", `0 0 ${L.W} ${L.H}`);
    svg.dataset.forma = estreito.matches ? "vertical" : "deitado";
    const seq = modo === "cronologia" ? cronologia : trilha;
    svg.querySelectorAll(".no").forEach(g => {
      const { x, y } = p[g.dataset.id];
      g.style.transform = `translate(${x}px, ${y}px)`;
      const n = modo === "conexoes" ? porId[g.dataset.id].ordem : seq.indexOf(g.dataset.id) + 1;
      g.querySelector(".num").textContent = n;
    });

    // fundo de cada modo: faixas das partes da trilha ou os dias da cronologia
    svg.querySelector(".fundo-modo").innerHTML = L.fundo;

    const lista = arestas(modo, p);
    svg.querySelector(".arestas").innerHTML = lista.map(a => `
      <g class="aresta" data-a="${a.a}" data-b="${a.b}">
        <path d="${a.d}" marker-end="url(#seta)"/>
        ${a.rot ? `<text x="${a.mx}" y="${a.my - 6}">${a.rot}</text>` : ""}
      </g>`).join("");
    svg.querySelector(".arestas").classList.remove("entra");
    requestAnimationFrame(() => svg.querySelector(".arestas").classList.add("entra"));
    if (primeiro) svg.classList.add("pronto");
  }

  function destacar(id, ligado) {
    const svg = app.querySelector(".grafo");
    const e = porId[id];
    svg.classList.toggle("focando", ligado);
    const vizinhos = new Set([id]);  // (e = estudo no idioma atual)
    svg.querySelectorAll(".aresta").forEach(a => {
      const toca = a.dataset.a === id || a.dataset.b === id;
      a.classList.toggle("acesa", ligado && toca);
      if (toca) { vizinhos.add(a.dataset.a); vizinhos.add(a.dataset.b); }
    });
    svg.querySelectorAll(".no").forEach(g => g.classList.toggle("aceso", ligado && vizinhos.has(g.dataset.id)));
    if (ligado) {
      const r = svg.querySelector(`.no[data-id="${id}"]`).getBoundingClientRect();
      dica.innerHTML = `<span class="mono">${e.tipo} · ${unidade(e)}</span><b>${e.titulo}</b><p>${e.linha}</p>`;
      dica.style.left = `${r.left + r.width / 2 + scrollX}px`;
      dica.style.top = `${r.top + scrollY - 12}px`;
      dica.classList.add("visivel");
    } else {
      dica.classList.remove("visivel");
    }
  }

  /* ---------- Sugestão de leitura (o estudo com sugestao: true em estudos-dados.js) ---------- */

  const selo = () => `<span class="selo-sugestao">✦ ${T("Sugestão", "Suggested")}</span>`;
  function blocoSugestao() {
    const e = Object.values(porId).find(x => x.sugestao);
    if (!e) return "";
    return `
      <section id="sugestao" class="bloco sugestao" style="--cor:${EIXOS[e.eixo].cor}">
        <a class="sugestao-capa" href="#/estudo/${e.id}"><img src="${capa(e)}" alt="${T("Capa de", "Cover of")} ${e.titulo}"></a>
        <div class="sugestao-texto">
          ${selo()}
          <h2>${e.titulo}</h2>
          <p class="lead">${e.linha}</p>
          <p class="resumo">${e.resumo}</p>
          <p class="mono sugestao-meta"><i></i>${eixoNome(e.eixo)} · ${e.tipo} · ${unidade(e)} · ${data(e.criado)}</p>
          <div class="acoes">
            <a class="botao primario" href="#/estudo/${e.id}">${T("Ler o estudo", "Read the study")}</a>
            <a class="botao" href="${pdfDe(e.id)}" download>${T("Baixar PDF", "Download PDF")}</a>
          </div>
        </div>
      </section>`;
  }

  /* ---------- Lista ---------- */

  function cartao(e) {
    const ordem = ordemLista === "trilha" ? trilha.indexOf(e.id) + 1 : e.ordem;
    return `
      <a class="cartao" href="#/estudo/${e.id}" style="--cor:${EIXOS[e.eixo].cor}">
        <div class="cartao-capa"><img src="${capa(e)}" alt="" loading="lazy"><span class="cartao-num">${String(ordem).padStart(2, "0")}</span>${e.sugestao ? selo() : ""}</div>
        <div class="cartao-corpo">
          <p class="mono meta"><i></i>${eixoNome(e.eixo)}</p>
          <h3>${e.titulo}</h3>
          <p>${e.linha}</p>
          <p class="mono rodape-cartao">${unidade(e)} · ${dataCurta(e.criado)}</p>
        </div>
      </a>`;
  }

  function montarLista() {
    const desenhar = () => {
      const ids = ordemLista === "trilha" ? trilha : cronologia;
      app.querySelector("#grade").innerHTML = ids.map(id => porId[id])
        .filter(e => !filtroEixo || e.eixo === filtroEixo).map(cartao).join("");
      app.querySelectorAll("#chips button").forEach(b => b.classList.toggle("ativo", (b.dataset.eixo || null) === filtroEixo));
      app.querySelectorAll("#ordem button").forEach(b => b.classList.toggle("ativo", b.dataset.ordem === ordemLista));
    };
    app.querySelectorAll("#chips button").forEach(b => b.addEventListener("click", () => { filtroEixo = b.dataset.eixo || null; desenhar(); }));
    app.querySelectorAll("#ordem button").forEach(b => b.addEventListener("click", () => { ordemLista = b.dataset.ordem; desenhar(); }));
    desenhar();
  }

  /* ---------- Página do estudo ---------- */

  function vizinho(seq, id, passo) {
    const i = seq.indexOf(id) + passo;
    return i >= 0 && i < seq.length ? porId[seq[i]] : null;
  }

  function navLink(e, rotulo, lado) {
    if (!e) return `<span class="nav-vazio ${lado}"></span>`;
    return `<a class="nav-link ${lado}" href="#/estudo/${e.id}"><span class="mono">${rotulo}</span><b>${e.titulo}</b></a>`;
  }

  // O artigo de cada estudo fica em js/artigos/<id>.js (gerado do mesmo texto do PDF).
  // Carrega por <script> para funcionar também abrindo o site direto do disco.
  const pedidos = {};
  function carregarArtigo(id) {
    if (window.ARTIGOS && ARTIGOS[id]) return Promise.resolve(ARTIGOS[id]);
    if (!pedidos[id]) pedidos[id] = new Promise(ok => {
      const sc = document.createElement("script");
      sc.src = comVersao(`js/artigos/${id}.js`);
      sc.onload = () => ok((window.ARTIGOS && ARTIGOS[id]) || null);
      sc.onerror = () => ok(null);
      document.head.appendChild(sc);
    });
    return pedidos[id];
  }

  let leituraIO = null;

  // As letras do estudo (@font-face vale para o documento inteiro, inclusive dentro da sombra).
  function letrasDoArtigo(artigo) {
    artigo.fontes.forEach(url => {
      if (document.querySelector(`link[href="${url}"]`)) return;
      const l = document.createElement("link"); l.rel = "stylesheet"; l.href = url; document.head.appendChild(l);
    });
  }

  // O texto do estudo mora num Shadow DOM: o CSS do site não entra e o do estudo não sai.
  function montarFolha(folha, artigo) {
    const raiz = folha.attachShadow({ mode: "open" });
    raiz.innerHTML = `<style>${artigo.css}</style><link rel="stylesheet" href="${comVersao("css/artigo-folha.css")}">${artigo.html}`;
  }
  const folhaAtual = () => app.querySelector(".folha")?.shadowRoot;
  const acharAlvo = id => document.getElementById(id) || folhaAtual()?.getElementById(id);

  function estudo(id) {
    const e = porId[id];
    if (!e) { location.hash = "#/"; return; }
    const cor = EIXOS[e.eixo].cor;
    const ligacoes = CONEXOES.filter(([a, b]) => a === id || b === id)
      .map(([a, b, rot]) => ({ outro: porId[a === id ? b : a], rot: conexRot(a, b, rot) }));
    const passoTrilha = trilha.indexOf(id);
    const ehPosts = e.id === "level";

    app.innerHTML = `
      <article class="estudo" style="--cor:${cor}">
        <a class="voltar mono" href="#/">${T("← todos os estudos", "← all studies")}</a>
        <header class="estudo-topo">
          <div class="estudo-capa" tabindex="0" data-zoom-alvo title="${T("Ampliar a capa", "Enlarge the cover")}"><img data-zoom src="${capa(e)}" alt="${T("Capa de", "Cover of")} ${e.titulo}"></div>
          <div class="estudo-info">
            <p class="sobretitulo mono"><i></i>${eixoNome(e.eixo)}${e.sugestao ? selo() : ""}</p>
            <h1>${e.titulo}</h1>
            <p class="lead">${e.linha}</p>
            <p class="resumo">${e.resumo}</p>
            <dl class="ficha">
              <div><dt>${T("Formato", "Format")}</dt><dd>${e.tipo}</dd></div>
              <div><dt>${T("Tamanho", "Length")}</dt><dd>${unidade(e)}</dd></div>
              <div><dt>${T("Escrito em", "Written on")}</dt><dd>${data(e.criado)}</dd></div>
              <div><dt>${T("Na trilha", "On the path")}</dt><dd>${passoTrilha + 1} ${T("de", "of")} ${trilha.length}</dd></div>
            </dl>
            <div class="tags">${e.tags.map(t => `<span>${t}</span>`).join("")}</div>
            <div class="acoes" id="acoes"></div>
          </div>
        </header>

        <section class="trilha-mini" aria-label="${T("Posição na trilha", "Position on the path")}">
          <p class="mono">${T("Trilha · parte", "Path · part")} ${parteDe[id] + 1}: ${parteNome(parteDe[id])}</p>
          <ol>${trilha.map((t, i) => `<li class="${t === id ? "aqui" : ""} ${i < passoTrilha ? "lido" : ""}" style="--c:${EIXOS[porId[t].eixo].cor}">
            <a href="#/estudo/${t}" title="${porId[t].titulo}"><span>${i + 1}</span></a></li>`).join("")}</ol>
        </section>

        <div id="corpo"></div>

        ${ligacoes.length ? `<section class="conversa">
          <h2>${T("Conversa com", "Connects with")}</h2>
          <ul class="ligacoes">${ligacoes.map(l => `<li><a href="#/estudo/${l.outro.id}" style="--c:${EIXOS[l.outro.eixo].cor}">
            <img src="${capa(l.outro)}" alt=""><span><b>${l.outro.titulo}</b><em>${l.rot}</em></span></a></li>`).join("")}</ul>
        </section>` : ""}

        <nav class="proximos">
          <div><p class="mono titulo-nav">${T("Seguindo a trilha", "Following the path")}</p>
            <div class="par">${navLink(vizinho(trilha, id, -1), T("← anterior", "← previous"), "esq")}${navLink(vizinho(trilha, id, 1), T("próximo →", "next →"), "dir")}</div></div>
          <div><p class="mono titulo-nav">${T("Em ordem cronológica", "In chronological order")}</p>
            <div class="par">${navLink(vizinho(cronologia, id, -1), T("← mais antigo", "← older"), "esq")}${navLink(vizinho(cronologia, id, 1), T("mais recente →", "newer →"), "dir")}</div></div>
        </nav>
      </article>`;

    const acoes = document.getElementById("acoes"), corpo = document.getElementById("corpo");
    const pdf = `<a class="botao" href="${pdfDe(e.id)}" download>${T("Baixar PDF", "Download PDF")}</a>`;
    if (ehPosts) {
      acoes.innerHTML = `<a class="botao primario" href="#posts" data-capitulo="posts">${T("Ver os 10 posts", "See the 10 posts")}</a>`;
      corpo.innerHTML = postsLevel(e);
      return;
    }
    carregarArtigo(traduzido(id) ? `${id}.en` : id).then(artigo => {
      if (!corpo.isConnected) return;   // já saiu da página
      if (artigo) {
        acoes.innerHTML = `<a class="botao primario" href="#leitura" data-capitulo="leitura">${T("Ler o estudo ↓", "Read the study ↓")}</a>${pdf}`;
        letrasDoArtigo(artigo);
        corpo.innerHTML = leitura(e);
        montarFolha(corpo.querySelector(".folha"), artigo);
        montarLeitura(artigo);
      } else {
        // estudo que ainda não virou artigo: só o PDF
        acoes.innerHTML = `<a class="botao primario" href="${pdfDe(e.id)}" target="_blank">${T("Abrir o PDF", "Open the PDF")}</a>${pdf}`;
        corpo.innerHTML = "";
      }
    });
  }

  function postsLevel(e) {
    const posts = e.capitulos.filter(c => /^Post/.test(c[0]));
    return `<section class="posts-bloco">
      <h2 id="posts">${T("Os posts", "The posts")}</h2>
      <div class="posts">${posts.map(([k, v], i) => `
        <figure><div class="post-img" tabindex="0" data-zoom-alvo title="${T("Ampliar", "Enlarge")}"><img data-zoom src="img/level/post${i + 1}${Idioma.ingles ? "-en" : ""}.jpg" alt="${k}" loading="lazy"></div>
        <figcaption><span class="mono">${k}</span>${v}</figcaption></figure>`).join("")}</div>
    </section>`;
  }

  function leitura(e) {
    const artigo = ARTIGOS[traduzido(e.id) ? `${e.id}.en` : e.id];
    return `
      <div class="leitura" id="leitura">
        <details class="indice" ${estreitoLeitura.matches ? "" : "open"}>
          <summary>${T("Capítulos", "Chapters")}</summary>
          <ol>${artigo.capitulos.map(c => `<li><a href="#${c.id}" data-capitulo="${c.id}"><span>${c.num}</span>${c.titulo}</a></li>`).join("")}</ol>
          <a class="indice-pdf" href="${pdfDe(e.id)}" download>${T("Baixar em PDF ↓", "Download as PDF ↓")}</a>
        </details>
        <div>
          ${Idioma.ingles && !traduzido(e.id) ? `<p class="aviso-idioma">The English version of this study is not ready yet, so it is shown in Portuguese.</p>` : ""}
          <div class="folha" lang="${traduzido(e.id) ? "en" : "pt-BR"}" data-e="${e.id}"></div>
        </div>
      </div>`;
  }

  // índice acende o capítulo que está na tela
  const estreitoLeitura = matchMedia("(max-width: 960px)");
  function montarLeitura() {
    leituraIO && leituraIO.disconnect();
    const links = [...app.querySelectorAll(".indice a[data-capitulo]")];
    leituraIO = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) links.forEach(a => a.classList.toggle("on", a.dataset.capitulo === x.target.id));
    }), { rootMargin: "-30% 0px -65% 0px" });
    folhaAtual().querySelectorAll("section[id]").forEach(sec => leituraIO.observe(sec));
    // no computador o índice fica sempre aberto
    app.querySelector(".indice summary").addEventListener("click", ev => { if (!estreitoLeitura.matches) ev.preventDefault(); });
  }

  /* ---------- Cartão de visita ---------- */

  function cartaoVisita() {
    const cv = document.getElementById("cv");
    if (!cv) return;
    const contar = () => {
      const el = document.getElementById("cv-estudos");
      if (el) el.textContent = `${ESTUDOS.length} ${T("publicações", "publications")} · ${totalPaginas} ${T("páginas", "pages")}`;
    };
    contar();
    Idioma.aoMudar(contar);
  }

  /* ---------- Rotas ---------- */

  function rota() {
    dica.classList.remove("visivel");
    const m = location.hash.match(/^#\/estudo\/([\w-]+)/);
    if (m) { estudo(m[1]); scrollTo(0, 0); return; }
    inicio();
    const secao = location.hash.match(/^#([\w-]+)$/);
    if (secao) document.getElementById(secao[1])?.scrollIntoView();
  }

  document.addEventListener("click", ev => {
    // composedPath()[0]: o elemento clicado de verdade, mesmo dentro do artigo (Shadow DOM)
    const alvo = ev.composedPath()[0];
    const interno = alvo.closest?.('a[href^="#"]');
    if (interno && !interno.dataset.capitulo && interno.getRootNode() instanceof ShadowRoot) {
      interno.dataset.capitulo = interno.getAttribute("href").slice(1);   // link "#..." do próprio texto
    }
    const cap = alvo.closest?.("[data-capitulo]");
    if (cap) {
      ev.preventDefault();
      acharAlvo(cap.dataset.capitulo)?.scrollIntoView({ behavior: "smooth" });
      if (estreitoLeitura.matches && cap.closest(".indice")) cap.closest(".indice").open = false;
      return;
    }
    const a = ev.target.closest("[data-ancora]");
    if (!a) return;
    ev.preventDefault();
    const ir = () => document.getElementById(a.dataset.ancora)?.scrollIntoView({ behavior: "smooth" });
    if (location.hash.startsWith("#/estudo")) { location.hash = "#/"; setTimeout(ir, 60); } else ir();
  });
  addEventListener("hashchange", rota);
  // trocar o idioma: redesenha a página atual (mantém a rolagem)
  Idioma.aoMudar(() => { const y = scrollY; localizar(); rota(); scrollTo(0, y); });
  estreito.addEventListener("change", () => aplicarModo(modoGrafo));
  cartaoVisita();
  rota();
})();
