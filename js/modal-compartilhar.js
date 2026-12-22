/* Menu "Share link": abre ao tocar nos três pontinhos de um card (ou no botão do topo) */
(function (W) {
  var U = W.BioUtil, I = W.BioIdioma, aberto = null;

  function trocar(modelo, url, titulo) {
    return modelo.split("{url}").join(encodeURIComponent(url)).split("{titulo}").join(encodeURIComponent(titulo));
  }

  function opcao(o, url, titulo) {
    var a = U.el("a", "modal__op");
    a.href = trocar(o.href, url, titulo); a.target = "_blank"; a.rel = "noopener";
    var c = U.el("span", "modal__circulo");
    if (o.svg) c.innerHTML = o.svg;
    else { c.style.background = o.cor; c.appendChild(U.icone(o.icone)); }
    a.appendChild(c);
    a.appendChild(U.el("span", "modal__nome", o.nome));
    return a;
  }

  function copiar(url, rotulo) {
    var fim = function () { rotulo.textContent = I.ui("copiado"); setTimeout(function () { rotulo.textContent = I.ui("copiar"); }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(fim);
    else { var t = document.createElement("textarea"); t.value = url; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); fim(); }
  }

  function fechar() { if (aberto) { aberto.remove(); aberto = null; document.removeEventListener("keydown", esc); } }
  function esc(e) { if (e.key === "Escape") fechar(); }

  function abrir(info) {
    fechar();
    var fundo = U.el("div", "modal");
    var caixa = U.el("div", "modal__caixa");
    caixa.setAttribute("role", "dialog"); caixa.setAttribute("aria-label", I.ui("compartilharTitulo"));
    var topo = U.el("div", "modal__topo");
    topo.appendChild(U.el("strong", "", I.ui("compartilharTitulo")));
    var x = U.el("button", "modal__fechar", "×"); x.type = "button"; x.setAttribute("aria-label", I.ui("fechar"));
    x.addEventListener("click", fechar);
    topo.appendChild(x);
    caixa.appendChild(topo);

    var prev = U.el("div", "modal__previa");
    if (info.imagem) { var im = U.el("img"); im.src = info.imagem; im.alt = ""; prev.appendChild(im); }
    prev.appendChild(U.el("div", "modal__titulo", info.titulo));
    prev.appendChild(U.el("div", "modal__url", info.url.replace(/^https?:\/\//, "")));
    caixa.appendChild(prev);

    var fila = U.el("div", "modal__fila");
    var cp = U.el("button", "modal__op"); cp.type = "button";
    var cc = U.el("span", "modal__circulo modal__circulo--copiar"); cc.appendChild(U.icone("link"));
    var rot = U.el("span", "modal__nome", I.ui("copiar"));
    cp.appendChild(cc); cp.appendChild(rot);
    cp.addEventListener("click", function () { copiar(info.url, rot); });
    fila.appendChild(cp);
    W.BIO_COMPARTILHAR.forEach(function (o) { fila.appendChild(opcao(o, info.url, info.titulo)); });
    caixa.appendChild(fila);

    fundo.appendChild(caixa);
    fundo.addEventListener("click", function (e) { if (e.target === fundo) fechar(); });
    document.body.appendChild(fundo);
    document.addEventListener("keydown", esc);
    aberto = fundo;
  }

  W.BioModal = { abrir: abrir };
})(window);
