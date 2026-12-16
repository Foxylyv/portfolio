/* comum.js · o que as páginas dividem: idioma (PT/EN), o menu do topo, os ícones de contato e o zoom de imagem.

   IDIOMA: um só para o site todo, guardado no navegador ('livia-idioma').
   - Texto fixo no HTML: marque com data-tr="chave" e ponha o inglês em Idioma.textos({ chave: '...' })
     (dicionário de cada página: js/<pagina>-ingles.js). Sem tradução, fica o português.
   - Atributo: data-tr-attr="aria-label=chave;alt=outra", ou, sem marcar nada,
     Idioma.atributos({ 'texto em português': 'English' }) (vale para alt, aria-label, title e placeholder).
   - Texto montado por JS: use Idioma.t('português', 'english') e redesenhe em Idioma.aoMudar(fn).

   MENU (16/12, visual minimalista): só as 3 páginas + o botão EN/PT, montados em toda <nav class="barra-paginas">.
   Sem submenus de seções e sem ☰: cabem numa linha (no celular, embaixo da assinatura). Página nova = uma linha no MENU. */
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
  { pagina: 'portfolio', arquivo: 'portfolio.html', nome: ['Portfólio', 'Portfolio'] },
  { pagina: 'criativo', arquivo: 'criativo.html', nome: ['Criativo', 'Creative'] },
  { pagina: 'estudos', arquivo: 'estudos.html', nome: ['Estudos', 'Studies'] },
];

(() => {
  const menus = document.querySelectorAll('.barra-paginas');
  if (!menus.length) return;
  const atual = document.body.dataset.pagina;
  function montar() {
    menus.forEach(nav => {
      nav.setAttribute('aria-label', Idioma.t('Menu do site', 'Site menu'));
      nav.innerHTML = MENU.map(p => `<a href="${p.arquivo}"${p.pagina === atual ? ' aria-current="page"' : ''}>${Idioma.t(...p.nome)}</a>`).join('')
        + `<button type="button" data-idioma aria-label="${Idioma.t('Switch to English', 'Mudar para português')}">${Idioma.t('EN', 'PT')}</button>`;
    });
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-idioma]')) Idioma.trocar(); });
  montar();
  Idioma.aoMudar(montar);
})();

Idioma.atributos({ 'Páginas': 'Pages', 'Menu do site': 'Site menu', 'Todos os links do site': 'All links on the site',
  'Contato': 'Contact', 'Fechar': 'Close', 'Anterior': 'Previous', 'Próxima': 'Next', 'Lívia Souza': 'Lívia Souza' });
// os dicionários das páginas carregam depois deste arquivo: o primeiro desenho espera por eles
document.addEventListener('DOMContentLoaded', () => { if (Idioma.ingles) Idioma.atualizar(); });

/* ===== ícones de contato (rodapé e entrada do Portfólio): montados em toda <nav class="redes"> ===== */
const CONTATOS = [
  ['LinkedIn', 'https://www.linkedin.com/in/livia-souza-dev01001/', '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/>'],
  ['GitHub', 'https://github.com/Foxylyv', '<path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>'],
];
document.querySelectorAll('.redes').forEach(nav => {
  nav.setAttribute('aria-label', 'Contato');
  nav.innerHTML = CONTATOS.map(([nome, url, svg]) =>
    `<a href="${url}" aria-label="${nome}" title="${nome}"${url.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg></a>`).join('');
});

/* ===== Zoom de imagem (qualquer página) =====
   Toda <img data-zoom> abre em tela cheia ao clicar (serve também para imagens criadas depois, como as
   capas dos estudos). Fecha com clique fora, Esc ou no ×. Para usar outra imagem maior: data-zoom="caminho".
   Opcionais na <img>:
   - data-zoom-grupo="nome": setas ‹ › (e ← → no teclado) passam pelas outras imagens do mesmo grupo, na ordem da página
     (cópias só visuais, dentro de [aria-hidden="true"], não contam); */
(() => {
  let tela = null, voltar = null, grupo = [], atual = 0;
  const membros = nome => [...document.querySelectorAll('img[data-zoom-grupo]')]
    .filter(i => i.dataset.zoomGrupo === nome && !i.closest('[aria-hidden="true"]'));
  function mostrar(img) {
    const grande = tela.querySelector('.zoom-img');
    grande.src = img.dataset.zoom || img.currentSrc || img.src; grande.alt = img.alt;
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
    tela.innerHTML = `<figure class="zoom-figura"><img class="zoom-img" alt="">
      <figcaption class="zoom-legenda"></figcaption></figure>${setas}
      <button class="zoom-fechar" type="button" aria-label="${Idioma.t('Fechar', 'Close')}">×</button>`;
    tela.addEventListener('click', e => {
      const seta = e.target.closest('.zoom-seta');
      if (seta) passar(+seta.dataset.passo);
      else if (!e.target.closest('.zoom-img') || grupo.length < 2) fechar();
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
    const img = e.target.closest('img[data-zoom]');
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
