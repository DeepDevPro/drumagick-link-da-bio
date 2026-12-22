/* Links do Spotify: no Android, tenta abrir o app direto (o navegador do Instagram costuma cair no player web).
   Se o app não abrir, o Android segue para o link normal. No iPhone e no computador o link comum já funciona. */
(function (W) {
  var RE = /^https:\/\/open\.spotify\.com\/(playlist|album|artist|track)\/([A-Za-z0-9]+)/;
  function intent(url) {
    var m = url.match(RE);
    return "intent://open.spotify.com/" + m[1] + "/" + m[2] +
      "#Intent;scheme=https;package=com.spotify.music;S.browser_fallback_url=" + encodeURIComponent(url) + ";end";
  }
  W.BioSpotify = {
    ajustar: function (raiz) {
      if (!/Android/i.test(navigator.userAgent)) return;
      raiz.querySelectorAll('a[href^="https://open.spotify.com/"]').forEach(function (a) {
        if (RE.test(a.href)) a.href = intent(a.href);
      });
    }
  };
})(window);
