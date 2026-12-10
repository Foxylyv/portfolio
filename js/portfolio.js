/* portfolio.js · aparecer ao rolar + faixa de certificados. */
(() => {
  const io = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && x.target.classList.add('in')), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* Certificados (lista em js/portfolio-certificados.js): cada um num porta-retrato de madeira.
   A faixa leva a lista duas vezes e anda metade do próprio comprimento, então a volta não tem emenda;
   a segunda cópia é só visual (aria-hidden, fora do Tab). Para ao passar o mouse ou focar.
   Clicar (ou Enter) abre o certificado grande no zoom comum (js/comum.js), também emoldurado,
   com setas para passar pelos outros (data-zoom-grupo). */
(() => {
  const trilho = document.querySelector('.cert-trilho');
  if (!trilho || typeof CERTIFICADOS === 'undefined') return;
  const ano = c => c.data.slice(0, 4);
  const item = (c, copia) => {
    const titulo = Idioma.t(c.titulo[0], c.titulo[1]);
    const alt = `${Idioma.t('Certificado', 'Certificate')}: ${titulo} (${c.emissor}, ${ano(c)})`;
    return `<figure class="cert"${copia ? ' aria-hidden="true"' : ' tabindex="0" data-zoom-alvo'}>
      <div class="moldura"><div class="passe"><img src="img/certificados/${c.id}.jpg" data-zoom="img/certificados/${c.id}-g.jpg" data-zoom-grupo="certificados" data-zoom-moldura
        alt="${alt}" loading="lazy" decoding="async"></div></div>
      <figcaption><b>${titulo}</b><span>${c.emissor} · ${ano(c)}</span></figcaption></figure>`;
  };
  function montar() {
    trilho.innerHTML = CERTIFICADOS.map(c => item(c, false)).join('') + CERTIFICADOS.map(c => item(c, true)).join('');
    const duracao = CERTIFICADOS.length * 6;
    trilho.style.setProperty('--duracao', `${duracao}s`);
    centralizarDestaque(duracao);
  }
  /* Sem mudar a ordem (o zoom passa pelos quadros na ordem da página): a animação começa adiantada,
     com o certificado em destaque (campo destaque; sem nenhum, o mais novo) no centro da faixa.
     Usa o quadro dele na 2ª cópia, que tem a 1ª cópia à esquerda: a faixa já começa cheia. */
  function centralizarDestaque(duracao) {
    const i = Math.max(0, CERTIFICADOS.findIndex(c => c.destaque));
    const alvo = trilho.children[CERTIFICADOS.length + i];
    const volta = trilho.scrollWidth / 2;                          // o quanto a animação anda (-50%)
    const centro = alvo.offsetLeft + alvo.offsetWidth / 2 - trilho.parentElement.clientWidth / 2;
    const fase = Math.min(Math.max(centro / volta, 0), 1);
    trilho.style.animationDelay = `${-fase * duracao}s`;
  }
  montar();
  Idioma.aoMudar(montar);
})();

/* Menu do botão "Ver certificados": os certificados agrupados por área (AREAS_CERTIFICADOS, em
   js/portfolio-certificados.js), cada um com quem emitiu e o ano. Clicar num item abre aquele certificado
   no zoom (data-zoom-abrir + data-zoom-imagem, js/comum.js), com setas para os outros; "Ver todos" abre
   pelo primeiro. Fecha com Esc, clique fora ou ao escolher. */
(() => {
  const caixa = document.querySelector('.cert-menu-caixa');
  if (!caixa || typeof CERTIFICADOS === 'undefined') return;
  const botao = caixa.querySelector('.cert-botao'), menu = caixa.querySelector('.cert-menu');
  const abrirMenu = sim => { menu.hidden = !sim; botao.setAttribute('aria-expanded', sim); };
  function montar() {
    const grupos = AREAS_CERTIFICADOS.map(([area, pt, en]) => {
      const itens = CERTIFICADOS.filter(c => c.area === area);
      if (!itens.length) return '';
      return `<div class="cert-menu-grupo"><p>${Idioma.t(pt, en)} <span>${itens.length}</span></p>
        ${itens.map(c => `<button type="button" data-zoom-abrir="certificados" data-zoom-imagem="img/certificados/${c.id}-g.jpg">
          <b>${Idioma.t(c.titulo[0], c.titulo[1])}</b><span>${c.emissor} · ${c.data.slice(0, 4)}</span></button>`).join('')}</div>`;
    }).join('');
    menu.innerHTML = `<div class="cert-menu-grade">${grupos}</div>
      <button type="button" class="cert-menu-todos" data-zoom-abrir="certificados">${Idioma.t(
        `Ver todos os ${CERTIFICADOS.length}, um por um →`, `View all ${CERTIFICADOS.length}, one by one →`)}</button>`;
  }
  montar();
  Idioma.aoMudar(montar);
  botao.addEventListener('click', () => abrirMenu(menu.hidden));
  // escolheu um item: o zoom abre (comum.js) e o menu fecha
  menu.addEventListener('click', e => { if (e.target.closest('[data-zoom-abrir]')) abrirMenu(false); });
  document.addEventListener('click', e => { if (!caixa.contains(e.target)) abrirMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { abrirMenu(false); botao.focus(); } });
})();
