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
    trilho.style.setProperty('--duracao', `${CERTIFICADOS.length * 6}s`);
  }
  montar();
  Idioma.aoMudar(montar);
})();
