/* Monta a linha de ícones das redes */
(function (W) {
  var U = W.BioUtil;
  W.BioRedes = {
    montar: function (alvo, redes) {
      redes.forEach(function (r) {
        var a = U.el("a");
        a.href = U.comUtm(r.href);
        a.setAttribute("aria-label", "@drumagick " + r.nome);
        if (/^https?:/.test(r.href)) { a.target = "_blank"; a.rel = "noopener"; }
        a.appendChild(U.icone(r.icone));
        alvo.appendChild(a);
      });
    }
  };
})(window);
