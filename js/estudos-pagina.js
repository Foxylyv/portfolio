/* Estudos · página de cada estudo (#/estudo/<id>): ficha, posição na trilha, texto do estudo e navegação.
   O texto vem de js/artigos/<id>.js (gerado do mesmo documento do PDF por ferramentas/atualizar_estudos.py)
   e é mostrado num Shadow DOM. Uma série de imagens (campo "imagens") mostra as imagens no lugar do texto. */
Estudos.pagina = (() => {
  "use strict";
  const { T, app, comVersao, trilha, cronologia, parteDe, parteNome, eixoNome, conexRot,
          data, traduzido, ehSerie, imagemDaSerie, capa, pdfDe, unidade, selo } = Estudos;

  const estreitoLeitura = matchMedia("(max-width: 960px)");
  let leituraIO = null;

  function vizinho(seq, id, passo) {
    const i = seq.indexOf(id) + passo;
    return i >= 0 && i < seq.length ? Estudos.porId[seq[i]] : null;
  }

  function navLink(e, rotulo, lado) {
    if (!e) return `<span class="nav-vazio ${lado}"></span>`;
    return `<a class="nav-link ${lado}" href="#/estudo/${e.id}"><span class="mono">${rotulo}</span><b>${e.titulo}</b></a>`;
  }

  // carrega por <script> para funcionar também abrindo o site direto do disco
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

  // as letras do estudo (@font-face vale para o documento inteiro, inclusive dentro da sombra)
  function letrasDoArtigo(artigo) {
    artigo.fontes.forEach(url => {
      if (document.querySelector(`link[href="${url}"]`)) return;
      const l = document.createElement("link"); l.rel = "stylesheet"; l.href = url; document.head.appendChild(l);
    });
  }

  // o texto do estudo mora num Shadow DOM: o CSS do site não entra e o do estudo não sai
  function montarFolha(folha, artigo) {
    const raiz = folha.attachShadow({ mode: "open" });
    raiz.innerHTML = `<style>${artigo.css}</style><link rel="stylesheet" href="${comVersao("css/artigo-folha.css")}">${artigo.html}`;
  }
  const folhaAtual = () => app.querySelector(".folha")?.shadowRoot;
  const acharAlvo = id => document.getElementById(id) || folhaAtual()?.getElementById(id);

  // série de imagens: uma figura por item (os capítulos que começam com "Parte"/"Part" são só divisões)
  function serie(e) {
    const itens = e.capitulos.filter(c => !/^Part/.test(c[0]));
    return `<section class="posts-bloco">
      <h2 id="posts">${T("Os", "The")} ${e.unidade}</h2>
      <div class="posts">${itens.map(([k, v], i) => `
        <figure><div class="post-img" tabindex="0" data-zoom-alvo title="${T("Ampliar", "Enlarge")}"><img data-zoom src="${imagemDaSerie(e, i + 1)}" alt="${k}" loading="lazy"></div>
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

  // o índice acende o capítulo que está na tela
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

  function abrir(id) {
    const porId = Estudos.porId, e = porId[id];
    if (!e) { location.hash = "#/"; return; }
    const ligacoes = CONEXOES.filter(([a, b]) => a === id || b === id)
      .map(([a, b, rot]) => ({ outro: porId[a === id ? b : a], rot: conexRot(a, b, rot) }));
    const passoTrilha = trilha.indexOf(id);

    app.innerHTML = `
      <article class="estudo" style="--cor:${EIXOS[e.eixo].cor}">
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
    if (ehSerie(e)) {
      acoes.innerHTML = `<a class="botao primario" href="#posts" data-capitulo="posts">${T("Ver os", "See the")} ${unidade(e)}</a>`;
      corpo.innerHTML = serie(e);
      return;
    }
    const pdf = `<a class="botao" href="${pdfDe(e.id)}" download>${T("Baixar PDF", "Download PDF")}</a>`;
    carregarArtigo(traduzido(id) ? `${id}.en` : id).then(artigo => {
      if (!corpo.isConnected) return;   // já saiu da página
      if (artigo) {
        acoes.innerHTML = `<a class="botao primario" href="#leitura" data-capitulo="leitura">${T("Ler o estudo ↓", "Read the study ↓")}</a>${pdf}`;
        letrasDoArtigo(artigo);
        corpo.innerHTML = leitura(e);
        montarFolha(corpo.querySelector(".folha"), artigo);
        montarLeitura();
      } else {
        // estudo que ainda não virou artigo: só o PDF
        acoes.innerHTML = `<a class="botao primario" href="${pdfDe(e.id)}" target="_blank">${T("Abrir o PDF", "Open the PDF")}</a>${pdf}`;
        corpo.innerHTML = "";
      }
    });
  }

  return { abrir, acharAlvo, estreitoLeitura };
})();
