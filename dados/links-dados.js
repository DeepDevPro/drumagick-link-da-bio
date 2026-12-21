/* Dados da página: perfil, cards e redes. Para mudar um link ou texto, mexa só aqui. */
window.BIO_DADOS = {
  perfil: { nome: "@drumagick", avatar: "img/avatar.jpg", site: "https://www.drumagick.com.br/" },
  utm: { utm_source: "link_da_bio", utm_medium: "instagram", utm_campaign: "bio_drumagick" },
  /* tipo: "destaque" (capa grande) ou "lista". O primeiro destaque com animado:true ganha a borda em movimento.
     Para intercalar, basta ir alternando os tipos na ordem desejada. */
  itens: [
    { tipo: "destaque", animado: true, titulo: "\"Beautiful Love\" out now!!", href: "https://bmrmusicbrasil.bandcamp.com/album/beautiful-love", imagem: "img/capa-beautiful-love.jpeg" },
    { tipo: "lista", titulo: "Odisseia Tropical", sub: "Album · Drumagick", sub_icone: "spotify", imagem: "img/capa-odisseia-tropical.jpeg", embed: "https://open.spotify.com/embed/album/4e9p9tX3qrdi4HDuvSAk6A" },
    { tipo: "lista", titulo: "Playlist - This Is Drumagick", sub: "Playlist · All about Drumagick and drum an...", sub_icone: "spotify", embed: "https://open.spotify.com/embed/playlist/2pBCh11gDyr7qrESzZdXLF" },
    { tipo: "lista", titulo: "FREE DOWNLOAD - Old School Hardcore Jungle Mix vol.1", href: "https://www.dropbox.com/s/oo1ifjn97veyz77/Old%20School%20Hard%20Core_Jungle%20Live%20Mix%20vol.1.mp3?dl=0", sem_utm: true },
    { tipo: "lista", titulo: "Stream music on SoundCloud", href: "https://soundcloud.com/drumagick" },
    { tipo: "lista", titulo: "Mixcloud - Mixes", href: "https://www.mixcloud.com/drumagick/" },
    { tipo: "lista", titulo: "Visit Drumagick website for details", href: "https://www.drumagick.com.br/" }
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
