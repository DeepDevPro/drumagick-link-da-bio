/* Utilitários: ícone SVG, link com UTM, criação de elementos */
(function (W) {
  function icone(nome, classe) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    if (classe) s.setAttribute("class", classe);
    s.innerHTML = W.BIO_ICONES[nome] || "";
    return s;
  }
  function comUtm(href, ignorar) {
    if (ignorar || !/^https?:/.test(href)) return href;
    var u = new URL(href);
    var utm = W.BIO_DADOS.utm;
    Object.keys(utm).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, utm[k]); });
    return u.toString();
  }
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto) e.textContent = texto;
    return e;
  }
  W.BioUtil = { icone: icone, comUtm: comUtm, el: el };
})(window);
