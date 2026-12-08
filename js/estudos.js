/* Estudos · início da página (topo, sugestão, mapa, arquivo, sobre) e rotas por hash (#/ e #/estudo/<id>).
   Carregado depois de estudos-base.js, estudos-mapa.js e estudos-pagina.js. */
(() => {
  "use strict";
  const { T, app, dica, trilha, cronologia, eixoNome, data, dataCurta, capa, pdfDe, unidade, selo,
          totalEmPdf, totalPaginas, totalPosts } = Estudos;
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
            <div><b>${totalEmPdf}</b><span>${T("estudos em PDF", "studies")}</span></div>
            <div><b>${totalPaginas}</b><span>${T("páginas", "pages")}</span></div>
            ${totalPosts ? `<div><b>${totalPosts}</b><span>${T("posts ilustrados", "illustrated posts")}</span></div>` : ""}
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
        </div>
        <div class="grafo-caixa">${Estudos.mapa.svg()}</div>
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

    Estudos.mapa.montar();
    montarLista();
  }

  /* ---------- Sugestão de leitura (o estudo com sugestao: true em estudos-dados.js) ---------- */

  function blocoSugestao() {
    const e = Object.values(Estudos.porId).find(x => x.sugestao);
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

  /* ---------- Arquivo: todos os estudos, por trilha ou cronologia ---------- */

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
      app.querySelector("#grade").innerHTML = ids.map(id => Estudos.porId[id])
        .filter(e => !filtroEixo || e.eixo === filtroEixo).map(cartao).join("");
      app.querySelectorAll("#chips button").forEach(b => b.classList.toggle("ativo", (b.dataset.eixo || null) === filtroEixo));
      app.querySelectorAll("#ordem button").forEach(b => b.classList.toggle("ativo", b.dataset.ordem === ordemLista));
    };
    app.querySelectorAll("#chips button").forEach(b => b.addEventListener("click", () => { filtroEixo = b.dataset.eixo || null; desenhar(); }));
    app.querySelectorAll("#ordem button").forEach(b => b.addEventListener("click", () => { ordemLista = b.dataset.ordem; desenhar(); }));
    desenhar();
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
    if (m) { Estudos.pagina.abrir(m[1]); scrollTo(0, 0); return; }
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
      Estudos.pagina.acharAlvo(cap.dataset.capitulo)?.scrollIntoView({ behavior: "smooth" });
      if (Estudos.pagina.estreitoLeitura.matches && cap.closest(".indice")) cap.closest(".indice").open = false;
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
  Idioma.aoMudar(() => { const y = scrollY; Estudos.localizar(); rota(); scrollTo(0, y); });
  cartaoVisita();
  rota();
})();
