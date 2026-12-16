(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const porId = Object.fromEntries(OBRAS.map(o => [o.id, o]));


  /* ---------- idioma (português / inglês) ---------- */
  let ingles = Idioma.ingles;   // a troca é do js/comum.js; aqui só redesenha o que vem dos dados
  const titulo = o => ingles && OBRAS_EN[o.id] ? OBRAS_EN[o.id][0] : o.tit;
  const texto = o => ingles && OBRAS_EN[o.id] ? OBRAS_EN[o.id][1] : o.txt;
  const cat = c => (ingles ? CATEGORIAS_EN : CATEGORIAS)[c];
  const tag = t => ingles ? (TAGS_EN[t] || t) : t;
  const MESES = { pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
                  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  const quando = d => { if (!d) return ''; const [a, m] = d.split('-'); return `${MESES[ingles ? 'en' : 'pt'][m - 1]} ${a}`; };

  /* ---------- curtidas (ficam salvas no navegador) ---------- */
  const CURT = 'livia-curtidas';
  const curtidas = new Set(JSON.parse(localStorage.getItem(CURT) || '[]'));
  function curtir(id) {
    curtidas.has(id) ? curtidas.delete(id) : curtidas.add(id);
    localStorage.setItem(CURT, JSON.stringify([...curtidas]));
    if (aberto === id) pintarCor($('#cxCor'), id);
  }
  function pintarCor(btn, id = btn.dataset.cor) {
    btn.classList.toggle('on', curtidas.has(id));
    btn.querySelector('span').textContent = curtidas.has(id) ? (ingles ? TEXTOS_EN.curti : 'curti') : '';
  }

  /* ---------- mundos ---------- */
  // um quadro por projeto na grade comum (.grade-obras, comum.css): a 1ª foto + legenda (nome, linha curta, "jogar");
  // a imagem e o nome abrem a caixa só com as fotos daquele projeto (não com a galeria)
  const montarMundos = () => $('#listaMundos').innerHTML = MUNDOS.map((m, i) => {
    const [nome, sub] = ingles && MUNDOS_EN[m.nome] ? MUNDOS_EN[m.nome] : [m.nome, m.sub];
    const capa = porId[m.fotos[0]];
    return `
    <li>
      <button class="obra-img" data-mundo="${i}"><img src="img/criativo/${capa.img}" alt="${titulo(capa)}" loading="lazy"></button>
      <p class="legenda"><b><button class="projeto-titulo" data-mundo="${i}">${nome}</button></b><small>${sub}</small>${m.link
        ? `<small class="links-legenda"><a href="${m.link}" target="_blank" rel="noopener">${ingles ? 'play' : 'jogar'} ↗</a></small>` : ''}</p>
    </li>`;
  }).join('');

  /* ---------- galeria ---------- */
  let filtro = 'tudo';
  const montarFiltros = () => $('#filtros').innerHTML = Object.keys(CATEGORIAS).map(k =>
    `<button role="tab" data-filtro="${k}" class="${k === filtro ? 'on' : ''}">${cat(k)}</button>`).join('');

  const visiveis = () => OBRAS.filter(o => filtro === 'tudo' || o.cat.includes(filtro));

  function montarMural() {
    $('#mural').innerHTML = visiveis().map(o => `
      <li class="obra">
        <button class="obra-img" data-abrir="${o.id}"><img src="img/criativo/${o.img}" alt="${titulo(o)}" loading="lazy"></button>
        <p class="legenda"><b>${titulo(o)}</b></p>
      </li>`).join('');
    limitar();
  }

  /* galeria curta: fechada, mostra só as primeiras linhas da grade (3 linhas), contadas pelas colunas que
     cabem na tela; o botão abre o resto. Trocar de filtro fecha de novo. */
  let aberta = false;
  function limitar() {
    const itens = [...document.querySelectorAll('#mural .obra')];
    const vagas = getComputedStyle($('#mural')).gridTemplateColumns.split(' ').length * 3;
    itens.forEach((el, i) => { el.hidden = !aberta && i >= vagas; });
    const b = $('#verMais');
    b.hidden = !aberta && itens.length <= vagas;
    b.textContent = aberta ? (ingles ? 'Show less' : 'Mostrar menos')
                           : (ingles ? `See all ${itens.length} pieces` : `Ver todas as ${itens.length} artes`);
  }
  $('#verMais').addEventListener('click', () => {
    aberta = !aberta; limitar();
    if (!aberta) $('#galeria').scrollIntoView({ behavior: 'smooth' });
  });
  addEventListener('resize', limitar);

  /* troca o idioma e redesenha o que vem dos dados */
  function aplicarIdioma() {
    montarMundos(); montarFiltros(); montarMural();
    if (aberto) abrir(aberto);
  }
  Idioma.aoMudar(v => { ingles = v; aplicarIdioma(); });

  $('#filtros').addEventListener('click', e => {
    const b = e.target.closest('[data-filtro]'); if (!b) return;
    filtro = b.dataset.filtro; aberta = false;
    document.querySelectorAll('#filtros button').forEach(x => x.classList.toggle('on', x === b));
    montarMural();
  });

  /* ---------- lightbox ----------
     As setas andam só dentro da lista com que a caixa foi aberta: na galeria, as artes do filtro;
     num projeto (data-mundo), só as fotos dele, com o nome do projeto e "1 / 3" no lugar das categorias. */
  let aberto = null, listaCx = OBRAS, mundoCx = null;
  const cx = $('#caixa');
  function abrirLista(lista, id, mundo = null) { listaCx = lista; mundoCx = mundo; abrir(id); }
  function abrir(id) {
    const o = porId[id]; if (!o) return;
    aberto = id;
    $('#cxImg').src = 'img/criativo/' + o.img; $('#cxImg').alt = titulo(o);
    $('#cxTit').textContent = titulo(o);
    $('#cxTxt').textContent = texto(o);
    $('#cxData').textContent = quando(o.data); $('#cxData').dateTime = o.data || '';
    if (mundoCx) {
      const nome = ingles && MUNDOS_EN[mundoCx.nome] ? MUNDOS_EN[mundoCx.nome][0] : mundoCx.nome;
      $('#cxCat').textContent = `${nome} · ${listaCx.indexOf(o) + 1} / ${listaCx.length}`;
    } else $('#cxCat').textContent = o.cat.map(cat).join(' · ');
    cx.classList.toggle('uma-so', listaCx.length < 2);
    $('#cxTags').innerHTML = o.tags.map(t => `<li>${tag(t)}</li>`).join('');
    pintarCor($('#cxCor'), id);
    cx.hidden = false; document.body.classList.add('travado');
    cx.querySelector('.caixa-fechar').focus({ preventScroll: true });
  }
  function fechar() { cx.hidden = true; aberto = null; document.body.classList.remove('travado'); }
  function passo(d) {
    const i = listaCx.findIndex(o => o.id === aberto);
    abrir(listaCx[(i + d + listaCx.length) % listaCx.length].id);
  }
  document.addEventListener('click', e => {
    const m = e.target.closest('[data-mundo]');
    if (m) { const mundo = MUNDOS[m.dataset.mundo]; return abrirLista(mundo.fotos.map(f => porId[f]), mundo.fotos[0], mundo); }
    const a = e.target.closest('[data-abrir]'); if (a) return abrirLista(visiveis(), a.dataset.abrir);
    if (e.target.closest('[data-fechar]') || e.target === cx) fechar();
  });
  $('#cxCor').addEventListener('click', () => aberto && curtir(aberto));
  $('#cxAnt').addEventListener('click', () => passo(-1));
  $('#cxProx').addEventListener('click', () => passo(1));
  document.addEventListener('keydown', e => {
    if (cx.hidden) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowLeft') passo(-1);
    if (e.key === 'ArrowRight') passo(1);
  });

  aplicarIdioma();

  /* abrir já na seção do link (#galeria etc.) mesmo com as imagens ainda carregando */
  addEventListener('load', () => {
    const alvo = location.hash && document.querySelector(location.hash);
    if (alvo) alvo.scrollIntoView({ behavior: 'instant' });
  });
})();
