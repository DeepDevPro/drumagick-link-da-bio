/* Ponto de entrada: preenche a página com os dados */
(function (W) {
  var D = W.BIO_DADOS, U = W.BioUtil, I = W.BioIdioma;
  document.querySelector(".perfil__avatar").src = D.perfil.avatar;
  document.querySelector(".perfil__nome").textContent = D.perfil.nome;
  document.title = I.ui("titulo");
  document.querySelector("meta[name=description]").content = I.ui("descricao");
  document.querySelector("[data-rodape]").textContent = I.ui("rodape");
  document.querySelector("[data-redes]").setAttribute("aria-label", I.ui("redes"));
  var share = document.querySelector("[data-compartilhar]");
  share.setAttribute("aria-label", I.ui("compartilharPerfil"));
  share.appendChild(U.icone("compartilhar"));
  share.addEventListener("click", function () { W.BioModal.abrir({ url: D.perfil.url || location.href.split("?")[0], titulo: D.perfil.nome, imagem: D.perfil.avatar }); });
  W.BioCards.montar(document.querySelector("[data-lista]"), D);
  W.BioRedes.montar(document.querySelector("[data-redes]"), D.redes);
  W.BioSpotify.ajustar(document);
})(window);
