/* Monta o card de destaque e os cards da lista a partir de BIO_DADOS */
(function (W) {
  var U = W.BioUtil, I = W.BioIdioma;

  function botaoMenu(url, titulo, imagem) {
    var b = U.el("button", "card__menu");
    b.type = "button";
    b.setAttribute("aria-label", I.ui("compartilhar"));
    b.appendChild(U.icone("menu"));
    b.addEventListener("click", function (e) { e.stopPropagation(); W.BioModal.abrir({ url: url, titulo: titulo, imagem: imagem }); });
    return b;
  }

  function conteudo(c) {
    var linha = U.el("div", "card__linha");
    var t = U.el("div");
    t.appendChild(U.el("div", "card__texto", I.t(c.titulo)));
    if (c.sub) {
      var s = U.el("div", "card__sub");
      if (c.sub_icone) s.appendChild(U.icone(c.sub_icone));
      s.appendChild(U.el("span", "", I.t(c.sub)));
      t.appendChild(s);
    }
    linha.appendChild(t);
    return linha;
  }

  function destaque(d) {
    var card = U.el("div", "card card--destaque" + (d.animado ? " card--animado" : ""));
    var a = U.el("a", "card__ancora");
    a.href = U.comUtm(d.href); a.target = "_blank"; a.rel = "noopener";
    var img = U.el("img", "card__capa"); img.src = d.imagem; img.alt = I.t(d.titulo);
    a.appendChild(img);
    a.appendChild(conteudo(d));
    card.appendChild(a);
    card.appendChild(botaoMenu(d.href, I.t(d.titulo), d.imagem));
    return card;
  }

  function item(c) {
    var card = U.el("div", "card");
    var corpo;
    if (c.embed) {
      corpo = U.el("button", "card__botao"); corpo.type = "button";
      corpo.addEventListener("click", function () { alternarEmbed(card, c.embed); });
    } else {
      corpo = U.el("a", "card__ancora");
      corpo.href = U.comUtm(c.href, c.sem_utm); corpo.target = "_blank"; corpo.rel = "noopener";
    }
    if (c.imagem) { var m = U.el("img", "card__miniatura"); m.src = c.imagem; m.alt = ""; card.appendChild(m); }
    corpo.appendChild(conteudo(c));
    card.appendChild(corpo);
    card.appendChild(botaoMenu(c.href || c.embed.replace("/embed", ""), I.t(c.titulo), c.imagem));
    if (c.embed) card.appendChild(U.el("div", "card__embed"));
    return card;
  }

  /* Só um player aberto por vez, como no original */
  function alternarEmbed(card, url) {
    var abertos = document.querySelectorAll(".card--aberto");
    var eraEste = card.classList.contains("card--aberto");
    abertos.forEach(function (c) { c.classList.remove("card--aberto"); c.querySelector(".card__embed").innerHTML = ""; });
    if (eraEste) return;
    var f = document.createElement("iframe");
    f.src = url; f.loading = "lazy"; f.allow = "encrypted-media";
    card.querySelector(".card__embed").appendChild(f);
    card.classList.add("card--aberto");
  }

  W.BioCards = {
    montar: function (alvo, dados) {
      dados.itens.forEach(function (c) { alvo.appendChild(c.tipo === "destaque" ? destaque(c) : item(c)); });
    }
  };
})(window);
