/* Dados da página: perfil, cards e redes. Para mudar um link ou texto, mexa só aqui. */
window.BIO_DADOS = {
  /* titulo e sub aceitam texto simples ou { pt: "...", en: "..." } */
  perfil: { nome: "@drumagick", avatar: "img/avatar.jpg", site: "https://www.drumagick.com.br/" },
  utm: { utm_source: "link_da_bio", utm_medium: "instagram", utm_campaign: "bio_drumagick" },
  /* tipo: "destaque" (capa grande) ou "lista". O primeiro destaque com animado:true ganha a borda em movimento.
     Para intercalar, basta ir alternando os tipos na ordem desejada.
     Card com `embed: "url"` em vez de `href` abre o player do Spotify dentro da página (hoje nenhum usa). */
  itens: [
    { tipo: "destaque", animado: true, titulo: "Drumagick Backstage Radio", sub: { pt: "Ouvir grátis", en: "Listen for free" }, href: "https://backstage.drumagick.com", imagem: "img/capa-backstage.jpg" },
    { tipo: "lista", titulo: "Playlist - This Is Drumagick", sub: { pt: "Ouvir no Spotify", en: "Listen on Spotify" }, sub_icone: "spotify", imagem: "img/capa-playlist-this-is.jpeg", href: "https://open.spotify.com/playlist/2pBCh11gDyr7qrESzZdXLF", sem_utm: true },
    { tipo: "destaque", titulo: { pt: "\"Beautiful Love\" já disponível!!", en: "\"Beautiful Love\" out now!!" }, href: "https://bmrmusicbrasil.bandcamp.com/album/beautiful-love", imagem: "img/capa-beautiful-love.jpeg" },
    { tipo: "lista", titulo: "Odisseia Tropical", sub: { pt: "Ouvir no Spotify", en: "Listen on Spotify" }, sub_icone: "spotify", imagem: "img/capa-odisseia-tropical.jpeg", href: "https://open.spotify.com/album/4e9p9tX3qrdi4HDuvSAk6A", sem_utm: true },
    { tipo: "destaque", titulo: { pt: "Ouça no SoundCloud", en: "Stream music on SoundCloud" }, href: "https://soundcloud.com/drumagick", imagem: "img/capa-soundcloud.jpg" },
    { tipo: "lista", titulo: { pt: "Ouça no Mixcloud", en: "Listen on Mixcloud" }, imagem: "img/capa-mixcloud.jpg", href: "https://www.mixcloud.com/drumagick/" },
    { tipo: "destaque", titulo: { pt: "Visite o site do Drumagick", en: "Visit the Drumagick website" }, href: "https://www.drumagick.com.br/", imagem: "img/capa-site.jpg" }
  ],
  redes: [
    { icone: "facebook", nome: "Facebook", href: "https://www.facebook.com/drumagickfanpage" },
    { icone: "instagram", nome: "Instagram", href: "https://instagram.com/drumagick" },
    { icone: "tiktok", nome: "TikTok", href: "https://tiktok.com/@drumagick" },
    { icone: "spotify", nome: "Spotify", href: "https://open.spotify.com/artist/7fOmuQLMcgwpZqDiK0vdHZ?si=YYAH3_48TNG2nGF0F8LsOw" },
    { icone: "youtube", nome: "YouTube", href: "https://www.youtube.com/c/drumagickbrazil" },
    { icone: "soundcloud", nome: "SoundCloud", href: "https://www.soundcloud.com/drumagick" },
    { icone: "applemusic", nome: "Apple Music", href: "https://music.apple.com/br/artist/drumagick/2693177?l=en" },
    { icone: "twitch", nome: "Twitch", href: "https://www.twitch.tv/drumagicktv" },
    { icone: "amazon", nome: "Amazon", href: "https://www.amazon.com/Drumagick/e/B001LHJC6E/digital/ref=ntt_mp3_rdr?_encoding=UTF8&sn=d" },
    { icone: "email", nome: "Email", href: "mailto:drumagick@drumagick.com" },
    { icone: "x", nome: "X", href: "https://x.com/drumagick" }
  ]
};
