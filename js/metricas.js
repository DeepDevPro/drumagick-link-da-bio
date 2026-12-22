/* Medição de cliques. Carrega o Umami em segundo plano: se o servidor cair, a página segue normal. */
(function (W) {
  var C = W.BIO_METRICAS;

  var s = document.createElement("script");
  s.defer = true;
  s.src = C.script;
  s.setAttribute("data-website-id", C.site);
  s.setAttribute("data-domains", C.dominio);
  document.head.appendChild(s);

  function registrar(nome, dados) {
    dados = dados || {};
    dados.idioma = W.BioIdioma.lang;
    if (W.umami) W.umami.track(nome.slice(0, 50), dados);
  }

  /* Nome do card sempre em português, para somar PT e EN no mesmo número */
  function nomeDoCard(card) {
    var i = Array.prototype.indexOf.call(card.parentNode.children, card);
    var item = W.BIO_DADOS.itens[i] || {};
    var t = item.titulo && item.titulo.pt ? item.titulo.pt : item.titulo;
    return { nome: t || "?", posicao: i + 1, tipo: item.tipo };
  }

  /* captura = true: roda antes de qualquer stopPropagation dos botões */
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("a, button") : null;
    if (!el) return;
    var card = el.closest(".lista > .card");
    if (card) {
      var info = nomeDoCard(card);
      var prefixo = el.classList.contains("card__menu") ? "menu " : "card ";
      registrar(prefixo + info.nome, { posicao: info.posicao, tipo: info.tipo });
    } else if (el.closest(".redes")) {
      registrar("rede " + (el.getAttribute("aria-label") || "").replace("@drumagick ", ""));
    } else if (el.hasAttribute("data-compartilhar")) {
      registrar("compartilhar perfil");
    } else if (el.classList.contains("modal__op")) {
      registrar("compartilhar via " + el.textContent.trim());
    }
  }, true);
})(window);
