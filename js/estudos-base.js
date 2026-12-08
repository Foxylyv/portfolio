/* Estudos · base comum: o que o mapa (estudos-mapa.js), a página de cada estudo (estudos-pagina.js)
   e o início com as rotas (estudos.js) usam. Fica em window.Estudos.
   Idioma: textos via T("pt", "en"); dados dos estudos em inglês no estudos-ingles.js. */
window.Estudos = (() => {
  "use strict";

  const T = Idioma.t;
  // o mesmo ?v= da página (posto nos <script> a cada publicação) vale para o que é carregado depois
  const VERSAO = (document.currentScript && document.currentScript.src.match(/[?&]v=(\d+)/) || [])[1];
  const comVersao = url => VERSAO ? `${url}?v=${VERSAO}` : url;

  // cada estudo com os textos no idioma atual (refeito ao trocar o idioma)
  let porId = {};
  const localizar = () => {
    porId = Object.fromEntries(ESTUDOS.map((e, i) =>
      [e.id, { ...e, ordem: i + 1, ...(Idioma.ingles && ESTUDOS_EN[e.id] || {}) }]));
  };
  localizar();

  const MESES = { pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
                  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
  const mes = m => MESES[Idioma.ingles ? "en" : "pt"][m - 1];

  // estudos com tradução completa (js/artigos/ingles.js, gerado pela ferramenta): em inglês usam capa, PDF e texto em inglês
  const traduzido = id => Idioma.ingles && (window.ESTUDOS_TRADUZIDOS || []).includes(id);
  const sufixoEn = () => Idioma.ingles ? "-en" : "";

  // série de imagens (campo "imagens" em estudos-dados.js): post1.jpg, post2.jpg... no lugar de PDF e artigo
  const imagemDaSerie = (e, n) => `${e.imagens}${n}${sufixoEn()}.jpg`;
  const ehSerie = e => Boolean(e.imagens);

  const emPdf = ESTUDOS.filter(e => !ehSerie(e));
  const series = ESTUDOS.filter(ehSerie);

  return {
    T, comVersao, localizar,
    get porId() { return porId; },
    app: document.getElementById("app"),
    dica: document.getElementById("dica"),
    trilha: TRILHA.flatMap(p => p.ids),
    cronologia: ESTUDOS.map(e => e.id),
    parteDe: Object.fromEntries(TRILHA.flatMap((p, i) => p.ids.map(id => [id, i]))),
    eixoNome: k => T(EIXOS[k].nome, EIXOS_EN[k]),
    parteNome: i => T(TRILHA[i].parte, TRILHA_EN[i]),
    conexRot: (a, b, rot) => T(rot, CONEXOES_EN[`${a}>${b}`]),
    data: iso => { const [a, m, d] = iso.split("-"); return Idioma.ingles ? `${mes(m)} ${+d}, ${a}` : `${+d} ${mes(m)} ${a}`; },
    dataCurta: iso => { const [, m, d] = iso.split("-"); return Idioma.ingles ? `${mes(m)} ${+d}` : `${+d} ${mes(m)}`; },
    traduzido, ehSerie, imagemDaSerie,
    capa: e => ehSerie(e) ? imagemDaSerie(e, 1) : `img/estudos/${e.id}-capa${traduzido(e.id) ? "-en" : ""}.jpg`,
    pdfDe: id => `pdf/${id}${traduzido(id) ? "-en" : ""}.pdf`,
    unidade: e => `${e.paginas} ${e.unidade || T("páginas", "pages")}`,
    // números do topo e do cartão de visita, contados dos dados
    totalEmPdf: emPdf.length,
    totalPaginas: emPdf.reduce((s, e) => s + e.paginas, 0),
    totalPosts: series.reduce((s, e) => s + e.paginas, 0),
    selo: () => `<span class="selo-sugestao">✦ ${T("Sugestão", "Suggested")}</span>`,
  };
})();
