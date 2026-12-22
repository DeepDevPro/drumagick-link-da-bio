/* Idioma da página: ?lang=pt|en força; senão vale o idioma do navegador (pt* = português, o resto = inglês) */
(function (W) {
  var q = (location.search.match(/[?&]lang=(pt|en)/) || [])[1];
  var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || "pt").toLowerCase();
  var lang = q || (nav.indexOf("pt") === 0 ? "pt" : "en");
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  function ui(chave) { return (W.BIO_TEXTOS[lang] || W.BIO_TEXTOS.pt)[chave]; }
  /* t: aceita texto simples ou {pt, en} */
  function t(x) { return x && typeof x === "object" ? (x[lang] || x.pt) : x; }
  W.BioIdioma = { lang: lang, ui: ui, t: t };
})(window);
