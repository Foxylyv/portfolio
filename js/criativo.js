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
    document.querySelectorAll(`[data-cor="${id}"]`).forEach(pintarCor);
    if (aberto === id) pintarCor($('#cxCor'), id);
  }
  function pintarCor(btn, id = btn.dataset.cor) {
    btn.classList.toggle('on', curtidas.has(id));
    btn.querySelector('span').textContent = curtidas.has(id) ? (ingles ? TEXTOS_EN.curti : 'curti') : '';
  }

  /* ---------- mundos ---------- */
  const montarMundos = () => $('#listaMundos').innerHTML = MUNDOS.map((m, i) => {
    const [nome, sub, txt, ferr = m.ferramentas] = ingles && MUNDOS_EN[m.nome] ? MUNDOS_EN[m.nome] : [m.nome, m.sub, m.txt];
    return `
    <article class="mundo ${i % 2 ? 'dir' : ''}">
      <div class="mundo-fotos">
        ${m.fotos.map((f, j) => `<button class="mf mf${j}" data-abrir="${f}">
          <img src="img/criativo/${porId[f].img}" alt="${titulo(porId[f])}" loading="lazy"></button>`).join('')}
      </div>
      <div class="mundo-txt">
        <h3>${nome}</h3>
        <p class="sub">${sub}</p>
        <p>${txt}</p>
        <p class="ferr">${ferr}${m.desde ? `<time datetime="${m.desde}">${ingles ? 'since' : 'desde'} ${quando(m.desde)}</time>` : ''}</p>
        ${m.link ? `<a class="botao" href="${m.link}" target="_blank" rel="noopener">${ingles ? 'play now' : 'jogar agora'} ↗</a>` : ''}
      </div>
    </article>`;
  }).join('');

  /* ---------- galeria ---------- */
  let filtro = 'tudo';
  const montarFiltros = () => $('#filtros').innerHTML = Object.keys(CATEGORIAS).map(k =>
    `<button role="tab" data-filtro="${k}" class="${k === filtro ? 'on' : ''}">${cat(k)}</button>`).join('');

  const visiveis = () => OBRAS.filter(o => filtro === 'tudo' || o.cat.includes(filtro));

  function montarMural() {
    const lista = visiveis();
    $('#mural').innerHTML = lista.map((o, i) => {
      return `<figure class="obra ${o.destaque ? 'destaque' : ''} ${o.cat[0]}" data-selo="${ingles ? '✦ featured' : '✦ destaque'}" style="--d:${(i % 12) * 40}ms">
        <button class="obra-img" data-abrir="${o.id}"><img src="img/criativo/${o.img}" alt="${titulo(o)}" loading="lazy"></button>
        <figcaption><b>${titulo(o)}</b><small>${o.cat.map(cat).join(' · ')}</small><time datetime="${o.data}">${quando(o.data)}</time></figcaption>
        <button class="coracao" data-cor="${o.id}" aria-label="${ingles ? 'Like' : 'Curtir'} ${titulo(o)}">♥ <span></span></button>
      </figure>`;
    }).join('');
    document.querySelectorAll('#mural [data-cor]').forEach(b => pintarCor(b));
    limitar();
  }

  /* galeria curta: fechada, mostra só as primeiras linhas da grade (2 no computador, 3 no celular, contadas
     pelas colunas que cabem na tela); o botão abre o resto. Trocar de filtro fecha de novo. */
  let aberta = false;
  function limitar() {
    const itens = [...document.querySelectorAll('#mural .obra')];
    const colunas = getComputedStyle($('#mural')).gridTemplateColumns.split(' ').length;
    const vagas = colunas * (colunas <= 3 ? 3 : 2);
    let usadas = 0, escondidas = 0;
    for (const el of itens) {
      usadas += el.classList.contains('destaque') && colunas > 2 ? 4 : 1;   // o destaque ocupa 2×2
      const fora = !aberta && usadas > vagas;
      el.hidden = fora; if (fora) escondidas++;
    }
    const b = $('#verMais');
    b.hidden = !aberta && escondidas === 0;
    b.textContent = aberta ? (ingles ? 'Show less' : 'Mostrar menos')
                           : (ingles ? `See all ${itens.length} pieces` : `Ver todas as ${itens.length} artes`);
  }
  $('#verMais').addEventListener('click', () => {
    aberta = !aberta; limitar(); mostrarTudo();
    if (!aberta) $('#galeria').scrollIntoView({ behavior: 'smooth' });
  });
  addEventListener('resize', limitar);

  /* troca o idioma e redesenha o que vem dos dados */
  let jaMontou = false;
  // depois da 1ª montagem, o que é redesenhado já aparece (sem esperar a animação de rolar)
  const mostrarTudo = () => document.querySelectorAll('.mundo, .obra').forEach(el => el.classList.add('visto'));
  function aplicarIdioma() {
    montarMundos(); montarFiltros(); montarMural();
    if (jaMontou) mostrarTudo();
    jaMontou = true;
    if (aberto) abrir(aberto);
  }
  Idioma.aoMudar(v => { ingles = v; aplicarIdioma(); });

  $('#filtros').addEventListener('click', e => {
    const b = e.target.closest('[data-filtro]'); if (!b) return;
    filtro = b.dataset.filtro; aberta = false;
    document.querySelectorAll('#filtros button').forEach(x => x.classList.toggle('on', x === b));
    montarMural(); mostrarTudo();
  });

  /* ---------- lightbox ---------- */
  let aberto = null, listaCx = OBRAS;
  const cx = $('#caixa');
  function abrir(id) {
    const o = porId[id]; if (!o) return;
    listaCx = visiveis().some(v => v.id === id) ? visiveis() : OBRAS;
    aberto = id;
    $('#cxImg').src = 'img/criativo/' + o.img; $('#cxImg').alt = titulo(o);
    $('#cxTit').textContent = titulo(o);
    $('#cxTxt').textContent = texto(o);
    $('#cxData').textContent = quando(o.data); $('#cxData').dateTime = o.data || '';
    $('#cxCat').textContent = o.cat.map(cat).join(' · ');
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
    const a = e.target.closest('[data-abrir]'); if (a) return abrir(a.dataset.abrir);
    const c = e.target.closest('[data-cor]'); if (c) return curtir(c.dataset.cor);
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

  /* ---------- aparecer ao rolar ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); }
  }), { threshold: .12 });
  const vigiar = () => document.querySelectorAll('.mundo, .obra, .sobre-cartao').forEach(el => io.observe(el));
  vigiar();
  new MutationObserver(vigiar).observe($('#mural'), { childList: true });
  new MutationObserver(vigiar).observe($('#listaMundos'), { childList: true });
  /* abrir já na seção do link (#galeria etc.) mesmo com as imagens ainda carregando */
  addEventListener('load', () => {
    const alvo = location.hash && document.querySelector(location.hash);
    if (alvo) alvo.scrollIntoView({ behavior: 'instant' });
  });
})();
