/* comum.js · o que as 3 páginas dividem: idioma (PT/EN) e a barra do topo.

   IDIOMA: um só para o site todo, guardado no navegador ('livia-idioma').
   - Texto fixo no HTML: marque com data-tr="chave" e ponha o inglês em Idioma.textos({ chave: '...' })
     (dicionário de cada página: js/<pagina>-ingles.js). Sem tradução, fica o português.
   - Atributo: data-tr-attr="aria-label=chave;alt=outra", ou, sem marcar nada,
     Idioma.atributos({ 'texto em português': 'English' }) (vale para alt, aria-label, title e placeholder).
   - Texto montado por JS: use Idioma.t('português', 'english') e redesenhe em Idioma.aoMudar(fn).

   MENU: sai de UMA lista (MENU): cada página com as suas seções.
   - Computador: as 3 abas; passar o mouse (ou o Tab) numa aba abre as seções dela.
   - Celular: as 3 abas continuam na barra e o ☰ abre um painel com TODOS os links do site.
   Para criar/renomear uma seção, mexa só aqui (e no id da seção na página). */
const Idioma = (() => {
  const EN = {}, ATTR = {}, ouvintes = [];
  const ATRIBUTOS = ['alt', 'aria-label', 'title', 'placeholder'];
  let ingles = localStorage.getItem('livia-idioma') === 'en';
  // o português original de cada elemento fica guardado nele mesmo na primeira troca
  function aplicar(raiz = document) {
    document.documentElement.lang = ingles ? 'en' : 'pt-BR';
    raiz.querySelectorAll('[data-tr]').forEach(el => {
      if (el.__pt === undefined) el.__pt = el.innerHTML;
      el.innerHTML = ingles ? (EN[el.dataset.tr] ?? el.__pt) : el.__pt;
    });
    raiz.querySelectorAll('[data-tr-attr]').forEach(el => el.dataset.trAttr.split(';').forEach(par => {
      const [attr, k] = par.split('=');
      el.__ptAttr = el.__ptAttr || {};
      if (!(attr in el.__ptAttr)) el.__ptAttr[attr] = el.getAttribute(attr) || '';
      el.setAttribute(attr, ingles ? (EN[k] ?? el.__ptAttr[attr]) : el.__ptAttr[attr]);
    }));
    // atributos sem chave própria: traduzidos pelo próprio texto em português (Idioma.atributos)
    raiz.querySelectorAll(ATRIBUTOS.map(a => `[${a}]:not([data-tr-attr])`).join(',')).forEach(el => ATRIBUTOS.forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      el.__ptAttr = el.__ptAttr || {};
      const atual = el.getAttribute(attr);
      // texto novo posto por JS (não é a tradução que pusemos) vira o novo original
      if (!(attr in el.__ptAttr) || (atual !== el.__ptAttr[attr] && atual !== ATTR[el.__ptAttr[attr]])) el.__ptAttr[attr] = atual;
      const pt = el.__ptAttr[attr];
      if (ATTR[pt] != null) el.setAttribute(attr, ingles ? ATTR[pt] : pt);
    }));
  }
  return {
    get ingles() { return ingles; },
    t: (pt, en) => (ingles && en != null ? en : pt),
    textos: obj => Object.assign(EN, obj),
    // { 'texto em português': 'English' } para alt, aria-label, title e placeholder
    atributos: obj => Object.assign(ATTR, obj),
    aoMudar: fn => ouvintes.push(fn),
    aplicar,
    trocar() {
      ingles = !ingles;
      localStorage.setItem('livia-idioma', ingles ? 'en' : 'pt');
      this.atualizar();
    },
    atualizar() { aplicar(); ouvintes.forEach(fn => fn(ingles)); },
  };
})();

const MENU = [
  // [id da seção, português, inglês]
  { pagina: 'portfolio', arquivo: 'index.html', nome: ['Portfólio', 'Portfolio'], secoes: [
    ['sobre', 'Sobre', 'About'], ['projetos', 'Projetos', 'Projects'],
    ['habilidades', 'Habilidades', 'Skills'], ['certificados', 'Certificados', 'Certificates'], ['contato', 'Contato', 'Contact'] ] },
  { pagina: 'criativo', arquivo: 'criativo.html', nome: ['Criativo', 'Creative'], secoes: [
    ['mundos', 'Mundos', 'Worlds'], ['galeria', 'Galeria', 'Gallery'], ['sobre', 'Sobre', 'About'], ['contato', 'Contato', 'Contact'] ] },
  { pagina: 'estudos', arquivo: 'estudos.html', nome: ['Estudos', 'Studies'], secoes: [
    ['sugestao', 'Sugestão de leitura', 'Suggested reading'], ['grafo', 'Mapa dos estudos', 'Map of the studies'], ['estudos', 'Todos os estudos', 'All studies'] ] },
];

(() => {
  const barra = document.querySelector('.barra');
  if (!barra) return;
  const atual = document.body.dataset.pagina;

  // link de uma seção; na página Estudos (rotas por #/) o estudos.js cuida do data-ancora
  const nome = ([pt, en]) => Idioma.t(pt, en);
  const link = (p, [id, pt, en]) => {
    // numa subpágina (ex.: tecnologias.html, data-subpagina) a aba do pai fica acesa, mas as seções levam ao arquivo do pai
    const aqui = p.pagina === atual && !document.body.dataset.subpagina;
    const extra = p.pagina === 'estudos' && aqui ? ` data-ancora="${id}"` : '';
    return `<a href="${aqui ? '' : p.arquivo}#${id}" data-secao="${aqui ? id : ''}"${extra}>${Idioma.t(pt, en)}</a>`;
  };
  const atualAttr = p => p.pagina === atual ? ' aria-current="page"' : '';

  // abas do topo, cada uma com a sua lista de seções
  const abas = barra.querySelector('.barra-paginas');
  const painel = document.createElement('nav');
  painel.className = 'barra-painel';
  painel.id = 'painel-site';
  barra.appendChild(painel);
  const botao = barra.querySelector('.barra-menu');

  // botão EN/PT (igual nas 3 páginas)
  const idioma = document.createElement('button');
  idioma.className = 'barra-extra'; idioma.id = 'idioma';
  barra.querySelector('.barra-direita').prepend(idioma);
  idioma.addEventListener('click', () => Idioma.trocar());

  function montar() {
    abas.setAttribute('aria-label', Idioma.t('Menu do site', 'Site menu'));
    abas.innerHTML = MENU.map(p => `
      <div class="aba" data-p="${p.pagina}">
        <a class="aba-pagina" href="${p.arquivo}"${atualAttr(p)}>${nome(p.nome)}<span class="aba-seta" aria-hidden="true"></span></a>
        <div class="aba-secoes">${p.secoes.map(s => link(p, s)).join('')}</div>
      </div>`).join('');

    // painel do celular: as 3 páginas com todos os links
    painel.setAttribute('aria-label', Idioma.t('Todos os links do site', 'All links on the site'));
    painel.innerHTML = MENU.map(p => `
      <div class="painel-grupo" data-p="${p.pagina}">
        <a class="painel-pagina" href="${p.arquivo}"${atualAttr(p)} data-aqui="${Idioma.t('você está aqui', 'you are here')}">${nome(p.nome)}</a>
        <div class="painel-secoes">${p.secoes.map(s => link(p, s)).join('')}</div>
      </div>`).join('');
    idioma.textContent = Idioma.t('EN', 'PT');
    idioma.setAttribute('aria-label', Idioma.t('Switch to English', 'Mudar para português'));
    botao && botao.setAttribute('aria-label', Idioma.t('Todos os links do site', 'All links on the site'));
    barra.querySelectorAll('.barra-painel a, .aba-secoes a').forEach(a => a.addEventListener('click', () => {
      fechar(); document.activeElement && document.activeElement.blur();
    }));
    links = [...barra.querySelectorAll('a[data-secao]:not([data-secao=""])')];
  }

  const fechar = () => { barra.classList.remove('aberta'); botao && botao.setAttribute('aria-expanded', 'false'); };
  botao && botao.addEventListener('click', () => botao.setAttribute('aria-expanded', barra.classList.toggle('aberta')));
  let links = [];
  montar();
  Idioma.aoMudar(montar);
  document.addEventListener('click', e => { if (!barra.contains(e.target)) fechar(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { fechar(); document.activeElement && barra.contains(document.activeElement) && document.activeElement.blur(); } });

  // acende a seção que está no meio da tela (aba e painel)
  const observadas = new Set();
  let acesa = null;
  Idioma.aoMudar(() => links.forEach(a => a.classList.toggle('on', a.dataset.secao === acesa)));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { acesa = e.target.id; links.forEach(a => a.classList.toggle('on', a.dataset.secao === acesa)); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  // a página Estudos desenha as seções depois (rotas), então tenta de novo quando a página muda
  const observar = () => links.forEach(a => {  // (links é refeito pelo montar)
    const s = document.getElementById(a.dataset.secao);
    if (s && !observadas.has(s)) { observadas.add(s); io.observe(s); }
  });
  observar();
  addEventListener('hashchange', () => setTimeout(observar, 0));
  addEventListener('load', observar);
})();

// rodapé comum (as 3 páginas)
Idioma.textos({ 'pg-portfolio': 'Portfolio', 'pg-criativo': 'Creative', 'pg-estudos': 'Studies' });
Idioma.atributos({ 'Páginas': 'Pages', 'Menu do site': 'Site menu', 'Todos os links do site': 'All links on the site',
  'Fechar': 'Close', 'Anterior': 'Previous', 'Próxima': 'Next', 'Lívia Souza': 'Lívia Souza' });
// os dicionários das páginas carregam depois deste arquivo: o primeiro desenho espera por eles
document.addEventListener('DOMContentLoaded', () => { if (Idioma.ingles) Idioma.atualizar(); });

/* ===== cartão de visita (Portfólio e Estudos): montado em <section class="cartao-visita"> ===== */
(() => {
  const lugar = document.querySelector('.cartao-visita');
  if (!lugar) return;
  const t = Idioma.t;
  const montar = () => {
    const areas = [['Desenvolvimento de jogos', 'Game development'], ['Engenharia de software', 'Software engineering'],
      ['Ciência de dados', 'Data science'], ['Inteligência artificial', 'Artificial intelligence'], ['Tecnologia', 'Technology'], ['Inovação', 'Innovation']];
    lugar.innerHTML = `
    <div class="cv-face"><div class="cv-conteudo">
      <img src="img/livia.jpg" alt="Lívia Souza" class="cv-foto">
      <div class="cv-info">
        <p class="mono cv-rotulo">${t('Cartão de visita', 'Business card')}</p>
        <h2 class="cv-nome">LÍVIA SOUZA</h2>
        <p class="cv-cargo">${t('Artista e game developer', 'Artist and game developer')}</p>
        <ul class="cv-contatos">
          <li><span class="mono">${t('Portfólio', 'Portfolio')}</span><a href="index.html">${t('portfólio', 'portfolio')}</a> · <a href="criativo.html">${t('criativo', 'creative')}</a> · <a href="estudos.html">${t('estudos', 'studies')}</a></li>
          <li><span class="mono">GitHub</span><a href="https://github.com/Foxylyv" target="_blank" rel="noopener">github.com/Foxylyv</a></li>
        </ul>
        <p class="cv-ferramentas mono">Unity · Blender · Krita · Python · C#</p>
      </div>
      <div class="cv-areas-bloco">
        <p class="mono cv-rotulo">${t('Áreas', 'Areas')}</p>
        <ul class="cv-areas">${areas.map(([pt, en]) => `<li>${t(pt, en)}</li>`).join('')}</ul>
      </div>
    </div></div>`;
  };
  montar();
  Idioma.aoMudar(montar);
})();
Idioma.atributos({ 'Cartão de visita': 'Business card' });

/* ===== WhatsApp: botão flutuante nas 3 páginas, com mensagem pronta =====
   O número fica SÓ aqui (só números: 55 + DDD + número). Vazio = o botão não aparece.
   Também vira link do WhatsApp qualquer <a data-zap> do HTML (ex.: na seção de contato). */
const CONTATO = { whatsapp: '5522997556130' };

(() => {
  if (!CONTATO.whatsapp) { document.querySelectorAll('[data-zap]').forEach(a => a.remove()); return; }
  // assunto escolhido → mensagem que já chega escrita no WhatsApp (a pessoa ainda pode editar)
  const ASSUNTOS = [
    ['trabalhar', ['Quero trabalhar com você', 'I’d like to work with you'],
      ['Olá, Lívia! Vi seu trabalho no seu site e gostaria de trabalhar com você.',
       'Hi, Lívia! I saw your work on your website and I’d like to work with you.']],
    ['info', ['Quero informações sobre um projeto', 'I’d like info about a project'],
      ['Olá, Lívia! Vi seu trabalho no seu site e gostaria de informações sobre ',
       'Hi, Lívia! I saw your work on your website and I’d like some information about ']],
    ['oi', ['Só quero conversar', 'Just want to chat'],
      ['Olá, Lívia! Vim pelo seu site.', 'Hi, Lívia! I came from your website.']],
  ];
  const link = texto => `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`;
  const ICONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

  const caixa = document.createElement('div');
  caixa.className = 'zap';
  document.body.appendChild(caixa);
  function montar() {
    const t = (par) => Idioma.t(par[0], par[1]);
    caixa.innerHTML = `
      <div class="zap-menu" id="zap-menu" hidden>
        <p>${Idioma.t('Falar comigo no WhatsApp', 'Talk to me on WhatsApp')}</p>
        ${ASSUNTOS.map(([id, rot, msg]) => `<a href="${link(t(msg))}" target="_blank" rel="noopener">${t(rot)}</a>`).join('')}
      </div>
      <button class="zap-botao" aria-expanded="false" aria-controls="zap-menu">${ICONE}<span>WhatsApp</span></button>`;
    const botao = caixa.querySelector('.zap-botao'), menu = caixa.querySelector('.zap-menu');
    botao.addEventListener('click', () => { menu.hidden = !menu.hidden; botao.setAttribute('aria-expanded', !menu.hidden); });
    // links fixos do HTML (contato): mensagem de "trabalhar comigo"
    document.querySelectorAll('a[data-zap]').forEach(a => { a.href = link(t(ASSUNTOS[0][2])); a.target = '_blank'; a.rel = 'noopener'; });
  }
  montar();
  Idioma.aoMudar(montar);
  document.addEventListener('click', e => { if (!caixa.contains(e.target)) { const m = caixa.querySelector('.zap-menu'); m.hidden = true; caixa.querySelector('.zap-botao').setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', e => { if (e.key === 'Escape') caixa.querySelector('.zap-menu').hidden = true; });
})();

/* ===== Zoom de imagem (qualquer página) =====
   Toda <img data-zoom> abre em tela cheia ao clicar (serve também para imagens criadas depois, como as
   capas dos estudos). Fecha com clique fora, Esc ou no ×. Para usar outra imagem maior: data-zoom="caminho".
   Opcionais na <img>:
   - data-zoom-grupo="nome": setas ‹ › (e ← → no teclado) passam pelas outras imagens do mesmo grupo, na ordem da página
     (cópias só visuais, dentro de [aria-hidden="true"], não contam);
   - data-zoom-moldura: a imagem grande aparece no porta-retrato de madeira (.moldura de comum.css).
   Um botão com data-zoom-abrir="nome" abre o grupo pela primeira imagem; com data-zoom-imagem="caminho" (o data-zoom
   da imagem), abre o grupo nela (ex.: itens do menu "Ver certificados"). */
(() => {
  let tela = null, voltar = null, grupo = [], atual = 0;
  const membros = nome => [...document.querySelectorAll('img[data-zoom-grupo]')]
    .filter(i => i.dataset.zoomGrupo === nome && !i.closest('[aria-hidden="true"]'));
  function mostrar(img) {
    const grande = tela.querySelector('.zoom-img');
    grande.src = img.dataset.zoom || img.currentSrc || img.src; grande.alt = img.alt;
    tela.querySelector('.zoom-quadro').classList.toggle('moldura', img.hasAttribute('data-zoom-moldura'));
    tela.querySelector('.zoom-passe').classList.toggle('passe', img.hasAttribute('data-zoom-moldura'));
    const legenda = tela.querySelector('.zoom-legenda');
    legenda.textContent = grupo.length > 1 ? `${atual + 1} / ${grupo.length} · ${img.alt}` : '';
  }
  function passar(d) {
    if (grupo.length < 2) return;
    atual = (atual + d + grupo.length) % grupo.length;
    mostrar(grupo[atual]);
  }
  function abrir(img) {
    voltar = document.activeElement;
    grupo = img.dataset.zoomGrupo ? membros(img.dataset.zoomGrupo) : [];
    // clicou numa cópia visual: vale o original com a mesma imagem
    atual = Math.max(0, grupo.findIndex(i => i === img || i.getAttribute('src') === img.getAttribute('src')));
    tela = document.createElement('div');
    tela.className = 'zoom-tela'; tela.setAttribute('role', 'dialog'); tela.setAttribute('aria-modal', 'true');
    const setas = grupo.length > 1
      ? `<button class="zoom-seta anterior" type="button" data-passo="-1" aria-label="${Idioma.t('Anterior', 'Previous')}">‹</button>
         <button class="zoom-seta proxima" type="button" data-passo="1" aria-label="${Idioma.t('Próxima', 'Next')}">›</button>` : '';
    tela.innerHTML = `<figure class="zoom-figura"><div class="zoom-quadro"><div class="zoom-passe"><img class="zoom-img" alt=""></div></div>
      <figcaption class="zoom-legenda"></figcaption></figure>${setas}
      <button class="zoom-fechar" type="button" aria-label="${Idioma.t('Fechar', 'Close')}">×</button>`;
    tela.addEventListener('click', e => {
      const seta = e.target.closest('.zoom-seta');
      if (seta) passar(+seta.dataset.passo);
      else if (!e.target.closest('.zoom-quadro') || grupo.length < 2) fechar();
    });
    document.body.append(tela); document.body.classList.add('zoom-aberto');
    mostrar(grupo[atual] || img);
    tela.querySelector('.zoom-fechar').focus();
  }
  function fechar() {
    if (!tela) return;
    tela.remove(); tela = null; grupo = []; document.body.classList.remove('zoom-aberto');
    voltar && voltar.focus && voltar.focus();
  }
  document.addEventListener('click', e => {
    if (tela) return;
    const botao = e.target.closest('[data-zoom-abrir]');
    const lista = botao ? membros(botao.dataset.zoomAbrir) : [];
    const img = botao ? (lista.find(i => i.dataset.zoom === botao.dataset.zoomImagem) || lista[0])
      : e.target.closest('img[data-zoom]');
    if (img) { e.preventDefault(); abrir(img); }
  });
  document.addEventListener('keydown', e => {
    if (tela) {
      if (e.key === 'Escape') fechar();
      else if (e.key === 'ArrowLeft') passar(-1);
      else if (e.key === 'ArrowRight') passar(1);
      return;
    }
    const img = e.target.querySelector && e.target.matches('[data-zoom-alvo]') && e.target.querySelector('img[data-zoom]');
    if (img && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrir(img); }
  });
})();

/* ===== Grafo no rodapé das 3 páginas =====
   Uma faixa no rodapé com nós e ligações nítidas, estilo grafo de tecnologia: nós com anel, alguns nós
   maiores (centrais) em dourado, linhas entre nós próximos. Anda devagar e só anima quando o rodapé
   aparece na tela e a aba está visível; com "reduzir movimento" fica parado. */
(() => {
  const rodape = document.querySelector('.rodape-comum');
  if (!rodape) return;
  const cv = document.createElement('canvas');
  cv.className = 'grafo-rodape'; cv.setAttribute('aria-hidden', 'true');
  rodape.prepend(cv);
  const g = cv.getContext('2d');
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(document.documentElement);
  const rgb = v => { const c = css.getPropertyValue(v).trim(); return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).join(','); };
  const A = rgb('--acento'), O = rgb('--ouro');
  const ALCANCE = 140, DENSIDADE = 1 / 5200;
  let w = 0, h = 0, nos = [], quadro = 0, visivel = false;

  function medir() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = rodape.clientWidth; h = rodape.clientHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(16, Math.min(90, Math.round(w * h * DENSIDADE)));
    nos = Array.from({ length: n }, (_, i) => {
      const central = i % 9 === 0;
      return { x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
        r: central ? 3.2 : 1.6 + Math.random() * .8, central };
    });
    desenhar();
  }
  function desenhar() {
    g.clearRect(0, 0, w, h);
    g.lineWidth = 1;
    for (let i = 0; i < nos.length; i++) for (let j = i + 1; j < nos.length; j++) {
      const p = nos[i], q = nos[j], d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < ALCANCE) { g.strokeStyle = `rgba(${A},${(1 - d / ALCANCE) * .42})`;
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); }
    }
    for (const p of nos) {
      const c = p.central ? O : A;
      g.fillStyle = `rgba(${c},.95)`; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.283); g.fill();
      g.strokeStyle = `rgba(${c},.35)`; g.beginPath(); g.arc(p.x, p.y, p.r + 3, 0, 6.283); g.stroke();
    }
  }
  function passo() {
    quadro = 0;
    if (document.hidden || !visivel) return;
    for (const p of nos) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    desenhar();
    quadro = requestAnimationFrame(passo);
  }
  const iniciar = () => { if (!parado && !quadro && visivel && !document.hidden) quadro = requestAnimationFrame(passo); };
  new IntersectionObserver(e => { visivel = e[0].isIntersecting; iniciar(); }).observe(rodape);
  new ResizeObserver(medir).observe(rodape);
  document.addEventListener('visibilitychange', iniciar);
})();
