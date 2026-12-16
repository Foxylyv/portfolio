/* Estudos · início da página (topo, sugestão e lista) e rotas por hash (#/ e #/estudo/<id>).
   Carregado depois de estudos-base.js e estudos-pagina.js. */
(() => {
  "use strict";
  const { T, app, trilha, cronologia, eixoNome, data, capa, pdfDe, unidade, selo } = Estudos;
  let ordemLista = "trilha";
  let filtroEixo = null;

  /* ---------- Início ---------- */

  function inicio() {
    app.innerHTML = `
      ${blocoSugestao()}

      <section id="estudos" class="bloco">
        <div class="bloco-cabeca">
          <h2 class="titulo-secao">${T("Estudos", "Studies")}</h2>
          <div class="controles">
            <div class="chips filtros-sobrios" id="chips">
              <button data-eixo="">${T("Todos", "All")}</button>
              ${Object.keys(EIXOS).map(k => `<button data-eixo="${k}">${eixoNome(k)}</button>`).join("")}
            </div>
            <div class="seletor filtros-sobrios" id="ordem">
              <button data-ordem="trilha">${T("Trilha", "Path")}</button>
              <button data-ordem="cronologia">${T("Cronologia", "Timeline")}</button>
            </div>
          </div>
        </div>
        <ul class="grade-obras grade-estudos" id="grade"></ul>
      </section>`;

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
          <p class="miudo sugestao-meta"><span class="eixo">${eixoNome(e.eixo)}</span> · ${e.tipo} · ${unidade(e)} · ${data(e.criado)}</p>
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
      <li style="--cor:${EIXOS[e.eixo].cor}">
        <a class="obra-img" href="#/estudo/${e.id}"><img src="${capa(e)}" alt="" loading="lazy"></a>
        <p class="legenda"><a class="legenda-titulo" href="#/estudo/${e.id}"><b>${String(ordem).padStart(2, "0")} · ${e.titulo}</b></a>
          <small><span class="eixo">${eixoNome(e.eixo)}</span>${e.sugestao ? ` · ${T("sugestão", "suggested")}` : ""} · ${unidade(e)}</small></p>
      </li>`;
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

  /* ---------- Rotas ---------- */

  function rota() {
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
  });
  addEventListener("hashchange", rota);
  // trocar o idioma: redesenha a página atual (mantém a rolagem)
  Idioma.aoMudar(() => { const y = scrollY; Estudos.localizar(); rota(); scrollTo(0, y); });
  rota();
})();
