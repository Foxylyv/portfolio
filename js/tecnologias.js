/* tecnologias.js · monta a página Tecnologias a partir de js/tecnologias-dados.js (PT/EN pelo Idioma do comum.js). */
(() => {
  const t = par => Idioma.t(par[0], par[1]);
  const etiqueta = nome => { const [pt, en] = nome.split('|'); return `<span>${Idioma.t(pt, en)}</span>`; };

  function montar() {
    document.getElementById('tec-indice').innerHTML = PROJETOS.map(p => `<a href="#${p.id}">${t(p.nome)}</a>`).join('');

    document.getElementById('tec-resumo').innerHTML = GRUPOS.map(g => `
      <div class="tec-grupo superficie">
        <h3>${t(g.nome)}</h3>
        <div class="etiquetas">${g.itens.map(etiqueta).join('')}</div>
      </div>`).join('');

    document.getElementById('tec-projetos').innerHTML = PROJETOS.map(p => `
      <article id="${p.id}" class="tec-projeto superficie">
        <header>
          <h3>${t(p.nome)}</h3>
          <small>${t(p.tipo)}</small>
          <p>${t(p.resumo)}</p>
        </header>
        <dl>${p.linhas.map(([pt, en, vpt, ven]) => `<div><dt>${Idioma.t(pt, en)}</dt><dd>${Idioma.t(vpt, ven)}</dd></div>`).join('')}</dl>
      </article>`).join('');
  }
  montar();
  Idioma.aoMudar(montar);
})();
