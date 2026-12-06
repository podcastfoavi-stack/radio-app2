import {
  bancoDeMusicas3,
  top3Generos,
  curiosidadesFutebol,
  curiosidadesDoDiaCompletas,
  dicasDeLivros,
  dicasSaude,
  efemeridesData,
  aniversariantesData,
  frasesDoDia,
  mapLigasNomes,
  mapSlugToLeagueName,
  placarDeFutebolCustomLeagues,
  TEAM_SHIELDS_MAP,
  PODCASTS_ITEMS,
  ESTACOES_ANO_DATA,
  SAUDE_MODA_ESTILO_DATA,
  GENEROS_MUSICAIS_HISTORIA_DATA,
  CATALOGO_COMPLETO_FILMES_DATA,
  ESTADOS_BRASIL_ALFABETICO,
  VIAGENS_PROMOCOES_DATA,
  APOIADORES_DATA,
  ATACADAO_PROMOCOES_DATA,
  PRODUTOS_VENDAS_DATA,
  SAUDE_PREVENCAO_EXERCICIOS,
  ESTILO_E_MODA,
  BANDEIRAS_ESTADOS_BRASIL,
  SINOPSE_DESTAQUES_TICKER,
  CLASSICOS_DESENHOS_DATA,
  ETIQUETA_SOCIAL_DATA,
  CLICKBUS_PROMOCOES_DATA,
  GRADE_PROGRAMACAO_HORARIOS,
  PETLOVE_DICAS_BEM_ESTAR,
  REDECANAIS_30MIN_DESTAQUES,
  getDestaqueRedeCanaisAtual,
  GUIA_DOS_CURIOSOS_DATA,
  getReceitaTudoGostosoAtual,
  REDETOONS_CATALOGO_DATA,
  PRESENTE_DIARIO_MENSAGENS,
  getPresenteDiarioDoDia,
  BIBLIOTECA_PREGADOR_ESBOCOS,
  getBibliotecaPregadorEsbocoAtual,
  CETSP_TRANSITO_DADOS,
  SAIMO_TV_ITEMS,
  getSaimoTvItemAtual,
  GOOGLE_NEWS_HEADLINES,
  ECOVIAS_NOTICIAS_ITEMS,
  SSP_SP_NOTICIAS_ITEMS,
  BLOOMBERG_LINEA_ITEMS,
  AGRO_NOTICIAS_ITEMS,
  OMELETE_CINEMA_ITEMS,
  AVIACAO_VIAGENS_ITEMS,
  GAZETA_DO_POVO_ITEMS
} from './radio-data.ts';
import { RADIO_PLAYLIST, RadioTrack } from './radio-playlist.ts';
import {
  decodificarEntidades,
  entretenimentoFeeds,
  fetchAllStatesWeather,
  getInitialWeatherByRegion,
  fallbackNoticiasPortais,
  fallbackNoticiasFutebol,
  fallbackNoticiasEntretenimento,
  fallbackNoticiasPodcast,
  futebolFeeds,
  mainFeeds,
  podcastFeeds,
  politicaFeeds
} from './radio-feeds.ts';

export type TickerTopicFilter =
  | 'all'
  | 'clima'
  | 'estacao_ano'
  | 'espn'
  | 'espn_nba'
  | 'lance'
  | 'dazn'
  | 'onefootball'
  | 'ogol_noticias'
  | 'ogol_transfers'
  | 'sbt_sports'
  | 'natgeo_mundo_animal'
  | 'snb_turismo'
  | 'snb_kids'
  | 'snb_boas_acoes'
  | 'brasil_paralelo'
  | 'canal_rural_noticias'
  | 'canal_rural_cotacoes'
  | 'noticias_tv'
  | 'noticias_tv_series'
  | 'noticias_tv_celebridades'
  | 'noticias_tv_televisao'
  | 'oplanetatv_noticias'
  | 'oplanetatv_bastidores'
  | 'otempo_ultimas'
  | 'otempo_sports'
  | 'bbc_brasil'
  | 'camara_noticias'
  | 'poder360'
  | 'educamais_biologia'
  | 'todamateria_biologia'
  | 'gov_saude'
  | 'exame'
  | 'gazeta_povo'
  | 'agencia_brasil'
  | 'radiogov'
  | 'brasil61'
  | 'agenciasp'
  | 'soledade'
  | 'correio24h'
  | 'radio2'
  | 'cetsp'
  | 'artesp'
  | 'ecovias'
  | 'brasil_caminhoneiro'
  | 'penaestrada'
  | 'mobilidade_sampa'
  | 'petlove_noticias'
  | 'podcast'
  | 'palcomp3_gospel'
  | 'suno_hits'
  | 'wgospel_oracao'
  | 'presente_diario'
  | 'biblioteca_pregador'
  | 'wgospel'
  | 'vigaristas'
  | 'curiosos'
  | 'desenhos'
  | 'receitas'
  | 'perdigao_receitas'
  | 'sadia_receitas'
  | 'sadia_produtos'
  | 'perdigao_produtos'
  | 'friboi_mais'
  | 'vagalume_news'
  | 'carros'
  | 'tv_agora'
  | 'saimo_tv'
  | 'ofertas';

declare global {
  interface Window {
    Hls: any;
    fixedMainMatchId: any;
    mainMatchPausedForIntervalId: any;
    goalTimeout: any;
    todasAsPartidasParaBusca: any[];
    liveMatchClocks: Record<string, { baseSecs: number; lastUpdate: number }>;
    matchDetailsCache: Record<string, { details: any[]; horaInicio?: string; timestamp?: number }>;
    iniciarSite: () => void;
    iniciarSiteComAbertura?: () => void;
    tocarVinhetaAbertura: () => void;
    tocarVinheta10Minutos?: () => void;
    toggleTickerPause: () => void;
    goTo: (pageId: string) => void;
    openDrawer: () => void;
    closeDrawer: () => void;
    userVoteElections: (cand: string) => void;
    filterFutebol: () => void;
    enviarPedido: (e: any) => void;
    playTop3Track: (previewUrl: string, trackId: string, rankPosition: number) => void;
    voteSong3: (id: string, val: number) => void;
    toggleRadio: () => void;
    selectPodcast: (index: number) => void;
    togglePodcast: () => void;
    nextPodcast: () => void;
    prevPodcast: () => void;
    setIndexAndamento: (i: number, ev?: any) => void;
    setIndexIntervalo: (i: number, ev?: any) => void;
    setIndexEncerrados: (i: number, ev?: any) => void;
    setIndexAgendados: (i: number, ev?: any) => void;
    testGoalPopup: (isWomens?: boolean, isSecondGoal?: boolean) => void;
    testVarPopup: (teamName?: string) => void;
    setRadioMetadata: (cantor: string, musica: string) => void;
    testIntervaloMatch: () => void;
    closeGoalPopup: () => void;
    fecharUrgentNews: () => void;
    triggerUrgentNews: () => void;
    avaliarMusica: (tipo: 'curtir' | 'descurtir') => void;
    filtrarFilmes: (termo: string) => void;
    filtrarFilmesGenero: (genero: string, btn?: HTMLElement) => void;
    abrirPlayerFilme: (url: string, title: string, embedUrl: string, sinopse?: string) => void;
    fecharPlayerFilme: () => void;
    abrirEventosPartida?: (eventId: string, ev?: any) => void;
    fecharEventosPartida?: () => void;
    filtrarEventosAba?: (aba: 'todos' | 'gols' | 'cartoes') => void;
    filtrarTvGuide?: (canal: string, btn?: HTMLElement) => void;
    toggleAudioComentario?: (matchId: string, homeName: string, awayName: string) => void;
    togglePlayPauseComentarioAudio?: () => void;
    fecharComentariosAudio?: () => void;
    testarGolTvScoreboard?: () => void;
    toggleRetroCartoonSound?: () => void;
    toggleRetroCartoonFullscreen?: () => void;
    toggleHomeVideoFullscreen?: () => void;
    toggleProgramNotifications?: () => void;
    selecionarCategoriaDestaque?: (cat: string) => void;
    setRadioUserVolume?: (val: number) => void;
    adjustRadioVolume?: (delta: number) => void;
    fecharPopupApoiador?: () => void;
    exibirPopupApoiador?: () => void;
    setTickerTopicFilter?: (topic: TickerTopicFilter) => void;
    playTickerSpecialTrack?: (trackId: string, ev?: any) => void;
    toggleDailyPlayedSongLike?: (songId: string) => void;
    playOTempoNewsVideo?: (idx: number, ev?: any) => void;
  }
}

export function initRadioRuntime() {
  if ((window as any).__radioRuntimeInitialized) return;
  (window as any).__radioRuntimeInitialized = true;

  window.fixedMainMatchId = null;
  window.goalTimeout = null;
  window.todasAsPartidasParaBusca = [];
  window.liveMatchClocks = {};
  window.matchDetailsCache = {};

  try {
    localStorage.removeItem('liveMatchClocks');
  } catch {}

  const $ = (id: string) => document.getElementById(id);

  function buildBrightPosterSvg(title: string, cat: string): string {
    const cleanT = String(title || 'CINE BRASIL LÍDER')
      .replace(/\([^)]*\)/g, '')
      .replace(/-\s*\d{4}.*/g, '')
      .replace(/[<>&"']/g, '')
      .trim();
    const words = cleanT.split(/\s+/).filter(Boolean);
    const line1 = words.slice(0, 2).join(' ').slice(0, 18) || 'BRASIL LÍDER';
    const line2 = words.slice(2, 5).join(' ').slice(0, 18);
    const catClean = String(cat || 'DESTAQUE').replace(/[<>&"']/g, '').toUpperCase().slice(0, 14);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440" width="300" height="440"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="55%" stop-color="#0039a6"/><stop offset="100%" stop-color="#009c3b"/></linearGradient></defs><rect width="300" height="440" rx="14" fill="url(#bg)"/><rect x="14" y="14" width="272" height="412" rx="12" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/><rect x="82" y="34" width="136" height="26" rx="13" fill="rgba(0,39,118,0.55)" stroke="#ffdf00" stroke-width="1.5"/><text x="150" y="51" font-family="sans-serif" font-size="11" font-weight="900" fill="#ffdf00" text-anchor="middle">${catClean} • HD</text><circle cx="150" cy="148" r="44" fill="rgba(255,255,255,0.16)" stroke="#ffdf00" stroke-width="2.5"/><polygon points="140,130 140,166 172,148" fill="#ffdf00"/><text x="150" y="255" font-family="sans-serif" font-size="20" font-weight="900" fill="#ffffff" text-anchor="middle">${line1}</text>${line2 ? `<text x="150" y="284" font-family="sans-serif" font-size="18" font-weight="800" fill="#fde047" text-anchor="middle">${line2}</text>` : ''}<text x="150" y="395" font-family="sans-serif" font-size="11" font-weight="800" fill="#ffdf00" text-anchor="middle">CINE BRASIL LÍDER FM</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function resolvePosterDisplayUrl(rawUrl: string, title: string, cat: string): string {
    const clean = String(rawUrl || '').trim();
    if (clean.startsWith('data:')) return clean;
    const isDirectReliableCdn = /^https?:\/\/(?:image\.tmdb\.org|static\.tvmaze\.com|m\.media-amazon\.com|ia\.media-imdb\.com|images\.unsplash\.com|i\.ytimg\.com|is\d+-ssl\.mzstatic\.com)\//i.test(clean);
    if (isDirectReliableCdn) return clean;
    if (/^https?:\/\//i.test(clean) && !/redecanais\.(?:ae|tr|la|do|ac|sx|rs|cx)/i.test(clean)) {
      return `/api/image-proxy?url=${encodeURIComponent(clean)}&title=${encodeURIComponent(title || '')}&cat=${encodeURIComponent(cat || 'Destaque')}`;
    }
    if (title) {
      return `/api/image-proxy?url=&title=${encodeURIComponent(title)}&cat=${encodeURIComponent(cat || 'Destaque')}`;
    }
    return buildBrightPosterSvg(title, cat);
  }

  const posterClientCache = new Map<string, string>();
  (window as any).handlePosterImgError = async (imgEl: HTMLImageElement, title: string, cat: string, rawUrl: string = '') => {
    if (!imgEl) return;
    const step = Number(imgEl.dataset.posterStep || '0');
    imgEl.dataset.posterStep = String(step + 1);
    const cacheKey = `${(title || '').toLowerCase()}::${(cat || '').toLowerCase()}`;
    if (posterClientCache.has(cacheKey) && step < 2) {
      const hit = posterClientCache.get(cacheKey)!;
      if (hit && imgEl.src !== hit) {
        imgEl.src = hit;
        return;
      }
    }
    if (step === 0) {
      const cleanOrig = String(rawUrl || '').trim();
      if (/^https?:\/\//i.test(cleanOrig) && !imgEl.src.includes(cleanOrig.slice(0, 32)) && !/redecanais\./i.test(cleanOrig)) {
        imgEl.src = cleanOrig;
        return;
      }
    }
    if (step <= 1 && title) {
      const cleanQ = String(title)
        .replace(/\([^)]*\)/g, ' ')
        .replace(/-\s*(?:Temporada|Temp\.?|Epis[oó]dio|S[eé]rie\s+Completa|Edi[çc][ãa]o\s+Especial|Cole[çc][ãa]o\s+Completa)[^-]*/gi, ' ')
        .replace(/-\s*\d{4}.*/gi, ' ')
        .replace(/\b(?:Dublado|Legendado|Nacional|Completa|Completo|Remasterizada|1080p|720p|4K|HD|Full HD)\b/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (cleanQ.length >= 2) {
        try {
          const tvRes = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(cleanQ)}`, { signal: AbortSignal.timeout(3500) });
          if (tvRes.ok) {
            const list: any[] = await tvRes.json();
            const found = Array.isArray(list) ? list.find((e: any) => e?.show?.image?.medium || e?.show?.image?.original) : null;
            const url = found?.show?.image?.medium || found?.show?.image?.original;
            if (url) {
              posterClientCache.set(cacheKey, url);
              imgEl.src = url;
              return;
            }
          }
        } catch {}
        try {
          const itRes = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(cleanQ)}&media=movie&entity=movie&limit=2`, { signal: AbortSignal.timeout(3500) });
          if (itRes.ok) {
            const itData: any = await itRes.json();
            const art = itData?.results?.[0]?.artworkUrl100;
            if (art) {
              const hi = String(art).replace(/100x100bb/i, '600x600bb');
              posterClientCache.set(cacheKey, hi);
              imgEl.src = hi;
              return;
            }
          }
        } catch {}
      }
    }
    imgEl.onerror = null;
    imgEl.src = buildBrightPosterSvg(title, cat);
  };

  let metadataTocandoAgora = "Brasil Líder FM - Ao Vivo 24h";
  let currentArtistName = 'Brasil Líder FM';
  let currentSongName = 'Ao Vivo 24h';
  let currentProgramName = 'Brasil Líder FM';
  let currentLedPlayedProgram = '';
  let currentVoxhdIsOfficialProgram = false;
  let currentVoxhdCleanTitle = '';
  let nextDifferentProgramName = '';
  let nextDifferentProgramTime = '';
  let recognizedArtistName = '';
  let recognizedSongName = '';
  let hasRecognizedSong = false;
  let hlsPlayer: any = null;
  let currentPlaylistIndex = 0;
  try {
    const savedIdx = parseInt(localStorage.getItem('radio_playlist_current_index') || '0', 10);
    if (!isNaN(savedIdx) && savedIdx >= 0 && savedIdx < RADIO_PLAYLIST.length) {
      currentPlaylistIndex = savedIdx;
    }
  } catch {}

  let isPlaying = false;
  let isReconnecting = false;
  let lastPlayedSongKey = '';
  let previousPlayedTrack = '';
  try {
    const saved = localStorage.getItem('radio_previous_played_track');
    if (
      saved &&
      !saved.includes('AMOR SANGRENTO') &&
      !saved.includes('BLEEDING LOVE') &&
      !saved.toUpperCase().includes('SOULPRODMUSIC') &&
      !saved.toUpperCase().includes('DEPARTURE') &&
      !/\bbloco\w*\b/i.test(saved)
    ) {
      previousPlayedTrack = saved;
    } else {
      previousPlayedTrack = 'CALVIN HARRIS FT. JOHN NEWMAN - CULPA (BLAME)';
      localStorage.setItem('radio_previous_played_track', previousPlayedTrack);
    }
  } catch {
    previousPlayedTrack = 'CALVIN HARRIS FT. JOHN NEWMAN - CULPA (BLAME)';
  }

  interface TrackPlayedHistoryItem {
    hora: string;
    cantor: string;
    musica: string;
  }

  // Regra do Usuário: O histórico de "Tocou às" começa VAZIO ao acessar o site. Apenas músicas reais que tocaram e finalizaram entram aqui.
  const historicoMusicasTocadas: TrackPlayedHistoryItem[] = [];

  function normBreakText(s: string): string {
    return (s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[_\-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  const WEEKEND_MPB_TRACKS_CLIENT: Record<string, { artist: string; song: string; program?: string }> = {
    'adriana calcanhoto esquadros': { artist: 'Adriana Calcanhotto', song: 'Esquadros', program: 'MPB' },
    'adriana calcanhoto devolva me': { artist: 'Adriana Calcanhotto', song: 'Devolva-Me', program: 'MPB' },
    'adriana calcanhotto clandestino': { artist: 'Adriana Calcanhotto', song: 'Clandestino', program: 'MPB' },
    'almir sater tocando em frente': { artist: 'Almir Sater', song: 'Tocando Em Frente', program: 'MPB' },
    'alceu valenca vem, morena': { artist: 'Alceu Valença', song: 'Vem, Morena', program: 'MPB' },
    'alceu valenca vem morena': { artist: 'Alceu Valença', song: 'Vem, Morena', program: 'MPB' },
    'alceu valenca solidao': { artist: 'Alceu Valença', song: 'Solidão', program: 'MPB' },
    'beto guedes amor de indio': { artist: 'Beto Guedes', song: 'Amor de Índio', program: 'MPB' },
    'beto guedes contos da lua vaga': { artist: 'Beto Guedes', song: 'Contos da Lua Vaga', program: 'MPB' },
    'caetano carolina': { artist: 'Caetano Veloso', song: 'Carolina', program: 'MPB' },
    'caetano veloso samba de verao': { artist: 'Caetano Veloso', song: 'Samba de Verão', program: 'MPB' },
    'caetano voce e linda': { artist: 'Caetano Veloso', song: 'Você É Linda', program: 'MPB' },
    'djavan sina': { artist: 'Djavan', song: 'Sina', program: 'MPB' },
    'djavan vamos fugir': { artist: 'Djavan', song: 'Vamos Fugir', program: 'MPB' },
    'emilio santiago nega': { artist: 'Emílio Santiago', song: 'Nega', program: 'MPB' },
    'emilio santiago viagem': { artist: 'Emílio Santiago', song: 'Viagem', program: 'MPB' },
    'gal costa acustico 16 aquarela do brasil': { artist: 'Gal Costa', song: 'Aquarela do Brasil', program: 'MPB' },
    'a ha take on me': { artist: 'A-ha', song: 'Take On Me', program: '80s Pop' },
    'abba dancing queen': { artist: 'ABBA', song: 'Dancing Queen', program: '80s Pop' },
    'ace of base all that she wants': { artist: 'Ace of Base', song: 'All That She Wants', program: '80s Pop' },
    'bonnie tyler holding out for a hero': { artist: 'Bonnie Tyler', song: 'Holding Out For a Hero', program: '80s Pop' },
    'bruce springsteen dancing in the dark': { artist: 'Bruce Springsteen', song: 'Dancing in the Dark', program: '80s Pop' },
    'calvin harris this is what you came for': { artist: 'Calvin Harris', song: 'This Is What You Came For', program: '80s Pop' },
    'eartha kitt where is my man': { artist: 'Eartha Kitt', song: 'Where Is My Man', program: '80s Pop' },
    'erasure a little respect': { artist: 'Erasure', song: 'A Little Respect', program: '80s Pop' },
    'erasure love to hate you': { artist: 'Erasure', song: 'Love to Hate You', program: '80s Pop' },
    'ian carey keep on rising': { artist: 'Ian Carey', song: 'Keep On Rising', program: '80s Pop' },
    'ice mc think about the way': { artist: 'Ice MC', song: 'Think About the Way', program: '80s Pop' },
    'alanis morissete king of pain': { artist: 'Alanis Morissette', song: 'King of Pain', program: 'Pop' },
    'alanis morissette king of pain': { artist: 'Alanis Morissette', song: 'King of Pain', program: 'Pop' },
    'alanis morissete 21things want a lover': { artist: 'Alanis Morissette', song: '21 Things I Want in a Lover', program: 'Pop' },
    'alanis morissette 21things want a lover': { artist: 'Alanis Morissette', song: '21 Things I Want in a Lover', program: 'Pop' },
    'alanis morissette 02 baba': { artist: 'Alanis Morissette', song: 'Baba', program: 'Pop' },
    'alanis morissete 02 baba': { artist: 'Alanis Morissette', song: 'Baba', program: 'Pop' }
  };

  function resolveClientMpbTrackMeta(rawMeta: string): { artist: string; song: string; program: string } | null {
    const clean = normBreakText((rawMeta || '').replace(/\.(mp3|m4a|aac|ogg|wav)\b/gi, ''))
      .replace(/,/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean || clean.includes('feliz natal') || clean.includes('vinheta')) return null;
    for (const [key, meta] of Object.entries(WEEKEND_MPB_TRACKS_CLIENT)) {
      const keyClean = key.replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
      if (clean === keyClean || clean.includes(keyClean)) {
        return { artist: meta.artist, song: meta.song, program: meta.program || 'MPB' };
      }
    }
    return null;
  }

  const OFFICIAL_RADIO_PROGRAMS = [
    'diante do altar',
    'gospel retro',
    'sertanejo classea',
    'sertanejo classe a',
    'bau sertanejo',
    'avenida brasil retro',
    'avenida brasil',
    'jornal reporter brasil news',
    'retro hits',
    '80s pop',
    'pop',
    'cidade love',
    'music pop',
    'nitro music',
    'pop play',
    'pop show',
    'vibe mix',
    'vib mix',
    'top play',
    'lovenejo',
    'love nejo',
    'love music',
    'love songs',
    'nostalgia 90',
    'nostalgia90',
    'adoracao sertaneja',
    'arena sertaneja',
    'a vez do brasil',
    'mais brasil',
    'caldeirao musical',
    'cavalo veio',
    'dance revolution',
    'estacao do forro',
    'estacao louvor',
    'review gospel',
    'gospel review',
    'macho vei',
    'sabadao vip',
    'the music off time',
    'mpb'
  ];

  function isRealVoxhdTitle(rawMeta: string): boolean {
    const clean = normBreakText(rawMeta);
    if (!clean || clean.length < 2) return false;
    if (clean.includes('hora certa')) return true;
    if (
      clean === 'brasil lider fm' ||
      clean === 'ao vivo 24h' ||
      clean === 'modelo' ||
      clean === 'locucao modelo' ||
      clean.includes('404 not found') ||
      clean.includes('7626') ||
      clean.includes('11978') ||
      clean.includes('carregando') ||
      clean.includes('conectando') ||
      clean.startsWith('<') ||
      clean.startsWith('{')
    ) {
      return false;
    }
    return true;
  }

  function isOfficialRadioProgram(rawMeta: string): boolean {
    if (!isRealVoxhdTitle(rawMeta)) return false;
    if (resolveClientMpbTrackMeta(rawMeta)) return true;
    const cleaned = normBreakText((rawMeta || '').replace(/\.(mp3|m4a|aac|ogg|wav)\b/gi, ''));
    for (const prog of OFFICIAL_RADIO_PROGRAMS) {
      const escaped = prog.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(cleaned)) {
        return true;
      }
    }
    return false;
  }

  const INTERVAL_SPECIFIC_PHRASES = [
    'soulprodmusic', 'soul prod music', 'afp', 'afep', 'empresas comigo', 'vinheta da radio', 'brasil lider fm fm este', 'feliz natal', 'raimundo alcateia', 'santiago fire',
    'natal e ano novo', 'cantores natal', 'vinheta',
    'mini sermao', 'santo do dia diario', 'santo do dia',
    'acredite se quiser', 'curiosidades sabado', 'fofoqueira seg a sabado', 'fofoqueira',
    'voce sabia', 'voce sabia sabado',
    'dicas de economia', 'dicas de saude', 'mundo pet',
    '20 pronto falei', 'pronto falei', 'as aventuras de luizinho', 'aventuras de luizinho',
    'a hora do pilha', 'hora do pilha', 'fofocando', 'la vem fofoca', 'ligados na tela',
    'minuto noob', 'mundo dos games', 'noveleira', 'paparazzi', 'receita do dia', 'valor da familia',
    'fofoca ai', 'palavra de inspiracao', 'radar cristao', 'tarde com cristo', 'versiculo do dia',
    'giro astral', 'hora astral',
    'hora do riso', 'piadas da hora', 'ria se quiser', 'seu toby', 'tropa do riso',
    'a hora do consumidor', 'hora do consumidor', 'cuide se bem', 'economia news',
    'fique sabendo', 'info news', 'minuto digital', 'mundo sertanejo', 'nosso craque',
    'novelizando', 'previsao do tempo', 'radar esportivo', 'reporter news',
    'se liga no transito', 'sobre rodas', 'ta na tela', 'tec show', 'tempo agora',
    'assim diz a biblia', 'devocional diario', 'esta na biblia', 'falando ao coracao',
    'hora de refletir', 'mensagem do dia', 'minuto com deus', 'minuto de sabedoria',
    'pao diario', 'pensamento do dia', 'pense nisso', 'positividade',
    'agro brasil', 'drops news gospel', 'esporte agora', 'esporte news',
    'ficando por dentro', 'girando com a noticia', 'giro agro', 'giro do brasileirao',
    'giro noticias news', 'gospel news', 'indices economicos', 'noticias em foco',
    'por dentro da noticia', 'reporter destaque', 'reporter gospel', 'sertanejo news',
    'ultimas do esportes', 'fe no criador', 'oro por voce', 'tempo de refletir',
    'hora certa', 'hora_certa'
  ];

  const INTERVAL_CATEGORY_WORDS = [
    'catolico', 'curiosidades', 'dicas', 'ecletico', 'fofocas',
    'gospel', 'horoscopo', 'humor', 'informativo', 'mensagems',
    'mensagens', 'noticias', 'oracao', 'reflexao'
  ];

  function hasIntervalToken(haystackClean: string, phrase: string): boolean {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(haystackClean);
  }

  function isIntervaloTrack(cantor: string, musica: string, rawMeta: string = ''): boolean {
    if (rawMeta && isRealVoxhdTitle(rawMeta)) {
      return !isOfficialRadioProgram(rawMeta);
    }
    const c = normBreakText(cantor);
    const m = normBreakText(musica);
    if (/soul\s*prod\s*music/.test(c) || (/departure/.test(m) && /soul\s*prod/.test(c))) {
      return true;
    }
    const combined = `${c} ${m}`.trim();
    for (const phrase of INTERVAL_SPECIFIC_PHRASES) {
      if (combined && hasIntervalToken(combined, phrase)) return true;
    }
    if (c && INTERVAL_CATEGORY_WORDS.includes(c)) return true;
    if (m && INTERVAL_CATEGORY_WORDS.includes(m)) return true;
    return false;
  }

  function isMusicaRealValida(cantor: string, musica: string): boolean {
    if (!musica || !cantor) return false;
    if (isIntervaloTrack(cantor, musica)) return false;
    const combinedRaw = `${cantor} ${musica}`;
    const combined = combinedRaw
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase();
    if (/\bBLOCO\w*\b/i.test(combined) || combined.includes('BLOCO')) return false;
    const blacklist = [
      'MODELO',
      '7626',
      '11978',
      'MASCULINO',
      'FEMININO',
      'VINHETA',
      'BRASIL LIDER',
      '24 HORAS',
      'CARREGANDO',
      'CONECTANDO',
      'AO VIVO',
      'COMERCIAL',
      'STREAM',
      'VOXHD',
      'PROGRAMA',
      'LOCUCAO',
      'IDENTIFICADOR',
      'SWEEPER',
      'JINGLE',
      'RADIO',
      'SOULPRODMUSIC',
      'BLOCO',
      'CUIDA TU SUENO',
      'MARAVILLOSA MUSICA',
      'PARA DORMIR',
      'DORMIR SIETE',
      'SLEEP MUSIC',
      'RELAXING SLEEP',
      'AMBIENT SLEEP',
      'MEDITATION',
      'SOUND EFFECT',
      'WHITE NOISE',
      'RINGTONE',
      'ASMR',
      'SONS DE CHUVA',
      'MUSICA PARA DORMIR'
    ];
    for (const token of blacklist) {
      if (combined.includes(token)) return false;
    }
    if (musica.trim().length < 2 || cantor.trim().length < 2) return false;
    return true;
  }

  function adicionarHistoricoTocouAs(hora: string, cantor: string, musica: string) {
    if (!isMusicaRealValida(cantor, musica)) return;
    // Evita duplicar a mesma música seguida
    if (historicoMusicasTocadas.length > 0 && historicoMusicasTocadas[0].musica.toLowerCase() === musica.toLowerCase()) return;
    historicoMusicasTocadas.unshift({ hora, cantor, musica });
    if (historicoMusicasTocadas.length > 25) {
      historicoMusicasTocadas.pop();
    }
  }

  interface DailyPlayedSongItem {
    id: string;
    cantor: string;
    musica: string;
    hora: string;
    programa?: string;
    liked: boolean;
  }

  interface DailyPlayedSongsStore {
    dateKey: string;
    songs: DailyPlayedSongItem[];
  }

  const DAILY_SONGS_STORAGE_KEY = 'radio_daily_played_songs_v1';
  const DAILY_LIKED_KEYS_STORAGE = 'radio_daily_liked_keys_v1';

  function getTrackLikeKey(cantor: string, musica: string): string {
    return `${(cantor || '').trim().toLowerCase()}::${(musica || '').trim().toLowerCase()}`;
  }

  function loadDailyLikedKeys(): Set<string> {
    try {
      const todayKey = getSaoPauloDateKey();
      const raw = localStorage.getItem(DAILY_LIKED_KEYS_STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dateKey === todayKey && Array.isArray(parsed.keys)) {
          return new Set(parsed.keys.map((k: any) => String(k)));
        }
      }
    } catch {}
    return new Set<string>();
  }

  function saveDailyLikedKeys(keysSet: Set<string>) {
    try {
      localStorage.setItem(
        DAILY_LIKED_KEYS_STORAGE,
        JSON.stringify({
          dateKey: getSaoPauloDateKey(),
          keys: Array.from(keysSet)
        })
      );
    } catch {}
  }

  let dailyLikedKeysSet: Set<string> = loadDailyLikedKeys();

  function getSaoPauloDateKey(date = new Date()): string {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  }

  function getSaoPauloDateDisplay(date = new Date()): string {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  }

  function escapeDailyHtml(str: string): string {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadDailyPlayedSongs(): DailyPlayedSongsStore {
    const todayKey = getSaoPauloDateKey();
    try {
      const raw = localStorage.getItem(DAILY_SONGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.dateKey === todayKey && Array.isArray(parsed.songs)) {
          const filtered = parsed.songs
            .filter((s: any) => s && s.id && s.cantor && s.musica && s.hora && isMusicaRealValida(s.cantor, s.musica))
            .map((s: any) => {
              const lk = getTrackLikeKey(s.cantor, s.musica);
              if (s.liked) dailyLikedKeysSet.add(lk);
              return {
                ...s,
                programa: s.programa ? cleanProgramName(String(s.programa)) : '',
                liked: Boolean(s.liked || dailyLikedKeysSet.has(lk))
              };
            });
          const cleanedStore: DailyPlayedSongsStore = {
            dateKey: todayKey,
            songs: filtered
          };
          if (filtered.length !== parsed.songs.length) {
            localStorage.setItem(DAILY_SONGS_STORAGE_KEY, JSON.stringify(cleanedStore));
          }
          return cleanedStore;
        }
      }
    } catch {}
    const fresh: DailyPlayedSongsStore = { dateKey: todayKey, songs: [] };
    try {
      localStorage.setItem(DAILY_SONGS_STORAGE_KEY, JSON.stringify(fresh));
    } catch {}
    return fresh;
  }

  let dailyPlayedSongsStore: DailyPlayedSongsStore = loadDailyPlayedSongs();
  let radioInInterval = false;
  let radioIntervalEndAt = 0;
  let nextIntervalProgramName = '';
  let latestServerPlayedPrograms: Array<{ time: string; program: string }> = [];

  const INTERVAL_PHRASES_POOL = [
    'Momento comercial na Brasil Líder FM! Em instantes voltamos com a nossa programação ao vivo.',
    'Fique ligado na Brasil Líder FM! Já já tem mais música, informação e companhia pra você.',
    'Estamos no intervalo comercial. Aproveite para enviar seu pedido musical e já voltamos!',
    'Pausa rápida para os nossos apoiadores. Continue conectado na Rádio Brasil Líder FM!',
    'Em instantes seguimos ao vivo com os maiores sucessos na Brasil Líder FM!',
    'Rádio Brasil Líder FM: informação, música boa e você sempre em primeiro lugar. Já voltamos!'
  ];
  const INTERVAL_JOURNALISM_PHRASES_POOL = [
    'Daqui a pouco a sua música volta bombando na sua rádio preferida!',
    'Jornal Repórter Brasil News! Em instantes voltamos com informação e logo a sua música favorita!',
    'Fique ligado na Brasil Líder FM! Daqui a pouco a sua música volta bombando na sua rádio preferida!',
    'Momento comercial no Jornal Repórter Brasil News! Já já voltamos com música boa e notícias ao vivo!'
  ];
  let currentIntervalPhraseIdx = 0;

  function isJournalismBreakContext(): boolean {
    const candidates = [
      currentProgramName,
      currentLedPlayedProgram,
      nextIntervalProgramName,
      nextDifferentProgramName,
      latestServerPlayedPrograms?.[0]?.program || ''
    ];
    return candidates.some((name) =>
      /rep[oó]rter\s*brasil|jornal|caf[eé]\s*com\s*not[ií]cias/i.test(String(name || ''))
    );
  }

  function getCurrentIntervalPhrase(): string {
    if (isJournalismBreakContext()) {
      return INTERVAL_JOURNALISM_PHRASES_POOL[currentIntervalPhraseIdx % INTERVAL_JOURNALISM_PHRASES_POOL.length];
    }
    return INTERVAL_PHRASES_POOL[currentIntervalPhraseIdx % INTERVAL_PHRASES_POOL.length];
  }

  function formatNextProgramSuffixText(): string {
    const targetProg = nextIntervalProgramName || nextDifferentProgramName;
    const horaPart = nextDifferentProgramTime ? ` às ${nextDifferentProgramTime}` : '';
    return targetProg
      ? `• A seguir: ${targetProg}${horaPart}`
      : '• Programação Rádio Brasil Líder FM ao vivo 24h';
  }

  function buildIntervalLetreiroItemHtml(_msRemaining?: number): string {
    const frase = escapeDailyHtml(getCurrentIntervalPhrase());
    const sufixo = escapeDailyHtml(formatNextProgramSuffixText());
    return `<div class="ticker-item ticker-interval-countdown-item" style="display:inline-flex; align-items:center; gap:8px;">` +
      `<span style="background:linear-gradient(135deg,#8e24aa,#4a148c); color:#ffffff; font-weight:900; font-size:10.5px; padding:2px 8px; border-radius:4px; text-transform:uppercase; border:1px solid rgba(255,215,0,0.45);">INTERVALO COMERCIAL</span>` +
      `<strong data-live-interval-countdown="1" style="color:#ffd700; font-weight:900; font-size:13.5px;">${frase}</strong>` +
      `<span data-live-interval-next="1" style="color:#00ff88; font-weight:800; font-size:12px;">${sufixo}</span>` +
    `</div>`;
  }

  function renderDailyPlayedIntervalBanner() {
    const bannerEl = $('dailyPlayedIntervalBanner');
    if (!bannerEl) return;
    if (!radioInInterval) {
      bannerEl.classList.remove('is-visible');
      bannerEl.innerHTML = '';
      return;
    }
    const frase = getCurrentIntervalPhrase();
    const targetProg = nextIntervalProgramName || nextDifferentProgramName;
    const horaPart = nextDifferentProgramTime ? ` • às ${nextDifferentProgramTime}` : '';
    const nextHtml = targetProg
      ? `<div style="width:100%; display:block; color:#002776; font-weight:900; font-size:12.5px; line-height:1.35; margin-top:2px;">• A seguir: ${escapeDailyHtml(targetProg)}${escapeDailyHtml(horaPart)}</div>`
      : '';
    bannerEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap; width:100%;">
        <span class="daily-played-interval-badge"><span class="daily-played-interval-dot"></span> INTERVALO</span>
        <span class="daily-played-interval-countdown">${escapeDailyHtml(frase)}</span>
      </div>
      ${nextHtml}
    `;
    bannerEl.classList.add('is-visible');
  }

  function syncLiveIntervalCountdowns() {
    if (!radioInInterval) return;
    renderDailyPlayedIntervalBanner();
    const frase = getCurrentIntervalPhrase();
    document.querySelectorAll('[data-live-interval-countdown="1"]').forEach((el) => {
      if (el.textContent !== frase) {
        el.textContent = frase;
      }
    });
    const nextText = formatNextProgramSuffixText();
    document.querySelectorAll('[data-live-interval-next="1"]').forEach((el) => {
      if (el.textContent !== nextText) {
        el.textContent = nextText;
      }
    });
    const ledSuffix = `• ${frase.toUpperCase()}`;
    document.querySelectorAll('[data-led-interval-countdown="1"]').forEach((el) => {
      if (el.textContent !== ledSuffix) {
        el.textContent = ledSuffix;
      }
    });
  }

  function saveDailyPlayedSongs() {
    try {
      localStorage.setItem(DAILY_SONGS_STORAGE_KEY, JSON.stringify(dailyPlayedSongsStore));
    } catch {}
  }

  function renderDailyPlayedSongsPanel() {
    const dateHeaderEl = $('dailyPlayedDateHeader');
    const listEl = $('dailyPlayedSongsList');
    if (dateHeaderEl) {
      dateHeaderEl.innerHTML = `<i class="fa-regular fa-calendar"></i> <span>${escapeDailyHtml(getSaoPauloDateDisplay())}</span>`;
    }
    renderDailyPlayedIntervalBanner();
    if (!listEl) return;

    if (!dailyPlayedSongsStore.songs || dailyPlayedSongsStore.songs.length === 0) {
      listEl.innerHTML = `<div class="daily-played-empty">Aguardando a próxima música tocar na programação ao vivo...</div>`;
      return;
    }

    listEl.innerHTML = dailyPlayedSongsStore.songs.map((item) => {
      const heartClass = item.liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
      const btnClass = item.liked ? 'daily-played-like-btn liked' : 'daily-played-like-btn';
      const safeId = escapeDailyHtml(item.id);
      const safeTrack = `${escapeDailyHtml(item.cantor)} — ${escapeDailyHtml(item.musica)}`;
      const safeHora = escapeDailyHtml(item.hora);
      const progDisplay = cleanProgramName(item.programa || '') || cleanProgramName(currentProgramName) || 'Brasil Líder FM';
      const safeProg = escapeDailyHtml(progDisplay);
      return `
        <div class="daily-played-row" data-song-id="${safeId}">
          <span class="daily-played-time">${safeHora}</span>
          <div class="daily-played-info">
            <div class="daily-played-program" title="${safeProg}"><span>${safeProg}</span></div>
            <span class="daily-played-track" title="${safeTrack}">${safeTrack}</span>
          </div>
          <button
            type="button"
            class="${btnClass}"
            aria-label="${item.liked ? 'Remover curtida' : 'Curtir música'}"
            onclick="window.toggleDailyPlayedSongLike && window.toggleDailyPlayedSongLike('${safeId}')"
          >
            <i class="${heartClass}"></i>
          </button>
        </div>
      `;
    }).join('');
  }

  function checkDailySongsRollover(): boolean {
    const todayKey = getSaoPauloDateKey();
    if (dailyPlayedSongsStore.dateKey !== todayKey) {
      dailyPlayedSongsStore = { dateKey: todayKey, songs: [] };
      dailyLikedKeysSet = new Set<string>();
      saveDailyLikedKeys(dailyLikedKeysSet);
      saveDailyPlayedSongs();
      renderDailyPlayedSongsPanel();
      return true;
    }
    return false;
  }

  async function syncDailyPlayedSongsFromServer() {
    try {
      const res = await fetch('/api/radio/daily-songs', { cache: 'no-store' });
      if (!res.ok) return;
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (!contentType.includes('application/json')) return;
      const srv: any = await res.json();
      if (!srv || !srv.dateKey || !Array.isArray(srv.songs)) return;
      const todayKey = getSaoPauloDateKey();
      const targetDateKey = srv.dateKey === todayKey ? todayKey : srv.dateKey;
      if (dailyPlayedSongsStore.dateKey !== targetDateKey) {
        dailyPlayedSongsStore = { dateKey: targetDateKey, songs: [] };
        dailyLikedKeysSet = loadDailyLikedKeys();
      }
      const existingProgByKey = new Map<string, string>();
      for (const ex of dailyPlayedSongsStore.songs) {
        if (ex && ex.programa) {
          existingProgByKey.set(getTrackLikeKey(ex.cantor, ex.musica), cleanProgramName(ex.programa));
        }
      }
      const validServer: DailyPlayedSongItem[] = srv.songs
        .filter((s: any) => s && s.cantor && s.musica && s.hora && isMusicaRealValida(s.cantor, s.musica))
        .map((s: any) => {
          const lk = getTrackLikeKey(s.cantor, s.musica);
          const srvProg = s.programa ? cleanProgramName(String(s.programa)) : '';
          return {
            id: String(s.id || `srv_${lk}_${s.hora}`),
            cantor: String(s.cantor).trim(),
            musica: String(s.musica).trim(),
            hora: String(s.hora).trim(),
            programa: srvProg || existingProgByKey.get(lk) || cleanProgramName(currentProgramName) || '',
            liked: dailyLikedKeysSet.has(lk)
          };
        });
      if (validServer.length > 0) {
        const merged = [...validServer];
        const seenMerged = new Set(validServer.map((s) => `${getTrackLikeKey(s.cantor, s.musica)}::${s.hora}`));
        for (const localItem of dailyPlayedSongsStore.songs) {
          const mk = `${getTrackLikeKey(localItem.cantor, localItem.musica)}::${localItem.hora}`;
          if (!seenMerged.has(mk) && isMusicaRealValida(localItem.cantor, localItem.musica)) {
            seenMerged.add(mk);
            merged.push(localItem);
          }
        }
        dailyPlayedSongsStore.songs = merged.slice(0, 250);
        saveDailyPlayedSongs();
        renderDailyPlayedSongsPanel();
      }
    } catch {}
  }

  function registrarMusicaTocadaDoDia(hora: string, cantor: string, musica: string, programa: string = '') {
    checkDailySongsRollover();
    if (!isMusicaRealValida(cantor, musica)) return;
    const cleanCantor = cantor.trim();
    const cleanMusica = musica.trim();
    const cleanProg = cleanProgramName(programa || currentProgramName || '');
    const top = dailyPlayedSongsStore.songs[0];
    if (
      top &&
      top.cantor.toLowerCase() === cleanCantor.toLowerCase() &&
      top.musica.toLowerCase() === cleanMusica.toLowerCase()
    ) {
      if (!top.programa && cleanProg) {
        top.programa = cleanProg;
        saveDailyPlayedSongs();
        renderDailyPlayedSongsPanel();
      }
      return;
    }
    const id = `dps_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const lk = getTrackLikeKey(cleanCantor, cleanMusica);
    dailyPlayedSongsStore.songs.unshift({
      id,
      cantor: cleanCantor,
      musica: cleanMusica,
      hora,
      programa: cleanProg,
      liked: dailyLikedKeysSet.has(lk)
    });
    saveDailyPlayedSongs();
    renderDailyPlayedSongsPanel();
  }

  window.toggleDailyPlayedSongLike = (songId: string) => {
    checkDailySongsRollover();
    const found = dailyPlayedSongsStore.songs.find((s) => s.id === songId);
    if (!found) return;
    found.liked = !found.liked;
    const lk = getTrackLikeKey(found.cantor, found.musica);
    if (found.liked) {
      dailyLikedKeysSet.add(lk);
    } else {
      dailyLikedKeysSet.delete(lk);
    }
    saveDailyLikedKeys(dailyLikedKeysSet);
    saveDailyPlayedSongs();
    const trackLabel = `${found.cantor} - ${found.musica}`;
    if (found.liked) {
      adicionarMusicaCurtida(trackLabel);
    } else {
      removerMusicaCurtida(trackLabel);
    }
    renderDailyPlayedSongsPanel();
  };

  let historicoTocouIndex = 0;
  function getNextHistoricoTocouAs(): TrackPlayedHistoryItem | null {
    if (historicoMusicasTocadas.length === 0) {
      return null;
    }
    const item = historicoMusicasTocadas[historicoTocouIndex % historicoMusicasTocadas.length];
    historicoTocouIndex = (historicoTocouIndex + 1) % historicoMusicasTocadas.length;
    return item;
  }

  const PEDIDOS_NOMES_POOL = [
    { nome: 'Mariana Silva', cidade: 'São Paulo - SP', para: 'Carlos e toda família' },
    { nome: 'Lucas Mendes', cidade: 'Campinas - SP', para: 'os amigos da faculdade' },
    { nome: 'Juliana Costa', cidade: 'Santos - SP', para: 'seu grande amor Rafael' },
    { nome: 'Fernando Rocha', cidade: 'Belo Horizonte - MG', para: 'todos os ouvintes da rádio' },
    { nome: 'Camila Oliveira', cidade: 'Rio de Janeiro - RJ', para: 'seus pais com muito carinho' },
    { nome: 'Rodrigo Alves', cidade: 'Curitiba - PR', para: 'a galera do futebol' },
    { nome: 'Beatriz Martins', cidade: 'Sorocaba - SP', para: 'sua melhor amiga Amanda' },
    { nome: 'Gabriel Souza', cidade: 'Ribeirão Preto - SP', para: 'sua namorada Larissa' },
    { nome: 'Patricia Ramos', cidade: 'Porto Alegre - RS', para: 'o esposo Daniel e filhos' },
    { nome: 'Rafael Nogueira', cidade: 'Goiânia - GO', para: 'a turma do pedal' },
    { nome: 'Aline Ferreira', cidade: 'Fortaleza - CE', para: 'todos da equipe de trabalho' },
    { nome: 'Thiago Barbosa', cidade: 'Salvador - BA', para: 'os conterrâneos da Bahia' },
    { nome: 'Carla Dias', cidade: 'Florianópolis - SC', para: 'o marido Thiago' },
    { nome: 'Marcelo Pires', cidade: 'Brasília - DF', para: 'a galera de Águas Claras' },
    { nome: 'Renata Castro', cidade: 'Recife - PE', para: 'sua mãe dona Helena' },
    { nome: 'Bruno Carvalho', cidade: 'Manaus - AM', para: 'o grupo de amigos de Manaus' },
    { nome: 'Vanessa Lima', cidade: 'Vitória - ES', para: 'o noivo André' },
    { nome: 'Diego Monteiro', cidade: 'Cuiabá - MT', para: 'a comitiva pantaneira' },
    { nome: 'Larissa Moura', cidade: 'Natal - RN', para: 'toda galera de Ponta Negra' },
    { nome: 'Gustavo Farias', cidade: 'Campo Grande - MS', para: 'os parceiros de fazenda' },
    { nome: 'Fernanda Cardoso', cidade: 'João Pessoa - PB', para: 'sua irmã Priscila' },
    { nome: 'Eduardo Guimarães', cidade: 'Maceió - AL', para: 'a família reunida no almoço' },
    { nome: 'Tatiane Ribeiro', cidade: 'Teresina - PI', para: 'o namorado Vinícius' },
    { nome: 'Felipe Santana', cidade: 'Aracaju - SE', para: 'os colegas do escritório' },
    { nome: 'Sabrina Correia', cidade: 'São Luís - MA', para: 'sua mãe dona Socorro' },
    { nome: 'Alexandre Vieira', cidade: 'Belém - PA', para: 'a galera do Remo e Paysandu' },
    { nome: 'Bianca Antunes', cidade: 'Porto Velho - RO', para: 'o esposo Rodrigo' },
    { nome: 'Danilo Pacheco', cidade: 'Macapá - AP', para: 'todos os ouvintes da Líder' },
    { nome: 'Monique Duarte', cidade: 'Palmas - TO', para: 'sua prima Bianca' },
    { nome: 'Caio Magalhães', cidade: 'Boa Vista - RR', para: 'os amigos do churrasco' },
    { nome: 'Jessica Borges', cidade: 'Rio Branco - AC', para: 'seus avós queridos' },
    { nome: 'Leonardo Freitas', cidade: 'Osasco - SP', para: 'a esposa Amanda e os filhos' },
    { nome: 'Priscila Cavalcanti', cidade: 'Santo André - SP', para: 'todos os motoristas de aplicativo' },
    { nome: 'Vinicius Prado', cidade: 'São Bernardo - SP', para: 'a galera da academia' },
    { nome: 'Daniela Rezende', cidade: 'São Caetano - SP', para: 'sua filha Sofia' },
    { nome: 'Henrique Macedo', cidade: 'Guarulhos - SP', para: 'os companheiros de estrada' },
    { nome: 'Renan Peixoto', cidade: 'Jundiaí - SP', para: 'sua noiva Bruna' },
    { nome: 'Leticia Vasconcelos', cidade: 'Piracicaba - SP', para: 'os amigos da Agronomia' },
    { nome: 'Marcos Vinicius', cidade: 'Bauru - SP', para: 'sua esposa Fabiana' },
    { nome: 'Debora Siqueira', cidade: 'Marília - SP', para: 'o pai Francisco' },
    { nome: 'Igor Medeiros', cidade: 'Presidente Prudente - SP', para: 'a turma do sertanejo' },
    { nome: 'Thais Fontes', cidade: 'Franca - SP', para: 'sua mãe Rosana' },
    { nome: 'Vitor Hugo', cidade: 'Taubaté - SP', para: 'a galera do Vale do Paraíba' },
    { nome: 'Carolina Teles', cidade: 'São José dos Campos - SP', para: 'o esposo Marcos' },
    { nome: 'Guilherme Toledo', cidade: 'Niterói - RJ', para: 'os amigos de Icaraí' },
    { nome: 'Talita Aguiar', cidade: 'Petrópolis - RJ', para: 'seus pais com carinho' },
    { nome: 'Cristiano Brandão', cidade: 'Juiz de Fora - MG', para: 'os amigos de Minas' },
    { nome: 'Fabiana Morais', cidade: 'Uberlândia - MG', para: 'sua filha Yasmin' },
    { nome: 'Andreia Queiroz', cidade: 'Uberaba - MG', para: 'o marido Paulo' },
    { nome: 'Otavio Barros', cidade: 'Londrina - PR', para: 'a turma do cafezinho' },
    { nome: 'Flavia Guedes', cidade: 'Maringá - PR', para: 'sua melhor amiga Camila' },
    { nome: 'Leandro Pires', cidade: 'Ponta Grossa - PR', para: 'todos os caminhoneiros da rota' },
    { nome: 'Michele Paiva', cidade: 'Caxias do Sul - RS', para: 'a família e amigos da serra' },
    { nome: 'Fabricio Dornelles', cidade: 'Pelotas - RS', para: 'o pai seu Valdir' },
    { nome: 'Luana Dorneles', cidade: 'Santa Maria - RS', para: 'os colegas de faculdade' },
    { nome: 'Rogerio Maia', cidade: 'Joinville - SC', para: 'a esposa Claudia' },
    { nome: 'Kelly Cristina', cidade: 'Blumenau - SC', para: 'a galera da empresa' },
    { nome: 'Samuel Matos', cidade: 'Itajaí - SC', para: 'o irmão Lucas' },
    { nome: 'Cintia Neves', cidade: 'Chapecó - SC', para: 'sua tia Ivone' },
    { nome: 'Wagner Tavares', cidade: 'Anápolis - GO', para: 'os amigos do futebol' },
    { nome: 'Erica Camargo', cidade: 'Rio Verde - GO', para: 'o namorado Mateus' },
    { nome: 'Mauricio Couto', cidade: 'Feira de Santana - BA', para: 'os familiares em Feira' },
    { nome: 'Gisele Fonseca', cidade: 'Vitória da Conquista - BA', para: 'sua mãe dona Rita' },
    { nome: 'Silvia Godoy', cidade: 'Ilhéus - BA', para: 'a galera da praia' },
    { nome: 'Emerson Abreu', cidade: 'Juazeiro - BA', para: 'os ouvintes ribeirinhos' },
    { nome: 'Natalia Viana', cidade: 'Caruaru - PE', para: 'o noivo Tiago' },
    { nome: 'Everton Sobral', cidade: 'Petrolina - PE', para: 'a família do Vale do São Francisco' },
    { nome: 'Elaine Maciel', cidade: 'Olinda - PE', para: 'os amigos do carnaval' },
    { nome: 'Paulo Sergio', cidade: 'Campina Grande - PB', para: 'os conterrâneos do Maior São João' },
    { nome: 'Raquel Batista', cidade: 'Mossoró - RN', para: 'sua mãe Marinalva' },
    { nome: 'Hudson Silveira', cidade: 'Sobral - CE', para: 'os amigos de Sobral' },
    { nome: 'Adriana Meireles', cidade: 'Juazeiro do Norte - CE', para: 'a mãe e o pai' },
    { nome: 'Anderson Lira', cidade: 'Parnaíba - PI', para: 'os amigos do litoral' },
    { nome: 'Simone Rocha', cidade: 'Imperatriz - MA', para: 'o esposo Jorge' },
    { nome: 'Claudio Miranda', cidade: 'Caxias - MA', para: 'todos de Caxias ligados na rádio' },
    { nome: 'Mirella Albuquerque', cidade: 'Arapiraca - AL', para: 'sua irmã Denise' },
    { nome: 'Valter Sampaio', cidade: 'Itabaiana - SE', para: 'a família no interior' },
    { nome: 'Katia Regina', cidade: 'Lagarto - SE', para: 'o marido Claudemir' },
    { nome: 'Ronaldo Esteves', cidade: 'Santarém - PA', para: 'os amigos do Tapajós' },
    { nome: 'Viviane Peçanha', cidade: 'Marabá - PA', para: 'os colegas de enfermagem' },
    { nome: 'Jonas Cordeiro', cidade: 'Castanhal - PA', para: 'a esposa Simone' },
    { nome: 'Sandra Mara', cidade: 'Parintins - AM', para: 'a galera do Boi Bumbá' },
    { nome: 'Gilberto Naves', cidade: 'Itacoatiara - AM', para: 'todos os parentes ribeirinhos' },
    { nome: 'Regiane Arruda', cidade: 'Ji-Paraná - RO', para: 'o namorado Clayton' },
    { nome: 'Marilza Prado', cidade: 'Ariquemes - RO', para: 'os filhos Lucas e Gabriel' },
    { nome: 'Celso Portela', cidade: 'Santana - AP', para: 'a turma da pesca esportiva' },
    { nome: 'Valquiria Gusmão', cidade: 'Araguaína - TO', para: 'a mãe dona Francisca' },
    { nome: 'Helio Campelo', cidade: 'Gurupi - TO', para: 'os parceiros de estrada' },
    { nome: 'Solange Pinheiro', cidade: 'Rondonópolis - MT', para: 'o esposo Marcos' },
    { nome: 'Ademir Dantas', cidade: 'Sinop - MT', para: 'todos do Nortão de Mato Grosso' },
    { nome: 'Glaucia Benites', cidade: 'Dourados - MS', para: 'os amigos de Dourados' },
    { nome: 'Waldir Antunes', cidade: 'Três Lagoas - MS', para: 'a família do MS' },
    { nome: 'Bruna Castilho', cidade: 'Taguatinga - DF', para: 'a galera de Taguá' },
    { nome: 'Jose Carlos', cidade: 'Ceilândia - DF', para: 'os ouvintes fieis da Líder FM' },
    { nome: 'Mirian Albuquerque', cidade: 'Montes Claros - MG', para: 'o esposo Robson' },
    { nome: 'Edivaldo Ferraz', cidade: 'Governador Valadares - MG', para: 'a família no Vale do Rio Doce' },
    { nome: 'Cintia Alcantara', cidade: 'Ipatinga - MG', para: 'os colegas de plantão' },
    { nome: 'Nelson Fagundes', cidade: 'Volta Redonda - RJ', para: 'a galera do Sul Fluminense' },
    { nome: 'Tania Mara', cidade: 'Campos dos Goytacazes - RJ', para: 'o neto Arthur' },
    { nome: 'Moacir Cerqueira', cidade: 'Macaé - RJ', para: 'todos os trabalhadores de Macaé' },
    { nome: 'Silvana Toledo', cidade: 'São José do Rio Preto - SP', para: 'as filhas Amanda e Bianca' },
    { nome: 'Roberto Albuquerque', cidade: 'Itu - SP', para: 'os parceiros de corrida' },
    { nome: 'Valdirene Matos', cidade: 'Indaiatuba - SP', para: 'o esposo Valmir' },
    { nome: 'Claudinei Farias', cidade: 'Limeira - SP', para: 'a família reunida no almoço' },
    { nome: 'Marcio Meirelles', cidade: 'Barueri - SP', para: 'a equipe de tecnologia' },
    { nome: 'Eliana Fonseca', cidade: 'Cotia - SP', para: 'sua mãe dona Cida' },
    { nome: 'Josiane Carvalho', cidade: 'Suzano - SP', para: 'o marido Marcelo' },
    { nome: 'Edson Batista', cidade: 'Mogi das Cruzes - SP', para: 'os amigos do sítio' },
    { nome: 'Helena Paes', cidade: 'Praia Grande - SP', para: 'todos os banhistas e amigos' },
    { nome: 'Cássio Moreira', cidade: 'Itanhaém - SP', para: 'a esposa Luciana' },
    { nome: 'Renata Beltrão', cidade: 'Búzios - RJ', para: 'os amigos da Região dos Lagos' },
    { nome: 'Jandir Salles', cidade: 'Nova Friburgo - RJ', para: 'os serranos da serra carioca' },
    { nome: 'Luciana Queiroz', cidade: 'Teresópolis - RJ', para: 'sua avó Conceição' },
    { nome: 'Wagner Antunes', cidade: 'São Gonçalo - RJ', para: 'os colegas do transporte' },
    { nome: 'Almir Guimarães', cidade: 'Duque de Caxias - RJ', para: 'a esposa Sandra' },
    { nome: 'Janaina Fontes', cidade: 'Nova Iguaçu - RJ', para: 'as amigas de infância' },
    { nome: 'Sérgio Damasceno', cidade: 'Contagem - MG', para: 'a rapaziada da metalúrgica' },
    { nome: 'Priscila Dornas', cidade: 'Betim - MG', para: 'o esposo Cleber' },
    { nome: 'Flávio Magno', cidade: 'Sete Lagoas - MG', para: 'os amigos da pescaria' },
    { nome: 'Vera Lúcia', cidade: 'Poços de Caldas - MG', para: 'todos os turistas e conterrâneos' },
    { nome: 'Tiago Bernardes', cidade: 'Divinópolis - MG', para: 'sua mãe Geralda' },
    { nome: 'Clara Meirelles', cidade: 'Pouso Alegre - MG', para: 'o namorado Fábio' },
    { nome: 'Rodrigo Linhares', cidade: 'Varginha - MG', para: 'os companheiros de cafezal' },
    { nome: 'Lorena Castro', cidade: 'Canoas - RS', para: 'os tios de Porto Alegre' },
    { nome: 'Rogério Vargas', cidade: 'Novo Hamburgo - RS', para: 'o pessoal da fábrica' },
    { nome: 'Marlene Becker', cidade: 'São Leopoldo - RS', para: 'o neto Bernardo' },
    { nome: 'Cristiano Schmitt', cidade: 'Passo Fundo - RS', para: 'os amigos do chimarrão' },
    { nome: 'Denise Rangel', cidade: 'Uruguaiana - RS', para: 'a família da fronteira' },
    { nome: 'Marcos Vinhal', cidade: 'Cascavel - PR', para: 'os amigos do agronegócio' },
    { nome: 'Rosana Kuster', cidade: 'Guarapuava - PR', para: 'o esposo Adalberto' },
    { nome: 'Paulo Henrique', cidade: 'Foz do Iguaçu - PR', para: 'todos da Tríplice Fronteira' },
    { nome: 'Bárbara Silveira', cidade: 'Toledo - PR', para: 'as amigas de enfermagem' },
    { nome: 'Douglas Antenor', cidade: 'Criciúma - SC', para: 'os torcedores do Tigre' },
    { nome: 'Marina Hoffmann', cidade: 'Lages - SC', para: 'a família serrana' },
    { nome: 'Geraldo Bentes', cidade: 'Tubarão - SC', para: 'o filho Guilherme' },
    { nome: 'Joana Prado', cidade: 'Brusque - SC', para: 'o esposo Marcos' }
  ];

  let voxhdStreamInfo = {
    streamStatus: '',
    bitrate: '',
    sampleRate: '',
    listeners: '',
    listenerPeak: '',
    avgPlayTime: '',
    streamName: '',
    streamGenre: ''
  };

  function stripBlocoArtifacts(text: string): string {
    return (text || '')
      .replace(/\.(mp3|m4a|aac|ogg|wav)\b/gi, '')
      .replace(/_/g, ' ')
      .replace(/[-–•|/]*\s*\bblocos?[\s_\-]*\d*\b/gi, '')
      .replace(/[-–•|/]*\s*\bbl[\s_\-]*\d+\b/gi, '')
      .replace(/\bblocos?\d*\b/gi, '')
      .replace(/[-–•|/]*\s*bloco\s*\d*/gi, '')
      .replace(/\s*[-–|/:]+\s*$/, '')
      .replace(/^\s*[-–|/:]+\s*/, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getMusicaECantorAtualReal(): { cantor: string; musica: string } {
    if (hasRecognizedSong && recognizedArtistName && recognizedSongName) {
      const rArt = stripBlocoArtifacts(recognizedArtistName);
      const rSng = stripBlocoArtifacts(recognizedSongName);
      if (isMusicaRealValida(rArt, rSng)) {
        return { cantor: rArt, musica: rSng };
      }
    }

    const cantor = stripBlocoArtifacts(currentArtistName || '');
    const musica = stripBlocoArtifacts(currentSongName || '');
    if (isMusicaRealValida(cantor, musica)) {
      return { cantor, musica };
    }

    if (dailyPlayedSongsStore.songs && dailyPlayedSongsStore.songs.length > 0) {
      const latestDaily = dailyPlayedSongsStore.songs.find((s) => isMusicaRealValida(s.cantor, s.musica));
      if (latestDaily) {
        return {
          cantor: stripBlocoArtifacts(latestDaily.cantor),
          musica: stripBlocoArtifacts(latestDaily.musica)
        };
      }
    }

    const curTrack = RADIO_PLAYLIST[currentPlaylistIndex] || RADIO_PLAYLIST[0];
    if (curTrack && curTrack.artist && curTrack.name && isMusicaRealValida(curTrack.artist, curTrack.name)) {
      return { cantor: stripBlocoArtifacts(curTrack.artist), musica: stripBlocoArtifacts(curTrack.name) };
    }
    return { cantor: 'Bruno Mars', musica: 'Locked Out of Heaven' };
  }

  let currentPedidoTrackIndex = 0;
  let lastSongKeyForPedido = '';

  function buildLocutorPhraseForSong(cantor: string, musica: string, pessoa: { nome: string; cidade: string; para: string }, slotIndex: number): string {
    const combo = normBreakText(`${cantor} ${musica}`);
    let phrases: string[] = [];

    if (/remix|dj|club|dance|beat|party|electronic|house/.test(combo)) {
      phrases = [
        `Aumenta o volume do rádio que ${musica} na batida contagiante de ${cantor} chegou para animar o seu dia!`,
        `Na pista da Brasil Líder FM, esse som eletrizante de ${cantor} faz todo mundo vibrar junto com ${musica}!`
      ];
    } else if (/chuva|lagrima|lágrima|rain|saudade|chorar|cry|tempo|lonely|mess/.test(combo)) {
      phrases = [
        `Sente a emoção de ${musica} na voz marcante de ${cantor} — uma canção que toca fundo o coração!`,
        `Clima perfeito para abrir o coração e cantar cada verso de ${musica}, sucesso inesquecível de ${cantor}!`
      ];
    } else if (/amor|love|heart|coracao|coração|paixao|paixão|kiss|beijo|forever|sempre|baby|you/.test(combo)) {
      phrases = [
        `Momento romântico no ar! ${musica} com ${cantor} embala os corações apaixonados aqui na Brasil Líder FM!`,
        `Essa declaração musical tem endereço certo: ${musica} de ${cantor} chega cheia de carinho na sua companhia!`
      ];
    } else if (/gospel|deus|god|jesus|fe|fé|louvor|oracao|oração|graca|graça|benção|bencao|gloria|glória/.test(combo)) {
      phrases = [
        `Palavra de fé e esperança em forma de canção: ouça ${musica} na voz abençoada de ${cantor}!`,
        `Momento de paz e gratidão na Brasil Líder FM com esse lindo louvor: ${musica}, de ${cantor}!`
      ];
    } else if (/rock|pop|guitar|band|metal|punk|live|stone|queen|bon jovi|oasis|coldplay|u2|kid abelha|legiao|titans|paralamas/.test(combo)) {
      phrases = [
        `Clássico que atravessa gerações! Solta o som com ${musica} de ${cantor} no comando da nossa programação!`,
        `Pura energia no estúdio da Brasil Líder FM! Esse hino ${musica} de ${cantor} nunca sai de moda!`
      ];
    } else if (/sertanejo|country|viola|modao|modão|cowboy|bruto|fazenda|rancho|jorge|henrique|gusttavo|marilia|luan|bruno|zeze|chitaozinho/.test(combo)) {
      phrases = [
        `Segura o coração, Brasil! Toca o modão apaixonado ${musica} na interpretação de ${cantor}!`,
        `De ${pessoa.cidade} direto para os estúdios da Líder FM: hora de cantar alto ${musica} com ${cantor}!`
      ];
    } else if (/forro|forró|pagode|samba|festa|alegria|sol|verao|verão|danca|dança/.test(combo)) {
      phrases = [
        `Astral lá em cima! ${musica} com ${cantor} traz o melhor clima de alegria e boas vibrações para você!`,
        `Ninguém fica parado quando toca ${musica} de ${cantor} ao vivo aqui na Rádio Brasil Líder FM!`
      ];
    } else {
      phrases = [
        `Alô ${pessoa.cidade}! A programação musical da Brasil Líder FM atende esse pedido especial com ${musica} de ${cantor}!`,
        `Sintonizados na melhor do Brasil! Curta cada acorde de ${musica}, sucesso consagrado de ${cantor}!`
      ];
    }

    const base = phrases[slotIndex % phrases.length];
    const intro = slotIndex === 0
      ? `Alô Brasil Líder! "${base}" — pediu e dedicou para ${pessoa.para}`
      : `Mais um carinho no ar! "${base}" — ofereceu especialmente para ${pessoa.para}`;
    return intro;
  }

  let pedidoMusicalRotateTimer: any = null;

  function isReporterBrasilNewsOnAir(): boolean {
    const liveTexts = [
      currentProgramName,
      currentLedPlayedProgram,
      currentVoxhdCleanTitle
    ];
    return liveTexts.some((txt) => /rep[oó]rter\s*brasil(\s*news)?/i.test(String(txt || '')));
  }

  function renderPedidoMusicalTicker() {
    const track = $('pedidoMusicalTickerTrack') || $('top3LikedTickerTrack');
    if (!track) return;

    if (radioInInterval || isReporterBrasilNewsOnAir()) {
      track.innerHTML = `
        <span class="pedido-musical-item" style="display:inline-flex; align-items:center; gap:8px;">
          <span style="color:#ffd700; font-weight:900;">⏸️</span>
          <strong style="color:#ffd700; font-weight:900; letter-spacing:0.6px;">DAMOS UMA PAUSA MAIS JÁ JÁ VOLTAREMOS</strong>
        </span>
      `;
      return;
    }

    const { cantor, musica } = getMusicaECantorAtualReal();
    const cleanCantor = stripBlocoArtifacts(cantor);
    const cleanMusica = stripBlocoArtifacts(musica);
    if (!isMusicaRealValida(cleanCantor, cleanMusica)) return;
    const songKey = `${cleanCantor} - ${cleanMusica}`;

    if (songKey !== lastSongKeyForPedido && lastSongKeyForPedido !== '') {
      currentPedidoTrackIndex = (currentPedidoTrackIndex + 1) % PEDIDOS_NOMES_POOL.length;
    }
    lastSongKeyForPedido = songKey;

    const idx1 = currentPedidoTrackIndex % PEDIDOS_NOMES_POOL.length;
    const p1 = PEDIDOS_NOMES_POOL[idx1];
    const frase1 = buildLocutorPhraseForSong(cleanCantor, cleanMusica, p1, 0);

    const buildDedicationHtml = (p: { nome: string; cidade: string; para: string }, locutorFrase: string) => `
      <span class="pedido-musical-item" style="display:inline-flex; align-items:center; gap:8px;">
        <span style="color:#00ff88; font-weight:900;">★</span>
        <strong style="color:var(--yellow); font-weight:800;">${escapeDailyHtml(p.nome)} (${escapeDailyHtml(p.cidade)})</strong>
        <span style="color:#ffffff;">pediu</span>
        <strong style="color:#00ff88; font-weight:800;">${escapeDailyHtml(cleanMusica)}</strong>
        <span style="color:#cbd5e1;">de</span>
        <strong style="color:#38bdf8; font-weight:800;">${escapeDailyHtml(cleanCantor)}</strong>
        <span style="color:#e2e8f0; font-style:italic;">— 🎙️ ${escapeDailyHtml(locutorFrase)}</span>
      </span>
    `;

    track.innerHTML = buildDedicationHtml(p1, frase1);
  }

  if (!pedidoMusicalRotateTimer) {
    pedidoMusicalRotateTimer = setInterval(() => {
      currentPedidoTrackIndex = (currentPedidoTrackIndex + 1) % PEDIDOS_NOMES_POOL.length;
      renderPedidoMusicalTicker();
    }, 120000);
  }

  const OFFICIAL_PROGRAM_DISPLAY_MAP: Record<string, string> = {
    'diante do altar': 'Diante do Altar',
    'gospel retro': 'Gospel Retrô',
    'sertanejo classea': 'Sertanejo Classe A',
    'sertanejo classe a': 'Sertanejo Classe A',
    'bau sertanejo': 'Baú Sertanejo',
    'avenida brasil retro': 'Avenida Brasil Retrô',
    'avenida brasil': 'Avenida Brasil Retrô',
    'jornal reporter brasil news': 'Jornal Repórter Brasil News',
    'retro hits': 'Retrô Hits',
    '80s pop': '80s Pop',
    'pop': 'Pop',
    'cidade love': 'Cidade Love',
    'music pop': 'Music Pop',
    'nitro music': 'Nitro Music',
    'pop play': 'Pop Play',
    'pop show': 'Pop Show',
    'vibe mix': 'Vibe Mix',
    'vib mix': 'Vibe Mix',
    'top play': 'Top Play',
    'lovenejo': 'Love Nejo',
    'love nejo': 'Love Nejo',
    'love music': 'Love Music',
    'love songs': 'Love Songs',
    'nostalgia 90': 'Nostalgia 90',
    'nostalgia90': 'Nostalgia 90',
    'adoracao sertaneja': 'Adoração Sertaneja',
    'arena sertaneja': 'Arena Sertaneja',
    'a vez do brasil': 'A Vez do Brasil',
    'mais brasil': 'Mais Brasil',
    'caldeirao musical': 'Caldeirão Musical',
    'cavalo veio': 'Cavalo Véio',
    'dance revolution': 'Dance Revolution',
    'estacao do forro': 'Estação do Forró',
    'estacao louvor': 'Estação Louvor',
    'review gospel': 'Review Gospel',
    'gospel review': 'Review Gospel',
    'macho vei': 'Macho Véi',
    'sabadao vip': 'Sabadão VIP',
    'the music off time': 'The Music Off Time',
    'mpb': 'MPB',
    'manha de fe': 'Manhã de Fé',
    'mundo country': 'Mundo Country',
    'sertanejo classic': 'Sertanejo Classic',
    'jornal reporter news': 'Jornal Repórter News',
    'jornal cafe com noticias': 'Jornal Café com Notícias',
    'na pegada': 'Na Pegada',
    'retro music flash': 'Retrô Music Flash',
    'forro brasilis': 'Forró Brasílis',
    'hits mania': 'Hits Mania',
    'top mundo': 'Top Mundo',
    'estacao do pop rock': 'Estação do Pop Rock',
    'pop mix fim de semana': 'Pop Mix Fim de Semana',
    'pop mix fds': 'Pop Mix Fim de Semana',
    'pop mix': 'Pop Mix'
  };

  function cleanProgramName(raw: string): string {
    const namedTrack = resolveClientMpbTrackMeta(raw);
    if (namedTrack) return namedTrack.program;
    const cleaned = stripBlocoArtifacts(raw);
    if (!cleaned) return '';
    const norm = normBreakText(cleaned);
    const sortedEntries = Object.entries(OFFICIAL_PROGRAM_DISPLAY_MAP).sort((a, b) => b[0].length - a[0].length);
    for (const [key, label] of sortedEntries) {
      if (norm === key) return label;
      if (norm.startsWith(`${key} `)) {
        const suffix = cleaned.slice(key.length).trim()
          .replace(/\bfds\b/gi, 'Fim de Semana')
          .replace(/\bfim de semana\b/gi, 'Fim de Semana');
        return suffix ? `${label} ${suffix}` : label;
      }
    }
    return cleaned;
  }

  let ledCycleTimer: any = null;
  let ledCyclePhase: 'programa' | 'pause1' | 'tocando' | 'pause2' | 'hora' | 'pause3' | 'saudacao_led' | 'pause4' | 'estacao_led' | 'pause5' | 'stream_info_led' | 'pause6' | 'intervalo_led' = 'programa';
  let currentLedCycleKey = '';
  let ledGreetingPhraseIdx = 0;
  let justReturnedFromIntervalUntil = 0;
  let spLedWeather: { tempText: string; iconHtml: string } = {
    tempText: '',
    iconHtml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" style="display:block; flex-shrink:0;"><circle cx="12" cy="12" r="5" fill="#ffd700"/><g stroke="#ffd700" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.1" y2="19.1"/><line x1="17.7" y1="6.3" x2="19.1" y2="4.9"/><line x1="4.9" y1="19.1" x2="6.3" y2="17.7"/></g></svg>'
  };

  function getSpWeatherInlineSvg(wmoCode: number): string {
    if (wmoCode >= 95) {
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" style="display:block; flex-shrink:0;"><path d="M6 15a4 4 0 0 1 0-8 5 5 0 0 1 9.7-1.2A3.5 3.5 0 0 1 18 15H6z" fill="#cbd5e1"/><polygon points="12,15 9,20 12,20 10.5,23 15.5,18 12.5,18" fill="#ffd700"/></svg>';
    }
    if ((wmoCode >= 51 && wmoCode <= 67) || (wmoCode >= 80 && wmoCode <= 82)) {
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" style="display:block; flex-shrink:0;"><path d="M6 14a4 4 0 0 1 0-8 5 5 0 0 1 9.7-1.2A3.5 3.5 0 0 1 18 14H6z" fill="#cbd5e1"/><line x1="8" y1="17" x2="7" y2="21" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="17" x2="11" y2="21" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="17" x2="15" y2="21" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>';
    }
    if (wmoCode >= 1 && wmoCode <= 48) {
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" style="display:block; flex-shrink:0;"><circle cx="8" cy="8" r="3.5" fill="#ffd700"/><path d="M7 17a3.5 3.5 0 0 1 0-7 4.5 4.5 0 0 1 8.6-1A3 3 0 0 1 17 17H7z" fill="#e2e8f0"/></svg>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" style="display:block; flex-shrink:0;"><circle cx="12" cy="12" r="5" fill="#ffd700"/><g stroke="#ffd700" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="6.3" y2="6.3"/><line x1="17.7" y1="17.7" x2="19.1" y2="19.1"/><line x1="17.7" y1="6.3" x2="19.1" y2="4.9"/><line x1="4.9" y1="19.1" x2="6.3" y2="17.7"/></g></svg>';
  }

  async function refreshSpLedWeather() {
    try {
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-23.548&longitude=-46.636&current=temperature_2m,weather_code&timezone=America/Sao_Paulo');
      if (r.ok) {
        const d: any = await r.json();
        const t = d?.current?.temperature_2m;
        const wc = Number(d?.current?.weather_code ?? 0);
        if (typeof t === 'number' && !isNaN(t)) {
          spLedWeather = {
            tempText: `${Math.round(t)}°C`,
            iconHtml: getSpWeatherInlineSvg(wc)
          };
        }
      }
    } catch {}
  }
  void refreshSpLedWeather();
  setInterval(refreshSpLedWeather, 10 * 60 * 1000);

  const NOTIF_ICON_URL = '/api/image-proxy?url=' + encodeURIComponent('https://image.singular.live/ac460c37840392a53fe5eb678e5f993d/images/6bfuHHblscTbvXLTnnB369_w1920h2025.png') + '&cat=crest';
  let programNotifEnabled = false;
  let lastNotifiedOfficialProgram = '';
  let programNotifBootstrapped = false;
  let radioStateBootstrapped = false;
  let lastIntervalNotifAt = 0;
  let lastIntervalReturnNotifAt = 0;
  let notifSwRegistration: ServiceWorkerRegistration | null = null;

  async function ensureNotifServiceWorker(): Promise<ServiceWorkerRegistration | null> {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
    try {
      let reg: ServiceWorkerRegistration | undefined = notifSwRegistration || await navigator.serviceWorker.getRegistration('/sw.js');
      if (!reg) {
        reg = await navigator.serviceWorker.register('/sw.js');
      }
      notifSwRegistration = reg || null;
      if (reg && !reg.active) {
        const readyReg = await Promise.race<ServiceWorkerRegistration | null>([
          navigator.serviceWorker.ready,
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 2500))
        ]);
        if (readyReg) {
          notifSwRegistration = readyReg;
          return readyReg;
        }
      }
      return reg || null;
    } catch {
      return null;
    }
  }

  function showNotifStatusToast(message: string, actionUrl?: string) {
    try {
      let toast = document.getElementById('radioNotifToast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'radioNotifToast';
        toast.style.cssText = 'position:fixed;bottom:92px;right:16px;z-index:100020;background:#0f172a;color:#ffffff;border:1.5px solid #00ff88;border-radius:12px;padding:10px 14px;font-size:12px;font-weight:700;max-width:320px;box-shadow:0 10px 28px rgba(0,0,0,0.4);transition:opacity 0.25s ease;';
        document.body.appendChild(toast);
      }
      if (actionUrl) {
        toast.innerHTML = `<div>${escapeDailyHtml(message)}</div><a href="${escapeDailyHtml(actionUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;margin-top:6px;padding:4px 10px;border-radius:8px;background:#00ff88;color:#052e16;font-weight:900;font-size:11px;text-decoration:none;">Abrir em nova guia para notificar na barra</a>`;
      } else {
        toast.textContent = message;
      }
      toast.style.opacity = '1';
      toast.style.display = 'block';
      clearTimeout((toast as any).__hideTimer);
      (toast as any).__hideTimer = setTimeout(() => {
        if (toast) toast.style.opacity = '0';
        setTimeout(() => { if (toast) toast.style.display = 'none'; }, 260);
      }, actionUrl ? 7500 : 4200);
    } catch {}
  }

  try {
    const savedPref = localStorage.getItem('radio_program_notif_enabled');
    if (savedPref === '1') {
      programNotifEnabled = true;
    } else if (savedPref === '0') {
      programNotifEnabled = false;
    } else {
      programNotifEnabled = typeof Notification !== 'undefined' && Notification.permission === 'granted';
    }
  } catch {}

  function playGentleProgramAlertChime() {
    try {
      const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const playTone = (freq: number, start: number, dur: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(0.06, now + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      };
      playTone(587.33, 0, 0.14);
      playTone(880.0, 0.12, 0.22);
      setTimeout(() => { try { ctx.close(); } catch {} }, 600);
    } catch {}
  }

  function showInAppProgramBanner(title: string, body: string, iconUrl: string, centerOnPc: boolean = true) {
    try {
      let banner = document.getElementById('radioProgramAlertBanner');
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'radioProgramAlertBanner';
        document.body.appendChild(banner);
      }
      const isPc = window.innerWidth > 768 && centerOnPc;
      if (isPc) {
        banner.style.cssText = 'position:fixed;top:50%;left:50%;right:auto;bottom:auto;transform:translate(-50%,-50%) scale(1);z-index:100025;background:linear-gradient(135deg,#071633,#0c234d);color:#ffffff;border:2px solid #00ff88;border-radius:18px;padding:18px 22px;width:min(440px,calc(100vw - 32px));box-shadow:0 22px 54px rgba(0,0,0,0.65),0 0 28px rgba(0,255,136,0.28);display:flex;align-items:center;gap:14px;transition:opacity 0.28s ease, transform 0.28s ease;';
      } else {
        banner.style.cssText = 'position:fixed;top:76px;left:50%;right:auto;bottom:auto;transform:translateX(-50%);z-index:100025;background:linear-gradient(135deg,#071633,#0c234d);color:#ffffff;border:1.5px solid #00ff88;border-radius:16px;padding:12px 14px;width:min(360px,calc(100vw - 20px));box-shadow:0 16px 38px rgba(0,0,0,0.48);display:flex;align-items:center;gap:12px;transition:opacity 0.28s ease, transform 0.28s ease;';
      }
      banner.innerHTML = `
        <img src="${iconUrl}" alt="Brasil Líder FM" style="width:${isPc ? '50px' : '42px'};height:${isPc ? '50px' : '42px'};border-radius:12px;object-fit:cover;flex-shrink:0;border:1.5px solid rgba(255,223,0,0.55);" />
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
            <span style="width:8px;height:8px;border-radius:50%;background:#00ff88;box-shadow:0 0 8px #00ff88;display:inline-block;"></span>
            <span style="font-size:${isPc ? '11px' : '10px'};font-weight:900;color:#ffdf00;letter-spacing:0.6px;text-transform:uppercase;">${escapeDailyHtml(title)}</span>
          </div>
          <div style="font-size:${isPc ? '15.5px' : '12.5px'};font-weight:800;color:#ffffff;line-height:1.3;word-break:break-word;">${escapeDailyHtml(body)}</div>
        </div>
        <button type="button" aria-label="Fechar aviso" onclick="const b=document.getElementById('radioProgramAlertBanner');if(b){b.style.display='none';}" style="background:rgba(255,255,255,0.14);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:12px;">
          <i class="fa-solid fa-xmark"></i>
        </button>
      `;
      banner.style.display = 'flex';
      banner.style.opacity = '1';
      clearTimeout((banner as any).__hideTimer);
      (banner as any).__hideTimer = setTimeout(() => {
        if (!banner) return;
        banner.style.opacity = '0';
        setTimeout(() => { if (banner) banner.style.display = 'none'; }, 300);
      }, 6500);
    } catch {}
  }

  function syncProgramNotifButtonUI() {
    // Botões de Avisos Ativos / Avisos ON removidos da interface conforme solicitado
  }
  syncProgramNotifButtonUI();

  async function dispatchDevicePushNotification(title: string, body: string, tag: string, iconUrl: string) {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const opts: any = {
      body,
      icon: iconUrl,
      badge: iconUrl,
      tag,
      renotify: true,
      silent: false,
      vibrate: [180, 70, 180],
      requireInteraction: false,
      data: { url: window.location.href }
    };

    try {
      const reg = await ensureNotifServiceWorker();
      if (reg && reg.active && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, opts);
        return;
      }
      if ('serviceWorker' in navigator) {
        const readyReg = await Promise.race<ServiceWorkerRegistration | null>([
          navigator.serviceWorker.ready,
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 2000))
        ]);
        if (readyReg && typeof readyReg.showNotification === 'function') {
          await readyReg.showNotification(title, opts);
          return;
        }
      }
    } catch {}

    try {
      new Notification(title, opts);
    } catch {}
  }

  window.toggleProgramNotifications = async () => {
    const turningOn = !programNotifEnabled;
    if (!turningOn) {
      programNotifEnabled = false;
      programNotifBootstrapped = true;
      radioStateBootstrapped = true;
      try { localStorage.setItem('radio_program_notif_enabled', '0'); } catch {}
      syncProgramNotifButtonUI();
      showNotifStatusToast('Notificações pausadas.');
      return;
    }

    // Solicita permissão SINCRONAMENTE antes de qualquer await para preservar o gesto do usuário no celular
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {}
    }

    await ensureNotifServiceWorker();

    programNotifEnabled = true;
    programNotifBootstrapped = true;
    radioStateBootstrapped = true;
    try { localStorage.setItem('radio_program_notif_enabled', '1'); } catch {}
    syncProgramNotifButtonUI();

    const perm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    const isInIframe = (() => {
      try { return window.self !== window.top; } catch { return true; }
    })();

    if (perm === 'granted') {
      showNotifStatusToast('Notificações ativadas na barra do celular e computador!');
    } else if (perm === 'denied' && isInIframe) {
      showNotifStatusToast('O navegador bloqueou notificações dentro desta janela incorporada.', window.location.href);
    } else if (perm === 'denied') {
      showNotifStatusToast('Libere "Notificações" nas configurações deste site no navegador para aparecer na barra do celular.');
    } else {
      showNotifStatusToast('Avisos ativados! Você receberá alertas na barra do dispositivo.');
    }
    void notifyProgramStarted(currentProgramName || 'Brasil Líder FM 87,9', true);
  };

  async function notifyProgramStarted(
    programRaw: string,
    isTestActivation: boolean = false,
    customTitle?: string,
    customBody?: string
  ) {
    const cleaned = cleanProgramName(programRaw || '');
    if (!cleaned || (!isTestActivation && !isOfficialRadioProgram(cleaned))) return;
    if (!programNotifBootstrapped && !isTestActivation) {
      programNotifBootstrapped = true;
      lastNotifiedOfficialProgram = cleaned;
      return;
    }
    if (!isTestActivation && cleaned === lastNotifiedOfficialProgram) return;
    lastNotifiedOfficialProgram = cleaned;

    const title = customTitle || 'Brasil Líder FM 87,9 — No Ar Agora';
    const body = customBody || (isTestActivation
      ? `Avisos ativados! Programa no ar: ${cleaned}`
      : `Começou agora: ${cleaned}`);

    if (!programNotifEnabled) return;
    playGentleProgramAlertChime();

    try {
      if ('mediaSession' in navigator && typeof (window as any).MediaMetadata === 'function') {
        navigator.mediaSession.metadata = new (window as any).MediaMetadata({
          title: cleaned,
          artist: 'Rádio Brasil Líder FM 87,9',
          album: 'Programação Ao Vivo',
          artwork: [{ src: NOTIF_ICON_URL, sizes: '512x512', type: 'image/png' }]
        });
      }
    } catch {}

    await dispatchDevicePushNotification(
      title,
      body,
      `program-start-${cleaned.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      NOTIF_ICON_URL
    );
  }

  const NEWS_NOTIF_INTERVAL_MS = 30 * 60 * 1000;
  let newsNotifBootstrapped = false;
  const seenNewsHeadlineKeys = new Set<string>();
  const pendingNewsNotifQueue: Array<{ source: string; title: string }> = [];
  const latestNewsFallbackQueue: Array<{ source: string; title: string }> = [];
  let newsFallbackCursor = 0;
  let lastNewsNotifSentAt = (() => {
    try {
      const saved = Number(localStorage.getItem('radio_last_news_notif_ts') || '0');
      return isFinite(saved) && saved > 0 ? saved : 0;
    } catch {
      return 0;
    }
  })();

  function maybeDispatchPeriodicNewsNotif(allowFallback: boolean = true) {
    if (!programNotifEnabled || !newsNotifBootstrapped) return;
    const now = Date.now();
    if (lastNewsNotifSentAt > 0 && now - lastNewsNotifSentAt < NEWS_NOTIF_INTERVAL_MS) return;

    let picked: Array<{ source: string; title: string }> = [];
    if (pendingNewsNotifQueue.length > 0) {
      picked = pendingNewsNotifQueue.splice(0, 2);
    } else if (allowFallback && latestNewsFallbackQueue.length > 0) {
      const first = latestNewsFallbackQueue[newsFallbackCursor % latestNewsFallbackQueue.length];
      newsFallbackCursor = (newsFallbackCursor + 1) % latestNewsFallbackQueue.length;
      picked = [first];
      if (latestNewsFallbackQueue.length > 1) {
        const second = latestNewsFallbackQueue[newsFallbackCursor % latestNewsFallbackQueue.length];
        newsFallbackCursor = (newsFallbackCursor + 1) % latestNewsFallbackQueue.length;
        if (second && second.title !== first.title) picked.push(second);
      }
    }

    if (picked.length === 0) return;

    lastNewsNotifSentAt = now;
    try { localStorage.setItem('radio_last_news_notif_ts', String(now)); } catch {}

    const rawBody = picked
      .map((p) => `${p.source}: ${p.title}`)
      .join(' • ');
    const summaryBody = rawBody.length > 180 ? `${rawBody.slice(0, 177)}...` : rawBody;

    void dispatchDevicePushNotification(
      'Brasil Líder FM • Giro de Notícias',
      summaryBody,
      `news-digest-${now}`,
      NOTIF_ICON_URL
    );
  }

  function processIncomingNewsForNotif(sourceLabel: string, items: any[]) {
    if (!Array.isArray(items) || items.length === 0) return;
    const cleanSource = String(sourceLabel || 'Última Notícia').trim();
    for (const item of items.slice(0, 6)) {
      const rawT = typeof item === 'string'
        ? item.replace(/<[^>]+>/g, ' ')
        : (item?.title || item?.titulo || '');
      const norm = stripBlocoArtifacts(String(rawT || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
      if (norm.length < 14) continue;
      if (!latestNewsFallbackQueue.some((e) => e.title === norm)) {
        latestNewsFallbackQueue.unshift({ source: cleanSource, title: norm });
        if (latestNewsFallbackQueue.length > 18) latestNewsFallbackQueue.pop();
      }
      const key = `${cleanSource}::${norm.toLowerCase().slice(0, 90)}`;
      if (!seenNewsHeadlineKeys.has(key)) {
        seenNewsHeadlineKeys.add(key);
        if (seenNewsHeadlineKeys.size > 1500) {
          const oldest = seenNewsHeadlineKeys.values().next().value;
          if (oldest) seenNewsHeadlineKeys.delete(oldest);
        }
        if (newsNotifBootstrapped && !pendingNewsNotifQueue.some((e) => e.title === norm)) {
          pendingNewsNotifQueue.push({ source: cleanSource, title: norm });
          if (pendingNewsNotifQueue.length > 24) pendingNewsNotifQueue.shift();
        }
      }
    }
    if (newsNotifBootstrapped) {
      maybeDispatchPeriodicNewsNotif(false);
    }
  }
  setInterval(() => maybeDispatchPeriodicNewsNotif(true), 60 * 1000);

  function getBrazilSeasonLedInfo(): { seasonName: string; phrase: string } {
    const now = new Date();
    let month = now.getMonth() + 1;
    let day = now.getDate();
    try {
      const spParts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(now).split('-');
      if (spParts.length === 3) {
        month = parseInt(spParts[1], 10);
        day = parseInt(spParts[2], 10);
      }
    } catch {}
    const md = month * 100 + day;

    let seasonName = 'PRIMAVERA';
    let phrases: string[] = [];

    if (md >= 1221 || md <= 319) {
      seasonName = 'VERÃO';
      phrases = [
        'Dias ensolarados e energia lá em cima na Rádio Brasil Líder FM!',
        'Verão com os maiores sucessos, muita praia, alegria e música boa!',
        'Hidrate-se e curta o melhor ritmo do verão 24 horas no ar!',
        'Calor, alto-astral e a trilha sonora perfeita do seu verão!',
        'No verão brasileiro, a Rádio Brasil Líder FM acompanha você em todo lugar!'
      ];
    } else if (md >= 320 && md <= 620) {
      seasonName = 'OUTONO';
      phrases = [
        'Clima ameno e seleção especial de sucessos neste outono!',
        'O charme do outono combina com grandes clássicos na Brasil Líder FM!',
        'Tardes agradáveis com música de qualidade e informação em tempo real!',
        'Estação de renovação: aproveite cada momento ao som da Brasil Líder!',
        'Outono no Brasil com muito aconchego e os melhores hits para você!'
      ];
    } else if (md >= 621 && md <= 921) {
      seasonName = 'INVERNO';
      phrases = [
        'Para aquecer o inverno, os melhores sucessos tocam na Brasil Líder FM!',
        'Frio lá fora e música quente 24 horas no ar para você!',
        'Café quentinho e a melhor programação do rádio neste inverno!',
        'No inverno brasileiro, sinta o abraço musical da Rádio Brasil Líder!',
        'Noites frias com grandes clássicos românticos e companhia ao vivo!'
      ];
    } else {
      seasonName = 'PRIMAVERA';
      phrases = [
        'Estação das flores! A primavera traz cor, leveza e muita música boa!',
        'Primavera no ar com sucessos vibrantes na Rádio Brasil Líder FM!',
        'Tempo de florescer, sorrir e curtir a melhor programação 24 horas!',
        'A beleza da primavera embala o seu dia na Rádio Brasil Líder FM!',
        'Primavera cheia de vida, esperança e grandes hits para você!'
      ];
    }

    const fiveHourSlot = Math.floor(Date.now() / (5 * 3600 * 1000)) % phrases.length;
    return { seasonName, phrase: phrases[fiveHourSlot] };
  }

  function getLedSaudacaoPorHorario(): string {
    const agora = new Date();
    const horaNum = parseInt(
      new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        hour12: false
      }).format(agora),
      10
    );
    const h = isNaN(horaNum) ? agora.getHours() : horaNum;

    let frases: string[] = [];
    if (h >= 5 && h < 12) {
      frases = [
        'A Rádio Brasil Líder deseja para você uma ótima manhã!',
        'Bom dia! Comece a sua manhã com os maiores sucessos na Rádio Brasil Líder FM!',
        'Que a sua manhã seja produtiva e cheia de alegria na Rádio Brasil Líder!'
      ];
    } else if (h >= 12 && h < 18) {
      frases = [
        'A Rádio Brasil Líder deseja para você uma ótima tarde!',
        'Boa tarde! Música boa e informação ao vivo na Rádio Brasil Líder FM!',
        'Aproveite a sua tarde na melhor companhia da Rádio Brasil Líder!'
      ];
    } else if (h >= 18 && h < 24) {
      frases = [
        'A Rádio Brasil Líder deseja para você uma ótima noite!',
        'Boa noite! Relaxe e curta grandes sucessos na Rádio Brasil Líder FM!',
        'Sua noite com os maiores clássicos e notícias na Rádio Brasil Líder!'
      ];
    } else {
      frases = [
        'A Rádio Brasil Líder deseja para você uma ótima madrugada!',
        'Boa madrugada! Seguimos 24 horas ao vivo com você na Rádio Brasil Líder FM!',
        'Na madrugada, a melhor seleção musical toca na Rádio Brasil Líder!'
      ];
    }

    const frase = frases[ledGreetingPhraseIdx % frases.length];
    ledGreetingPhraseIdx = (ledGreetingPhraseIdx + 1) % frases.length;
    return frase;
  }

  // Atualiza continuamente o anel circular de progresso ao redor do botão Play/Pause (#playerPlayProgressCircle)
  const PLAY_RING_CIRCUMFERENCE = 2 * Math.PI * 21; // r=21 => ~131.95
  setInterval(() => {
    const circleEl = document.getElementById('playerPlayProgressCircle') as SVGCircleElement | null;
    if (!circleEl) return;
    const active = getActiveAudio();
    if (active && active.duration && isFinite(active.duration) && active.duration > 0 && !active.paused) {
      const ratio = Math.min(1, Math.max(0, active.currentTime / active.duration));
      const offset = PLAY_RING_CIRCUMFERENCE * (1 - ratio);
      circleEl.style.strokeDasharray = `${PLAY_RING_CIRCUMFERENCE.toFixed(2)}`;
      circleEl.style.strokeDashoffset = `${offset.toFixed(2)}`;
    } else if (!isPlaying) {
      circleEl.style.strokeDasharray = `${PLAY_RING_CIRCUMFERENCE.toFixed(2)}`;
      circleEl.style.strokeDashoffset = `${PLAY_RING_CIRCUMFERENCE.toFixed(2)}`;
    }
  }, 100);

  let activeLedAnimationCleanup: (() => void) | null = null;

  function startLedSequenceCycle(forceRestart: boolean = false, startAtPhase: 'programa' | 'tocando' | 'intervalo_led' | 'retorno_led' = 'programa') {
    const trackInfoEl = $('playerTrackInfo');
    const trackContainer = $('playerLedTrack');
    const textEl = $('playerLedText');
    if (!trackInfoEl || !trackContainer || !textEl) return;

    // Durante o intervalo comercial, trava a chave de ciclo para impedir que trocas de vinhetas ou polling reiniciem a frase no meio do LED
    if (radioInInterval && currentLedCycleKey === 'LED_INT_INTERVALO' && ledCycleTimer) {
      return;
    }

    const ledRawSource = currentLedPlayedProgram || currentProgramName || '';
    const progClean = cleanProgramName(ledRawSource) || 'Brasil Líder FM 87,9';
    const isOfficialNow = !radioInInterval && Boolean(currentVoxhdIsOfficialProgram || (isRealVoxhdTitle(ledRawSource) && isOfficialRadioProgram(ledRawSource)));
    const restanteClean = stripBlocoArtifacts(currentVoxhdCleanTitle || ledRawSource || 'Brasil Líder FM 87,9');
    const recArtistRaw = hasRecognizedSong && recognizedArtistName ? recognizedArtistName : currentArtistName || '';
    const recSongRaw = hasRecognizedSong && recognizedSongName ? recognizedSongName : currentSongName || '';
    const recArtistClean = stripBlocoArtifacts(recArtistRaw);
    const recSongClean = stripBlocoArtifacts(recSongRaw);
    const hasRecognizedNow = !radioInInterval && isMusicaRealValida(recArtistClean, recSongClean);
    const musicKey = hasRecognizedNow ? `${recArtistClean} - ${recSongClean}` : 'NONE';
    const intervalTag = radioInInterval ? 'INT' : (Date.now() < justReturnedFromIntervalUntil ? 'RET' : 'LIVE');
    const cycleKey = radioInInterval
      ? 'LED_INT_INTERVALO'
      : `LED_${intervalTag}_${isOfficialNow ? 'PROG' : 'REST'}_${progClean.toUpperCase()}__${restanteClean.toUpperCase()}__SONG_${musicKey.toUpperCase()}`;
    if (!forceRestart && currentLedCycleKey === cycleKey && ledCycleTimer) {
      return;
    }
    currentLedCycleKey = cycleKey;

    if (activeLedAnimationCleanup) {
      activeLedAnimationCleanup();
      activeLedAnimationCleanup = null;
    }
    if (ledCycleTimer) {
      clearTimeout(ledCycleTimer);
      ledCycleTimer = null;
    }

    const triggerSingleScrollPass = (htmlContent: string, charLen: number, onPassFinished: () => void) => {
      if (activeLedAnimationCleanup) {
        activeLedAnimationCleanup();
        activeLedAnimationCleanup = null;
      }
      if (ledCycleTimer) {
        clearTimeout(ledCycleTimer);
        ledCycleTimer = null;
      }

      trackContainer.classList.remove('marquee-active', 'led-single-pass');
      textEl.style.animation = 'none';
      trackInfoEl.innerHTML = htmlContent;
      void textEl.offsetWidth;

      const measuredTextWidth = Math.max(textEl.scrollWidth || 0, (charLen + 10) * 8);
      const containerWidth = trackContainer.clientWidth || 280;
      const passSec = Math.max(10, Math.min(30, Math.round((measuredTextWidth + containerWidth) / 56)));
      textEl.style.setProperty('--led-pass-duration', `${passSec}s`);
      textEl.style.setProperty('--led-duration', `${passSec}s`);
      textEl.style.animation = `ledTickerMarquee ${passSec}s linear 1 forwards`;
      trackContainer.classList.add('led-single-pass');

      let finished = false;
      const finishOnce = () => {
        if (finished) return;
        finished = true;
        if (activeLedAnimationCleanup) {
          activeLedAnimationCleanup();
          activeLedAnimationCleanup = null;
        }
        if (ledCycleTimer) {
          clearTimeout(ledCycleTimer);
          ledCycleTimer = null;
        }
        onPassFinished();
      };

      const onAnimEnd = (ev: AnimationEvent) => {
        if (ev.target === textEl) {
          finishOnce();
        }
      };
      textEl.addEventListener('animationend', onAnimEnd);
      activeLedAnimationCleanup = () => {
        textEl.removeEventListener('animationend', onAnimEnd);
      };

      ledCycleTimer = setTimeout(() => {
        finishOnce();
      }, (passSec + 0.5) * 1000);
    };

    const runPhase = (phase: 'programa' | 'tocando' | 'clima_sp' | 'hora' | 'a_seguir' | 'intervalo_led' | 'retorno_led') => {
      ledCyclePhase = phase === 'a_seguir' ? 'saudacao_led' : (phase === 'clima_sp' || phase === 'retorno_led' ? 'programa' : phase);
      if (activeLedAnimationCleanup) {
        activeLedAnimationCleanup();
        activeLedAnimationCleanup = null;
      }
      if (ledCycleTimer) {
        clearTimeout(ledCycleTimer);
        ledCycleTimer = null;
      }

      const activeSource = currentLedPlayedProgram || currentProgramName || '';
      const progCleanNow = cleanProgramName(activeSource) || 'Brasil Líder FM 87,9';
      const progNow = progCleanNow.toUpperCase();
      const officialActive = !radioInInterval && Boolean(currentVoxhdIsOfficialProgram || (isRealVoxhdTitle(activeSource) && isOfficialRadioProgram(activeSource)));
      const restTitleNow = (stripBlocoArtifacts(currentVoxhdCleanTitle || activeSource || 'Brasil Líder FM 87,9') || 'BRASIL LÍDER FM 87,9').toUpperCase();

      const artNow = stripBlocoArtifacts(hasRecognizedSong && recognizedArtistName ? recognizedArtistName : currentArtistName || '');
      const sngNow = stripBlocoArtifacts(hasRecognizedSong && recognizedSongName ? recognizedSongName : currentSongName || '');
      const hasValidMusicNow = !radioInInterval && isMusicaRealValida(artNow, sngNow);

      const nextProgClean = cleanProgramName(nextDifferentProgramName || nextIntervalProgramName || '');
      const hasNextDifferent = Boolean(
        nextProgClean &&
        normBreakText(nextProgClean) !== normBreakText(progCleanNow)
      );

      if (phase === 'intervalo_led' && radioInInterval) {
        const phrase = getCurrentIntervalPhrase() || 'Estamos no intervalo comercial, já voltamos!';
        const horaSeguirLed = nextDifferentProgramTime ? ` ÀS ${nextDifferentProgramTime}` : '';
        const nextSuffix = nextProgClean ? ` • A SEGUIR: ${nextProgClean.toUpperCase()}${horaSeguirLed}` : '';
        const txtMsg = `${phrase.toUpperCase()}${nextSuffix}`;
        const htmlMsg = `<span style="color:#ffdf00; font-weight:900; margin-right:6px;">INTERVALO:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(txtMsg)}</span>`;
        triggerSingleScrollPass(htmlMsg, txtMsg.length + 12, () => {
          runPhase(spLedWeather.tempText ? 'clima_sp' : 'hora');
        });
        return;
      }

      if (phase === 'retorno_led' && Date.now() < justReturnedFromIntervalUntil && !radioInInterval) {
        const retTxt = officialActive
          ? `${progNow} • BRASIL LÍDER FM 87,9 AO VIVO!`
          : 'BRASIL LÍDER FM 87,9 AO VIVO!';
        const htmlMsg = `<span style="color:#00ff88; font-weight:900; margin-right:6px;">VOLTAMOS À PROGRAMAÇÃO:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(retTxt)}</span>`;
        triggerSingleScrollPass(htmlMsg, retTxt.length + 26, () => {
          runPhase(hasValidMusicNow ? 'tocando' : 'programa');
        });
        return;
      }

      if (phase === 'tocando' && hasValidMusicNow) {
        const musicFormatted = `${artNow.toUpperCase()} - ${sngNow.toUpperCase()}`;
        const htmlMsg = `<span style="color:#ffd700; font-weight:900; margin-right:6px;">TOCANDO AGORA:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(musicFormatted)}</span>`;
        triggerSingleScrollPass(htmlMsg, musicFormatted.length + 16, () => {
          runPhase(spLedWeather.tempText ? 'clima_sp' : 'hora');
        });
        return;
      }

      if (phase === 'clima_sp' && spLedWeather.tempText) {
        const climaTxt = `SÃO PAULO: ${spLedWeather.tempText}`;
        const htmlMsg = `<span style="display:inline-flex; align-items:center; gap:6px; line-height:1; vertical-align:middle;"><span style="display:inline-flex; align-items:center; flex-shrink:0;">${spLedWeather.iconHtml}</span><span style="display:inline-flex; align-items:center; color:#38bdf8; font-weight:900; line-height:1;">CLIMA SP:</span><span style="display:inline-flex; align-items:center; color:#ffffff; font-weight:800; line-height:1;">${escapeDailyHtml(climaTxt)}</span></span>`;
        triggerSingleScrollPass(htmlMsg, climaTxt.length + 12, () => {
          runPhase('hora');
        });
        return;
      }

      if (phase === 'hora') {
        let horaStr = '';
        try {
          horaStr = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(new Date(getSyncedScheduleNowMs()));
        } catch {
          const d = new Date();
          horaStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        }
        const htmlMsg = `<span style="color:#38bdf8; font-weight:900; margin-right:6px;">HORA CERTA:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(horaStr)}</span>`;
        triggerSingleScrollPass(htmlMsg, horaStr.length + 12, () => {
          if (radioInInterval) {
            runPhase('intervalo_led');
          } else {
            runPhase(hasNextDifferent ? 'a_seguir' : 'programa');
          }
        });
        return;
      }

      if (phase === 'a_seguir' && hasNextDifferent) {
        const horaSeguir = nextDifferentProgramTime ? ` • ÀS ${nextDifferentProgramTime}` : '';
        const aSeguirTxt = `${nextProgClean.toUpperCase()}${horaSeguir}`;
        const htmlMsg = `<span style="color:#00ff88; font-weight:900; margin-right:6px;">A SEGUIR:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(aSeguirTxt)}</span>`;
        triggerSingleScrollPass(htmlMsg, aSeguirTxt.length + 11, () => {
          runPhase(radioInInterval ? 'intervalo_led' : (Date.now() < justReturnedFromIntervalUntil ? 'retorno_led' : 'programa'));
        });
        return;
      }

      if (radioInInterval) {
        runPhase('intervalo_led');
        return;
      }

      // Fase 'programa': 15 programas oficiais -> "PROGRAMA: ..."; o restante -> "TOCANDO AGORA: ..."
      if (officialActive) {
        const htmlMsg = `<span style="color:#00ff88; font-weight:900; margin-right:6px;">PROGRAMA:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(progNow)}</span>`;
        triggerSingleScrollPass(htmlMsg, progNow.length + 12, () => {
          runPhase(hasValidMusicNow ? 'tocando' : (spLedWeather.tempText ? 'clima_sp' : 'hora'));
        });
      } else {
        const htmlMsg = `<span style="color:#ffd700; font-weight:900; margin-right:6px;">TOCANDO AGORA:</span> <span style="color:#ffffff; font-weight:800;">${escapeDailyHtml(restTitleNow)}</span>`;
        triggerSingleScrollPass(htmlMsg, restTitleNow.length + 16, () => {
          runPhase(hasValidMusicNow ? 'tocando' : (spLedWeather.tempText ? 'clima_sp' : 'hora'));
        });
      }
    };

    const initialPhase =
      radioInInterval ? 'intervalo_led'
      : (startAtPhase === 'retorno_led' && Date.now() < justReturnedFromIntervalUntil) ? 'retorno_led'
      : (startAtPhase === 'tocando' && hasRecognizedNow) ? 'tocando'
      : 'programa';
    runPhase(initialPhase);
  }

  function updatePlayerLed(cantor: string, musica: string) {
    let cleanCantor = (cantor || 'Brasil Líder FM').trim();
    let cleanMusica = (musica || 'Ao Vivo 24h').trim();
    if (
      cleanCantor.toLowerCase().includes('vinheta') ||
      cleanMusica.toLowerCase().includes('vinheta') ||
      isIntervaloTrack(cleanCantor, cleanMusica)
    ) {
      cleanCantor = 'Brasil Líder FM';
      cleanMusica = '24 Horas No Ar';
    }
    currentArtistName = cleanCantor;
    currentSongName = cleanMusica;

    const titleStrongEl = $('playerTitleName');
    const prevSongTextEl = $('playerPrevSongText');
    const dotEl = $('ledStatusDot');

    const formatted = `${currentArtistName.toUpperCase()} - ${currentSongName.toUpperCase()}`;

    // Toda vez que sair uma música e entrar outra, o botão curtir do player não fica travado/clicado
    const isVinhetaMeta = formatted.includes('VINHETA') || formatted.includes('24 HORAS NO AR');
    let songChanged = false;
    if (formatted !== lastPlayedSongKey) {
      songChanged = true;
      if (
        lastPlayedSongKey &&
        !lastPlayedSongKey.includes('AO VIVO 24H') &&
        !lastPlayedSongKey.toLowerCase().includes('conectando') &&
        !lastPlayedSongKey.includes('CARREGANDO') &&
        !lastPlayedSongKey.includes('VINHETA') &&
        !lastPlayedSongKey.includes('PODCAST') &&
        !lastPlayedSongKey.toUpperCase().includes('MODELO') &&
        !lastPlayedSongKey.includes('7626') &&
        !lastPlayedSongKey.includes('11978') &&
        !lastPlayedSongKey.toUpperCase().includes('MASCULINO') &&
        !lastPlayedSongKey.toUpperCase().includes('FEMININO') &&
        !lastPlayedSongKey.toUpperCase().includes('BRASIL LÍDER') &&
        !lastPlayedSongKey.toUpperCase().includes('BRASIL LIDER')
      ) {
        let pCantor = '';
        let pMusica = '';
        if (lastPlayedSongKey.includes(' - ')) {
          const parts = lastPlayedSongKey.split(' - ');
          pCantor = parts[0].trim();
          pMusica = parts.slice(1).join(' - ').trim();
        } else {
          pMusica = lastPlayedSongKey.trim();
        }

        if (isMusicaRealValida(pCantor, pMusica)) {
          previousPlayedTrack = lastPlayedSongKey;
          try { localStorage.setItem('radio_previous_played_track', previousPlayedTrack); } catch {}

          const agora = new Date();
          const horaStr = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit'
          }).format(agora);
          adicionarHistoricoTocouAs(horaStr, pCantor, pMusica);
        }
      }
      if (!isVinhetaMeta) {
        lastPlayedSongKey = formatted;
      }
      renderPedidoMusicalTicker();
    }

    metadataTocandoAgora = formatted;

    if (prevSongTextEl) {
      prevSongTextEl.innerText = previousPlayedTrack;
    }
    if (titleStrongEl) {
      titleStrongEl.innerHTML = `<span style="color:#ffd700; font-size:11px; font-weight:900; letter-spacing:0.5px; margin-right:6px;">VOCÊ OUVIU:</span> <span id="playerPrevSongText" style="color:var(--text, #ffffff); font-size:12px; font-weight:700;">${previousPlayedTrack}</span>`;
      const metaTop = titleStrongEl.closest('.player-meta-top') as HTMLElement;
      if (metaTop) {
        metaTop.style.display = 'flex';
        metaTop.style.justifyContent = 'center';
        metaTop.style.alignItems = 'center';
        metaTop.style.width = '100%';
        metaTop.style.textAlign = 'center';
      }
    }

    if (dotEl) {
      dotEl.style.background = '#00ff88';
      dotEl.style.boxShadow = '0 0 8px #00ff88';
    }

    const statusEl = $('playerStatus');
    if (statusEl && isPlaying) {
      const displaySong = (currentSongName && currentSongName !== 'Ao Vivo 24h' && !currentSongName.toLowerCase().includes('conectando'))
        ? currentSongName.toUpperCase()
        : (currentArtistName && currentArtistName !== 'Brasil Líder FM' ? `${currentArtistName} - ${currentSongName}`.toUpperCase() : 'BRASIL LÍDER FM');
      statusEl.innerHTML = `<span class="dot"></span> ${displaySong}`;
      statusEl.title = formatted;
    }

    if (!radioInInterval) {
      startLedSequenceCycle(songChanged, songChanged && isMusicaRealValida(cleanCantor, cleanMusica) ? 'tocando' : 'programa');
    }
    configMediaSession();
  }

  window.setRadioMetadata = (cantor: string, musica: string) => {
    updatePlayerLed(cantor, musica);
  };

  let feedbackToastTimeout: any = null;

  window.avaliarMusica = (tipo: 'curtir' | 'descurtir') => {
    let musicaNome = (currentSongName || '').trim();
    let cantorNome = (currentArtistName || '').trim();

    // Se a música ainda estiver com nome genérico, tenta obter do LED
    if (!musicaNome || musicaNome === 'Ao Vivo 24h' || musicaNome.toLowerCase().includes('conectando')) {
      const ledText = ($('playerTrackInfo')?.innerText || '').trim();
      if (ledText && ledText !== 'CARREGANDO METADADOS...' && !ledText.toLowerCase().includes('streamlock')) {
        if (ledText.includes(' - ')) {
          const parts = ledText.split(' - ');
          cantorNome = parts[0].trim();
          musicaNome = parts.slice(1).join(' - ').trim();
        } else {
          musicaNome = ledText;
        }
      } else {
        musicaNome = 'Programação Musical Brasil Líder FM';
      }
    }

    const btnCurtir = $('btnCurtirMusica');
    let isCurtido = false;

    if (btnCurtir) {
      const isAlreadyLiked = btnCurtir.classList.contains('active');
      if (isAlreadyLiked) {
        btnCurtir.classList.remove('active');
        isCurtido = false;
      } else {
        btnCurtir.classList.add('active');
        isCurtido = true;
      }
    }

    const toast = $('musicFeedbackToast');
    const toastMsg = $('musicFeedbackMsg');
    const toastIcon = $('musicFeedbackIcon');
    if (toast && toastMsg && toastIcon) {
      if (feedbackToastTimeout) clearTimeout(feedbackToastTimeout);
      const displayTrack = cantorNome && musicaNome ? `${cantorNome} - ${musicaNome}` : (musicaNome || cantorNome || 'Música');
      toast.classList.remove('dislike');

      if (isCurtido) {
        toast.classList.add('like');
        toastIcon.className = 'fa-solid fa-thumbs-up';
        toastMsg.textContent = `Você curtiu: ${displayTrack}`;
        adicionarMusicaCurtida(displayTrack);
      } else {
        toast.classList.remove('like');
        toastIcon.className = 'fa-regular fa-thumbs-up';
        toastMsg.textContent = `Você desfez o curtir: ${displayTrack}`;
        removerMusicaCurtida(displayTrack);
      }

      toast.classList.add('show');
      feedbackToastTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 3500);
    }
  };

  function setPlaying() {
    isPlaying = true;
    isReconnecting = false;
    const icon = $('playerIcon');
    const status = $('playerStatus');
    const bar = $('radioPlayerBar') || document.querySelector('.player-bar');
    if (bar) bar.classList.add('is-playing');
    if (icon) icon.className = 'fa-solid fa-pause';
    if (status) {
      const displaySong = (currentSongName && currentSongName !== 'Ao Vivo 24h' && !currentSongName.toLowerCase().includes('conectando'))
        ? currentSongName.toUpperCase()
        : 'AO VIVO';
      status.innerHTML = `<span class="dot"></span> ${displaySong}`;
      status.style.color = 'var(--green-2)';
    }
  }

  function setPaused() {
    isPlaying = false;
    isReconnecting = false;
    const icon = $('playerIcon');
    const status = $('playerStatus');
    const bar = $('radioPlayerBar') || document.querySelector('.player-bar');
    if (bar) {
      bar.classList.remove('is-playing');
      bar.classList.remove('is-vinheta');
    }
    if (icon) icon.className = 'fa-solid fa-play';
    if (status) {
      status.innerHTML = 'PAUSADO';
      status.style.color = 'var(--text-3)';
    }
    updatePlayerProgressRing();
  }

  function setReconnecting() {
    isReconnecting = true;
    const icon = $('playerIcon');
    const status = $('playerStatus');
    if (icon) icon.className = 'fa-solid fa-spinner fa-spin';
    if (status) {
      status.innerHTML = '<span class="dot" style="background:var(--yellow)"></span> CONECTANDO...';
      status.style.color = 'var(--yellow)';
    }
  }

  function configMediaSession() {
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: currentSongName || 'Brasil Líder FM',
          artist: currentArtistName || 'Ao Vivo 24h',
          album: 'Rádio Brasil Líder FM',
          artwork: [{ src: 'https://image.singular.live/ac460c37840392a53fe5eb678e5f993d/images/6bfuHHblscTbvXLTnnB369_w1920h2025.png', sizes: '512x512', type: 'image/png' }]
        });
        navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
        navigator.mediaSession.setActionHandler('play', () => {
          userManuallyPaused = false;
          const active = getActiveAudio();
          if (active) {
            active.play().then(() => setPlaying()).catch(() => {});
          }
        });
        navigator.mediaSession.setActionHandler('pause', () => {
          userManuallyPaused = true;
          const r0 = $('radioAudio') as HTMLAudioElement;
          const r1 = $('radioAudioNext') as HTMLAudioElement;
          try { r0?.pause(); } catch {}
          try { r1?.pause(); } catch {}
          setPaused();
        });
        navigator.mediaSession.setActionHandler('stop', () => {
          userManuallyPaused = true;
          const r0 = $('radioAudio') as HTMLAudioElement;
          const r1 = $('radioAudioNext') as HTMLAudioElement;
          try { r0?.pause(); } catch {}
          try { r1?.pause(); } catch {}
          setPaused();
        });
        // Regra do Usuário: "NA NOTIFICAÇÃO AONDE FICA A MIDIA O CELULAR TEM COMO PASSAR MUSICA E VOLTAR A MUSICA NAO É PRA MUDAR MUSICA E NAO VOLTA MUSICA NO CELULAR TOCAR ATE A PESSOA PAUSAR OU FECHAR O SITE"
        try { navigator.mediaSession.setActionHandler('nexttrack', null); } catch {}
        try { navigator.mediaSession.setActionHandler('previoustrack', null); } catch {}
        try { navigator.mediaSession.setActionHandler('seekbackward', null); } catch {}
        try { navigator.mediaSession.setActionHandler('seekforward', null); } catch {}
        try { navigator.mediaSession.setActionHandler('seekto', null); } catch {}
      } catch {}
    }
  }

  let activeTickerTrackId: string | null = null;
  let wasRadioPlayingBeforeTickerTrack = false;
  const tickerSpecialTrackRegistry = new Map<string, { id: string; title: string; artist?: string; audioUrl: string; kind: 'gospel' | 'suno' | 'oracao' }>();

  function updateTickerActionButtonsUI(playingId: string | null) {
    document.querySelectorAll('.ticker-action-btn[data-track-id]').forEach((btn) => {
      const id = btn.getAttribute('data-track-id');
      const defLabel = btn.getAttribute('data-default-label') || 'Ouvir Agora';
      if (playingId && id === playingId) {
        btn.classList.add('is-playing');
        btn.textContent = 'Tocando... (Parar)';
      } else {
        btn.classList.remove('is-playing');
        btn.textContent = defLabel;
      }
    });
  }

  function stopAllOtherMedia(current: string) {
    const radio = $('radioAudio') as HTMLAudioElement;
    const radioNext = $('radioAudioNext') as HTMLAudioElement;
    const podcast = $('podcastAudio') as HTMLAudioElement;
    const preview = $('itunesPreview') as HTMLAudioElement;
    const intro = $('introAudio') as HTMLAudioElement;
    const top3Intro = $('top3IntroAudio') as HTMLAudioElement;
    const tickerSpecial = $('tickerSpecialAudio') as HTMLAudioElement;

    if (current !== 'radio' && current !== 'radioCrossfade') {
      let pausedAny = false;
      if (radio && !radio.paused) {
        clearDeckFade(radio);
        try { radio.pause(); } catch {}
        pausedAny = true;
      }
      if (radioNext && !radioNext.paused) {
        clearDeckFade(radioNext);
        try { radioNext.pause(); } catch {}
        pausedAny = true;
      }
      if (hlsPlayer) { hlsPlayer.destroy(); hlsPlayer = null; }
      if (pausedAny) setPaused();
    }
    if (current !== 'podcast' && podcast) {
      isRadioDuckedForPodcast = false;
      if (!podcast.paused) {
        podcast.pause();
      }
      const podIcon = $('podPlayIcon');
      if (podIcon) podIcon.className = 'fa-solid fa-play';
    }
    if (current !== 'preview' && preview && !preview.paused) {
      preview.pause();
      currentPreviewId = null;
      renderCharts3();
    }
    if (current !== 'top3intro' && top3Intro && !top3Intro.paused) {
      top3Intro.pause();
      top3Intro.currentTime = 0;
    }
    if (current !== 'tickerSpecial' && tickerSpecial) {
      if (!tickerSpecial.paused) {
        try { tickerSpecial.pause(); } catch {}
      }
      activeTickerTrackId = null;
      wasRadioPlayingBeforeTickerTrack = false;
      updateTickerActionButtonsUI(null);
    }
    if (current !== 'intro' && current !== 'vinheta' && !isSiteOpeningVinhetaPlaying && !isTransitioningMusic && intro && !intro.paused) {
      intro.pause();
    }
  }

  let userManuallyPaused = false;
  let isSiteOpeningVinhetaPlaying = false;
  let isTransitioningMusic = false;
  let radioListenersAttached = false;

  function setBuffering() {
    isReconnecting = true;
    const icon = $('playerIcon');
    const status = $('playerStatus');
    if (icon) icon.className = 'fa-solid fa-spinner fa-spin';
    if (status) {
      status.innerHTML = '<span class="dot" style="background:var(--yellow)"></span> CARREGANDO ÁUDIO...';
      status.style.color = 'var(--yellow)';
    }
  }

  let activeAudioIndex = 0;
  function getActiveAudio(): HTMLAudioElement {
    const id = activeAudioIndex === 0 ? 'radioAudio' : 'radioAudioNext';
    return ($(id) as HTMLAudioElement) || ($('radioAudio') as HTMLAudioElement) || (document.getElementById('radioAudio') as HTMLAudioElement);
  }
  function getInactiveAudio(): HTMLAudioElement {
    const id = activeAudioIndex === 0 ? 'radioAudioNext' : 'radioAudio';
    return ($(id) as HTMLAudioElement) || getActiveAudio();
  }
  function setActiveAudioDeck(deck: HTMLAudioElement | null) {
    if (!deck) return;
    if (deck.id === 'radioAudioNext') activeAudioIndex = 1;
    else if (deck.id === 'radioAudio') activeAudioIndex = 0;
  }
  function swapActiveAudioDeck(): HTMLAudioElement {
    const nextEl = ($('radioAudioNext') as HTMLAudioElement) || (document.getElementById('radioAudioNext') as HTMLAudioElement);
    if (nextEl) {
      activeAudioIndex = activeAudioIndex === 0 ? 1 : 0;
    }
    return getActiveAudio();
  }
  let userVolumeLevel = 0.85;
  try {
    const savedVol = localStorage.getItem('radio_user_volume');
    if (savedVol !== null) {
      const parsed = parseFloat(savedVol);
      if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) {
        userVolumeLevel = parsed;
      }
    }
  } catch {}

  let isHomeVideoSoundActive = false;

  function syncVolumeUI() {
    const fill = $('volBarFill');
    const label = $('volPctLabel');
    const effVol = isHomeVideoSoundActive ? 0 : userVolumeLevel;
    const pct = Math.round(effVol * 100);
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.innerText = `${pct}%`;
  }

  function getUserVolume(): number {
    return isHomeVideoSoundActive ? 0 : userVolumeLevel;
  }

  function setRadioSilencedForHomeVideo(silenceRadio: boolean) {
    isHomeVideoSoundActive = Boolean(silenceRadio);
    const decks: Array<HTMLAudioElement | null> = [
      $('radioAudio') as HTMLAudioElement | null,
      $('radioAudioNext') as HTMLAudioElement | null,
      $('introAudio') as HTMLAudioElement | null,
      $('top3IntroAudio') as HTMLAudioElement | null
    ];
    if (isHomeVideoSoundActive) {
      decks.forEach((d) => {
        if (!d) return;
        clearDeckFade(d);
        try {
          d.muted = true;
          d.volume = 0;
        } catch {}
      });
      syncVolumeUI();
    } else {
      userVolumeLevel = 1;
      try { localStorage.setItem('radio_user_volume', '1'); } catch {}
      decks.forEach((d) => {
        if (!d) return;
        clearDeckFade(d);
        try {
          d.muted = false;
        } catch {}
      });
      const active = getActiveAudio();
      if (active) {
        try {
          active.muted = false;
          active.volume = isRadioDuckedForPodcast ? 0.15 : 1;
        } catch {}
      }
      syncVolumeUI();
    }
  }

  window.setRadioUserVolume = (val: number) => {
    userVolumeLevel = Math.max(0, Math.min(1, Math.round(val * 100) / 100));
    try { localStorage.setItem('radio_user_volume', String(userVolumeLevel)); } catch {}
    syncVolumeUI();
    const effVol = getUserVolume();
    const active = getActiveAudio();
    if (active) {
      try {
        active.muted = isHomeVideoSoundActive;
        active.volume = effVol;
      } catch {}
    }
    const nextAudio = getInactiveAudio();
    if (nextAudio && !nextAudio.paused) {
      try {
        nextAudio.muted = isHomeVideoSoundActive;
        nextAudio.volume = effVol;
      } catch {}
    }
    const intro = $('introAudio') as HTMLAudioElement;
    if (intro && !intro.paused) {
      try {
        intro.muted = isHomeVideoSoundActive;
        intro.volume = effVol;
      } catch {}
    }
  };

  window.adjustRadioVolume = (delta: number) => {
    const target = Math.max(0, Math.min(1, Math.round((userVolumeLevel + delta) * 100) / 100));
    window.setRadioUserVolume?.(target);
  };

  // Pré-carregamento em memória (Blob URL + Deck Secundário) para transição zero-corte e zero travamento no PC e Celular
  const VINHETA_OFICIAL_URL = '/vinheta.mp3';
  const VINHETA_FALLBACK_URL = '/vinheta.mp3';

  function getPlayableTrackUrl(rawUrl: string, preferProxy: boolean = false): string {
    if (!rawUrl) return '';
    if (rawUrl.startsWith('/') || rawUrl.includes('/api/audio-proxy')) return rawUrl;
    if (preferProxy) {
      return `/api/audio-proxy?url=${encodeURIComponent(rawUrl)}`;
    }
    return rawUrl;
  }

  const preloadedBlobUrls = new Map<string, string>();
  const pendingPreloadPromises = new Map<string, Promise<string>>();
  const pendingPreloadControllers = new Map<string, AbortController>();
  const preloadedMusicOrder: string[] = [];

  function abortInFlightPreload(rawUrl: string) {
    const ctrl = pendingPreloadControllers.get(rawUrl);
    if (ctrl) {
      try { ctrl.abort(); } catch {}
      pendingPreloadControllers.delete(rawUrl);
      pendingPreloadPromises.delete(rawUrl);
    }
  }

  function getAudioMimeTypeForUrl(rawUrl: string, fallbackType?: string): string {
    const clean = (rawUrl || '').split('?')[0].toLowerCase();
    if (clean.endsWith('.opus') || clean.endsWith('.ogg')) return 'audio/ogg';
    if (clean.endsWith('.m4a') || clean.endsWith('.mp4')) return 'audio/mp4';
    if (clean.endsWith('.mp3')) return 'audio/mpeg';
    if (clean.endsWith('.wav')) return 'audio/wav';
    if (fallbackType && fallbackType.startsWith('audio/')) return fallbackType;
    return 'audio/mpeg';
  }

  function preloadTrackToBlob(rawUrl: string): Promise<string> {
    if (!rawUrl) return Promise.resolve('');
    if (preloadedBlobUrls.has(rawUrl)) {
      return Promise.resolve(preloadedBlobUrls.get(rawUrl)!);
    }
    // URLs remotas (como Catbox) não enviam cabeçalho CORS para fetch(). O elemento HTML5 <audio> as reproduz e pré-carrega diretamente via streaming nativo!
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
      return Promise.resolve(rawUrl);
    }
    if (pendingPreloadPromises.has(rawUrl)) {
      return pendingPreloadPromises.get(rawUrl)!;
    }
    const ctrl = new AbortController();
    pendingPreloadControllers.set(rawUrl, ctrl);
    const p = fetch(rawUrl, { mode: 'cors', credentials: 'omit', signal: ctrl.signal })
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.blob();
      })
      .then(rawBlob => {
        if (!rawBlob || rawBlob.size < 1024) throw new Error('Empty blob');
        const targetMime = getAudioMimeTypeForUrl(rawUrl, rawBlob.type);
        const typedBlob = (rawBlob.type && rawBlob.type.startsWith('audio/'))
          ? rawBlob
          : new Blob([rawBlob], { type: targetMime });
        const blobUrl = URL.createObjectURL(typedBlob);
        preloadedBlobUrls.set(rawUrl, blobUrl);
        if (rawUrl === VINHETA_OFICIAL_URL) {
          preloadedBlobUrls.set(VINHETA_FALLBACK_URL, blobUrl);
        }
        pendingPreloadControllers.delete(rawUrl);
        pendingPreloadPromises.delete(rawUrl);
        return blobUrl;
      })
      .catch(() => {
        pendingPreloadControllers.delete(rawUrl);
        pendingPreloadPromises.delete(rawUrl);
        return rawUrl;
      });
    pendingPreloadPromises.set(rawUrl, p);
    return p;
  }

  function getResolvedPreloadedUrl(rawUrl: string): string {
    if (!rawUrl) return '';
    if (preloadedBlobUrls.has(rawUrl)) {
      return preloadedBlobUrls.get(rawUrl)!;
    }
    return rawUrl;
  }

  function scheduleAfterPageLoad(delayMs: number, fn: () => void) {
    let executed = false;
    const run = () => {
      if (executed) return;
      executed = true;
      setTimeout(fn, delayMs);
    };
    if (document.readyState === 'complete') {
      run();
    } else {
      window.addEventListener('load', run, { once: true });
      setTimeout(run, 1500);
    }
  }

  // Pré-carrega a vinheta oficial apenas após o carregamento completo da página para não travar links compartilhados
  scheduleAfterPageLoad(hasPreviouslyEnteredSite() ? 900 : 2200, () => {
    preloadTrackToBlob(VINHETA_OFICIAL_URL).then(() => {
      const firstTrack = RADIO_PLAYLIST[currentPlaylistIndex] || RADIO_PLAYLIST[0];
      if (firstTrack && firstTrack.url) {
        preloadTrackToBlob(firstTrack.url);
      }
    });
  });

  // Desbloqueia todos os decks de áudio e mantém sessão WebAudio viva para tela bloqueada no celular
  let globalAudioCtx: any = null;
  let keepAliveOscStarted = false;
  let audioDecksUnlocked = false;

  function isMobileOrBackgroundMode(): boolean {
    try {
      if (document.visibilityState === 'hidden') return true;
    } catch {}
    return false;
  }

  function unlockAllAudioElements() {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        if (!globalAudioCtx) {
          globalAudioCtx = new AudioCtx();
        }
        if (globalAudioCtx.state === 'suspended') {
          globalAudioCtx.resume().catch(() => {});
        }
        if (!keepAliveOscStarted && globalAudioCtx) {
          keepAliveOscStarted = true;
          try {
            const osc = globalAudioCtx.createOscillator();
            const gain = globalAudioCtx.createGain();
            gain.gain.value = 0.00001; // Inaudível (-100dB), mantém o processador de áudio ativo com a tela do celular bloqueada
            osc.connect(gain);
            gain.connect(globalAudioCtx.destination);
            osc.start(0);
          } catch {}
        }
      }
    } catch {}

    // Desbloqueia o deck secundário (#radioAudioNext) e o podcast silenciosamente sem roubar foco do deck principal
    if (!audioDecksUnlocked) {
      audioDecksUnlocked = true;
      const deckB = $('radioAudioNext') as HTMLAudioElement;
      if (deckB && deckB !== getActiveAudio()) {
        attachRadioListeners(deckB);
        try {
          deckB.muted = true;
          deckB.volume = 0;
          deckB.load();
          deckB.muted = false;
        } catch {
          deckB.muted = false;
        }
      }
      const pod = $('podcastAudio') as HTMLAudioElement;
      if (pod && pod.paused) {
        try {
          pod.load();
        } catch {}
      }
    }

    // Solicita WakeLock se disponível
    try {
      if ((navigator as any).wakeLock && typeof (navigator as any).wakeLock.request === 'function') {
        (navigator as any).wakeLock.request('screen').catch(() => {});
      }
    } catch {}
  }

  // Desbloqueia WebAudio no primeiro toque/clique em qualquer parte da tela
  ['touchstart', 'click', 'keydown'].forEach(evt => {
    document.addEventListener(evt, () => unlockAllAudioElements(), { once: true, passive: true });
  });

  let isFadingOutTrack = false;
  let isNextTrackStarted = false;
  let songsPlayedSinceLastVinheta = 0;
  let radioContinuousPlaySeconds = 0;
  let isHourlyPodcastDue = false;
  let isHourlyPodcastActive = false;
  let radioFadeInterval: any = null;
  let transitionStartedTimestamp = 0;
  let upcomingPreloadTimer: any = null;

  function clearRadioFade() {
    if (radioFadeInterval) {
      clearInterval(radioFadeInterval);
      radioFadeInterval = null;
    }
  }

  function clearDeckFade(audio: HTMLAudioElement | null) {
    if (!audio) return;
    if ((audio as any).__fadeTimer) {
      clearInterval((audio as any).__fadeTimer);
      (audio as any).__fadeTimer = null;
    }
    (audio as any).__isFadingOut = false;
  }

  // Fade Out suave equal-power no deck que está saindo (sem cortar ou dar estalos)
  function fadeOutDeck(
    audio: HTMLAudioElement,
    durationSec: number,
    onComplete?: () => void,
    pauseAtEnd: boolean = true,
    forcePause: boolean = false
  ) {
    if (!audio) {
      if (onComplete) onComplete();
      return;
    }
    clearDeckFade(audio);
    (audio as any).__isFadingOut = true;
    const startVol = Math.max(0.02, Math.min(1, audio.volume ?? getUserVolume()));
    const startTime = Date.now();
    const durationMs = Math.max(180, durationSec * 1000);

    (audio as any).__fadeTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Curva equal-power (cosseno suave) para crossfade sem degrau audível
      const gainFactor = Math.cos(progress * Math.PI * 0.5);
      try {
        audio.volume = Math.max(0, startVol * gainFactor);
      } catch {}
      if (progress >= 1 || audio.paused || audio.ended) {
        if ((audio as any).__fadeTimer) {
          clearInterval((audio as any).__fadeTimer);
          (audio as any).__fadeTimer = null;
        }
        try {
          if (pauseAtEnd && (forcePause || audio !== getActiveAudio())) {
            audio.volume = 0;
            if (!audio.paused) audio.pause();
          }
        } catch {}
        (audio as any).__isFadingOut = false;
        if (onComplete) onComplete();
      }
    }, 30);
  }

  // Fade In suave equal-power no deck que está entrando
  function fadeInDeck(audio: HTMLAudioElement, targetVol: number, durationSec: number = 1.8) {
    if (!audio) return;
    clearDeckFade(audio);
    if (isHomeVideoSoundActive) {
      try {
        audio.muted = true;
        audio.volume = 0;
      } catch {}
      return;
    }
    const finalVol = Math.max(0.05, Math.min(1, targetVol >= 0 ? targetVol : getUserVolume()));
    const currentVol = typeof audio.volume === 'number' && !audio.paused && audio.volume > 0.02
      ? Math.min(finalVol, audio.volume)
      : Math.min(finalVol, 0.01);
    try { audio.volume = currentVol; } catch {}
    const startTime = Date.now();
    const durationMs = Math.max(220, durationSec * 1000);

    (audio as any).__fadeTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const curve = Math.sin(progress * Math.PI * 0.5);
      try {
        audio.volume = Math.min(finalVol, currentVol + (finalVol - currentVol) * curve);
      } catch {}
      if (progress >= 1) {
        clearDeckFade(audio);
        try { audio.volume = finalVol; } catch {}
      }
    }, 30);
  }

  // Crossfade equal-power robusto entre deck de entrada e deck de saída
  function crossfadeBetweenDecks(
    incoming: HTMLAudioElement,
    outgoing: HTMLAudioElement | null,
    targetVol: number,
    durationSec: number = 1.6,
    onOutgoingComplete?: () => void
  ) {
    if (!incoming) return;
    setActiveAudioDeck(incoming);
    fadeInDeck(incoming, targetVol, durationSec);
    if (outgoing && outgoing !== incoming && !outgoing.paused) {
      fadeOutDeck(
        outgoing,
        durationSec,
        () => {
          try {
            if (outgoing !== getActiveAudio()) {
              outgoing.pause();
            }
          } catch {}
          if (onOutgoingComplete) onOutgoingComplete();
        },
        true,
        true
      );
    } else if (onOutgoingComplete) {
      onOutgoingComplete();
    }
  }

  // Contabiliza o tempo de reprodução contínua da rádio para pausar a rádio a cada 1 hora exata, tocar 1 podcast, e voltar à vinheta e às músicas
  setInterval(() => {
    if (isPlaying && !userManuallyPaused && !isHourlyPodcastActive) {
      radioContinuousPlaySeconds++;
      if (radioContinuousPlaySeconds >= 3600) {
        isHourlyPodcastDue = false;
        radioContinuousPlaySeconds = 0;
        iniciarBoletimPodcastDeUmaHora();
      }
    }
  }, 1000);

  // Medidor de Decibéis (dB) embaixo de STREAMING 24H reagindo em tempo real conforme as batidas da música
  let dbBeatPhase = 0;
  setInterval(() => {
    const barsWrap = $('playerDbBars');
    const dbValEl = $('playerDbValue');
    if (!barsWrap || !dbValEl) return;
    const bars = Array.from(barsWrap.querySelectorAll('.db-bar')) as HTMLElement[];
    if (bars.length === 0) return;

    const activeDeck = getActiveAudio();
    const podAudio = $('podcastAudio') as HTMLAudioElement;
    const isPodActive = Boolean(podAudio && !podAudio.paused && !podAudio.ended);
    const isRadioActive = Boolean(isPlaying && !userManuallyPaused && activeDeck && !activeDeck.paused && !activeDeck.ended);

    if (!isRadioActive && !isPodActive) {
      bars.forEach(b => {
        b.style.height = '2px';
        b.style.opacity = '0.35';
      });
      dbValEl.textContent = '-∞ dB';
      return;
    }

    const srcAudio = isPodActive ? podAudio : activeDeck;
    const curT = (srcAudio?.currentTime || 0) + (Date.now() % 1000) / 1000;
    const volFactor = Math.max(0.25, Math.min(1, srcAudio?.volume ?? getUserVolume()));
    dbBeatPhase += 0.42;

    // Envelope rítmico sincronizado ao tempo da faixa (kick + snare + sub-bass)
    const kickPulse = Math.pow(Math.max(0, Math.sin(curT * Math.PI * 4.2)), 4);
    const snarePulse = Math.pow(Math.max(0, Math.cos(curT * Math.PI * 2.1 + 0.8)), 6);
    const bassWave = 0.5 + 0.5 * Math.sin(curT * 7.5 + dbBeatPhase);
    const beatEnergy = Math.min(1, (0.32 + kickPulse * 0.44 + snarePulse * 0.16 + bassWave * 0.14) * volFactor);

    bars.forEach((b, idx) => {
      const bandFreq = Math.sin(dbBeatPhase * (1.1 + idx * 0.23) + idx * 0.9) * 0.5 + 0.5;
      const barLevel = Math.max(0.18, Math.min(1, beatEnergy * (0.65 + bandFreq * 0.42) - idx * 0.04));
      const px = Math.max(2, Math.round(barLevel * 11));
      b.style.height = `${px}px`;
      b.style.opacity = barLevel > 0.3 ? '1' : '0.65';
    });

    // Converte energia da batida para escala de decibéis broadcast (-14.0 dB a -0.3 dB)
    const dbNum = -14.0 + beatEnergy * 13.7;
    dbValEl.textContent = `${dbNum.toFixed(1)} dB`;
  }, 85);

  // Watchdog contínuo para garantir que nunca pare sozinho (inclusive se alguma faixa .opus travar no fim sem disparar ended)
  let watchdogLastSrc = '';
  let watchdogLastTime = -1;
  let watchdogFrozenCount = 0;

  setInterval(() => {
    if (!hasSessionStartedStream || userManuallyPaused || isHourlyPodcastActive) {
      watchdogFrozenCount = 0;
      return;
    }
    const pod = $('podcastAudio') as HTMLAudioElement;
    const prev = $('itunesPreview') as HTMLAudioElement;
    const cAudio = $('futebolComentarioAudio') as HTMLAudioElement;
    if ((pod && !pod.paused) || (prev && !prev.paused) || (cAudio && !cAudio.paused)) {
      watchdogFrozenCount = 0;
      return;
    }

    const active = getActiveAudio();
    const isLiveStreamNow = Boolean(!activeTickerTrackId && (!active || !active.src || active.src === window.location.href || isLiveRadioStreamSrc(active.src)));

    if (isTransitioningMusic && transitionStartedTimestamp > 0 && Date.now() - transitionStartedTimestamp > 13000) {
      isTransitioningMusic = false;
      isNextTrackStarted = false;
      isFadingOutTrack = false;
      transitionStartedTimestamp = 0;
      watchdogFrozenCount = 0;
      if (isLiveStreamNow) {
        startStreamingVoxHD({ forceReload: false });
      } else {
        playNextTrack();
      }
      return;
    }

    if (isStartingVoxhdStream && Date.now() - voxhdStartStartedAt < 10000) {
      watchdogFrozenCount = 0;
      return;
    }
    if (active && !isTransitioningMusic && !(active as any).__isFadingOut && !isFadingOutTrack) {
      const isLiveStream = isLiveStreamNow;
      if (active.ended) {
        watchdogFrozenCount = 0;
        if (isLiveStream) {
          startStreamingVoxHD({ forceReload: true });
        } else {
          isNextTrackStarted = true;
          tocarVinhetaTransicaoEMudarFaixa(false);
        }
      } else if (active.paused) {
        if (active.src && active.src !== '' && active.src !== window.location.href) {
          active.play().then(() => {
            watchdogFrozenCount = 0;
            setPlaying();
            configMediaSession();
          }).catch(() => {
            watchdogFrozenCount++;
            if (watchdogFrozenCount >= 3) {
              watchdogFrozenCount = 0;
              if (isLiveStream) startStreamingVoxHD({ forceReload: true });
              else playNextTrack();
            }
          });
        } else {
          watchdogFrozenCount = 0;
          startStreamingVoxHD({ forceReload: true });
        }
      } else if (!active.paused && active.src && active.src !== '' && active.src !== window.location.href) {
        const curT = active.currentTime || 0;
        if (active.src === watchdogLastSrc && Math.abs(curT - watchdogLastTime) < 0.04) {
          watchdogFrozenCount++;
          const freezeThreshold = isLiveStream ? 14 : 7;
          if (watchdogFrozenCount === 3) {
            try { active.play().catch(() => {}); } catch {}
          } else if (watchdogFrozenCount >= freezeThreshold) {
            watchdogFrozenCount = 0;
            if (isLiveStream) {
              if (typeof navigator === 'undefined' || navigator.onLine !== false) {
                startStreamingVoxHD({ forceReload: true });
              }
            } else {
              isNextTrackStarted = true;
              playNextTrack();
            }
          }
        } else {
          watchdogFrozenCount = 0;
          watchdogLastSrc = active.src;
          watchdogLastTime = curT;
        }
      }
    }
  }, 1800);

  function fadeOutAudio(audio: HTMLAudioElement, durationSec = 4) {
    fadeOutDeck(audio, durationSec);
  }

  let activeStreamCleanup: (() => void) | null = null;
  let currentStreamOpId = 0;
  let hasSessionStartedStream = false;
  let voxhdLoadSeq = 0;
  let isStartingVoxhdStream = false;
  let voxhdStartStartedAt = 0;

  function isMediaAbortError(err: any): boolean {
    if (!err) return false;
    const msg = String(err.message || err || '');
    return (
      err.name === 'AbortError' ||
      /interrupted by a new load request|interrupted by a call to pause/i.test(msg)
    );
  }

  function cancelActiveStreamOp() {
    currentStreamOpId++;
    if (activeStreamCleanup) {
      const fn = activeStreamCleanup;
      activeStreamCleanup = null;
      try { fn(); } catch {}
    }
  }

  function setPlayerVinhetaMode(active: boolean) {
    const bar = $('radioPlayerBar') || document.querySelector('.player-bar');
    if (bar) {
      if (active) bar.classList.add('is-vinheta');
      else bar.classList.remove('is-vinheta');
    }
  }

  // Atualização em tempo real do anel neon circular de progresso do botão Play (100% circular, fundo transparente)
  function updatePlayerProgressRing() {
    const circle = $('playerPlayProgressCircle') as SVGCircleElement | null;
    if (!circle) return;
    const active = getActiveAudio();
    if (active && !active.paused && active.duration && isFinite(active.duration) && active.duration > 0) {
      const progress = Math.min(1, Math.max(0, active.currentTime / active.duration));
      const circumference = 131.95;
      const offset = circumference * (1 - progress);
      circle.style.strokeDashoffset = `${offset.toFixed(2)}`;
    } else if (!isPlaying) {
      circle.style.strokeDashoffset = '131.95';
    }
  }

  setInterval(() => {
    if (isPlaying && !userManuallyPaused) {
      updatePlayerProgressRing();
    }
  }, 120);

  // Regra do Usuário:
  // "116 faixas de áudio oficiais via Catbox, operando em modo aleatório inteligente eu pedi para tocar duas musica sendo que no final ponha um fade out faltando 5 segundos para terminar a primeira imediatamente começa outra musica sem cortar a musica apenas fazer efeito fade out quando faltar 5 segundos para terminar a segunda musica toca a vinheta da radio https://files.catbox.moe/xnip6k.mp3 faltando 2 segundo sem corta a vinheta ja entra outra musica assim ate chegar 116 musicas ai retorna tudo de novo."
  function triggerImmediateEndOfSongTransition() {
    if (userManuallyPaused || isTransitioningMusic || isHourlyPodcastActive) return;
    if (isHourlyPodcastDue || radioContinuousPlaySeconds >= 3600) {
      iniciarBoletimPodcastDeUmaHora();
      return;
    }
    songsPlayedSinceLastVinheta++;
    if (songsPlayedSinceLastVinheta >= 2) {
      // Completou 2 músicas: ao faltar 5s da 2ª música (em fade-out), toca imediatamente a Vinheta da Rádio no deck inativo sem cortar a música!
      songsPlayedSinceLastVinheta = 0;
      tocarVinhetaTransicaoEMudarFaixa(false);
    } else {
      // Fim da 1ª música: ao faltar 5s (em fade-out), começa imediatamente a 2ª música no deck inativo sem cortar a 1ª música!
      isNextTrackStarted = false;
      playNextTrackSeamless();
    }
  }

  function checkMusicRemainingForVinheta() {
    const radioAudio = getActiveAudio();
    if (!radioAudio || isLiveRadioStreamSrc(radioAudio.src)) {
      return;
    }
    if (
      radioAudio &&
      !userManuallyPaused &&
      !isTransitioningMusic &&
      !isHourlyPodcastActive &&
      !isNextTrackStarted &&
      radioAudio.duration &&
      isFinite(radioAudio.duration) &&
      radioAudio.duration > 20 &&
      radioAudio.currentTime > 8
    ) {
      const remaining = radioAudio.duration - radioAudio.currentTime;
      // Faltando 5 segundos para terminar a música: aciona pré-carregamento imediato, inicia fade-out de 5s no deck atual e IMEDIATAMENTE dispara a próxima música ou a vinheta sem cortar!
      if (remaining <= 5.0 && remaining > 0.25 && !isFadingOutTrack && !(radioAudio as any).__isFadingOut) {
        isFadingOutTrack = true;
        isNextTrackStarted = true;
        preloadUpcomingTwoElements(true);
        const outgoingDeck = radioAudio;
        fadeOutDeck(
          outgoingDeck,
          Math.max(0.8, Math.min(4.9, remaining - 0.1)),
          () => {
            isFadingOutTrack = false;
            try {
              if (outgoingDeck !== getActiveAudio()) {
                outgoingDeck.pause();
                outgoingDeck.currentTime = 0;
              }
            } catch {}
          },
          true
        );
        // Inicia IMEDIATAMENTE no outro deck sem latência e sem corte!
        triggerImmediateEndOfSongTransition();
      } else if (remaining <= 0.25 && !isNextTrackStarted) {
        isNextTrackStarted = true;
        isFadingOutTrack = false;
        clearDeckFade(radioAudio);
        triggerImmediateEndOfSongTransition();
      }
    }
  }

  setInterval(checkMusicRemainingForVinheta, 180);

  function attachRadioListeners(radioAudio: HTMLAudioElement) {
    if (!radioAudio || (radioAudio as any).__listenersAttached) return;
    (radioAudio as any).__listenersAttached = true;

    radioAudio.addEventListener('playing', () => {
      if (radioAudio === getActiveAudio() && !(radioAudio as any).__isFadingOut) {
        setPlaying();
      }
    });

    radioAudio.addEventListener('canplaythrough', () => {
      if (isPlaying && radioAudio === getActiveAudio()) {
        setPlaying();
      }
    });

    radioAudio.addEventListener('timeupdate', () => {
      if (radioAudio === getActiveAudio()) {
        updatePlayerProgressRing();
        checkMusicRemainingForVinheta();
      }
    });

    radioAudio.addEventListener('pause', () => {
      if (userManuallyPaused) {
        if (radioAudio === getActiveAudio()) {
          setPaused();
        }
        return;
      }
      if (
        radioAudio === getActiveAudio() &&
        !(radioAudio as any).__isFadingOut &&
        !isTransitioningMusic &&
        !isStartingVoxhdStream &&
        !radioAudio.ended &&
        hasSessionStartedStream
      ) {
        const pod = $('podcastAudio') as HTMLAudioElement;
        const prev = $('itunesPreview') as HTMLAudioElement;
        const otherPlaying = (pod && !pod.paused) || (prev && !prev.paused);
        if (!otherPlaying) {
          setPlaying();
          setTimeout(() => {
            if (!userManuallyPaused && !isStartingVoxhdStream && radioAudio === getActiveAudio() && radioAudio.paused && !radioAudio.ended && !(radioAudio as any).__isFadingOut && !isTransitioningMusic) {
              radioAudio.play().then(() => {
                setPlaying();
                configMediaSession();
              }).catch(() => {});
            }
          }, 80);
        }
      }
    });

    radioAudio.addEventListener('ended', () => {
      clearDeckFade(radioAudio);
      isFadingOutTrack = false;
      if (isLiveRadioStreamSrc(radioAudio.src)) {
        if (!userManuallyPaused) {
          setTimeout(() => { if (!userManuallyPaused) startStreamingVoxHD(); }, 1200);
        }
        return;
      }
      if (
        radioAudio === getActiveAudio() &&
        !userManuallyPaused &&
        !isTransitioningMusic &&
        !isHourlyPodcastActive &&
        !isNextTrackStarted
      ) {
        isNextTrackStarted = true;
        triggerImmediateEndOfSongTransition();
      }
    });

    radioAudio.addEventListener('stalled', () => {
      if (userManuallyPaused || !hasSessionStartedStream || isStartingVoxhdStream) return;
      if (radioAudio === getActiveAudio() && isLiveRadioStreamSrc(radioAudio.src || '')) {
        const tSnap = radioAudio.currentTime || 0;
        setTimeout(() => {
          if (!userManuallyPaused && hasSessionStartedStream && !isStartingVoxhdStream && radioAudio === getActiveAudio()) {
            if (radioAudio.paused || Math.abs((radioAudio.currentTime || 0) - tSnap) < 0.05) {
              startStreamingVoxHD({ forceReload: true });
            }
          }
        }, 5500);
      }
    });

    radioAudio.addEventListener('error', () => {
      if ((radioAudio as any).__isFadingOut) return;
      if (!activeTickerTrackId && (isLiveRadioStreamSrc(radioAudio.src) || !radioAudio.src)) {
        if (!userManuallyPaused && hasSessionStartedStream && !isStartingVoxhdStream) {
          setReconnecting();
          if (streamRetryTimer) {
            clearTimeout(streamRetryTimer);
            streamRetryTimer = null;
          }
          streamRetryTimer = setTimeout(() => {
            streamRetryTimer = null;
            if (!userManuallyPaused && hasSessionStartedStream && !isStartingVoxhdStream) {
              startStreamingVoxHD({ forceReload: true });
            }
          }, 1800);
        }
        return;
      }
      if (
        activeTickerTrackId &&
        !activeStreamCleanup &&
        !userManuallyPaused &&
        !isTransitioningMusic &&
        radioAudio === getActiveAudio() &&
        radioAudio.src &&
        radioAudio.src !== '' &&
        radioAudio.src !== window.location.href
      ) {
        clearDeckFade(radioAudio);
        isFadingOutTrack = false;
        if (!radioAudio.src.includes('/api/audio-proxy') && !radioAudio.src.endsWith('/vinheta.mp3')) {
          const originalSrc = radioAudio.src;
          radioAudio.src = `/api/audio-proxy?url=${encodeURIComponent(originalSrc)}`;
          radioAudio.muted = isHomeVideoSoundActive;
          radioAudio.volume = getUserVolume();
          radioAudio.play().catch(() => {
            setTimeout(() => {
              if (!userManuallyPaused && !isTransitioningMusic) {
                playNextTrack();
              }
            }, 1200);
          });
          return;
        }
        setTimeout(() => {
          if (!userManuallyPaused && !isTransitioningMusic && !activeStreamCleanup) {
            playNextTrack();
          }
        }, 1200);
      }
    });

    window.addEventListener('online', () => {
      if (!userManuallyPaused && hasSessionStartedStream && !isStartingVoxhdStream) {
        const ra = getActiveAudio();
        if (!ra || ra.paused || isLiveRadioStreamSrc(ra.src || '')) {
          startStreamingVoxHD({ forceReload: true });
        }
      }
    });

    window.addEventListener('offline', () => {
      if (hasSessionStartedStream && !userManuallyPaused) {
        setReconnecting();
      } else {
        setPaused();
      }
    });
  }

  // Cálculo de sincronização de transmissão 24h contínua (Epoch ao vivo)
  const RADIO_EPOCH_START = 1700000000;
  function getSynchronizedLivePosition(): { index: number; offset: number } {
    const avgDuration = 210;
    const totalDuration = (RADIO_PLAYLIST.length || 1) * avgDuration;
    const nowSec = Math.floor(Date.now() / 1000);
    const elapsed = Math.abs(nowSec - RADIO_EPOCH_START) % totalDuration;
    const idx = Math.floor(elapsed / avgDuration) % (RADIO_PLAYLIST.length || 1);
    const offset = elapsed % avgDuration;
    return { index: idx, offset };
  }

  const canBrowserPlayOpus = (() => {
    try {
      const a = document.createElement('audio');
      return Boolean(a.canPlayType('audio/ogg; codecs="opus"') || a.canPlayType('audio/opus'));
    } catch {
      return false;
    }
  })();

  function isTrackPlayable(track: RadioTrack | undefined): boolean {
    if (!track || !track.url) return false;
    if (!canBrowserPlayOpus && track.url.toLowerCase().endsWith('.opus')) return false;
    return true;
  }

  // Regra do Usuário: "NO PLAYER DA RADIO NAO DEIXAR A MUSICA REPETIR" — Sorteio aleatório sem repetição até tocar todas as músicas
  const playedTracksIndices = new Set<number>();
  function getNextUnplayedTrackIndex(): number {
    if (!RADIO_PLAYLIST || RADIO_PLAYLIST.length === 0) return 0;
    const playableCandidates: number[] = [];
    for (let i = 0; i < RADIO_PLAYLIST.length; i++) {
      if (!playedTracksIndices.has(i) && isTrackPlayable(RADIO_PLAYLIST[i])) {
        playableCandidates.push(i);
      }
    }
    if (playableCandidates.length === 0) {
      playedTracksIndices.clear();
      for (let i = 0; i < RADIO_PLAYLIST.length; i++) {
        if (i !== currentPlaylistIndex && isTrackPlayable(RADIO_PLAYLIST[i])) {
          playableCandidates.push(i);
        }
      }
    }
    if (playableCandidates.length === 0) return 0;
    const randomIndex = Math.floor(Math.random() * playableCandidates.length);
    return playableCandidates[randomIndex];
  }

  function getNextUnplayedTrackIndexExcluding(excludeIdx: number): number {
    if (!RADIO_PLAYLIST || RADIO_PLAYLIST.length === 0) return 0;
    const tempSet = new Set(playedTracksIndices);
    tempSet.add(excludeIdx);
    const candidates: number[] = [];
    for (let i = 0; i < RADIO_PLAYLIST.length; i++) {
      if (!tempSet.has(i) && isTrackPlayable(RADIO_PLAYLIST[i])) {
        candidates.push(i);
      }
    }
    if (candidates.length === 0) {
      for (let i = 0; i < RADIO_PLAYLIST.length; i++) {
        if (i !== excludeIdx && isTrackPlayable(RADIO_PLAYLIST[i])) {
          candidates.push(i);
        }
      }
    }
    if (candidates.length === 0) return (excludeIdx + 1) % RADIO_PLAYLIST.length;
    const randomIndex = Math.floor(Math.random() * candidates.length);
    return candidates[randomIndex];
  }

  // Regra do Usuário:
  // "Implementar um sistema de pré-carregamento robusto para os próximos dois elementos de áudio (vinheta ou música) no player principal, garantindo que o audio.play() seja chamado exatamente no encerramento da música anterior para eliminar latência, mantendo a regra de fade out de 5 segundos e transição imediata."
  interface UpcomingAudioItem {
    type: 'song' | 'vinheta';
    url: string;
    artist?: string;
    name?: string;
    index?: number;
  }

  function getNextTwoUpcomingElements(): [UpcomingAudioItem, UpcomingAudioItem] {
    if (isTransitioningMusic) {
      // Vinheta está tocando agora -> +1 é a 1ª música do ciclo, +2 é a 2ª música do ciclo
      const idx1 = currentPlaylistIndex >= 0 ? currentPlaylistIndex : getNextUnplayedTrackIndex();
      const t1 = RADIO_PLAYLIST[idx1] || RADIO_PLAYLIST[0];
      const idx2 = getNextUnplayedTrackIndexExcluding(idx1);
      const t2 = RADIO_PLAYLIST[idx2] || RADIO_PLAYLIST[0];
      return [
        { type: 'song', url: t1.url, artist: t1.artist, name: t1.name, index: idx1 },
        { type: 'song', url: t2.url, artist: t2.artist, name: t2.name, index: idx2 }
      ];
    }

    if (songsPlayedSinceLastVinheta >= 1) {
      // Está tocando a 2ª música -> +1 é a Vinheta Oficial! E +2 é a 1ª música do próximo par!
      const nextSongIdx = getNextUnplayedTrackIndex();
      const tNext = RADIO_PLAYLIST[nextSongIdx] || RADIO_PLAYLIST[0];
      return [
        { type: 'vinheta', url: VINHETA_OFICIAL_URL, artist: 'Brasil Líder FM', name: '24 Horas No Ar' },
        { type: 'song', url: tNext.url, artist: tNext.artist, name: tNext.name, index: nextSongIdx }
      ];
    } else {
      // Está tocando a 1ª música -> +1 é a 2ª música! E +2 é a Vinheta Oficial!
      const nextSongIdx = getNextUnplayedTrackIndex();
      const tNext = RADIO_PLAYLIST[nextSongIdx] || RADIO_PLAYLIST[0];
      return [
        { type: 'song', url: tNext.url, artist: tNext.artist, name: tNext.name, index: nextSongIdx },
        { type: 'vinheta', url: VINHETA_OFICIAL_URL, artist: 'Brasil Líder FM', name: '24 Horas No Ar' }
      ];
    }
  }

  // Pré-carrega de forma contínua e robusta os próximos DOIS elementos de áudio (+1 no deck inativo com load auto e +2 na memória Blob)
  function preloadUpcomingTwoElements(immediate: boolean = false) {
    if (upcomingPreloadTimer) {
      clearTimeout(upcomingPreloadTimer);
      upcomingPreloadTimer = null;
    }
    const executePreload = () => {
      const [item1, item2] = getNextTwoUpcomingElements();

      // 1. Pré-carrega o Elemento +1 e já posiciona no Deck Inativo pronto para play() com 0ms de latência
      preloadTrackToBlob(item1.url).then((resolvedUrl1) => {
        const inactive = getInactiveAudio();
        if (
          inactive &&
          inactive !== getActiveAudio() &&
          inactive.paused &&
          !(inactive as any).__isFadingOut &&
          !isTransitioningMusic
        ) {
          attachRadioListeners(inactive);
          if (inactive.src !== resolvedUrl1) {
            inactive.src = resolvedUrl1;
            inactive.preload = 'auto';
            try { inactive.load(); } catch {}
          }
        }
      }).catch(() => {});

      // 2. Pré-carrega o Elemento +2 na memória cache em background via Blob
      preloadTrackToBlob(item2.url).catch(() => {});
    };

    if (immediate) {
      executePreload();
    } else {
      upcomingPreloadTimer = setTimeout(executePreload, 1200);
    }
  }

  function preloadUpcomingTrack(immediate: boolean = false) {
    preloadUpcomingTwoElements(immediate);
  }

  // Transição de áudio imediata e com zero latência utilizando o deck secundário pré-carregado
  function playNextTrackSeamless() {
    if (userManuallyPaused) return;
    const nextIdx = getNextUnplayedTrackIndex();
    currentPlaylistIndex = nextIdx;
    playedTracksIndices.add(currentPlaylistIndex);
    try {
      localStorage.setItem('radio_playlist_current_index', String(currentPlaylistIndex));
    } catch {}

    const nextTrack = RADIO_PLAYLIST[currentPlaylistIndex];
    if (!nextTrack) return;

    cancelActiveStreamOp();
    const opId = currentStreamOpId;

    const prevDeck = getActiveAudio();
    const nextDeck = getInactiveAudio();
    const targetVol = getUserVolume();

    isFadingOutTrack = false;
    isNextTrackStarted = false;
    isTransitioningMusic = false;
    setLogotipoPiscando(false);
    setPlayerVinhetaMode(false);
    updatePlayerLed(nextTrack.artist, nextTrack.name);

    const resolvedUrl = getResolvedPreloadedUrl(nextTrack.url);

    // Se o deck anterior ainda estiver executando fade-out suave, permite que termine naturalmente sem cortar!
    if (prevDeck && prevDeck !== nextDeck) {
      if (!(prevDeck as any).__isFadingOut) {
        clearDeckFade(prevDeck);
        try {
          prevDeck.pause();
          prevDeck.currentTime = 0;
        } catch {}
      }
    }

    attachRadioListeners(nextDeck);
    clearDeckFade(nextDeck);

    if (nextDeck.src !== resolvedUrl) {
      nextDeck.src = resolvedUrl;
      nextDeck.preload = 'auto';
    } else {
      try {
        if (nextDeck.readyState > 0) nextDeck.currentTime = 0;
      } catch {}
    }

    try {
      nextDeck.muted = isHomeVideoSoundActive;
      nextDeck.volume = targetVol;
    } catch {}

    // Alterna o ponteiro do deck ativo para o novo deck
    swapActiveAudioDeck();
    setPlaying();
    configMediaSession();

    // Dispara play() síncrono e imediato eliminando qualquer silêncio ou latência de rede
    try {
      const p = nextDeck.play();
      if (p !== undefined) {
        p.then(() => {
          if (currentStreamOpId === opId) {
            setPlaying();
            configMediaSession();
            preloadUpcomingTwoElements(true);
          }
        }).catch(() => {
          iniciarReproducaoRobusta(nextDeck, resolvedUrl, targetVol, undefined, false, 0);
        });
      } else {
        preloadUpcomingTwoElements(true);
      }
    } catch {
      iniciarReproducaoRobusta(nextDeck, resolvedUrl, targetVol, undefined, false, 0);
    }
  }

  // Reprodução com Fade In e suporte a pré-carregamento para PC e Celular (inclusive com tela bloqueada)
  function iniciarReproducaoRobusta(
    audio: HTMLAudioElement,
    rawUrl: string,
    targetVolume: number,
    onSuccess?: () => void,
    withFadeIn: boolean = true,
    fadeInDurationSec: number = 1.8
  ) {
    if (!audio || !rawUrl) return;

    cancelActiveStreamOp();
    const opId = currentStreamOpId;

    clearDeckFade(audio);
    isFadingOutTrack = false;

    const launchWithResolvedUrl = (resolvedUrl: string) => {
      if (currentStreamOpId !== opId || userManuallyPaused) return;
      audio.muted = isHomeVideoSoundActive;
      const initialVol = isHomeVideoSoundActive ? 0 : (withFadeIn ? Math.max(0.12, targetVolume * 0.25) : targetVolume);
      try { audio.volume = initialVol; } catch {}

      if (audio.src !== resolvedUrl && audio.src !== rawUrl) {
        audio.src = resolvedUrl;
      } else {
        try {
          if (audio.readyState > 0) audio.currentTime = 0;
        } catch {}
      }

      let started = false;
      let isPlayPending = false;
      let attempts = 0;
      const maxAttempts = 5;
      const timers: any[] = [];

      const cleanup = () => {
        audio.removeEventListener('canplay', onCanPlay);
        audio.removeEventListener('playing', onPlaying);
        audio.removeEventListener('error', onError);
        while (timers.length > 0) {
          clearTimeout(timers.pop());
        }
        if (activeStreamCleanup === cleanup) {
          activeStreamCleanup = null;
        }
      };

      activeStreamCleanup = cleanup;

      const markSuccess = () => {
        if (started || currentStreamOpId !== opId) return;
        started = true;
        isPlayPending = false;
        cleanup();
        audio.muted = isHomeVideoSoundActive;
        if (withFadeIn) {
          fadeInDeck(audio, isHomeVideoSoundActive ? 0 : targetVolume, fadeInDurationSec);
        } else {
          try { audio.volume = isHomeVideoSoundActive ? 0 : targetVolume; } catch {}
        }
        setPlaying();
        configMediaSession();
        preloadUpcomingTrack(false);
        if (onSuccess) onSuccess();
      };

      const tryPlay = () => {
        if (started || userManuallyPaused || currentStreamOpId !== opId || isPlayPending) return;
        attempts++;
        isPlayPending = true;
        audio.muted = isHomeVideoSoundActive;
        try {
          const p = audio.play();
          if (p !== undefined) {
            p.then(() => {
              isPlayPending = false;
              markSuccess();
            }).catch(() => {
              isPlayPending = false;
              if (started || userManuallyPaused || currentStreamOpId !== opId) return;
              if (attempts === 2 && !audio.src.includes('/api/audio-proxy') && !audio.src.endsWith('/vinheta.mp3')) {
                audio.src = `/api/audio-proxy?url=${encodeURIComponent(rawUrl)}`;
                audio.muted = isHomeVideoSoundActive;
                audio.volume = isHomeVideoSoundActive ? 0 : targetVolume;
                const t = setTimeout(tryPlay, 300);
                timers.push(t);
                return;
              }
              if (attempts < maxAttempts) {
                const t = setTimeout(tryPlay, 250 * attempts);
                timers.push(t);
              } else {
                cleanup();
                playNextTrack();
              }
            });
          } else {
            isPlayPending = false;
            markSuccess();
          }
        } catch {
          isPlayPending = false;
        }
      };

      const onCanPlay = () => {
        if (!started && !userManuallyPaused && currentStreamOpId === opId && audio.paused && !isPlayPending) {
          tryPlay();
        }
      };

      const onPlaying = () => {
        markSuccess();
      };

      const onError = () => {
        if (!started && !userManuallyPaused && currentStreamOpId === opId) {
          if (!audio.src.includes('/api/audio-proxy') && !audio.src.endsWith('/vinheta.mp3')) {
            audio.src = `/api/audio-proxy?url=${encodeURIComponent(rawUrl)}`;
            audio.muted = isHomeVideoSoundActive;
            audio.volume = isHomeVideoSoundActive ? 0 : targetVolume;
            tryPlay();
            return;
          }
          cleanup();
          const t = setTimeout(() => {
            if (!userManuallyPaused && currentStreamOpId === opId) {
              playNextTrack();
            }
          }, 1200);
          timers.push(t);
        }
      };

      audio.addEventListener('canplay', onCanPlay);
      audio.addEventListener('playing', onPlaying);
      audio.addEventListener('error', onError);

      tryPlay();

      timers.push(
        setTimeout(() => {
          if (!started && !userManuallyPaused && currentStreamOpId === opId && audio.paused && !isPlayPending) {
            tryPlay();
          }
        }, 900)
      );

      // Watchdog de segurança: se a faixa demorar mais de 7s para iniciar (mesmo com play() pendente), avança imediatamente para a próxima música para não parar a rádio!
      timers.push(
        setTimeout(() => {
          if (!started && !userManuallyPaused && currentStreamOpId === opId) {
            isPlayPending = false;
            cleanup();
            playNextTrack();
          }
        }, 7000)
      );
    };

    // Se for arquivo .opus (como Cyndi Lauper - All Through the Night), converte para Blob tipado audio/ogg antes de tocar para evitar travamento por Content-Length: 0 do Catbox
    if (rawUrl.toLowerCase().endsWith('.opus') && !preloadedBlobUrls.has(rawUrl)) {
      let settled = false;
      const fallbackTimer = setTimeout(() => {
        if (!settled) {
          settled = true;
          launchWithResolvedUrl(getResolvedPreloadedUrl(rawUrl));
        }
      }, 4500);
      preloadTrackToBlob(rawUrl).then((blobOrRawUrl) => {
        if (!settled) {
          settled = true;
          clearTimeout(fallbackTimer);
          launchWithResolvedUrl(blobOrRawUrl || rawUrl);
        }
      });
    } else {
      launchWithResolvedUrl(getResolvedPreloadedUrl(rawUrl));
    }
  }

  function aplicarFadeInDeDoisSegundos(audioEl: HTMLAudioElement, targetVol?: number) {
    fadeInDeck(audioEl, typeof targetVol === 'number' ? targetVol : getUserVolume(), 2.0);
  }

  function startNextTrackCrossfade() {
    tocarVinhetaTransicaoEMudarFaixa(false);
  }

  // Regra do Usuário:
  // "COMO EU PEDI PARA INTERROMPER O AUDIO DO PLAYER A CADA 1 HORA E POR A VINHTA DA RADIO E TOCAR UM PODCAST E DEPOIS A VINHTA DA RADIO E VOLTAR COM AS MUSICAS A CADA UM HORA POR UM PODCAST. NO MODO CELULAR TAMBEM FAZER A MESMA COISA SEM INTERROPÇOES"
  function iniciarBoletimPodcastDeUmaHora() {
    cancelActiveStreamOp();
    isHourlyPodcastActive = true;
    isHourlyPodcastDue = false;
    isTransitioningMusic = true;
    isNextTrackStarted = true;
    isFadingOutTrack = false;
    transitionStartedTimestamp = Date.now();

    const outgoingDeck = getActiveAudio();
    const podItems = (podcastDataList && podcastDataList.length > 0 ? podcastDataList : PODCASTS_ITEMS).slice(0, 4);
    const chosenIdx = podTrackIndex % (podItems.length || 1);
    const chosenPod = podItems[chosenIdx] || PODCASTS_ITEMS[0];
    podTrackIndex = (chosenIdx + 1) % (podItems.length || 1);
    try { updatePodUI(); } catch {}

    if (chosenPod?.url) {
      preloadTrackToBlob(chosenPod.url);
    }

    const finalizarPodcastERetomarRadio = () => {
      radioContinuousPlaySeconds = 0;
      isHourlyPodcastActive = false;
      isTransitioningMusic = false;
      isNextTrackStarted = false;
      isFadingOutTrack = false;
      transitionStartedTimestamp = 0;
      const podIcon = $('podPlayIcon');
      if (podIcon) podIcon.className = 'fa-solid fa-play';
      // Toca a vinheta da rádio após o podcast e em seguida retorna para as músicas!
      tocarVinhetaTransicaoEMudarFaixa(true);
    };

    if (!outgoingDeck || !chosenPod?.url) {
      finalizarPodcastERetomarRadio();
      return;
    }

    const opId = currentStreamOpId;
    const userVol = getUserVolume();

    // Etapa 2: Toca o Podcast após a Vinheta de abertura de 1 hora
    const startPodcastEpisode = (targetDeck: HTMLAudioElement) => {
      if (currentStreamOpId !== opId || userManuallyPaused) return;
      setLogotipoPiscando(false);
      setPlayerVinhetaMode(false);
      const status = $('playerStatus');
      if (status) {
        status.innerHTML = 'PAUSADO • PODCAST NO AR';
        status.style.color = 'var(--yellow)';
      }
      const podIcon = $('podPlayIcon');
      if (podIcon) podIcon.className = 'fa-solid fa-pause';
      updatePlayerLed('PODCAST BRASIL LÍDER FM', chosenPod.titulo || 'Notícias em Áudio');

      let done = false;
      const finish = () => {
        if (done || currentStreamOpId !== opId) return;
        done = true;
        cleanupPod();
        finalizarPodcastERetomarRadio();
      };
      const watchdog = setTimeout(finish, 240000);
      const onTimeUpdate = () => {
        const podProg = $('podProgress');
        if (podProg && targetDeck.duration && isFinite(targetDeck.duration)) {
          podProg.style.width = `${(targetDeck.currentTime / targetDeck.duration) * 100}%`;
        }
      };
      const cleanupPod = () => {
        clearTimeout(watchdog);
        targetDeck.removeEventListener('ended', finish);
        targetDeck.removeEventListener('error', finish);
        targetDeck.removeEventListener('timeupdate', onTimeUpdate);
        if (activeStreamCleanup === cleanupPod) activeStreamCleanup = null;
      };
      activeStreamCleanup = cleanupPod;

      targetDeck.addEventListener('ended', finish, { once: true });
      targetDeck.addEventListener('error', finish, { once: true });
      targetDeck.addEventListener('timeupdate', onTimeUpdate);

      clearDeckFade(targetDeck);
      targetDeck.src = getResolvedPreloadedUrl(chosenPod.url);
      try { targetDeck.volume = Math.max(0.12, userVol * 0.25); } catch {}
      targetDeck.play().then(() => {
        fadeInDeck(targetDeck, userVol, 1.2);
        configMediaSession();
      }).catch(() => finish());
    };

    // Etapa 1: Interrompe a música do player com Fade Out, entra a Vinheta da Rádio e faltando 1s da Vinheta entra o Podcast!
    const playOpeningVinhetaForPodcast = (vDeck: HTMLAudioElement) => {
      if (currentStreamOpId !== opId || userManuallyPaused) return;
      setLogotipoPiscando(true);
      setPlayerVinhetaMode(true);
      updatePlayerLed('Brasil Líder FM', '24 Horas No Ar');

      let podTriggered = false;
      let vWatchdog: any = null;
      let vPoll: any = null;

      const cleanVinheta = () => {
        if (vWatchdog) { clearTimeout(vWatchdog); vWatchdog = null; }
        if (vPoll) { clearInterval(vPoll); vPoll = null; }
        vDeck.removeEventListener('timeupdate', onVTime);
        vDeck.removeEventListener('ended', triggerPod);
        vDeck.removeEventListener('error', triggerPod);
        if (activeStreamCleanup === cleanVinheta) activeStreamCleanup = null;
      };

      const triggerPod = () => {
        if (podTriggered || currentStreamOpId !== opId) return;
        podTriggered = true;
        cleanVinheta();
        startPodcastEpisode(vDeck);
      };

      const onVTime = () => {
        if (podTriggered || currentStreamOpId !== opId) return;
        const d = vDeck.duration;
        const c = vDeck.currentTime;
        if (d && isFinite(d) && d >= 3.4 && c >= 2.85 && d - c <= 1.0) {
          fadeOutDeck(vDeck, Math.max(0.3, d - c), triggerPod, false);
        }
      };

      activeStreamCleanup = cleanVinheta;
      vWatchdog = setTimeout(triggerPod, 10000);
      vPoll = setInterval(onVTime, 80);
      vDeck.addEventListener('timeupdate', onVTime);
      vDeck.addEventListener('ended', triggerPod, { once: true });
      vDeck.addEventListener('error', triggerPod, { once: true });

      clearDeckFade(vDeck);
      vDeck.src = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
      try { vDeck.volume = userVol; } catch {}
      vDeck.play().then(() => {
        configMediaSession();
      }).catch(() => triggerPod());
    };

    fadeOutDeck(
      outgoingDeck,
      2.2,
      () => {
        playOpeningVinhetaForPodcast(outgoingDeck);
      },
      false
    );
  }

  // Regra do Usuário:
  // "no modo celular a vinheta ainda está cortando na abertura tem que tocar tudo faltando 1 segundo ja entra a música e quando tiver terminando não é pra cortar a música apenas fazer fade out faltando 6 segundos."
  function tocarVinhetaTransicaoEMudarFaixa(isOpeningFirstPlay: boolean = false) {
    if (userManuallyPaused) return;
    if (isTransitioningMusic && !isOpeningFirstPlay) return;

    if (!isOpeningFirstPlay && (isHourlyPodcastDue || radioContinuousPlaySeconds >= 3600)) {
      iniciarBoletimPodcastDeUmaHora();
      return;
    }

    hasSessionStartedStream = true;
    cancelActiveStreamOp();
    const opId = currentStreamOpId;

    isTransitioningMusic = true;
    isNextTrackStarted = true;
    isFadingOutTrack = false;
    transitionStartedTimestamp = Date.now();

    const activeDeck = getActiveAudio();
    if (!activeDeck) {
      isTransitioningMusic = false;
      isNextTrackStarted = false;
      transitionStartedTimestamp = 0;
      return;
    }
    attachRadioListeners(activeDeck);
    stopAllOtherMedia('radio');

    // Escolhe a próxima música que ficará pré-carregada para entrar faltando 1s para terminar a vinheta
    let targetIdx = currentPlaylistIndex || 0;
    if (isOpeningFirstPlay) {
      if (!isTrackPlayable(RADIO_PLAYLIST[targetIdx])) {
        targetIdx = getNextUnplayedTrackIndex();
      }
    } else {
      targetIdx = getNextUnplayedTrackIndex();
    }
    currentPlaylistIndex = targetIdx;
    playedTracksIndices.add(currentPlaylistIndex);
    try {
      localStorage.setItem('radio_playlist_current_index', String(currentPlaylistIndex));
    } catch {}

    const nextTrack = RADIO_PLAYLIST[currentPlaylistIndex] || RADIO_PLAYLIST[0];

    // Se o deck inativo (#radioAudioNext) já possui a Vinheta Oficial pré-carregada, inicia imediatamente nele sem latência
    const resolvedVinhetaUrl = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
    const secondaryDeck = getInactiveAudio();
    const canPlayVinhetaOnSecondary = !isOpeningFirstPlay && secondaryDeck && secondaryDeck !== activeDeck &&
      (secondaryDeck.src === resolvedVinhetaUrl || secondaryDeck.src.endsWith('/vinheta.mp3') || preloadedBlobUrls.has(VINHETA_OFICIAL_URL));

    let chosenVinhetaDeck = activeDeck;
    let chosenMusicDeck = secondaryDeck;

    if (canPlayVinhetaOnSecondary) {
      chosenVinhetaDeck = secondaryDeck;
      chosenMusicDeck = activeDeck;
      if (!(activeDeck as any).__isFadingOut) {
        clearDeckFade(activeDeck);
        try {
          activeDeck.pause();
          activeDeck.currentTime = 0;
        } catch {}
      }
      swapActiveAudioDeck();
    }

    // Pré-carrega a próxima música no deck que receberá a música enquanto a vinheta toca
    if (nextTrack && nextTrack.url && chosenMusicDeck && chosenMusicDeck !== chosenVinhetaDeck) {
      attachRadioListeners(chosenMusicDeck);
      const alreadyBlob = preloadedBlobUrls.get(nextTrack.url);
      const targetMusicSrc = alreadyBlob || nextTrack.url;
      if (chosenMusicDeck.src !== targetMusicSrc) {
        chosenMusicDeck.src = targetMusicSrc;
        chosenMusicDeck.preload = 'auto';
        try { chosenMusicDeck.load(); } catch {}
      }
    }

    const startVinhetaOnDeck = (vinhetaDeck: HTMLAudioElement) => {
      if (currentStreamOpId !== opId || userManuallyPaused) return;
      setLogotipoPiscando(true);
      setPlayerVinhetaMode(true);
      updatePlayerLed('Brasil Líder FM', '24 Horas No Ar');

      let proximaDisparada = false;
      let crossfadeIniciado = false;
      let watchdogTimer: any = null;
      let vinhetaPollTimer: any = null;

      const cleanupVinheta = () => {
        if (watchdogTimer) {
          clearTimeout(watchdogTimer);
          watchdogTimer = null;
        }
        if (vinhetaPollTimer) {
          clearInterval(vinhetaPollTimer);
          vinhetaPollTimer = null;
        }
        vinhetaDeck.removeEventListener('timeupdate', checkVinhetaRemaining);
        vinhetaDeck.removeEventListener('ended', onVinhetaEnded);
        vinhetaDeck.removeEventListener('error', onVinhetaEnded);
        if (activeStreamCleanup === cleanupVinheta) {
          activeStreamCleanup = null;
        }
      };

      const startMusicDirectlyOnActiveDeck = () => {
        if (proximaDisparada || currentStreamOpId !== opId) return;
        proximaDisparada = true;
        cleanupVinheta();

        if (userManuallyPaused || !nextTrack) {
          isTransitioningMusic = false;
          isNextTrackStarted = false;
          transitionStartedTimestamp = 0;
          setLogotipoPiscando(false);
          setPlayerVinhetaMode(false);
          return;
        }

        const targetVol = getUserVolume();
        isTransitioningMusic = false;
        isNextTrackStarted = false;
        transitionStartedTimestamp = 0;
        setLogotipoPiscando(false);
        setPlayerVinhetaMode(false);
        updatePlayerLed(nextTrack.artist, nextTrack.name);

        const targetDeck = (chosenMusicDeck && chosenMusicDeck !== vinhetaDeck) ? chosenMusicDeck : vinhetaDeck;
        if (targetDeck !== getActiveAudio()) {
          swapActiveAudioDeck();
        }
        attachRadioListeners(targetDeck);
        iniciarReproducaoRobusta(targetDeck, nextTrack.url, targetVol, undefined, true, 1.6);
      };

      // Regra do Usuário: "faltando 2 segundos de vinheta para terminar sem cortar a vinheta imediatamente tocar a primeira musica"
      const iniciarEntradaDaMusicaFaltando2Segundos = () => {
        if (crossfadeIniciado || proximaDisparada || currentStreamOpId !== opId) return;
        crossfadeIniciado = true;

        if (userManuallyPaused || !nextTrack) {
          startMusicDirectlyOnActiveDeck();
          return;
        }

        const targetVol = getUserVolume();
        const isVinhetaStillPlaying = !vinhetaDeck.paused && !vinhetaDeck.ended;

        // Se a tela estiver visível e temos o segundo deck, inicia a música faltando 2 segundos da vinheta enquanto a vinheta termina seus últimos 2 segundos suavemente sem cortar!
        const musicDeckCandidate = (chosenMusicDeck && chosenMusicDeck !== vinhetaDeck) ? chosenMusicDeck : getInactiveAudio();

        if (isVinhetaStillPlaying && musicDeckCandidate && musicDeckCandidate !== vinhetaDeck && !document.hidden) {
          const resolvedMusicUrl = getResolvedPreloadedUrl(nextTrack.url);
          clearDeckFade(musicDeckCandidate);
          if (musicDeckCandidate.src !== resolvedMusicUrl) {
            musicDeckCandidate.src = resolvedMusicUrl;
          } else {
            try { if (musicDeckCandidate.readyState > 0) musicDeckCandidate.currentTime = 0; } catch {}
          }
          try { musicDeckCandidate.volume = Math.max(0.08, targetVol * 0.15); } catch {}

          const playPromise = musicDeckCandidate.play();
          if (playPromise !== undefined) {
            playPromise.then(() => {
              // Evita condição de corrida caso a vinheta já tenha disparado onVinhetaEnded durante o carregamento
              if (proximaDisparada || currentStreamOpId !== opId) {
                clearDeckFade(musicDeckCandidate);
                try { musicDeckCandidate.pause(); } catch {}
                return;
              }
              // O segundo deck começou a tocar a música com sucesso faltando 2s!
              proximaDisparada = true;
              cleanupVinheta();
              swapActiveAudioDeck();
              attachRadioListeners(musicDeckCandidate);

              isTransitioningMusic = false;
              isNextTrackStarted = false;
              transitionStartedTimestamp = 0;
              setLogotipoPiscando(false);
              setPlayerVinhetaMode(false);
              updatePlayerLed(nextTrack.artist, nextTrack.name);

              // Deixa a vinheta tocar seus últimos 2 segundos até o fim com fade-out suave sem cortar!
              const vRemaining = Math.max(0.8, Math.min(1.95, (vinhetaDeck.duration || 3.9) - (vinhetaDeck.currentTime || 1.9)));
              fadeOutDeck(vinhetaDeck, vRemaining, () => {
                if (vinhetaDeck !== getActiveAudio()) {
                  const resolvedVinheta = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
                  if (vinhetaDeck.src !== resolvedVinheta) {
                    vinhetaDeck.src = resolvedVinheta;
                    vinhetaDeck.preload = 'auto';
                  } else {
                    try { if (vinhetaDeck.readyState > 0) vinhetaDeck.currentTime = 0; } catch {}
                  }
                }
              }, true);

              fadeInDeck(musicDeckCandidate, targetVol, 1.6);
              setPlaying();
              configMediaSession();
              preloadUpcomingTrack(false);
            }).catch(() => {
              // Se o navegador exigir deck único, NÃO corta os últimos segundos da vinheta! Faz fade-out suave e ao terminar entra a música!
              const vRemaining = Math.max(0.8, Math.min(1.95, (vinhetaDeck.duration || 3.9) - (vinhetaDeck.currentTime || 1.9)));
              fadeOutDeck(vinhetaDeck, vRemaining, undefined, false);
            });
          } else {
            const vRemaining = Math.max(0.8, Math.min(1.95, (vinhetaDeck.duration || 3.9) - (vinhetaDeck.currentTime || 1.9)));
            fadeOutDeck(vinhetaDeck, vRemaining, undefined, false);
          }
        } else {
          // Faz fade-out suave nos últimos 2s da vinheta até terminar 100% no mesmo deck sem cortar e entra a música imediatamente no ended!
          const vRemaining = Math.max(0.8, Math.min(1.95, (vinhetaDeck.duration || 3.9) - (vinhetaDeck.currentTime || 1.9)));
          fadeOutDeck(vinhetaDeck, vRemaining, undefined, false);
        }
      };

      // Regra do Usuário: "faltando 2 segundos de vinheta para terminar sem cortar a vinheta imediatamente tocar a primeira musica"
      const checkVinhetaRemaining = () => {
        if (crossfadeIniciado || proximaDisparada || currentStreamOpId !== opId || userManuallyPaused) return;
        const dur = vinhetaDeck.duration;
        const cur = vinhetaDeck.currentTime;
        if (dur && isFinite(dur) && dur >= 3.0 && cur >= 1.4) {
          const remainingVinheta = dur - cur;
          if (remainingVinheta <= 2.0) {
            iniciarEntradaDaMusicaFaltando2Segundos();
          }
        }
      };

      const onVinhetaEnded = () => {
        startMusicDirectlyOnActiveDeck();
      };

      activeStreamCleanup = cleanupVinheta;
      watchdogTimer = setTimeout(startMusicDirectlyOnActiveDeck, 9500);
      vinhetaPollTimer = setInterval(checkVinhetaRemaining, 60);

      vinhetaDeck.addEventListener('timeupdate', checkVinhetaRemaining);
      vinhetaDeck.addEventListener('ended', onVinhetaEnded, { once: true });
      vinhetaDeck.addEventListener('error', onVinhetaEnded, { once: true });

      const resolvedVinhetaUrl = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
      clearDeckFade(vinhetaDeck);
      if (vinhetaDeck.src !== resolvedVinhetaUrl && !vinhetaDeck.src.endsWith('/vinheta.mp3')) {
        vinhetaDeck.src = resolvedVinhetaUrl;
      } else {
        try {
          if (vinhetaDeck.readyState > 0) vinhetaDeck.currentTime = 0;
        } catch {}
      }

      const userVol = getUserVolume();
      try { vinhetaDeck.volume = userVol; } catch {}
      vinhetaDeck.play().then(() => {
        if (currentStreamOpId === opId) {
          setPlaying();
          configMediaSession();
        }
      }).catch(() => {
        startMusicDirectlyOnActiveDeck();
      });
    };

    // Inicia a vinheta imediatamente no deck selecionado (com 0ms de latência usando o deck já pré-carregado)
    startVinhetaOnDeck(chosenVinhetaDeck);
  }

  function playTrackByIndex(index: number, autoPlay: boolean = true, seekOffset: number = 0) {
    if (!RADIO_PLAYLIST || RADIO_PLAYLIST.length === 0) return;
    if (index < 0) index = RADIO_PLAYLIST.length - 1;
    if (index >= RADIO_PLAYLIST.length) index = 0;

    if (!isTrackPlayable(RADIO_PLAYLIST[index])) {
      index = getNextUnplayedTrackIndex();
    }

    currentPlaylistIndex = index;
    playedTracksIndices.add(currentPlaylistIndex);
    try {
      localStorage.setItem('radio_playlist_current_index', String(currentPlaylistIndex));
    } catch {}

    const track: RadioTrack = RADIO_PLAYLIST[currentPlaylistIndex];
    if (!track) return;

    clearRadioFade();
    isFadingOutTrack = false;
    isNextTrackStarted = false;
    isTransitioningMusic = false;
    setLogotipoPiscando(false);
    setPlayerVinhetaMode(false);

    const currAudio = getActiveAudio();
    if (!currAudio) return;
    attachRadioListeners(currAudio);

    stopAllOtherMedia('radio');
    updatePlayerLed(track.artist, track.name);

    if (autoPlay) {
      userManuallyPaused = false;
      hasSessionStartedStream = true;
      const targetVol = getUserVolume();
      iniciarReproducaoRobusta(currAudio, track.url, targetVol, () => {
        if (seekOffset > 0) {
          try { currAudio.currentTime = seekOffset; } catch {}
        }
      }, true, 1.8);
    }
  }

  function playNextTrack() {
    playTrackByIndex(getNextUnplayedTrackIndex(), true);
  }

  const VOXHD_STREAM_URL = 'https://stm3.painelaudiocast.com.br:7626/stream//';
  const VOXHD_STREAM_PROXY = '/api/live-stream';

  function isLiveRadioStreamSrc(src: string = ''): boolean {
    if (!src) return false;
    return src.includes('7626/stream') || src.includes('painelaudiocast') || src.includes('11978/stream') || src.includes('voxhd') || src.includes('/api/live-stream');
  }

  let lastVoxhdMetaRaw = '';
  let audioRecognitionPollTimer: any = null;
  let isAudioRecognitionInFlight = false;
  let voxhdMetaPollTimer: any = null;

  // Sistema de sincronização exata entre horário da grade/faixas e áudio em execução
  let serverClockOffsetMs = 0;
  let hasServerClockSync = false;
  let lastSyncTrackStartedAt = 0;
  let lastSyncTrackDurationMs = 0;
  let lastSyncTrackExpectedEndAt = 0;
  let lastSyncProgramEndsAt = 0;
  let lastSyncBlockType: 'program' | 'commercial' | '' = '';
  let streamAnchorWallMs = 0;
  let streamAnchorAudioTime = 0;
  let lastForcedStreamResyncAt = 0;
  let lastBoundaryKickAt = 0;
  let scheduleSyncWatchdogTimer: any = null;

  function getSyncedScheduleNowMs(): number {
    return Date.now() + (hasServerClockSync ? serverClockOffsetMs : 0);
  }

  function measureLiveAudioDriftMs(): number {
    if (!isPlaying || userManuallyPaused || activeTickerTrackId || isHourlyPodcastActive) return 0;
    const activeDeck = getActiveAudio();
    if (!activeDeck || activeDeck.paused || activeDeck.ended || streamAnchorWallMs <= 0) return 0;
    if (!isLiveRadioStreamSrc(activeDeck.src || '')) return 0;
    const wallElapsedMs = Date.now() - streamAnchorWallMs;
    if (wallElapsedMs < 8000) return 0;
    const audioElapsedMs = Math.max(0, (activeDeck.currentTime || 0) - streamAnchorAudioTime) * 1000;
    return wallElapsedMs - audioElapsedMs;
  }

  function syncScheduleAndAudioAlignment(data: any, isBreakDetected: boolean) {
    const serverNow = Number(data?.serverTime || 0);
    if (serverNow > 0) {
      const rawOffset = serverNow - Date.now();
      serverClockOffsetMs = hasServerClockSync
        ? Math.round(serverClockOffsetMs * 0.4 + rawOffset * 0.6)
        : rawOffset;
      hasServerClockSync = true;
    }

    const trackStartedAt = Number(data?.trackStartedAt || 0);
    const trackDurationMs = Number(data?.trackDurationMs || 0);
    const trackExpectedEndAt = Number(data?.trackExpectedEndAt || 0);
    const programEndsAt = Number(data?.programEndsAt || 0);
    const incomingBlockType: 'program' | 'commercial' =
      data?.blockType === 'commercial' || isBreakDetected ? 'commercial' : 'program';

    const prevBlockType = lastSyncBlockType;
    const blockSwitched = Boolean(prevBlockType && prevBlockType !== incomingBlockType);
    const trackSwitched = Boolean(
      trackStartedAt > 0 &&
      lastSyncTrackStartedAt > 0 &&
      Math.abs(trackStartedAt - lastSyncTrackStartedAt) > 1500
    );

    if (trackStartedAt > 0) lastSyncTrackStartedAt = trackStartedAt;
    if (trackDurationMs > 0) lastSyncTrackDurationMs = trackDurationMs;
    if (trackExpectedEndAt > 0) lastSyncTrackExpectedEndAt = trackExpectedEndAt;
    if (programEndsAt > 0 || incomingBlockType === 'commercial') {
      lastSyncProgramEndsAt = programEndsAt;
    }
    lastSyncBlockType = incomingBlockType;

    // Mantém o stream ao vivo tocando sem reinícios abruptos por deriva de buffer (evita pular de programa no celular/PC)
    if (isPlaying && !userManuallyPaused && !isStartingVoxhdStream && !activeTickerTrackId && !isHourlyPodcastActive) {
      const activeDeck = getActiveAudio();
      const isPlayingLiveNow = Boolean(activeDeck && !activeDeck.paused && !activeDeck.ended && isLiveRadioStreamSrc(activeDeck.src || ''));
      if (!isPlayingLiveNow && Date.now() - lastForcedStreamResyncAt > 20000) {
        lastForcedStreamResyncAt = Date.now();
        startStreamingVoxHD({ fadeInSec: 0.9, crossfadeSec: 0.9, forceReload: false });
      }
    }
  }

  function runScheduleTimestampAlignmentWatchdog() {
    if (!hasServerClockSync && lastSyncTrackExpectedEndAt <= 0 && radioIntervalEndAt <= 0) return;
    const syncedNow = getSyncedScheduleNowMs();
    const nowLocal = Date.now();

    // 1. Verifica fim exato do bloco comercial/intervalo apenas para atualizar metadados (sem reiniciar áudio ativo)
    if (radioInInterval) {
      const serverEndAt = lastSyncTrackExpectedEndAt > 0
        ? lastSyncTrackExpectedEndAt
        : (radioIntervalEndAt > 0 ? radioIntervalEndAt + serverClockOffsetMs : 0);
      if (serverEndAt > 0 && syncedNow >= serverEndAt + 600 && nowLocal - lastBoundaryKickAt > 2500) {
        lastBoundaryKickAt = nowLocal;
        pollVoxHDStreamMetadata();
        if (!isAudioRecognitionInFlight) pollAudioRecognitionNowPlaying();
      }
    } else {
      // 2. Verifica fim exato do bloco para atualizar metadados sem interromper a transmissão ao vivo
      const boundaryAt = lastSyncProgramEndsAt > 0
        ? Math.min(lastSyncProgramEndsAt, lastSyncTrackExpectedEndAt || lastSyncProgramEndsAt)
        : lastSyncTrackExpectedEndAt;
      if (boundaryAt > 0 && syncedNow >= boundaryAt + 750 && nowLocal - lastBoundaryKickAt > 3000) {
        lastBoundaryKickAt = nowLocal;
        pollVoxHDStreamMetadata();
        if (!isAudioRecognitionInFlight) pollAudioRecognitionNowPlaying();
      }
    }
  }

  if (scheduleSyncWatchdogTimer) clearInterval(scheduleSyncWatchdogTimer);
  scheduleSyncWatchdogTimer = setInterval(runScheduleTimestampAlignmentWatchdog, 500);

  function scheduleNextAudioRecognitionPoll(delayMs?: number) {
    if (audioRecognitionPollTimer) {
      clearTimeout(audioRecognitionPollTimer);
      audioRecognitionPollTimer = null;
    }
    const nextDelay = typeof delayMs === 'number'
      ? delayMs
      : (radioInInterval ? 2000 : (dailyPlayedSongsStore.songs.length === 0 ? 4000 : 6000));
    audioRecognitionPollTimer = setTimeout(() => {
      pollAudioRecognitionNowPlaying();
    }, nextDelay);
  }

  function scheduleNextVoxhdMetaPoll() {
    if (voxhdMetaPollTimer) {
      clearTimeout(voxhdMetaPollTimer);
      voxhdMetaPollTimer = null;
    }
    voxhdMetaPollTimer = setTimeout(() => {
      pollVoxHDStreamMetadata();
    }, radioInInterval ? 1500 : 2500);
  }

  function enterRadioIntervalState(estimatedEndAtMs: number = 0, remainingMsParam: number = 0, nextProgram: string = '') {
    const enteredInterval = !radioInInterval;
    radioInInterval = true;
    const now = Date.now();
    const cleanedNext = cleanProgramName(nextProgram || '');
    const nextProgChanged = Boolean(cleanedNext && isOfficialRadioProgram(cleanedNext) && cleanedNext !== nextIntervalProgramName);
    if (cleanedNext && isOfficialRadioProgram(cleanedNext)) {
      nextIntervalProgramName = cleanedNext;
    }

    const clientAdjustedEndAt = estimatedEndAtMs > 0
      ? estimatedEndAtMs - (hasServerClockSync ? serverClockOffsetMs : 0)
      : 0;
    const incomingEndAt = clientAdjustedEndAt > now
      ? clientAdjustedEndAt
      : (remainingMsParam > 0 ? now + remainingMsParam : 0);

    if (incomingEndAt > 0) {
      if (enteredInterval || radioIntervalEndAt <= 0 || Math.abs(incomingEndAt - radioIntervalEndAt) > 1500) {
        radioIntervalEndAt = incomingEndAt;
      }
    } else if (radioIntervalEndAt <= 0 || enteredInterval) {
      radioIntervalEndAt = now + 180000;
    }

    if (hasRecognizedSong || isMusicaRealValida(currentArtistName, currentSongName)) {
      hasRecognizedSong = false;
      recognizedArtistName = '';
      recognizedSongName = '';
      currentArtistName = 'Brasil Líder FM 87,9';
      currentSongName = 'Ao Vivo 24h';
    }

    if (enteredInterval) {
      // Escolhe UMA única frase fixa para este intervalo comercial e exibe no LED do Player (nunca no letreiro de cima)
      currentIntervalPhraseIdx = (currentIntervalPhraseIdx + 1) % INTERVAL_PHRASES_POOL.length;
      tickerAlertQueue = tickerAlertQueue.filter(
        (a) => a.type !== 'intervalo_radio' && a.type !== 'retorno_programacao'
      );
      startLedSequenceCycle(true, 'intervalo_led');
      if (radioStateBootstrapped && programNotifEnabled && (now - lastIntervalNotifAt > 60000)) {
        lastIntervalNotifAt = now;
        const nextLabel = nextIntervalProgramName || '';
        const horaPart = nextDifferentProgramTime ? ` (${nextDifferentProgramTime})` : '';
        const intervalBody = nextLabel
          ? `Momento comercial no ar. A seguir: ${nextLabel}${horaPart}`
          : 'Momento comercial no ar. Já já voltamos ao vivo!';
        void dispatchDevicePushNotification(
          'Brasil Líder FM 87,9 — Intervalo Comercial',
          intervalBody,
          `radio-interval-${now}`,
          NOTIF_ICON_URL
        );
      }
    } else if (currentLedCycleKey !== 'LED_INT_INTERVALO' || !ledCycleTimer) {
      startLedSequenceCycle(true, 'intervalo_led');
    }
    syncLiveIntervalCountdowns();
    renderPedidoMusicalTicker();
  }

  function exitRadioIntervalState(programNameRaw: string = '', _songArtist: string = '', _songTitle: string = '') {
    const wasInInterval = radioInInterval;
    const cleanedProg = cleanProgramName(programNameRaw);
    const prevNotified = lastNotifiedOfficialProgram;
    const progChangedOnReturn = Boolean(
      cleanedProg &&
      isOfficialRadioProgram(cleanedProg) &&
      cleanedProg !== prevNotified
    );

    if (cleanedProg && isOfficialRadioProgram(cleanedProg)) {
      currentProgramName = cleanedProg;
      if (wasInInterval && progChangedOnReturn) {
        void notifyProgramStarted(
          cleanedProg,
          false,
          'Brasil Líder FM 87,9 — Volta do Intervalo',
          `Voltamos do intervalo com: ${cleanedProg}`
        );
      } else {
        void notifyProgramStarted(cleanedProg);
      }
    }

    if (!wasInInterval) return;

    radioInInterval = false;
    radioIntervalEndAt = 0;
    nextIntervalProgramName = '';
    justReturnedFromIntervalUntil = Date.now() + 45000;
    renderDailyPlayedIntervalBanner();
    renderPedidoMusicalTicker();
    tickerAlertQueue = tickerAlertQueue.filter((a) => a.type !== 'intervalo_radio' && a.type !== 'retorno_programacao');

    if (radioStateBootstrapped && programNotifEnabled && !progChangedOnReturn && (Date.now() - lastIntervalReturnNotifAt > 60000)) {
      lastIntervalReturnNotifAt = Date.now();
      const activeProg = cleanedProg || currentProgramName || 'Programação Ao Vivo';
      void dispatchDevicePushNotification(
        'Brasil Líder FM 87,9 — Volta do Intervalo',
        `Voltamos do intervalo! No ar: ${activeProg}`,
        `radio-interval-return-${lastIntervalReturnNotifAt}`,
        NOTIF_ICON_URL
      );
    }

    document.querySelectorAll('[data-live-interval-countdown="1"]').forEach((el) => {
      el.textContent = 'Estamos de volta à programação ao vivo da Rádio Brasil Líder FM 87,9!';
    });
    startLedSequenceCycle(true, 'retorno_led');

    // Crossfade suave no retorno exato à programação quando o player está ativo
    if (isPlaying && !userManuallyPaused && !activeTickerTrackId && !isHourlyPodcastActive) {
      const activeDeck = getActiveAudio();
      const targetVol = getUserVolume();
      const playingLive = Boolean(
        activeDeck &&
        !activeDeck.paused &&
        isLiveRadioStreamSrc(activeDeck.src || '')
      );
      if (!playingLive) {
        startStreamingVoxHD({ fadeInSec: 1.6, crossfadeSec: 1.6 });
      } else if (activeDeck) {
        try {
          if (activeDeck.volume > targetVol * 0.5) {
            activeDeck.volume = Math.max(0.25, targetVol * 0.65);
          }
        } catch {}
        fadeInDeck(activeDeck, targetVol, 1.3);
      }
    }
  }

  async function pollVoxHDStreamMetadata() {
    try {
      const resp = await fetch('/api/voxhd-meta', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data) {
        voxhdStreamInfo = {
          streamStatus: String(data.streamStatus || voxhdStreamInfo.streamStatus || ''),
          bitrate: String(data.bitrate || voxhdStreamInfo.bitrate || ''),
          sampleRate: String(data.sampleRate || voxhdStreamInfo.sampleRate || ''),
          listeners: String(data.listeners || voxhdStreamInfo.listeners || ''),
          listenerPeak: String(data.listenerPeak || voxhdStreamInfo.listenerPeak || ''),
          avgPlayTime: String(data.avgPlayTime || voxhdStreamInfo.avgPlayTime || ''),
          streamName: String(data.streamName || voxhdStreamInfo.streamName || ''),
          streamGenre: String(data.streamGenre || voxhdStreamInfo.streamGenre || '')
        };
      }
      const rawTitle = String((data && data.raw) || '').trim();
      const rawProg = (data && (data.program || data.raw) ? (data.program || data.raw) : '').trim();
      const cleanedProg = cleanProgramName(rawProg);

      const voxhdChanged = Boolean(rawTitle && lastVoxhdMetaRaw && rawTitle !== lastVoxhdMetaRaw);
      if (rawTitle) lastVoxhdMetaRaw = rawTitle;

      const hasRealVoxhd = isRealVoxhdTitle(rawTitle);
      const isOfficialProg = hasRealVoxhd && isOfficialRadioProgram(rawTitle);
      if (hasRealVoxhd) {
        currentVoxhdIsOfficialProgram = isOfficialProg;
        currentVoxhdCleanTitle = stripBlocoArtifacts(rawTitle);
      }

      if (hasRealVoxhd && (cleanedProg || currentVoxhdCleanTitle)) {
        const nextLedLabel = isOfficialProg ? cleanedProg : currentVoxhdCleanTitle;
        const ledProgChanged = nextLedLabel !== currentLedPlayedProgram;
        currentLedPlayedProgram = nextLedLabel;
        if (ledProgChanged || !currentLedCycleKey) {
          if (isOfficialProg && !radioInInterval) {
            startLedSequenceCycle(true, 'programa');
          }
          renderPedidoMusicalTicker();
        }
      }

      const mpbMetaClient = hasRealVoxhd ? resolveClientMpbTrackMeta(rawTitle) : null;
      if (hasRealVoxhd && !isOfficialProg) {
        const wasInBreak = radioInInterval;
        enterRadioIntervalState();
        if (!wasInBreak && !isAudioRecognitionInFlight) {
          pollAudioRecognitionNowPlaying();
        }
      } else if (isOfficialProg) {
        const progChanged = cleanedProg && cleanedProg !== currentProgramName;
        if (cleanedProg) {
          currentProgramName = cleanedProg;
          if (progChanged) {
            void notifyProgramStarted(cleanedProg);
            const statusEl = $('playerStatus');
            if (statusEl && isPlaying) {
              statusEl.innerHTML = `<span class="dot"></span> ${escapeDailyHtml(cleanedProg.toUpperCase())}`;
              statusEl.title = `${cleanedProg} — Brasil Líder FM 87,9`;
            }
            configMediaSession();
            renderPedidoMusicalTicker();
          }
        }
        if (mpbMetaClient) {
          const changedMpb = mpbMetaClient.artist !== recognizedArtistName || mpbMetaClient.song !== recognizedSongName || !hasRecognizedSong;
          recognizedArtistName = mpbMetaClient.artist;
          recognizedSongName = mpbMetaClient.song;
          hasRecognizedSong = true;
          if (changedMpb) {
            updatePlayerLed(mpbMetaClient.artist, mpbMetaClient.song);
            const horaAtualSp = new Intl.DateTimeFormat('pt-BR', {
              timeZone: 'America/Sao_Paulo',
              hour: '2-digit',
              minute: '2-digit'
            }).format(new Date());
            registrarMusicaTocadaDoDia(horaAtualSp, mpbMetaClient.artist, mpbMetaClient.song, 'MPB');
          }
        }
        if (radioInInterval) {
          exitRadioIntervalState(rawTitle, mpbMetaClient?.artist, mpbMetaClient?.song);
          scheduleNextAudioRecognitionPoll(2200);
        } else if (progChanged) {
          startLedSequenceCycle(true, 'programa');
        }
      }

      if (radioInInterval && voxhdChanged && !isAudioRecognitionInFlight) {
        pollAudioRecognitionNowPlaying();
      }
      radioStateBootstrapped = true;
    } catch {
    } finally {
      scheduleNextVoxhdMetaPoll();
    }
  }

  let lastClientStreamRecognizeAt = 0;
  let isClientStreamRecognizeInFlight = false;

  async function tryClientStreamRecognition() {
    const nowMs = Date.now();
    if (isClientStreamRecognizeInFlight || nowMs - lastClientStreamRecognizeAt < 18000 || radioInInterval) return;
    isClientStreamRecognizeInFlight = true;
    lastClientStreamRecognizeAt = nowMs;
    try {
      const ctrl = new AbortController();
      const streamTimeout = setTimeout(() => ctrl.abort(), 6500);
      const streamRes = await fetch('https://stm3.painelaudiocast.com.br:7626/stream//', {
        signal: ctrl.signal,
        cache: 'no-store'
      });
      if (!streamRes.ok || !streamRes.body) {
        clearTimeout(streamTimeout);
        return;
      }
      const reader = streamRes.body.getReader();
      const chunks: Uint8Array[] = [];
      let totalBytes = 0;
      const readUntil = Date.now() + 4500;
      while (totalBytes < 180000 && Date.now() < readUntil) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value && value.length > 0) {
          chunks.push(value);
          totalBytes += value.length;
        }
      }
      clearTimeout(streamTimeout);
      try { await reader.cancel(); } catch {}
      if (totalBytes < 32000) return;

      const mp3Buf = new Uint8Array(totalBytes);
      let off = 0;
      for (const c of chunks) {
        mp3Buf.set(c, off);
        off += c.length;
      }

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx({ sampleRate: 16000 });
      try {
        const audioBuf = await ctx.decodeAudioData(mp3Buf.buffer.slice(0));
        const offline = new OfflineAudioContext(1, Math.min(16000 * 6, Math.round(audioBuf.duration * 16000)), 16000);
        const src = offline.createBufferSource();
        src.buffer = audioBuf;
        src.connect(offline.destination);
        src.start(0);
        const rendered = await offline.startRendering();
        const floatSamples = rendered.getChannelData(0);
        const pcm16 = new Int16Array(floatSamples.length);
        for (let i = 0; i < floatSamples.length; i++) {
          const s = Math.max(-1, Math.min(1, floatSamples[i]));
          pcm16[i] = s < 0 ? s * 32768 : s * 32767;
        }
        const recResp = await fetch('/api/radio/recognize-pcm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: pcm16.buffer
        });
        if (recResp.ok) {
          const recData: any = await recResp.json();
          if (recData?.recognized && recData.artist && recData.song) {
            const art = stripBlocoArtifacts(String(recData.artist));
            const sng = stripBlocoArtifacts(String(recData.song));
            if (isMusicaRealValida(art, sng)) {
              recognizedArtistName = art;
              recognizedSongName = sng;
              hasRecognizedSong = true;
              updatePlayerLed(art, sng);
              const horaAtualSp = new Intl.DateTimeFormat('pt-BR', {
                timeZone: 'America/Sao_Paulo',
                hour: '2-digit',
                minute: '2-digit'
              }).format(new Date());
              registrarMusicaTocadaDoDia(horaAtualSp, art, sng, recData.program || currentProgramName);
            }
          }
        }
      } finally {
        try { await ctx.close(); } catch {}
      }
    } catch {
    } finally {
      isClientStreamRecognizeInFlight = false;
    }
  }

  async function pollAudioRecognitionNowPlaying() {
    if (isAudioRecognitionInFlight) return;
    isAudioRecognitionInFlight = true;
    try {
      const resp = await fetch('/api/radio/now-playing', { cache: 'no-store' });
      if (!resp.ok) {
        void tryClientStreamRecognition();
        return;
      }
      const cType = (resp.headers.get('content-type') || '').toLowerCase();
      if (!cType.includes('application/json')) {
        void tryClientStreamRecognition();
        return;
      }
      const data = await resp.json();

      if (data && Array.isArray(data.playedHistory)) {
        const dedupedProgs: Array<{ time: string; program: string }> = [];
        for (const row of data.playedHistory) {
          const progCand = cleanProgramName(String(row?.program || row?.label || '').trim());
          if (!progCand || !isOfficialRadioProgram(progCand)) continue;
          const timeStr = String(row?.time || '').trim();
          const last = dedupedProgs[dedupedProgs.length - 1];
          if (last && normBreakText(last.program) === normBreakText(progCand)) continue;
          dedupedProgs.push({ time: timeStr, program: progCand });
        }
        if (dedupedProgs.length > 0) {
          latestServerPlayedPrograms = dedupedProgs;
        }
      }

      if (data && data.streamInfo) {
        const si = data.streamInfo;
        voxhdStreamInfo = {
          streamStatus: String(si.streamStatus || voxhdStreamInfo.streamStatus || ''),
          bitrate: String(si.bitrate || voxhdStreamInfo.bitrate || ''),
          sampleRate: String(si.sampleRate || voxhdStreamInfo.sampleRate || ''),
          listeners: String(si.listeners || voxhdStreamInfo.listeners || ''),
          listenerPeak: String(si.listenerPeak || voxhdStreamInfo.listenerPeak || ''),
          avgPlayTime: String(si.avgPlayTime || voxhdStreamInfo.avgPlayTime || ''),
          streamName: String(si.streamName || voxhdStreamInfo.streamName || ''),
          streamGenre: String(si.streamGenre || voxhdStreamInfo.streamGenre || '')
        };
      }

      if (data) {
        const srvNextProg = cleanProgramName(String(data.nextDifferentProgram || ''));
        const srvNextTime = String(data.nextDifferentProgramTime || '').trim();
        if (srvNextProg) nextDifferentProgramName = srvNextProg;
        if (srvNextTime || srvNextProg) nextDifferentProgramTime = srvNextTime;
      }

      const liveVoxhdRaw = String((data && data.voxhdRaw) || '').trim();
      const liveProgram = cleanProgramName(String((data && data.program) || ''));
      const voxhdKnowsProgram = isRealVoxhdTitle(liveVoxhdRaw) && isOfficialRadioProgram(liveVoxhdRaw);
      const voxhdKnowsBreak = isRealVoxhdTitle(liveVoxhdRaw) && !isOfficialRadioProgram(liveVoxhdRaw);

      if (isRealVoxhdTitle(liveVoxhdRaw)) {
        currentVoxhdIsOfficialProgram = voxhdKnowsProgram;
        currentVoxhdCleanTitle = stripBlocoArtifacts(liveVoxhdRaw);
        const liveLedLabel = voxhdKnowsProgram ? cleanProgramName(liveVoxhdRaw) : currentVoxhdCleanTitle;
        if (liveLedLabel && liveLedLabel !== currentLedPlayedProgram) {
          currentLedPlayedProgram = liveLedLabel;
          if (voxhdKnowsProgram && !radioInInterval) {
            startLedSequenceCycle(true, 'programa');
          }
          renderPedidoMusicalTicker();
        }
      }

      // Apenas atualiza o programa quando a própria fonte ao vivo (voxhdKnowsProgram) confirmar, sem sobrescrever com cache antigo
      const voxhdProgClean = voxhdKnowsProgram ? cleanProgramName(liveVoxhdRaw) : '';
      const targetOfficialProg = voxhdProgClean || (!currentVoxhdIsOfficialProgram && liveProgram && isOfficialRadioProgram(liveProgram) ? liveProgram : '');
      if (targetOfficialProg && isOfficialRadioProgram(targetOfficialProg)) {
        const changedProg = targetOfficialProg !== currentProgramName;
        currentProgramName = targetOfficialProg;
        if (changedProg) {
          void notifyProgramStarted(targetOfficialProg);
          const statusEl = $('playerStatus');
          if (statusEl && isPlaying) {
            statusEl.innerHTML = `<span class="dot"></span> ${escapeDailyHtml(targetOfficialProg.toUpperCase())}`;
            statusEl.title = `${targetOfficialProg} — Brasil Líder FM 87,9`;
          }
          startLedSequenceCycle(true, 'programa');
          configMediaSession();
          renderPedidoMusicalTicker();
        }
      }

      const isBreakDetected = voxhdKnowsProgram
        ? false
        : Boolean(
            voxhdKnowsBreak ||
            (data && (data.isInterval || (data.artist && data.song && isIntervaloTrack(String(data.artist), String(data.song)))))
          );

      syncScheduleAndAudioAlignment(data, isBreakDetected);

      if (isBreakDetected) {
        enterRadioIntervalState(
          Number(data?.estimatedEndAt || 0),
          Number(data?.remainingMs || 0),
          String(data?.nextDifferentProgram || data?.nextProgram || '')
        );
        radioStateBootstrapped = true;
        return;
      }

      if (radioInInterval) {
        exitRadioIntervalState(liveVoxhdRaw || liveProgram || currentProgramName, data?.artist, data?.song);
      }
      radioStateBootstrapped = true;

      if (data && data.isMusic && data.artist && data.song) {
        const art = stripBlocoArtifacts(String(data.artist).trim());
        const sng = stripBlocoArtifacts(String(data.song).trim());
        if (isMusicaRealValida(art, sng)) {
          const changed = art !== recognizedArtistName || sng !== recognizedSongName || !hasRecognizedSong;
          recognizedArtistName = art;
          recognizedSongName = sng;
          hasRecognizedSong = true;
          if (changed) {
            updatePlayerLed(art, sng);
            const horaAtualSp = new Intl.DateTimeFormat('pt-BR', {
              timeZone: 'America/Sao_Paulo',
              hour: '2-digit',
              minute: '2-digit'
            }).format(new Date());
            registrarMusicaTocadaDoDia(horaAtualSp, art, sng, liveProgram || currentProgramName);
            void syncDailyPlayedSongsFromServer();
          } else {
            renderPedidoMusicalTicker();
          }
          return;
        }
      }

      if (!data?.isMusic && !isBreakDetected && (data?.serverlessNoFfmpeg || dailyPlayedSongsStore.songs.length === 0)) {
        void tryClientStreamRecognition();
      }

      if (hasRecognizedSong && (!voxhdKnowsProgram || !data || data.isMusic === false)) {
        hasRecognizedSong = false;
        recognizedArtistName = '';
        recognizedSongName = '';
        currentArtistName = 'Brasil Líder FM';
        currentSongName = 'Ao Vivo 24h';
        if (!radioInInterval) {
          startLedSequenceCycle(false, 'programa');
        }
      }
    } catch {
      void tryClientStreamRecognition();
    } finally {
      isAudioRecognitionInFlight = false;
      scheduleNextAudioRecognitionPoll();
    }
  }

  setTimeout(pollVoxHDStreamMetadata, 200);
  setTimeout(pollAudioRecognitionNowPlaying, 600);

  let streamAutoplayUnlockAttached = false;
  let streamRetryTimer: any = null;

  function attachAutoplayUnlockResume() {
    if (streamAutoplayUnlockAttached) return;
    streamAutoplayUnlockAttached = true;
    const onGesture = () => {
      streamAutoplayUnlockAttached = false;
      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((evt) => {
        window.removeEventListener(evt, onGesture, true);
      });
      if (!userManuallyPaused && hasSessionStartedStream) {
        unlockAllAudioElements();
        startStreamingVoxHD({ forceReload: false });
      }
    };
    ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((evt) => {
      window.addEventListener(evt, onGesture, { capture: true, once: true, passive: true } as any);
    });
  }

  function startStreamingVoxHD(options?: { fadeInSec?: number; crossfadeSec?: number; forceReload?: boolean }) {
    const currActive = getActiveAudio();
    const inactiveDeck = getInactiveAudio();
    if (!currActive) return;

    const nowMs = Date.now();
    if (isStartingVoxhdStream) {
      const elapsedStart = nowMs - voxhdStartStartedAt;
      if ((!options?.forceReload && elapsedStart < 10000) || elapsedStart < 4000) {
        return;
      }
    }

    if (streamRetryTimer) {
      clearTimeout(streamRetryTimer);
      streamRetryTimer = null;
    }

    const fadeSec = options?.crossfadeSec ?? options?.fadeInSec ?? 1.5;
    const targetVol = isRadioDuckedForPodcast ? 0.15 : getUserVolume();

    // Evita reiniciar o fluxo ao vivo se o deck ativo já está tocando o streaming oficial perfeitamente
    const currSrc = currActive.src || '';
    const alreadyPlayingLive = Boolean(
      !options?.forceReload &&
      !currActive.paused &&
      !currActive.ended &&
      isLiveRadioStreamSrc(currSrc)
    );
    if (alreadyPlayingLive) {
      isStartingVoxhdStream = false;
      userManuallyPaused = false;
      hasSessionStartedStream = true;
      if (streamAnchorWallMs <= 0) {
        streamAnchorWallMs = Date.now();
        streamAnchorAudioTime = Number(currActive.currentTime || 0);
      }
      clearDeckFade(currActive);
      fadeInDeck(currActive, targetVol, 0.8);
      setPlaying();
      configMediaSession();
      return;
    }

    const opId = ++voxhdLoadSeq;
    isStartingVoxhdStream = true;
    voxhdStartStartedAt = nowMs;

    stopAllOtherMedia('radioCrossfade');

    const outgoingDeck = (!currActive.paused && inactiveDeck && inactiveDeck !== currActive) ? currActive : null;
    const incomingDeck = outgoingDeck ? inactiveDeck : currActive;

    attachRadioListeners(incomingDeck);
    clearDeckFade(incomingDeck);
    userManuallyPaused = false;
    hasSessionStartedStream = true;
    isTransitioningMusic = false;
    isFadingOutTrack = false;
    isNextTrackStarted = false;

    setReconnecting();
    incomingDeck.loop = true;
    incomingDeck.muted = isHomeVideoSoundActive;
    try { incomingDeck.volume = isHomeVideoSoundActive ? 0 : 0.01; } catch {}

    const onStreamStarted = () => {
      if (opId !== voxhdLoadSeq || userManuallyPaused) return;
      isStartingVoxhdStream = false;
      streamAnchorWallMs = Date.now();
      streamAnchorAudioTime = Number(incomingDeck.currentTime || 0);
      crossfadeBetweenDecks(incomingDeck, outgoingDeck, targetVol, fadeSec);
      setPlaying();
      configMediaSession();
      pollVoxHDStreamMetadata();
      pollAudioRecognitionNowPlaying();
    };

    const scheduleProxyOrRetry = (fallbackUrl: string, canFallbackToProxy: boolean) => {
      if (opId !== voxhdLoadSeq || userManuallyPaused) return;

      if (canFallbackToProxy) {
        setTimeout(() => {
          if (opId !== voxhdLoadSeq || userManuallyPaused) return;
          try {
            incomingDeck.pause();
          } catch {}
          incomingDeck.src = fallbackUrl;
          try { incomingDeck.volume = 0.01; } catch {}
          const p2 = incomingDeck.play();
          if (p2 && typeof p2.then === 'function') {
            p2.then(onStreamStarted).catch((e2) => {
              if (opId !== voxhdLoadSeq || userManuallyPaused) return;
              if (e2 && e2.name === 'NotAllowedError') {
                isStartingVoxhdStream = false;
                attachAutoplayUnlockResume();
                setPaused();
                return;
              }
              if (isMediaAbortError(e2)) {
                isStartingVoxhdStream = false;
                return;
              }
              isStartingVoxhdStream = false;
              console.warn('Live proxy reconnect scheduled:', e2?.message || e2);
              if (outgoingDeck && !outgoingDeck.paused) {
                fadeOutDeck(outgoingDeck, 0.35, undefined, true, true);
              }
              if (!userManuallyPaused && hasSessionStartedStream) {
                setReconnecting();
                streamRetryTimer = setTimeout(() => {
                  streamRetryTimer = null;
                  if (!userManuallyPaused && hasSessionStartedStream && !isStartingVoxhdStream) {
                    startStreamingVoxHD({ forceReload: true });
                  }
                }, 2500);
              } else {
                setPaused();
              }
            });
          } else {
            onStreamStarted();
          }
        }, 60);
        return;
      }

      isStartingVoxhdStream = false;
      if (outgoingDeck && !outgoingDeck.paused) {
        fadeOutDeck(outgoingDeck, 0.35, undefined, true, true);
      }
      if (!userManuallyPaused && hasSessionStartedStream) {
        setReconnecting();
        streamRetryTimer = setTimeout(() => {
          streamRetryTimer = null;
          if (!userManuallyPaused && hasSessionStartedStream && !isStartingVoxhdStream) {
            startStreamingVoxHD({ forceReload: true });
          }
        }, 2500);
      } else {
        setPaused();
      }
    };

    const inSrc = incomingDeck.src || '';
    if (options?.forceReload || !isLiveRadioStreamSrc(inSrc)) {
      if (inSrc && inSrc !== window.location.href && !incomingDeck.paused) {
        try { incomingDeck.pause(); } catch {}
      }
      incomingDeck.src = VOXHD_STREAM_URL;
    }

    const playPromise = incomingDeck.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(onStreamStarted).catch((err) => {
        if (opId !== voxhdLoadSeq || userManuallyPaused) return;
        if (err && err.name === 'NotAllowedError') {
          isStartingVoxhdStream = false;
          attachAutoplayUnlockResume();
          setPaused();
          return;
        }
        if (isMediaAbortError(err)) {
          isStartingVoxhdStream = false;
          return;
        }
        console.warn('Direct stream error, attempting chunked live proxy:', err?.message || err);
        scheduleProxyOrRetry(VOXHD_STREAM_PROXY, true);
      });
    } else {
      onStreamStarted();
    }
  }

  function stopStreamingVoxHD(fadeOutSec: number = 0.35) {
    userManuallyPaused = true;
    voxhdLoadSeq++;
    isStartingVoxhdStream = false;
    if (streamRetryTimer) {
      clearTimeout(streamRetryTimer);
      streamRetryTimer = null;
    }
    const radioAudio = $('radioAudio') as HTMLAudioElement;
    const radioAudioNext = $('radioAudioNext') as HTMLAudioElement;
    const decks = [radioAudio, radioAudioNext].filter(Boolean);
    if (fadeOutSec > 0.05) {
      decks.forEach((d) => {
        if (!d.paused) {
          fadeOutDeck(d, fadeOutSec, () => {
            try { d.pause(); } catch {}
          }, true, true);
        }
      });
    } else {
      decks.forEach((d) => {
        clearDeckFade(d);
        try { d.pause(); } catch {}
      });
    }
    setPaused();
  }

  function startMainRadio() {
    startStreamingVoxHD({ fadeInSec: 1.5, crossfadeSec: 1.5 });
  }

  let tickerTrackRequestToken = 0;

  window.playTickerSpecialTrack = (trackId: string, ev?: any) => {
    if (ev) {
      if (typeof ev.preventDefault === 'function') ev.preventDefault();
      if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
    }
    const track = tickerSpecialTrackRegistry.get(trackId);
    const specialAudio = $('tickerSpecialAudio') as HTMLAudioElement | null;
    if (!track || !specialAudio) return;

    unlockAllAudioElements();

    // Se clicar novamente na mesma música que já está tocando, faz fade-out suave e volta para a rádio com crossfade
    if (activeTickerTrackId === trackId && !specialAudio.paused) {
      tickerTrackRequestToken++;
      specialAudio.onended = null;
      specialAudio.onerror = null;
      fadeOutDeck(specialAudio, 0.5, () => {
        try { specialAudio.pause(); } catch {}
      }, true, true);
      activeTickerTrackId = null;
      updateTickerActionButtonsUI(null);
      const shouldResume = wasRadioPlayingBeforeTickerTrack;
      wasRadioPlayingBeforeTickerTrack = false;
      if (shouldResume) {
        startStreamingVoxHD({ fadeInSec: 1.4, crossfadeSec: 1.4 });
      }
      return;
    }

    const myToken = ++tickerTrackRequestToken;
    const activeR = getActiveAudio();
    const radioCurrentlyPlaying = Boolean((isPlaying && activeR && !activeR.paused) || (hlsPlayer && isPlaying));
    if (!activeTickerTrackId) {
      wasRadioPlayingBeforeTickerTrack = radioCurrentlyPlaying;
    }

    if (radioCurrentlyPlaying) {
      stopStreamingVoxHD(0.55);
    }
    stopAllOtherMedia('tickerSpecial');

    activeTickerTrackId = trackId;
    updateTickerActionButtonsUI(trackId);

    const restoreRadioAfterTrack = () => {
      if (myToken !== tickerTrackRequestToken) return;
      activeTickerTrackId = null;
      updateTickerActionButtonsUI(null);
      const shouldResume = wasRadioPlayingBeforeTickerTrack;
      wasRadioPlayingBeforeTickerTrack = false;
      if (shouldResume) {
        startStreamingVoxHD({ fadeInSec: 1.5, crossfadeSec: 1.5 });
      }
    };

    specialAudio.onended = restoreRadioAfterTrack;

    let triedProxy = false;
    const tryPlayUrl = (srcUrl: string) => {
      if (myToken !== tickerTrackRequestToken) return;
      clearDeckFade(specialAudio);
      specialAudio.onerror = () => {
        if (myToken !== tickerTrackRequestToken) return;
        const canProxy = !triedProxy && track.audioUrl && !track.audioUrl.startsWith('/api/');
        if (canProxy) {
          triedProxy = true;
          tryPlayUrl(`/api/audio-proxy?url=${encodeURIComponent(track.audioUrl)}`);
          return;
        }
        restoreRadioAfterTrack();
      };
      try { specialAudio.pause(); } catch {}
      specialAudio.muted = false;
      specialAudio.volume = 0.01;
      specialAudio.src = srcUrl;
      specialAudio.load();
      specialAudio.play().then(() => {
        if (myToken !== tickerTrackRequestToken) return;
        fadeInDeck(specialAudio, getUserVolume(), 0.7);
      }).catch(() => {
        if (myToken !== tickerTrackRequestToken) return;
        const canProxy = !triedProxy && track.audioUrl && !track.audioUrl.startsWith('/api/');
        if (canProxy) {
          triedProxy = true;
          tryPlayUrl(`/api/audio-proxy?url=${encodeURIComponent(track.audioUrl)}`);
        }
      });
    };

    tryPlayUrl(track.audioUrl);
  };

  function toggleRadio() {
    const currAudio = getActiveAudio();
    if (!currAudio) return;
    attachRadioListeners(currAudio);
    unlockAllAudioElements();

    if (isPlaying && !currAudio.paused) {
      stopStreamingVoxHD(0.28);
    } else {
      startStreamingVoxHD({ fadeInSec: 1.2, crossfadeSec: 1.2 });
    }
  }
  window.toggleRadio = toggleRadio;

  let retroHlsInstance: any = null;
  let retroCartoonTimer: any = null;
  let isRetroCartoonUserUnmuted = false;

  window.toggleRetroCartoonFullscreen = () => {
    const wrap = $('retroCartoonVideoWrap') as any;
    const vid = $('retroCartoonVideo') as any;
    const icon = $('retroCartoonExpandIcon');
    if (!wrap || !vid) return;

    const fsEl = document.fullscreenElement || (document as any).webkitFullscreenElement;
    if (fsEl) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      }
      wrap.classList.remove('is-expanded-fullscreen');
      if (icon) icon.className = 'fa-solid fa-expand';
      return;
    }

    if (wrap.classList.contains('is-expanded-fullscreen')) {
      wrap.classList.remove('is-expanded-fullscreen');
      if (icon) icon.className = 'fa-solid fa-expand';
      return;
    }

    if (wrap.requestFullscreen) {
      wrap.requestFullscreen().then(() => {
        if (icon) icon.className = 'fa-solid fa-compress';
      }).catch(() => {
        if (typeof vid.webkitEnterFullscreen === 'function') {
          try { vid.webkitEnterFullscreen(); return; } catch {}
        }
        wrap.classList.add('is-expanded-fullscreen');
        if (icon) icon.className = 'fa-solid fa-compress';
      });
    } else if (typeof vid.webkitEnterFullscreen === 'function') {
      try { vid.webkitEnterFullscreen(); } catch {
        wrap.classList.add('is-expanded-fullscreen');
        if (icon) icon.className = 'fa-solid fa-compress';
      }
    } else {
      wrap.classList.add('is-expanded-fullscreen');
      if (icon) icon.className = 'fa-solid fa-compress';
    }
  };

  window.toggleRetroCartoonSound = () => {
    const vid = $('retroCartoonVideo') as HTMLVideoElement;
    const btn = $('btnRetroCartoonMuteToggle');
    const icon = $('retroCartoonMuteIcon');
    const text = $('retroCartoonMuteText');
    if (!vid) return;

    if (vid.muted || vid.volume === 0) {
      isRetroCartoonUserUnmuted = true;
      vid.muted = false;
      vid.volume = 0.85;
      if (icon) icon.className = 'fa-solid fa-volume-high';
      if (text) text.textContent = 'Silenciar';
      if (btn) {
        btn.style.background = 'rgba(0, 156, 59, 0.92)';
        btn.style.color = '#ffffff';
        btn.style.borderColor = '#00ff88';
      }
    } else {
      isRetroCartoonUserUnmuted = false;
      vid.muted = true;
      vid.volume = 0;
      if (icon) icon.className = 'fa-solid fa-volume-xmark';
      if (text) text.textContent = 'Ativar Som';
      if (btn) {
        btn.style.background = 'rgba(0, 39, 118, 0.90)';
        btn.style.color = '#ffd700';
        btn.style.borderColor = 'rgba(255, 215, 0, 0.7)';
      }
    }
  };

  const OLHOS_NA_TV_RETRO_CARTOON_HLS = 'https://stmv2.srvif.com/rcartoon/rcartoon/playlist.m3u8';

  function initRetroCartoonVideo() {
    const vid = $('retroCartoonVideo') as HTMLVideoElement;
    if (!vid) return;

    // Inicia no mudo para permitir autoplay sem bloqueio do navegador
    if (!isRetroCartoonUserUnmuted) {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.volume = 0;
      vid.setAttribute('muted', '');
    } else {
      vid.muted = false;
      vid.volume = 0.85;
    }
    vid.setAttribute('autoplay', '');
    vid.setAttribute('playsinline', '');

    if (!retroHlsInstance && !vid.src) {
      tocarStreamDesenho(OLHOS_NA_TV_RETRO_CARTOON_HLS);
    }

    if (!retroCartoonTimer) {
      retroCartoonTimer = setInterval(() => {
        const vEl = $('retroCartoonVideo') as HTMLVideoElement;
        if (vEl) {
          if (!isRetroCartoonUserUnmuted) {
            vEl.muted = true;
            vEl.volume = 0;
          }
          const isDesenhosPage = document.getElementById('page-desenhos')?.classList.contains('active-page');
          if (isDesenhosPage && vEl.paused && document.visibilityState === 'visible') {
            vEl.play().catch(() => {});
          }
        }
      }, 10000);
    }
  }

  let hlsLibraryPromise: Promise<any> | null = null;
  function ensureHlsLibraryLoaded(): Promise<any> {
    if (typeof (window as any).Hls !== 'undefined') {
      return Promise.resolve((window as any).Hls);
    }
    if (hlsLibraryPromise) return hlsLibraryPromise;
    hlsLibraryPromise = new Promise((resolve) => {
      const existing = document.querySelector('script[data-hls-loader="1"]') as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener('load', () => resolve((window as any).Hls || null), { once: true });
        existing.addEventListener('error', () => resolve(null), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@latest';
      script.async = true;
      script.setAttribute('data-hls-loader', '1');
      script.onload = () => resolve((window as any).Hls || null);
      script.onerror = () => resolve(null);
      document.head.appendChild(script);
    });
    return hlsLibraryPromise;
  }

  function tocarStreamDesenho(url: string) {
    const vid = $('retroCartoonVideo') as HTMLVideoElement;
    if (!vid || !url) return;
    if (!isRetroCartoonUserUnmuted) {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.volume = 0;
    } else {
      vid.muted = false;
      vid.volume = 0.85;
    }

    const mountWithHls = (Hls: any) => {
      if (Hls && Hls.isSupported()) {
        if (retroHlsInstance) {
          try { retroHlsInstance.destroy(); } catch {}
          retroHlsInstance = null;
        }
        retroHlsInstance = new Hls({
          enableWorker: true,
          lowLatencyMode: false,
          maxBufferLength: 30,
          maxMaxBufferLength: 60,
          maxBufferSize: 60 * 1000 * 1000,
          backBufferLength: 30,
          startFragPrefetch: true,
          liveSyncDurationCount: 3,
          manifestLoadingTimeOut: 15000,
          levelLoadingTimeOut: 15000,
          fragLoadingTimeOut: 20000,
          manifestLoadingMaxRetry: 4,
          levelLoadingMaxRetry: 4,
          fragLoadingMaxRetry: 6
        });
        retroHlsInstance.loadSource(url);
        retroHlsInstance.attachMedia(vid);
        retroHlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
          if (!isRetroCartoonUserUnmuted) {
            vid.muted = true;
            vid.volume = 0;
          }
          vid.play().catch(() => {});
        });
        retroHlsInstance.on(Hls.Events.ERROR, (_evt: any, data: any) => {
          if (data.fatal) {
            if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
              try { retroHlsInstance.recoverMediaError(); } catch {}
            } else {
              try { retroHlsInstance.startLoad(); } catch {}
            }
          }
        });
      } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
        if (vid.src !== url) {
          vid.src = url;
        }
        if (!isRetroCartoonUserUnmuted) {
          vid.muted = true;
          vid.volume = 0;
        }
        vid.play().catch(() => {});
      }
    };

    if (typeof (window as any).Hls !== 'undefined') {
      mountWithHls((window as any).Hls);
    } else if (typeof window.MediaSource !== 'undefined') {
      void ensureHlsLibraryLoaded().then((Hls) => mountWithHls(Hls));
    } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
      mountWithHls(null);
    }
  }

  (window as any).selecionarBlocoDesenhoRetro = (_idx: number) => {
    tocarStreamDesenho(OLHOS_NA_TV_RETRO_CARTOON_HLS);
  };

  function goTo(pageId: string) {
    closeDrawer();
    const safePageId = pageId === 'page-programacao' ? 'page-inicio' : pageId;
    const isFutebolTv = safePageId === 'page-futebol-tv';
    const resolvedId = isFutebolTv ? 'page-futebol' : safePageId;
    const actualPageId = (resolvedId === 'page-apoiadores' && $('page-apoiadores')) ? 'page-apoiadores' : (resolvedId === 'page-loja' || resolvedId === 'page-vendas') ? ($('page-vendas') ? 'page-vendas' : 'page-loja') : resolvedId;
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
    const target = $(actualPageId);
    if (target) {
      target.classList.add('active-page');
      try {
        sessionStorage.setItem('radio_active_page', isFutebolTv ? 'page-futebol-tv' : actualPageId);
        if (window.location.hash !== `#${isFutebolTv ? 'page-futebol-tv' : actualPageId}`) {
          history.replaceState(null, '', `#${isFutebolTv ? 'page-futebol-tv' : actualPageId}`);
        }
      } catch {}
    }
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      const attr = link.getAttribute('data-page');
      if (attr === actualPageId || (attr === 'page-vendas' && actualPageId === 'page-loja') || (attr === 'page-loja' && actualPageId === 'page-vendas') || (attr === 'page-futebol' && isFutebolTv)) {
        link.classList.add('active');
      }
    });
    if (actualPageId === 'page-desenhos') {
      setTimeout(() => initRetroCartoonVideo(), 100);
    } else {
      const vid = $('retroCartoonVideo') as HTMLVideoElement;
      if (vid && !vid.paused) {
        vid.pause();
      }
    }

    if (isFutebolTv) {
      setTimeout(() => {
        const tvSec = $('futebol-tv-section-wrap');
        if (tvSec) {
          tvSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  window.goTo = goTo;

  // Regra 12: Escuta hashchange para garantir que a navegação do usuário permaneça na página correta
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '').trim();
    if (hash && $(hash)) {
      goTo(hash);
    }
  });

  function openDrawer() { $('drawer')?.classList.add('open'); }
  function closeDrawer() { $('drawer')?.classList.remove('open'); }
  window.openDrawer = openDrawer;
  window.closeDrawer = closeDrawer;

  let isTickerPaused = false;
  function toggleTickerPause() {
    isTickerPaused = !isTickerPaused;
    const track = $('ticker-track');
    const icon = $('tickerPauseIcon');
    const btn = $('tickerPauseBtn');
    if (track) track.style.animationPlayState = isTickerPaused ? 'paused' : 'running';
    if (icon) icon.className = isTickerPaused ? 'fa-solid fa-play' : 'fa-solid fa-pause';
    if (btn) btn.setAttribute('title', isTickerPaused ? 'Continuar Letreiro' : 'Pausar Letreiro');

    if (isTickerAnimating) {
      if (isTickerPaused) {
        tickerRemainingMs = Math.max(500, tickerRemainingMs - Math.max(0, Date.now() - tickerAnimStartTime));
        if (tickerWatchdogTimeout) {
          clearTimeout(tickerWatchdogTimeout);
          tickerWatchdogTimeout = null;
        }
      } else {
        tickerAnimStartTime = Date.now();
        scheduleTickerWatchdog(tickerRemainingMs + 4000);
      }
    }
  }
  window.toggleTickerPause = toggleTickerPause;

  let tickerAlertQueue: Array<{ html: string; type: string; match?: any }> = [];

  // Fila do letreiro fixo centralizado de 8 segundos (embaixo de Principal) exclusivo para VAR ANULOU e FUTEBOL NA TV
  const fixedCenterAlertQueue: Array<{ kind: 'var' | 'futebol_tv'; badgeText: string; bodyHtml: string }> = [];
  let isShowingFixedCenterAlert = false;
  let fixedCenterAlertTimer: any = null;

  function showNextFixedCenterAlert() {
    if (isShowingFixedCenterAlert) return;
    const banner = $('fixedCenterAlertBanner');
    if (!banner) return;

    const next = fixedCenterAlertQueue.shift();
    if (!next) {
      banner.classList.remove('is-visible', 'is-var', 'is-futebol');
      banner.innerHTML = '';
      return;
    }

    isShowingFixedCenterAlert = true;
    banner.classList.remove('is-var', 'is-futebol');
    banner.classList.add(next.kind === 'var' ? 'is-var' : 'is-futebol');
    const badgeHtml = next.badgeText && next.badgeText.trim()
      ? `<span class="fixed-center-alert-badge">${next.badgeText}</span>`
      : '';
    banner.innerHTML = `${badgeHtml}<div class="fixed-center-alert-body">${next.bodyHtml}</div>`;
    banner.classList.add('is-visible');

    if (fixedCenterAlertTimer) clearTimeout(fixedCenterAlertTimer);
    fixedCenterAlertTimer = setTimeout(() => {
      banner.classList.remove('is-visible');
      setTimeout(() => {
        isShowingFixedCenterAlert = false;
        if (fixedCenterAlertQueue.length > 0) {
          showNextFixedCenterAlert();
        } else {
          banner.classList.remove('is-var', 'is-futebol');
          banner.innerHTML = '';
        }
      }, 260);
    }, 8000);
  }

  function enqueueFixedCenterAlertBanner(kind: 'var' | 'futebol_tv', badgeText: string, bodyHtml: string) {
    if (!bodyHtml || !bodyHtml.trim()) return;
    // Evita duplicar exatamente o mesmo alerta na fila
    const plain = bodyHtml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (fixedCenterAlertQueue.some(item => item.kind === kind && item.bodyHtml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() === plain)) {
      return;
    }
    if (kind === 'var') {
      fixedCenterAlertQueue.unshift({ kind, badgeText, bodyHtml });
    } else {
      fixedCenterAlertQueue.push({ kind, badgeText, bodyHtml });
    }
    showNextFixedCenterAlert();
  }
  let isTickerAnimating = false;
  let isCurrentTickerFallback = false;
  let waitTimeout: any;
  let allNewsPool: string[] = (fallbackNoticiasPortais || []).map((fb) =>
    `<div class="ticker-item"><span style="color:var(--yellow); font-weight:800; margin-right:6px;">[${fb.fonte}]</span> <span style="color:#ffffff; font-weight:600;">${fb.titulo}</span></div>`
  );
  let noticiasHojeList: Array<{ portal: string; title: string; link: string; hora?: string; data?: string; pubMs?: number; isToday?: boolean }> = [];
  let currentNewsIndex = 0;
  let weatherDataByRegion: Record<string, string[]> = getInitialWeatherByRegion();
  let pmNewsQueue: string[] = [];
  let endedMatchesQueue: string[] = [];
  let adiadosQueue: string[] = [];
  let penaltisQueue: string[] = [];
  let dataDiaPool: string[] = [];
  let dataNiverPool: string[] = [];

  // Regra 10 e 11: CET-SP Trânsito, Notícias, Agência SP e Guia dos Curiosos
  let currentCetNewsIndex = 0;
  let currentCuriosidadeIndex = 0;

  let cetspTransitoItems: string[] = [];
  let cetspLiveData: {
    liveAvailable?: boolean;
    rodizio?: string;
    norte?: string;
    oeste?: string;
    centro?: string;
    leste?: string;
    sul?: string;
    totalKm?: string;
    headlines?: { title: string; link: string }[];
  } | null = null;

  let guiaDosCuriososLive: {
    curiosidadesDoDia: string[];
    hojeEDia: string[];
    fatosDoDia: string[];
    abobrinhasDoDia: string[];
    perguntasCuriosas: string[];
  } | null = null;

  let extraPortalsData: Record<string, { title: string; link: string }[]> = {};
  const currentExtraPortalIdx: Record<string, number> = {
    jornaldaparaiba: 0,
    natgeo: 0,
    meutimao: 0,
    spfc: 0,
    palmeiras: 0,
    santos: 0
  };

  // Regra 12: cet-sp quero noticias de ontem e hoje apenas
  const formatSPDate = (offsetDays = 0) => {
    const d = new Date(Date.now() + offsetDays * 86400000);
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(d);
  };
  const cetHojeStr = formatSPDate(0);
  const cetOntemStr = formatSPDate(-1);

  let cetspNoticiasItems: string[] = [];

  let agenciaspNoticiasItems: string[] = [
    '<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">Governo de SP intensifica monitoramento metropolitano com tecnologia em tempo real nas principais rodovias.</span></div>',
    '<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">Estado de São Paulo entrega obras e novos investimentos em infraestrutura e transporte.</span></div>'
  ];

  let curiosidadesItems: string[] = curiosidadesDoDiaCompletas.map(c => 
    `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:6px;">CURIOSIDADE DO DIA:</strong> <strong style="color:#ffffff; margin-right:6px;">${c.titulo} —</strong> <span style="color:#ffffff; font-weight:600;">${c.conteudo}</span></div>`
  );

  // Regra 11: Promoções de viagem Melhores Destinos dinâmicas
  let viagensPromocoesList: any[] = VIAGENS_PROMOCOES_DATA;

  async function carregarPromocoesViagens() {
    try {
      const res = await fetch('/api/melhoresdestinos/promocoes');
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          viagensPromocoesList = list;
        }
      }
    } catch {}
  }

  // Regra 5: Notícias da FotMob no letreiro (uma por vez)
  let fotmobNewsList: any[] = [];
  let fotmobNewsIndex = 0;

  // Regra 5: Programação de Futebol na TV no letreiro (uma por vez com Cup, Horário, Times com escudos e Onde Assistir)
  let cachedTvGuideList: any[] = [];
  let currentTvGuideIndex = 0;

  async function carregarFotmobNews() {
    try {
      const res = await fetch('/api/fotmob/news');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.news) && data.news.length > 0) {
          fotmobNewsList = data.news;
        }
      }
    } catch {}
  }

  let initialExternalNewsScheduled = false;
  async function carregarServicosExternos() {
    initialExternalNewsScheduled = true;
    void carregarTodasAsNovasNoticias();
    carregarFotmobNews();
    carregarPromocoesViagens();
    carregarPetloveDicas();

    const hojeCet = formatSPDate(0);
    const ontemCet = formatSPDate(-1);

    await Promise.allSettled([
      (async () => {
        try {
          const resT = await fetch(`/api/cetsp/transito?_=${Date.now()}`, { cache: 'no-store' });
          if (resT.ok) {
            const d = await resT.json();
            cetspLiveData = d;
            if (d && d.liveAvailable && (d.norte || d.sul || d.leste || d.oeste || d.centro)) {
              const cetHref = 'https://www.cetsp.com.br/transito-agora/transito-nas-principais-vias.aspx';
              const fmtZona = (v: string) => {
                const s = (v || '').trim();
                if (!s) return 'Monitorado';
                return /lentid[ãa]o|normal|monitorado/i.test(s) ? s : `Lentidão: ${s}`;
              };
              cetspTransitoItems = [
                `<div class="ticker-item ticker-keep-markup"><a href="${cetHref}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:var(--yellow); margin-right:6px;">TRÂNSITO SP (CET):</strong> <span style="color:#ffffff; margin:0 6px;"><strong style="color:var(--yellow);">Norte:</strong> ${fmtZona(d.norte)}</span> • <span style="color:#ffffff; margin:0 6px;"><strong style="color:var(--yellow);">Oeste:</strong> ${fmtZona(d.oeste)}</span> • <span style="color:#ffffff; margin:0 6px;"><strong style="color:var(--yellow);">Centro:</strong> ${fmtZona(d.centro)}</span> • <span style="color:#ffffff; margin:0 6px;"><strong style="color:var(--yellow);">Leste:</strong> ${fmtZona(d.leste)}</span> • <span style="color:#ffffff; margin:0 6px;"><strong style="color:var(--yellow);">Sul:</strong> ${fmtZona(d.sul)}</span></a></div>`
              ];
            } else if (d && Array.isArray(d.headlines) && d.headlines.length > 0) {
              cetspTransitoItems = d.headlines.map((h: any) =>
                `<div class="ticker-item ticker-keep-markup"><a href="${h.link || 'https://www.cetsp.com.br/transito-agora/transito-nas-principais-vias.aspx'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:var(--yellow); margin-right:6px;">TRÂNSITO SP:</strong> <span style="color:#ffffff; font-weight:600;">${h.title}</span></a></div>`
              );
            } else {
              cetspTransitoItems = [];
            }
          }
        } catch {}
      })(),
      (async () => {
        try {
          const resArt = await fetch('/api/artesp/trafego');
          if (resArt.ok) {
            const dArt = await resArt.json();
            if (Array.isArray(dArt) && dArt.length > 0) artespTrafegoList = dArt;
          }
        } catch {}
      })(),
      (async () => {
        try {
          const resN = await fetch(`/api/cetsp/noticias?_=${Date.now()}`, { cache: 'no-store' });
          if (resN.ok) {
            const list = await resN.json();
            if (Array.isArray(list) && list.length > 0) {
              const apenasHoje = list.filter((it: any) => String(it.data || '').includes(hojeCet));
              const apenasOntemEHoje = list.filter((it: any) => {
                const dataStr = String(it.data || '');
                return dataStr.includes(hojeCet) || dataStr.includes(ontemCet);
              });
              const escolhidas = apenasHoje.length > 0
                ? apenasHoje
                : (apenasOntemEHoje.length > 0 ? apenasOntemEHoje : list.slice(0, 8));
              processIncomingNewsForNotif('CET-SP Trânsito', escolhidas);
              cetspNoticiasItems = escolhidas.map((it: any) => {
                const href = it.link || 'https://www.cetsp.com.br/noticias.aspx';
                const descPart = it.descricao ? `: <span style="color:#ffffff; font-weight:600;">${it.descricao}</span>` : '';
                return `<div class="ticker-item"><a href="${href}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><span style="color:var(--yellow); font-weight:800; margin-right:6px;">${it.data || ''}</span> <strong style="color:#ffffff;">${it.titulo}</strong>${descPart}</a></div>`;
              });
            }
          }
        } catch {}
      })(),
      (async () => {
        try {
          const resA = await fetch('/api/agenciasp/noticias');
          if (resA.ok) {
            const list = await resA.json();
            if (Array.isArray(list) && list.length > 0) {
              agenciaspNoticiasItems = list.map((it: any) =>
                `<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">${it.titulo}</span></div>`
              );
            }
          }
        } catch {}
      })(),
      (async () => {
        try {
          const resG = await fetch('/api/guiadoscuriosos');
          if (resG.ok) {
            const payload = await resG.json();
            if (payload && !Array.isArray(payload) && typeof payload === 'object') {
              guiaDosCuriososLive = {
                curiosidadesDoDia: Array.isArray(payload.curiosidadesDoDia) ? payload.curiosidadesDoDia : [],
                hojeEDia: Array.isArray(payload.hojeEDia) ? payload.hojeEDia : [],
                fatosDoDia: Array.isArray(payload.fatosDoDia) ? payload.fatosDoDia : [],
                abobrinhasDoDia: Array.isArray(payload.abobrinhasDoDia) ? payload.abobrinhasDoDia : [],
                perguntasCuriosas: Array.isArray(payload.perguntasCuriosas) ? payload.perguntasCuriosas : []
              };
              if (guiaDosCuriososLive.curiosidadesDoDia.length > 0) {
                curiosidadesItems = [
                  ...guiaDosCuriososLive.curiosidadesDoDia.map((t: string) =>
                    `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:6px;">CURIOSIDADE DO DIA:</strong> <span style="color:#ffffff; font-weight:600;">${t}</span></div>`
                  ),
                  ...curiosidadesDoDiaCompletas.map(c =>
                    `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:6px;">CURIOSIDADE DO DIA:</strong> <strong style="color:#ffffff; margin-right:6px;">${c.titulo} —</strong> <span style="color:#ffffff; font-weight:600;">${c.conteudo}</span></div>`
                  )
                ];
              }
            } else if (Array.isArray(payload) && payload.length > 0) {
              const fromApi = payload.filter((it: any) => it.texto && it.texto.length > 20).map((it: any) =>
                `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:6px;">CURIOSIDADE DO DIA:</strong> <span style="color:#ffffff; font-weight:600;">${it.texto}</span></div>`
              );
              curiosidadesItems = [
                ...curiosidadesDoDiaCompletas.map(c =>
                  `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:6px;">CURIOSIDADE DO DIA:</strong> <strong style="color:#ffffff; margin-right:6px;">${c.titulo} —</strong> <span style="color:#ffffff; font-weight:600;">${c.conteudo}</span></div>`
                ),
                ...fromApi
              ];
            }
          }
        } catch {}
      })()
    ]);
  }

  function carregarEfemeridesEAniversariantes() {
    const hoje = new Date();
    const dia = String(hoje.getDate()).padStart(2, '0');
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const chave = `${dia}/${mes}`;
    const mesNome = new Intl.DateTimeFormat('pt-BR', { month: 'long', timeZone: 'America/Sao_Paulo' }).format(hoje);
    dataDiaPool = [];
    dataNiverPool = [];
    const evs = efemeridesData[chave] || [
      `${dia} de ${mesNome} — Destaques e efemérides de hoje na Rádio Brasil Líder FM`
    ];
    const eventos = evs.join(" | ");
    dataDiaPool.push(`<div class="ticker-item"><span style="color:var(--green-glow); font-weight:900;">HOJE É DIA...</span> <span style="color:#ffffff; font-weight:600; margin-left:6px;">${eventos}</span></div>`);

    const nivers = (aniversariantesData && aniversariantesData[chave]) || [
      `${dia} de ${mesNome}: Parabéns a todos os aniversariantes de hoje ouvintes da Brasil Líder FM!`
    ];
    dataNiverPool = nivers.map(n => `<div class="ticker-item"><span style="color:var(--yellow); font-weight:900; margin-right:6px;">PARABÉNS HOJE:</span> <strong style="color:#ffffff;">${n}</strong></div>`);
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }

  let gospelNewsPool: string[] = [];
  let currentGospelNewsIndex = 0;
  let devocionalDoDia: { title: string; verse: string; reflection: string; source: string; date: string } | null = null;
  let devocionalFilaHora: boolean = false;
  let ultimaHoraDevocional = -1;
  let currentCinemaDestaqueIndex = 0;

  let amomeupetNewsList: Array<{ id?: string; title: string; link?: string; date?: string; tag?: string }> = [
    {
      id: 'pet_1',
      title: '“Ele não era bravo, só estava com medo”: Protetores resgatam cão fila em situação extrema e descobrem sua verdadeira personalidade',
      link: 'https://www.amomeupet.org/noticias/17826/-ele-nao-era-bravo-so-estava-com-medo-protetores-resgatam-cao-fila-em-situacao-extrema-e-descobrem-sua-verdade',
      date: '12/10/2026'
    },
    {
      id: 'pet_2',
      title: '“Olha só isso, o que eu faço?”: Adestrador se surpreende ao descobrir onde periquito resolveu fazer ninho',
      link: 'https://www.amomeupet.org/noticias/17796/-olha-so-isso-o-que-eu-faco-adestrador-se-surpreende-ao-descobrir-onde-periquito-resolveu-fazer-ninho',
      date: '12/10/2026'
    },
    {
      id: 'pet_3',
      title: '“Ele só queria agradecer por um milagre”: Homem faz peregrinação de 318 km por seu cão e acaba salvando outras vidas',
      link: 'https://www.amomeupet.org/noticias/17843/-ele-so-queria-agradecer-por-um-milagre-homem-faz-peregrinacao-de-318-km-por-seu-cao-e-acaba-salvando-outras-v',
      date: '12/10/2026'
    },
    {
      id: 'pet_4',
      title: '“Ele não sabia o que era ter uma família”: Cão idoso resgatado das ruas aprende a confiar após ganhar amor',
      link: 'https://www.amomeupet.org/noticias/17846/-ele-nao-sabia-o-que-era-ter-uma-familia-cao-idoso-resgatado-das-ruas-aprende-a-confiar-apos-ganhar-amor',
      date: '12/10/2026'
    },
    {
      id: 'pet_5',
      title: '“Ela estava sozinha e assustada”: Casal enfrenta noite de chuva procurando cachorrinha e mobiliza cidade inteira para encontrá-la',
      link: 'https://www.amomeupet.org/noticias/17845/-ela-estava-sozinha-e-assustada-casal-enfrenta-noite-de-chuva-procurando-cachorrinha-e-mobiliza-cidade-inteira',
      date: '12/10/2026'
    }
  ];
  let currentAmomeupetIndex = 0;

  let brasil61NewsList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'b61_1', title: 'O TEMPO E A TEMPERATURA: Região Sudeste tem pancadas de chuva, alerta de tempestade e baixa umidade' },
    { id: 'b61_2', title: 'Custo do crédito segue como principal barreira para a indústria, aponta CNI' },
    { id: 'b61_3', title: 'Brasil leva 20 empresas de tecnologia a evento sobre inteligência artificial nos EUA' },
    { id: 'b61_4', title: 'Dengue: casos prováveis caem 70% no Brasil em 2026' }
  ];
  let currentBrasil61Index = 0;

  let ebcNewsList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'ebc_1', title: 'Fim da escala 6x1 volta ao debate no Senado nesta semana com votação agendada' },
    { id: 'ebc_2', title: 'Técnicos do TSE concluem análise e não encontram irregularidades em canais oficiais' },
    { id: 'ebc_3', title: 'Forças federais e estaduais intensificam ações contra queimadas na região amazônica' },
    { id: 'ebc_4', title: 'Com vitória em clássico, líderes avançam e mantêm disputa acirrada no topo do campeonato' },
    { id: 'ebc_5', title: 'Programas de saúde e assistência respiratória são reforçados em capitais do país' },
    { id: 'ebc_6', title: 'Radioagência Nacional: Ministério da Educação amplia vagas em cursos técnicos e profissionalizantes pelo país' }
  ];
  let currentEbcIndex = 0;

  let radiogovNewsList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'rgov_1', title: 'A Voz do Brasil: Confira os destaques das ações do Governo Federal, infraestrutura e investimentos sociais pelo país' },
    { id: 'rgov_2', title: 'Brasil em Dia: Balanço econômico aponta crescimento na geração de empregos formais e expansão do crédito produtivo' },
    { id: 'rgov_3', title: 'Café com o Presidente e Boletins Rádio Gov: Novas entregas de habitação, saúde pública e ensino integral nos estados' },
    { id: 'rgov_4', title: 'Rádio Gov Programas: Ministério dos Transportes acelera obras em rodovias federais e corredores logísticos de exportação' },
    { id: 'rgov_5', title: 'Boletim Especial Rádio Gov: Campanha nacional de vacinação e mutirões de atendimento especializado chegam a novos municípios' }
  ];
  let currentRadioGovIndex = 0;

  let autoesporteNewsList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'auto_1', title: 'Audi A3 usado: confira três versões luxuosas que custam até R$ 75 mil' },
    { id: 'auto_2', title: 'Hyundai Bayon é revelado e vem ao Brasil como rival de Tera, Avenger e Sonic' },
    { id: 'auto_3', title: 'Fiat Multiplay é conceito de picape que vira SUV e pode inspirar nova geração da Strada' },
    { id: 'auto_4', title: '6 sedãs usados que são confiáveis e econômicos por até R$ 35 mil' },
    { id: 'auto_5', title: 'Lubrificante adulterado: entenda o risco grave para a mecânica do seu motor' }
  ];
  let currentAutoesporteIndex = 0;

  let radio2NewsList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'r2_1', title: 'Governo Federal sanciona pacote de investimentos para ampliação de rodovias, ferrovias e portos em todo o país' },
    { id: 'r2_2', title: 'Banco Central estabelece novas regras de segurança no Pix para bloquear contas usadas em fraudes bancárias' },
    { id: 'r2_3', title: 'Exportações do agronegócio atingem recorde de 165 bilhões de dólares impulsionadas por soja e carnes' },
    { id: 'r2_4', title: 'Petrobras descobre nova reserva de petróleo de alta qualidade na camada pré-sal da Bacia de Santos' },
    { id: 'r2_5', title: 'Ministério da Saúde distribui doses atualizadas de vacinas contra dengue e gripe em todos os estados' },
    { id: 'r2_6', title: 'Tribunal Superior Eleitoral conclui homologação da nova biometria digital para votações em todo o Brasil' },
    { id: 'r2_7', title: 'Concursos públicos federais abrem mais de 10 mil vagas com remunerações iniciais de até 22 mil reais' }
  ];
  let currentRadio2Index = 0;

  // Billboard Brasil Notícias e Agendas - Rotação dinâmica contínua
  let billboardNewsList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'bb_1', title: 'Billboard Hot 100: Lady Gaga, Bruno Mars e Sabrina Carpenter lideram as paradas globais da semana' },
    { id: 'bb_2', title: 'Billboard Brasil Hot 100: Ludmilla, Liniker e novos hits nacionais batem recorde no streaming' },
    { id: 'bb_3', title: 'Billboard Brasil: Matuê bate recorde de reproduções no rap nacional com nova produção' },
    { id: 'bb_4', title: 'Billboard Brasil: Caetano Veloso e Maria Bethânia emocionam multidões em turnê histórica pelos estádios' },
    { id: 'bb_5', title: 'Billboard Brasil: Lançamentos do pop, sertanejo e MPB agitam o cenário musical da semana' },
    { id: 'bb_6', title: 'Billboard Brasil: Ivete Sangalo comemora 30 anos de carreira com megashow em arenas' },
    { id: 'bb_7', title: 'Billboard Brasil: Benson Boone, Teddy Swims e Dua Lipa dominam os rankings globais de streaming' },
    { id: 'bb_8', title: 'Billboard Brasil: Alok estreia espetáculo com novidades visuais e colaborações eletrônicas exclusivas' }
  ];
  let currentBillboardNewsIndex = Math.floor(Date.now() / 60000) % billboardNewsList.length;

  let billboardAgendasList: Array<{ id?: string; title: string; link?: string }> = [
    { id: 'bba_1', title: 'Agenda Billboard: Grandes turnês internacionais desembarcam nas arenas de São Paulo, Rio e Curitiba' },
    { id: 'bba_2', title: 'Agenda Billboard: Coldplay anuncia datas extras no Brasil em turnê com ingressos concorridos' },
    { id: 'bba_3', title: 'Agenda Billboard: Lollapalooza Brasil divulga programação oficial dos palcos e horários' },
    { id: 'bba_4', title: 'Agenda Billboard: Ivete Sangalo leva turnê comemorativa com superestrutura para arenas' },
    { id: 'bba_5', title: 'Agenda Billboard: Bruno Mars confirma apresentações históricas no Brasil após estrondoso sucesso' },
    { id: 'bba_6', title: 'Agenda Billboard: Rock in Rio e The Town movimentam o calendário de megafestivais no país' },
    { id: 'bba_7', title: 'Agenda Billboard: Turnês de Paul McCartney e Eric Clapton mobilizam fãs pelas capitais brasileiras' }
  ];
  let currentBillboardAgendasIndex = Math.floor(Date.now() / 60000) % billboardAgendasList.length;

  // Petlove Dicas & Bem-Estar Pet (https://www.petlove.com.br/dicas/bem-estar)
  let petloveNewsList: Array<{ id?: string; titulo: string; dica: string; tag?: string; link?: string }> = PETLOVE_DICAS_BEM_ESTAR;
  let currentPetloveIndex = 0;

  let wgospelSaudeList: Array<{ id?: string; title?: string; titulo?: string; summary?: string; resumo?: string; link?: string }> = [];
  let currentWgospelSaudeIdx = 0;
  let wgospelReflexaoList: Array<{ id?: string; title?: string; titulo?: string; summary?: string; resumo?: string; link?: string }> = [];
  let currentWgospelReflexaoIdx = 0;

  let segredosDesenhosList: Array<{ id?: string; titulo: string; ano?: string; descricao?: string; imagem?: string; estudio?: string }> = [];
  let tudogostosoLiveList: Array<{ id?: string; nome: string; tempoPreparo?: string; rendimento?: string; ingredientesResumo?: string; link?: string }> = [];

  let icarrosNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentIcarrosIdx = 0;
  let webmotorsCarrosList: Array<{ id?: string; titulo?: string; versao?: string; modelo?: string; preco?: string; ano?: string; km?: string; cidade?: string; imagem?: string; link?: string }> = [];
  let currentWebmotorsIdx = 0;

  let espnNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentEspnIdx = 0;
  let lanceNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentLanceIdx = 0;
  let soledadeNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentSoledadeIdx = 0;
  let correio24hNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentCorreio24hIdx = 0;
  let daznNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentDaznIdx = 0;
  let onefootballNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentOnefootballIdx = 0;
  let futebolNaTvList: Array<{ id?: string; ts?: number; utcTime?: string; status?: string; isLive?: boolean; isFinished?: boolean; league: string; time: string; homeName: string; homeLogo: string; awayName: string; awayLogo: string; ondeAssistir: string; link?: string }> = [];
  let currentFutebolNaTvIdx = 0;
  let bibliotecaPregacoesList: Array<{ id?: string; tema: string; link: string }> = [];
  let currentBibliotecaPregIdx = 0;
  let topGospelTracksList: Array<{ id: string; artist: string; title: string; audioUrl: string }> = [];
  let currentTopGospelIdx = 0;
  let sunoPlaylistTracksList: Array<{ id: string; clipId?: string; title: string; artist?: string; playlistName?: string; audioUrl: string }> = [];
  let currentSunoTrackIdx = 0;
  let osVigaristasList: Array<{ id?: string; quote: string; author?: string }> = [];
  let currentOsVigaristasIdx = 0;
  let noticiasTvTodasList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentNoticiasTvTodasIdx = 0;
  let noticiasTvSeriesList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentNoticiasTvSeriesIdx = 0;
  let noticiasTvCelebridadesList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentNoticiasTvCelebridadesIdx = 0;
  let govSaudeNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentGovSaudeIdx = 0;
  let exameNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentExameIdx = 0;
  let wgospelOracoesList: Array<{ id: string; title: string; audioUrl: string; link?: string }> = [];
  let currentWgospelOracaoIdx = 0;
  let sbtSportsNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentSbtSportsIdx = 0;
  let gazetaPovoNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentGazetaPovoLiveIdx = 0;
  let otempoUltimasList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentOTempoUltimasIdx = 0;
  let otempoSportsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentOTempoSportsIdx = 0;
  let bbcBrasilList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentBbcBrasilIdx = 0;
  let camaraNoticiasList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentCamaraIdx = 0;
  let poder360List: Array<{ id?: string; title: string; link?: string }> = [];
  let currentPoder360Idx = 0;
  let educamaisBiologiaList: Array<{ id?: string; title: string; summary?: string; link?: string }> = [];
  let currentEducamaisIdx = 0;
  let todamateriaBiologiaList: Array<{ id?: string; tema: string; title: string; summary?: string; link?: string }> = [];
  let currentTodaMateriaIdx = 0;
  let noticiasTvTelevisaoList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentNoticiasTvTelevisaoIdx = 0;
  let oplanetaTvNoticiasList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentOPlanetaTvNoticiasIdx = 0;
  let oplanetaTvBastidoresList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentOPlanetaTvBastidoresIdx = 0;
  let petloveNoticiasList: Array<{ id?: string; title: string; summary?: string; link?: string }> = [];
  let currentPetloveNoticiasIdx = 0;
  let ecoviasNewsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentEcoviasLiveIdx = 0;
  let brasilCaminhoneiroList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentBrasilCaminhoneiroIdx = 0;
  let artespTrafegoList: Array<{ id?: string; title: string; hasAlert?: boolean; link?: string }> = [];
  let currentArtespIdx = 0;
  let penaEstradaList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentPenaEstradaIdx = 0;
  let mobilidadeSampaList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentMobilidadeSampaIdx = 0;
  let ogolNoticiasList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentOgolNoticiasIdx = 0;
  let ogolTransfersList: Array<{
    id?: string;
    playerName: string;
    playerPhoto?: string;
    fromClub: string;
    fromLogo?: string;
    toClub: string;
    toLogo?: string;
    position?: string;
    statusLabel?: string;
    feeText?: string;
    link?: string;
  }> = [];
  let currentOgolTransfersIdx = 0;

  let snbTurismoList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentSnbTurismoIdx = 0;
  let snbKidsList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentSnbKidsIdx = 0;
  let snbBoasAcoesList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentSnbBoasAcoesIdx = 0;
  let brasilParaleloList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentBrasilParaleloIdx = 0;
  let canalRuralNoticiasList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentCanalRuralNoticiasIdx = 0;
  let canalRuralCotacoesList: Array<{ id?: string; name: string; price: string; trend: string; icon: string; link?: string }> = [];
  let currentCanalRuralCotacoesIdx = 0;
  let natgeoMundoAnimalList: Array<{ id?: string; title: string; link?: string }> = [];
  let currentNatgeoMundoAnimalIdx = 0;
  let perdigaoReceitaDia: { id?: string; nome: string; tempoMinutos: string; porcoes: string; categoria?: string; imagem?: string; link?: string } | null = null;
  let perdigaoReceitasList: Array<{ id?: string; nome: string; tempoMinutos: string; porcoes: string; categoria?: string; imagem?: string; link?: string }> = [];
  let sadiaReceitaDia: { id?: string; nome: string; tempoMinutos: string; porcoes: string; categoria?: string; imagem?: string; link?: string } | null = null;
  let sadiaReceitasList: Array<{ id?: string; nome: string; tempoMinutos: string; porcoes: string; categoria?: string; imagem?: string; link?: string }> = [];
  let sadiaProdutosList: Array<{ id?: string; marca?: string; nome: string; categoria?: string; valor: string; precoDe?: string; ondeComprar: string; linkComprar?: string; imagem?: string; link?: string }> = [];
  let currentSadiaProdIdx = 0;
  let perdigaoProdutosList: Array<{ id?: string; marca?: string; nome: string; categoria?: string; valor: string; precoDe?: string; ondeComprar: string; linkComprar?: string; imagem?: string; link?: string }> = [];
  let currentPerdigaoProdIdx = 0;
  let offersCycleStage: 'atacadao' | 'sadia' | 'perdigao' = 'atacadao';
  let friboiMaisList: Array<{ id?: string; titulo: string; descricao: string; imagem?: string; link?: string }> = [];
  let currentFriboiMaisIdx = 0;
  let vagalumeNewsList: Array<{ id?: string; title: string; summary?: string; link?: string }> = [];
  let currentVagalumeNewsIdx = 0;
  let clickbusPromosList: Array<{ id?: string; trecho: string; preco: string; viacao: string; link?: string }> = [...CLICKBUS_PROMOCOES_DATA];
  let espnNbaGamesList: Array<{
    id: string;
    dateIso?: string;
    dayLabel?: string;
    timeLabel?: string;
    homeName: string;
    homeAbbr?: string;
    homeLogo?: string;
    homeScore?: string;
    awayName: string;
    awayAbbr?: string;
    awayLogo?: string;
    awayScore?: string;
    statusText?: string;
    state?: string;
    isLive?: boolean;
    isFinal?: boolean;
    isFinished?: boolean;
    leaders?: Array<{
      teamSide?: string;
      playerName?: string;
      headshot?: string;
      statShort?: string;
    }>;
    leaderName?: string;
    leaderTeam?: string;
    leaderPhoto?: string;
    leaderStats?: string;
    link?: string;
  }> = [];
  let currentEspnNbaIdx = 0;

  interface LiveRedeCanaisItem {
    id: string;
    categoria: string;
    categoriaLabel: string;
    categoriaCor: string;
    titulo: string;
    poster: string;
    sinopse: string;
    qualidade: string;
    audio: string;
    ano: string;
    url: string;
    embedUrl: string;
  }
  const liveRedeCanaisByCat: Record<string, LiveRedeCanaisItem[]> = {
    filme: [],
    serie: [],
    anime: [],
    desenho: [],
    novela: [],
    dorama: []
  };
  let liveRedeCanaisLoaded = false;
  let tickerRedeCanaisCursorByCat: Record<string, number> = { filme: 0, serie: 0, anime: 0, outros: 0 };
  const recentTickerDestaqueShownIds: string[] = [];

  function escapeTickerText(str: string): string {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let currentDesenhoRetroIndex = 0;
  let currentTop3Index = 0;
  let currentPedidosIndex = 0;
  let currentEnqueteIndex = 0;
  let currentClickbusIndex = 0;

  const TOPIC_ENDPOINT_MAP: Partial<Record<TickerTopicFilter, string>> = {
    brasil61: '/api/brasil61/noticias',
    agencia_brasil: '/api/ebc/noticias',
    radiogov: '/api/radiogov/noticias',
    carros: '/api/autoesporte/noticias',
    radio2: '/api/radio2/noticias',
    petlove_noticias: '/api/petlove/noticias',
    wgospel: '/api/wgospel',
    wgospel_oracao: '/api/wgospel/oracoes',
    desenhos: '/api/segredosdomundo/desenhos',
    receitas: '/api/tudogostoso/receitas',
    espn: '/api/espn/noticias',
    espn_nba: '/api/espn/nba-resultados',
    lance: '/api/lance/noticias',
    soledade: '/api/soledade/noticias',
    correio24h: '/api/correio24h/noticias',
    dazn: '/api/dazn/noticias',
    onefootball: '/api/onefootball/noticias',
    biblioteca_pregador: '/api/bibliotecadopregador/pregacoes',
    palcomp3_gospel: '/api/palcomp3/gospel',
    suno_hits: '/api/suno/playlists',
    vigaristas: '/api/osvigaristas/frases',
    noticias_tv: '/api/noticiasdatv/noticias',
    noticias_tv_series: '/api/noticiasdatv/noticias',
    noticias_tv_celebridades: '/api/noticiasdatv/noticias',
    noticias_tv_televisao: '/api/noticiasdatv/noticias',
    gov_saude: '/api/govsaude/noticias',
    exame: '/api/exame/noticias',
    sbt_sports: '/api/sbtsports/noticias',
    gazeta_povo: '/api/gazetadopovo/noticias',
    otempo_ultimas: '/api/otempo/noticias',
    otempo_sports: '/api/otempo/noticias',
    bbc_brasil: '/api/bbc/noticias',
    camara_noticias: '/api/camara/noticias',
    poder360: '/api/poder360/noticias',
    educamais_biologia: '/api/educamais/biologia',
    todamateria_biologia: '/api/todamateria/biologia',
    oplanetatv_noticias: '/api/oplanetatv/noticias',
    oplanetatv_bastidores: '/api/oplanetatv/noticias',
    ecovias: '/api/ecovias/noticias',
    brasil_caminhoneiro: '/api/brasilcaminhoneiro/noticias',
    artesp: '/api/artesp/trafego',
    penaestrada: '/api/penaestrada/noticias',
    mobilidade_sampa: '/api/mobilidadesampa/noticias',
    ogol_noticias: '/api/ogol/noticias',
    ogol_transfers: '/api/ogol/transfers',
    snb_turismo: '/api/sonoticiaboa/noticias',
    snb_kids: '/api/sonoticiaboa/noticias',
    snb_boas_acoes: '/api/sonoticiaboa/noticias',
    brasil_paralelo: '/api/brasilparalelo/noticias',
    canal_rural_noticias: '/api/canalrural/noticias',
    canal_rural_cotacoes: '/api/canalrural/cotacoes',
    natgeo_mundo_animal: '/api/natgeo/mundo-animal',
    perdigao_receitas: '/api/perdigao/receitas',
    sadia_receitas: '/api/sadia/receitas',
    sadia_produtos: '/api/sadia/produtos',
    perdigao_produtos: '/api/perdigao/produtos',
    friboi_mais: '/api/friboi/friboi-mais',
    vagalume_news: '/api/vagalume/news',
    ofertas: '/api/sadia/produtos'
  };

  function wakeTickerForLoadedTopics(topics: TickerTopicFilter[]) {
    if (!isCurrentTickerFallback && isTickerAnimating) return;
    const matchesCurrent =
      activeTickerTopicFilter === 'all' || topics.includes(activeTickerTopicFilter);
    if (!matchesCurrent && !isCurrentTickerFallback) return;

    const track = $('ticker-track');
    isTickerAnimating = false;
    activeFinalizeTickerPass = null;
    clearTimeout(waitTimeout);
    if (tickerWatchdogTimeout) {
      clearTimeout(tickerWatchdogTimeout);
      tickerWatchdogTimeout = null;
    }
    if (track) {
      track.onanimationend = null;
      track.style.animation = 'none';
      track.innerHTML = '';
    }
    processNextTickerItem();
  }

  function applyFeedPayloadByUrl(url: string, d: any) {
    if (!d) return;
    switch (url) {
      case '/api/brasil61/noticias':
        if (Array.isArray(d) && d.length > 0) {
          brasil61NewsList = d;
          wakeTickerForLoadedTopics(['brasil61']);
        }
        break;
      case '/api/ebc/noticias':
        if (Array.isArray(d) && d.length > 0) {
          ebcNewsList = d;
          wakeTickerForLoadedTopics(['agencia_brasil']);
        }
        break;
      case '/api/radiogov/noticias':
        if (Array.isArray(d) && d.length > 0) {
          radiogovNewsList = d;
          wakeTickerForLoadedTopics(['radiogov']);
        }
        break;
      case '/api/autoesporte/noticias':
        if (Array.isArray(d) && d.length > 0) {
          autoesporteNewsList = d;
          wakeTickerForLoadedTopics(['carros']);
        }
        break;
      case '/api/radio2/noticias':
        if (Array.isArray(d) && d.length > 0) {
          radio2NewsList = d;
          wakeTickerForLoadedTopics(['radio2']);
        }
        break;
      case '/api/billboard/noticias':
        if (Array.isArray(d) && d.length > 0) billboardNewsList = d;
        break;
      case '/api/billboard/agendas':
        if (Array.isArray(d) && d.length > 0) billboardAgendasList = d;
        break;
      case '/api/petlove/bemestar':
        if (Array.isArray(d) && d.length > 0) petloveNewsList = d;
        break;
      case '/api/portals/extras':
        if (d && typeof d === 'object') extraPortalsData = d;
        break;
      case '/api/wgospel': {
        if (d && Array.isArray(d.saudeUrgente) && d.saudeUrgente.length > 0) wgospelSaudeList = d.saudeUrgente;
        const refArr = Array.isArray(d?.tempoDeRefletir) ? d.tempoDeRefletir : (Array.isArray(d?.tempoRefletir) ? d.tempoRefletir : []);
        if (refArr.length > 0) wgospelReflexaoList = refArr;
        wakeTickerForLoadedTopics(['wgospel']);
        break;
      }
      case '/api/segredosdomundo/desenhos':
        if (Array.isArray(d) && d.length > 0) {
          segredosDesenhosList = d;
          wakeTickerForLoadedTopics(['desenhos']);
        }
        break;
      case '/api/tudogostoso/receitas':
        if (Array.isArray(d) && d.length > 0) tudogostosoLiveList = d;
        else if (d && typeof d === 'object' && d.nome) tudogostosoLiveList = [d];
        wakeTickerForLoadedTopics(['receitas']);
        break;
      case '/api/icarros/noticias':
        if (Array.isArray(d) && d.length > 0) {
          icarrosNewsList = d;
          wakeTickerForLoadedTopics(['carros']);
        }
        break;
      case '/api/webmotors/carros':
        if (Array.isArray(d) && d.length > 0) {
          webmotorsCarrosList = d;
          wakeTickerForLoadedTopics(['carros']);
        }
        break;
      case '/api/espn/noticias':
        if (Array.isArray(d) && d.length > 0) {
          espnNewsList = d;
          processIncomingNewsForNotif('ESPN Futebol', d);
          wakeTickerForLoadedTopics(['espn']);
        }
        break;
      case '/api/lance/noticias':
        if (Array.isArray(d) && d.length > 0) {
          lanceNewsList = d;
          wakeTickerForLoadedTopics(['lance']);
        }
        break;
      case '/api/soledade/noticias':
        if (Array.isArray(d) && d.length > 0) {
          if (soledadeNewsList.length > 0 && d[0]?.title !== soledadeNewsList[0]?.title) currentSoledadeIdx = 0;
          soledadeNewsList = d;
          wakeTickerForLoadedTopics(['soledade']);
        }
        break;
      case '/api/correio24h/noticias':
        if (Array.isArray(d) && d.length > 0) {
          correio24hNewsList = d;
          wakeTickerForLoadedTopics(['correio24h']);
        }
        break;
      case '/api/dazn/noticias':
        if (Array.isArray(d) && d.length > 0) {
          daznNewsList = d;
          wakeTickerForLoadedTopics(['dazn']);
        }
        break;
      case '/api/onefootball/noticias':
        if (Array.isArray(d) && d.length > 0) {
          onefootballNewsList = d;
          wakeTickerForLoadedTopics(['onefootball']);
        }
        break;
      case '/api/futebolnatv/jogos':
        if (Array.isArray(d) && d.length > 0) {
          futebolNaTvList = d;
          verificarFutebolNaTvAlertaLetreiro();
        }
        break;
      case '/api/bibliotecadopregador/pregacoes':
        if (Array.isArray(d) && d.length > 0) {
          bibliotecaPregacoesList = d;
          wakeTickerForLoadedTopics(['biblioteca_pregador']);
        }
        break;
      case '/api/palcomp3/gospel':
        if (Array.isArray(d) && d.length > 0) {
          topGospelTracksList = d;
          for (const t of d) {
            if (t?.id && t?.audioUrl) {
              tickerSpecialTrackRegistry.set(t.id, { id: t.id, title: t.title || '', artist: t.artist || '', audioUrl: t.audioUrl, kind: 'gospel' });
            }
          }
          wakeTickerForLoadedTopics(['palcomp3_gospel']);
        }
        break;
      case '/api/suno/playlists':
        if (Array.isArray(d) && d.length > 0) {
          sunoPlaylistTracksList = d;
          for (const t of d) {
            if (t?.id && t?.audioUrl) {
              tickerSpecialTrackRegistry.set(t.id, { id: t.id, title: t.title || '', artist: t.artist || '', audioUrl: t.audioUrl, kind: 'suno' });
            }
          }
          wakeTickerForLoadedTopics(['suno_hits']);
        }
        break;
      case '/api/osvigaristas/frases':
        if (Array.isArray(d) && d.length > 0) {
          osVigaristasList = d;
          wakeTickerForLoadedTopics(['vigaristas']);
        }
        break;
      case '/api/noticiasdatv/noticias':
        if (d && Array.isArray(d.todas) && d.todas.length > 0) noticiasTvTodasList = d.todas;
        if (d && Array.isArray(d.series) && d.series.length > 0) noticiasTvSeriesList = d.series;
        if (d && Array.isArray(d.celebridades) && d.celebridades.length > 0) noticiasTvCelebridadesList = d.celebridades;
        if (d && Array.isArray(d.televisao) && d.televisao.length > 0) noticiasTvTelevisaoList = d.televisao;
        wakeTickerForLoadedTopics(['noticias_tv', 'noticias_tv_series', 'noticias_tv_celebridades', 'noticias_tv_televisao']);
        break;
      case '/api/govsaude/noticias':
        if (Array.isArray(d) && d.length > 0) {
          govSaudeNewsList = d;
          wakeTickerForLoadedTopics(['gov_saude']);
        }
        break;
      case '/api/exame/noticias':
        if (Array.isArray(d) && d.length > 0) {
          exameNewsList = d;
          wakeTickerForLoadedTopics(['exame']);
        }
        break;
      case '/api/wgospel/oracoes':
        if (Array.isArray(d) && d.length > 0) {
          wgospelOracoesList = d;
          for (const t of d) {
            if (t?.id && t?.audioUrl) {
              tickerSpecialTrackRegistry.set(t.id, { id: t.id, title: t.title || 'Oração do Dia', artist: 'WGospel Oro Por Você', audioUrl: t.audioUrl, kind: 'oracao' });
            }
          }
          wakeTickerForLoadedTopics(['wgospel_oracao', 'wgospel']);
        }
        break;
      case '/api/sbtsports/noticias':
        if (Array.isArray(d) && d.length > 0) {
          sbtSportsNewsList = d;
          wakeTickerForLoadedTopics(['sbt_sports']);
        }
        break;
      case '/api/gazetadopovo/noticias':
        if (Array.isArray(d) && d.length > 0) {
          gazetaPovoNewsList = d;
          wakeTickerForLoadedTopics(['gazeta_povo']);
        }
        break;
      case '/api/otempo/noticias':
        if (d && Array.isArray(d.ultimas) && d.ultimas.length > 0) {
          otempoUltimasList = d.ultimas;
          processIncomingNewsForNotif('O Tempo', d.ultimas);
        }
        if (d && Array.isArray(d.sports) && d.sports.length > 0) otempoSportsList = d.sports;
        wakeTickerForLoadedTopics(['otempo_ultimas', 'otempo_sports']);
        break;
      case '/api/bbc/noticias':
        if (Array.isArray(d) && d.length > 0) {
          bbcBrasilList = d;
          processIncomingNewsForNotif('BBC Brasil', d);
          wakeTickerForLoadedTopics(['bbc_brasil']);
        }
        break;
      case '/api/camara/noticias':
        if (Array.isArray(d) && d.length > 0) {
          camaraNoticiasList = d;
          wakeTickerForLoadedTopics(['camara_noticias']);
        }
        break;
      case '/api/poder360/noticias':
        if (Array.isArray(d) && d.length > 0) {
          poder360List = d;
          processIncomingNewsForNotif('Poder360', d);
          wakeTickerForLoadedTopics(['poder360']);
        }
        break;
      case '/api/educamais/biologia':
        if (Array.isArray(d) && d.length > 0) {
          educamaisBiologiaList = d;
          wakeTickerForLoadedTopics(['educamais_biologia']);
        }
        break;
      case '/api/todamateria/biologia':
        if (Array.isArray(d) && d.length > 0) {
          todamateriaBiologiaList = d;
          wakeTickerForLoadedTopics(['todamateria_biologia']);
        }
        break;
      case '/api/oplanetatv/noticias':
        if (d && Array.isArray(d.noticias) && d.noticias.length > 0) oplanetaTvNoticiasList = d.noticias;
        if (d && Array.isArray(d.bastidores) && d.bastidores.length > 0) oplanetaTvBastidoresList = d.bastidores;
        wakeTickerForLoadedTopics(['oplanetatv_noticias', 'oplanetatv_bastidores']);
        break;
      case '/api/petlove/noticias':
        if (Array.isArray(d) && d.length > 0) {
          petloveNoticiasList = d;
          wakeTickerForLoadedTopics(['petlove_noticias']);
        }
        break;
      case '/api/ecovias/noticias':
        if (Array.isArray(d) && d.length > 0) {
          ecoviasNewsList = d;
          wakeTickerForLoadedTopics(['ecovias']);
        }
        break;
      case '/api/brasilcaminhoneiro/noticias':
        if (Array.isArray(d) && d.length > 0) {
          brasilCaminhoneiroList = d;
          processIncomingNewsForNotif('Brasil Caminhoneiro', d);
          wakeTickerForLoadedTopics(['brasil_caminhoneiro']);
        }
        break;
      case '/api/artesp/trafego':
        if (Array.isArray(d) && d.length > 0) {
          artespTrafegoList = d;
          wakeTickerForLoadedTopics(['artesp']);
        }
        break;
      case '/api/penaestrada/noticias':
        if (Array.isArray(d) && d.length > 0) {
          penaEstradaList = d;
          wakeTickerForLoadedTopics(['penaestrada']);
        }
        break;
      case '/api/mobilidadesampa/noticias':
        if (Array.isArray(d) && d.length > 0) {
          mobilidadeSampaList = d;
          wakeTickerForLoadedTopics(['mobilidade_sampa']);
        }
        break;
      case '/api/ogol/noticias':
        if (Array.isArray(d) && d.length > 0) {
          ogolNoticiasList = d;
          processIncomingNewsForNotif('oGol Notícias', d);
          wakeTickerForLoadedTopics(['ogol_noticias']);
        }
        break;
      case '/api/ogol/transfers':
        if (Array.isArray(d) && d.length > 0) {
          ogolTransfersList = d;
          wakeTickerForLoadedTopics(['ogol_transfers']);
        }
        break;
      case '/api/sonoticiaboa/noticias':
        if (d && Array.isArray(d.turismoGastronomia) && d.turismoGastronomia.length > 0) snbTurismoList = d.turismoGastronomia;
        if (d && Array.isArray(d.kids) && d.kids.length > 0) snbKidsList = d.kids;
        if (d && Array.isArray(d.boasAcoes) && d.boasAcoes.length > 0) {
          snbBoasAcoesList = d.boasAcoes;
          processIncomingNewsForNotif('Só Notícia Boa', d.boasAcoes);
        }
        wakeTickerForLoadedTopics(['snb_turismo', 'snb_kids', 'snb_boas_acoes']);
        break;
      case '/api/brasilparalelo/noticias':
        if (Array.isArray(d) && d.length > 0) {
          brasilParaleloList = d;
          processIncomingNewsForNotif('Brasil Paralelo', d);
          wakeTickerForLoadedTopics(['brasil_paralelo']);
        }
        break;
      case '/api/canalrural/noticias':
        if (Array.isArray(d) && d.length > 0) {
          canalRuralNoticiasList = d;
          processIncomingNewsForNotif('Canal Rural', d);
          wakeTickerForLoadedTopics(['canal_rural_noticias']);
        }
        break;
      case '/api/canalrural/cotacoes':
        if (Array.isArray(d) && d.length > 0) {
          canalRuralCotacoesList = d;
          wakeTickerForLoadedTopics(['canal_rural_cotacoes']);
        }
        break;
      case '/api/natgeo/mundo-animal':
        if (Array.isArray(d) && d.length > 0) {
          natgeoMundoAnimalList = d;
          wakeTickerForLoadedTopics(['natgeo_mundo_animal']);
        }
        break;
      case '/api/espn/nba-resultados': {
        const gamesArr = Array.isArray(d) ? d : (Array.isArray(d?.games) ? d.games : []);
        if (gamesArr.length > 0) {
          espnNbaGamesList = gamesArr;
          renderEspnNbaCalendar(gamesArr);
          wakeTickerForLoadedTopics(['espn_nba']);
        }
        break;
      }
      case '/api/perdigao/receitas':
        if (d?.daily?.nome) perdigaoReceitaDia = d.daily;
        if (Array.isArray(d?.recipes) && d.recipes.length > 0) perdigaoReceitasList = d.recipes;
        wakeTickerForLoadedTopics(['perdigao_receitas', 'receitas']);
        break;
      case '/api/sadia/receitas':
        if (d?.daily?.nome) sadiaReceitaDia = d.daily;
        if (Array.isArray(d?.recipes) && d.recipes.length > 0) sadiaReceitasList = d.recipes;
        wakeTickerForLoadedTopics(['sadia_receitas', 'receitas']);
        break;
      case '/api/sadia/produtos':
        if (Array.isArray(d) && d.length > 0) {
          sadiaProdutosList = d;
          renderRodapeOfertasMarquee();
          wakeTickerForLoadedTopics(['sadia_produtos', 'ofertas']);
        }
        break;
      case '/api/perdigao/produtos':
        if (Array.isArray(d) && d.length > 0) {
          perdigaoProdutosList = d;
          renderRodapeOfertasMarquee();
          wakeTickerForLoadedTopics(['perdigao_produtos', 'ofertas']);
        }
        break;
      case '/api/friboi/friboi-mais':
        if (Array.isArray(d) && d.length > 0) {
          friboiMaisList = d;
          wakeTickerForLoadedTopics(['friboi_mais']);
        }
        break;
      case '/api/vagalume/news':
        if (Array.isArray(d) && d.length > 0) {
          vagalumeNewsList = d;
          processIncomingNewsForNotif('Vagalume News', d);
          wakeTickerForLoadedTopics(['vagalume_news']);
        }
        break;
      case '/api/clickbus/promocoes':
        if (Array.isArray(d) && d.length > 0) {
          clickbusPromosList = d;
          wakeTickerForLoadedTopics(['ofertas']);
        }
        break;
    }
  }

  async function fetchSingleTickerTopic(topic: TickerTopicFilter) {
    const endpoint = TOPIC_ENDPOINT_MAP[topic];
    if (!endpoint) return;
    try {
      const resp = await fetch(endpoint, { signal: AbortSignal.timeout(6500) });
      if (resp.ok) {
        const payload = await resp.json();
        applyFeedPayloadByUrl(endpoint, payload);
      }
    } catch {}
  }

  let activeBulkFeedPromise: Promise<void> | null = null;
  async function carregarTodasAsNovasNoticias() {
    if (activeBulkFeedPromise) return activeBulkFeedPromise;
    activeBulkFeedPromise = (async () => {
      try {
        const feedUrls = [
          '/api/brasil61/noticias',
          '/api/ebc/noticias',
          '/api/radiogov/noticias',
          '/api/autoesporte/noticias',
          '/api/radio2/noticias',
          '/api/billboard/noticias',
          '/api/billboard/agendas',
          '/api/petlove/bemestar',
          '/api/portals/extras',
          '/api/wgospel',
          '/api/segredosdomundo/desenhos',
          '/api/tudogostoso/receitas',
          '/api/icarros/noticias',
          '/api/webmotors/carros',
          '/api/espn/noticias',
          '/api/lance/noticias',
          '/api/soledade/noticias',
          '/api/correio24h/noticias',
          '/api/dazn/noticias',
          '/api/onefootball/noticias',
          '/api/futebolnatv/jogos',
          '/api/bibliotecadopregador/pregacoes',
          '/api/palcomp3/gospel',
          '/api/suno/playlists',
          '/api/osvigaristas/frases',
          '/api/noticiasdatv/noticias',
          '/api/govsaude/noticias',
          '/api/exame/noticias',
          '/api/wgospel/oracoes',
          '/api/sbtsports/noticias',
          '/api/gazetadopovo/noticias',
          '/api/otempo/noticias',
          '/api/bbc/noticias',
          '/api/camara/noticias',
          '/api/poder360/noticias',
          '/api/educamais/biologia',
          '/api/todamateria/biologia',
          '/api/oplanetatv/noticias',
          '/api/petlove/noticias',
          '/api/ecovias/noticias',
          '/api/brasilcaminhoneiro/noticias',
          '/api/artesp/trafego',
          '/api/penaestrada/noticias',
          '/api/mobilidadesampa/noticias',
          '/api/ogol/noticias',
          '/api/ogol/transfers',
          '/api/sonoticiaboa/noticias',
          '/api/brasilparalelo/noticias',
          '/api/canalrural/noticias',
          '/api/canalrural/cotacoes',
          '/api/natgeo/mundo-animal',
          '/api/espn/nba-resultados',
          '/api/perdigao/receitas',
          '/api/sadia/receitas',
          '/api/sadia/produtos',
          '/api/perdigao/produtos',
          '/api/friboi/friboi-mais',
          '/api/vagalume/news',
          '/api/clickbus/promocoes'
        ];
        let cursor = 0;
        const workerCount = 6;
        const workers = Array.from({ length: workerCount }, async () => {
          while (cursor < feedUrls.length) {
            const url = feedUrls[cursor++];
            try {
              const resp = await fetch(url, { signal: AbortSignal.timeout(7000) });
              if (resp.ok) {
                const payload = await resp.json();
                applyFeedPayloadByUrl(url, payload);
              }
            } catch {}
          }
        });
        await Promise.all(workers);
        newsNotifBootstrapped = true;
        maybeDispatchPeriodicNewsNotif(true);
      } catch {}
    })().finally(() => {
      activeBulkFeedPromise = null;
    });
    return activeBulkFeedPromise;
  }

  function renderEspnNbaCalendar(games: typeof espnNbaGamesList) {
    const container = $('espnNbaCalendarContainer');
    if (!container) return;
    if (!Array.isArray(games) || games.length === 0) {
      container.innerHTML = `
        <div style="grid-column:1 / -1; text-align:center; padding:26px 18px; color:var(--text-3); background:rgba(29,66,138,0.04); border:1.5px dashed rgba(29,66,138,0.18); border-radius:16px; font-size:13px; font-weight:700;">
          Carregando calendário oficial da NBA...
        </div>
      `;
      return;
    }

    const pFallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#0f172a"/><circle cx="12" cy="8" r="4" fill="#94a3b8"/><path d="M5 21c1-5 4-7 7-7s6 2 7 7" fill="#94a3b8"/></svg>')}`;

    container.innerHTML = games.map((g) => {
      const aLogo = g.awayLogo ? String(g.awayLogo) : getFallbackShieldSvg(g.awayName);
      const hLogo = g.homeLogo ? String(g.homeLogo) : getFallbackShieldSvg(g.homeName);
      const dayTxt = escapeTickerText(g.dayLabel || 'Hoje');
      const timeTxt = escapeTickerText(g.timeLabel || g.statusText || 'NBA');
      const isFin = Boolean(g.isFinal || g.isFinished || g.state === 'post');
      const hasScore = g.state !== 'pre' && g.awayScore !== null && g.homeScore !== null;
      const statusBadgeBg = g.isLive
        ? '#dc2626; color:#ffffff'
        : (isFin ? '#059669; color:#ffffff' : 'rgba(29,66,138,0.12); color:#1d428a');

      const leadersList = Array.isArray(g.leaders) ? g.leaders.slice(0, 2) : [];
      const leadersHtml = leadersList.length > 0
        ? `<div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; border-top:1px solid rgba(29,66,138,0.08); padding-top:10px; margin-top:4px;">` +
          leadersList.map((ldr) => {
            const pName = escapeTickerText(ldr.playerName || '');
            if (!pName) return '';
            const pImg = ldr.headshot ? String(ldr.headshot) : pFallback;
            const pStat = ldr.statShort ? ` <span style="color:#1d428a;">(${escapeTickerText(ldr.statShort)})</span>` : '';
            return `<span style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:800; color:var(--blue-deep); background:rgba(29,66,138,0.05); padding:3px 8px; border-radius:99px;"><img referrerPolicy="no-referrer" src="${pImg}" alt="" style="width:18px; height:18px; border-radius:50%; object-fit:cover;" onerror="this.onerror=null;this.src='${pFallback}'" />${pName}${pStat}</span>`;
          }).filter(Boolean).join('') +
          `</div>`
        : '';

      return `
        <div style="background:#ffffff; border:1.5px solid rgba(29,66,138,0.14); border-radius:18px; padding:16px; box-shadow:0 6px 20px rgba(0,0,0,0.05); display:flex; flex-direction:column; gap:12px;">
          <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:4px; border-bottom:1px solid rgba(29,66,138,0.08); padding-bottom:8px;">
            <span style="font-size:10.5px; font-weight:900; color:#1d428a; letter-spacing:0.6px; text-transform:uppercase;">NBA • ${dayTxt}</span>
            <span style="background:${statusBadgeBg}; font-size:11px; font-weight:900; padding:2px 12px; border-radius:99px; text-transform:uppercase;">${g.isLive || isFin ? escapeTickerText(g.statusText || timeTxt) : `ÀS ${timeTxt}`}</span>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <div style="display:flex; flex-direction:column; align-items:center; text-align:center; flex:1 1 0; min-width:80px;">
              <img referrerPolicy="no-referrer" src="${aLogo}" alt="" style="width:44px; height:44px; object-fit:contain; margin-bottom:6px;" onerror="this.style.display='none'" />
              <span style="font-size:13px; font-weight:800; color:var(--blue-deep); line-height:1.25;">${escapeTickerText(g.awayName)}</span>
            </div>
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; flex:0 0 auto; min-width:56px;">
              ${hasScore
                ? `<div style="font-size:21px; font-weight:900; color:var(--blue-deep); font-family:'Sora',sans-serif;">${escapeTickerText(String(g.awayScore))} - ${escapeTickerText(String(g.homeScore))}</div>`
                : `<div style="font-size:15px; font-weight:900; color:#1d428a;">x</div>`
              }
            </div>
            <div style="display:flex; flex-direction:column; align-items:center; text-align:center; flex:1 1 0; min-width:80px;">
              <img referrerPolicy="no-referrer" src="${hLogo}" alt="" style="width:44px; height:44px; object-fit:contain; margin-bottom:6px;" onerror="this.style.display='none'" />
              <span style="font-size:13px; font-weight:800; color:var(--blue-deep); line-height:1.25;">${escapeTickerText(g.homeName)}</span>
            </div>
          </div>
          ${leadersHtml}
        </div>
      `;
    }).join('');
  }

  // Atualiza placar e calendário NBA em segundo plano sem interromper o texto que está correndo no letreiro
  async function carregarEspnNbaResultados() {
    try {
      const res = await fetch('/api/espn/nba-resultados');
      if (res.ok && (res.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
        const d = await res.json();
        const gamesArr = Array.isArray(d) ? d : (Array.isArray(d?.games) ? d.games : []);
        if (gamesArr.length > 0) {
          espnNbaGamesList = gamesArr;
          renderEspnNbaCalendar(gamesArr);
          return;
        }
      }
    } catch {}
    // Fallback direto CORS na API oficial da ESPN NBA (funciona em deploy estático)
    try {
      const espnRes = await fetch('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard');
      if (espnRes.ok) {
        const espnJson: any = await espnRes.json();
        const evs = Array.isArray(espnJson?.events) ? espnJson.events : [];
        const mapped = evs.map((ev: any) => {
          const comp = ev.competitions?.[0];
          const away = comp?.competitors?.find((c: any) => c.homeAway === 'away');
          const home = comp?.competitors?.find((c: any) => c.homeAway === 'home');
          if (!away || !home) return null;
          const st = ev.status?.type?.state || 'pre';
          let timeLabel = '';
          let dayLabel = 'Hoje';
          try {
            const dt = new Date(ev.date);
            if (!isNaN(dt.getTime())) {
              timeLabel = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(dt);
              dayLabel = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' }).format(dt);
            }
          } catch {}
          const leadersRaw = (comp?.leaders || []).slice(0, 2).map((l: any) => {
            const top = l?.leaders?.[0];
            return top?.athlete ? {
              playerName: top.athlete.displayName || top.athlete.shortName || '',
              headshot: top.athlete.headshot || '',
              statShort: top.displayValue || ''
            } : null;
          }).filter(Boolean);
          return {
            awayName: away.team?.shortDisplayName || away.team?.displayName || 'Visitante',
            homeName: home.team?.shortDisplayName || home.team?.displayName || 'Mandante',
            awayLogo: away.team?.logo || '',
            homeLogo: home.team?.logo || '',
            awayScore: st === 'pre' ? null : (away.score ?? '0'),
            homeScore: st === 'pre' ? null : (home.score ?? '0'),
            state: st,
            isLive: st === 'in',
            isFinal: st === 'post',
            statusText: ev.status?.type?.shortDetail || ev.status?.type?.detail || '',
            dayLabel,
            timeLabel,
            leaders: leadersRaw
          };
        }).filter(Boolean);
        if (mapped.length > 0) {
          espnNbaGamesList = mapped;
          renderEspnNbaCalendar(mapped);
        }
      }
    } catch {}
  }

  async function carregarNoticiasAmoMeuPet() {
    try {
      const res = await fetch('/api/amomeupet/noticias');
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          amomeupetNewsList = list;
        }
      }
    } catch {}
  }

  async function carregarPetloveDicas() {
    try {
      const res = await fetch('/api/petlove/bemestar');
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          petloveNewsList = list;
        }
      }
    } catch {}
  }

  const DEZEMBRO_DIAS_COMEMORATIVOS: Record<string, string[]> = {
    '01': ['Dia do Numismata', 'Dia Internacional da Luta contra a AIDS'],
    '02': ['Dia Internacional para a Abolição da Escravatura', 'Dia da Astronomia', 'Dia Nacional das Relações Públicas', 'Dia Nacional do Samba', 'Dia Pan-americano da Saúde'],
    '03': ['Dia Internacional do Portador de Deficiência'],
    '04': ['Dia da Propaganda', 'Dia do Orientador Educacional', 'Dia do Pedicuro'],
    '05': ['Dia Internacional dos Voluntários para o Desenvolvimento Econômico e Social'],
    '06': ['Dia do Neuropsicopedagogo', 'Dia da Extensão Rural no Brasil'],
    '07': ['Dia do Médico Cirurgião Plástico', 'Dia Internacional da Aviação Civil'],
    '08': ['Dia da Família', 'Dia da Justiça', 'Dia Mundial da Imaculada Conceição'],
    '09': ['Dia Internacional contra a Corrupção', 'Dia Internacional da Comemoração e Dignidade das Vítimas de Genocídio', 'Dia Internacional da Medicina Veterinária', 'Dia da Criança Especial', 'Dia do Alcoólico Recuperado', 'Dia do Fonoaudiólogo'],
    '10': ['Declaração Universal dos Direitos Humanos', 'Dia Internacional dos Direitos Animais', 'Dia do Palhaço'],
    '11': ['Dia Internacional das Montanhas', 'Dia do Arquiteto', 'Dia do Engenheiro', 'Dia do Agrônomo'],
    '12': ['Dia Internacional da Cobertura Universal de Saúde', 'Dia Internacional da Neutralidade'],
    '13': ['Dia do Marinheiro', 'Dia do Ótico', 'Dia Nacional do Forró', 'Dia de Santa Luzia', 'Dia Nacional do Cego'],
    '14': ['Dia Nacional do Ministério Público'],
    '15': ['Dia do Jardineiro', 'Dia Nacional da Economia Solidária'],
    '16': ['Dia do Reservista'],
    '17': ['Dia do Pastor Presbiteriano'],
    '18': ['Dia Internacional dos Migrantes', 'Dia do Museólogo'],
    '19': ['Dia da Emancipação Política do Paraná'],
    '20': ['Dia Internacional da Solidariedade Humana', 'Dia do Mecânico'],
    '21': ['Dia do Atleta', 'Início do Verão'],
    '23': ['Dia do Vizinho'],
    '24': ['Véspera de Natal', 'Dia do Órfão'],
    '25': ['Natal'],
    '26': ['Dia da Lembrança'],
    '27': ['Dia Internacional da Preparação para Epidemias'],
    '28': ['Dia do Salva-vidas', 'Dia da Marinha Mercante'],
    '30': ['Criação do Vale do Aço (1998)'],
    '31': ['Reveillon', 'Dia de São Silvestre']
  };

  // Sequência intercalada no letreiro principal com todas as notícias, hora certa, cotações agro, clima, ofertas, estação do ano, NBA, Mundo Animal, programas e atrações (INTERVALO e Retorno ficam somente no LED do player)
  const tickerStatesSequence = [
    'noticias',                 'hora',                     'saudacao',                 'estacao_ano',
    'dia_comemorativo',         'programacao_horario',      'espn_nba',                 'cetsp_transito',
    'artesp_trafego',           'ecovias_noticias',         'clima_sudeste',            'canal_rural_cotacoes',
    'canal_rural_noticias',     'noticias',                 'mobilidade_sampa',         'curiosidades',
    'clima_sul',                'otempo_ultimas',           'otempo_sports',            'fotmob_news',
    'snb_turismo',              'suno_sucessos',            'clima_nordeste',           'hora',
    'bbc_brasil',               'camara_noticias',          'poder360_noticias',        'top3_musicas',
    'google_news',              'brasil_paralelo',          'snb_boas_acoes',           'brasil_caminhoneiro',
    'penaestrada_noticias',     'petlove_noticias',         'natgeo_mundo_animal',      'estados_brasil',
    'clima_centrooeste',        'espn_noticias',            'lance_noticias',           'no_ar',
    'ogol_noticias',            'ogol_transfers',           'espn_nba',                 'vendas',
    'noticias',                 'snb_kids',                 'wgospel_oracao',           'noticias_tv_todas',
    'noticias_tv_televisao',    'clima_norte',              'oplanetatv_noticias',      'hora',
    'oplanetatv_bastidores',    'palcomp3_gospel',          'educamais_biologia',
    'todamateria_biologia',     'cetsp_transito',           'artesp_trafego',
    'canal_rural_cotacoes',     'clima_sudeste',            'gov_saude_noticias',
    'exame_noticias',           'dazn_noticias',            'onefootball_noticias',
    'sbt_sports_noticias',      'ogol_transfers',           'ogol_noticias',            'programacao_horario',
    'google_news',              'brasil_paralelo',          'clima_sul',                'snb_turismo',
    'noticias_tv_series',       'noticias_tv_celebridades', 'natgeo_mundo_animal',
    'clima_nordeste',           'programacao_tv_emissoras', 'canal_rural_noticias',
    'presente_diario',          'clima_centrooeste',        'snb_kids',                 'generos_musicais',
    'biblioteca_pregador',      'os_vigaristas',            'espn_nba',                 'hora',
    'noticias',                 'clima_norte',              'radiogov_noticias',        'snb_boas_acoes',
    'brasil61_noticias',        'clima_sudeste',            'estacao_ano',
    'ebc_noticias',             'agenciasp_noticias',       'clima_sul',
    'soledade_noticias',        'correio24h_noticias',      'clima_nordeste',
    'radio2_noticias',          'cetsp_noticias',           'cetsp_transito',
    'clima_centrooeste',        'podcasts_destaque',        'canal_rural_cotacoes',
    'suno_sucessos',            'vagalume_news',            'clima_norte',              'natgeo_mundo_animal',
    'bbc_brasil',               'otempo_ultimas',           'wgospel_oracao',           'tocou_as',
    'noticias',                 'brasil_paralelo',          'ecovias_noticias',
    'clima_sudeste',            'palcomp3_gospel',          'hora',
    'noticias_tv_todas',        'noticias_tv_televisao',    'clima_sul',
    'oplanetatv_noticias',      'oplanetatv_bastidores',    'todamateria_biologia',
    'educamais_biologia',       'brasil_caminhoneiro',      'penaestrada_noticias',
    'mobilidade_sampa',         'gov_saude_noticias',       'exame_noticias',
    'petlove_noticias',         'clima_nordeste',           'oferta_atacadao',
    'sadia_produtos',           'perdigao_produtos',        'friboi_mais',
    'saimo_tv_destaque',        'clima_centrooeste',        'espn_nba',
    'webmotors_carros',         'icarros_noticias',         'clima_norte',
    'wgospel_saude_urgente',    'wgospel_tempo_refletir',   'clima_sudeste',
    'desenhos_retro',           'os_vigaristas',            'clima_sul',
    'espn_noticias',            'otempo_sports',            'lance_noticias',
    'clima_nordeste',           'noticias_tv_series',       'noticias_tv_celebridades',
    'clima_centrooeste',        'snb_turismo',              'jornal_paraiba',
    'clima_norte',              'natgeo_brasil',            'natgeo_mundo_animal',
    'meutimao_corinthians',     'clima_sudeste',            'spfc_noticias',
    'palmeiras_noticias',       'clima_sul',                'santos_noticias',
    'guia_curiosidade_dia',     'clima_nordeste',           'guia_fatos_dia',
    'guia_hoje_dia',            'clima_centrooeste',        'guia_abobrinhas',
    'guia_pergunta_curiosa',    'clima_norte',              'tudogostoso_receita',
    'perdigao_receitas',        'sadia_receitas',           'vagalume_news',
    'petlove_bemestar',         'clima_sudeste',            'autoesporte_noticias',
    'biblioteca_pregador',      'clima_sul',                'presente_diario',
    'redecanais_destaque',      'clima_nordeste',           'google_news',
    'clima_centrooeste',        'clickbus_promocoes',       'hora',
    'artesp_trafego',           'clima_norte',              'ecovias_noticias',
    'gospel_news',              'clima_sudeste',            'noticias',
    'clima_sul',                'google_news',
    'clima_nordeste',           'camara_noticias',          'poder360_noticias',
    'gazeta_povo',              'friboi_mais',              'clima_centrooeste'
  ];
  // Sementes de rotação: MODA atualiza todo dia; OFERTA ATACADÃO, CLICKBUS, BOA CONVIVÊNCIA e demais notícias/informações atualizam a cada 1 hora!
  const getHourlyTickerSeed = () => Math.floor(Date.now() / 3600000);
  const initialHourSeed = getHourlyTickerSeed();
  const initialDaySeed = getDayOfYear();

  let tickerSequenceIndex = 0;
  let currentEstacaoIndex = (initialHourSeed + 1) % Math.max(1, ESTACOES_ANO_DATA.length);
  let currentSaudeIndex = (initialHourSeed + 1) % Math.max(1, SAUDE_PREVENCAO_EXERCICIOS.length);
  // MODA: atualiza todo dia (usa o dia do ano como índice principal para mudar diariamente)
  let currentModaIndex = (initialDaySeed + 1) % Math.max(1, ESTILO_E_MODA.length);
  let currentVendasIndex = (initialHourSeed + 1) % Math.max(1, PRODUTOS_VENDAS_DATA.length);
  // OFERTA ATACADÃO: atualiza e troca a cada 1 hora
  let currentAtacadaoIndex = (initialHourSeed + 2) % Math.max(1, ATACADAO_PROMOCOES_DATA.length);
  let currentViagensIndex = (initialHourSeed + 1) % Math.max(1, VIAGENS_PROMOCOES_DATA.length);
  let currentEstadosIndex = (initialHourSeed + 1) % Math.max(1, ESTADOS_BRASIL_ALFABETICO.length);
  let currentGenerosIndex = (initialHourSeed + 1) % Math.max(1, GENEROS_MUSICAIS_HISTORIA_DATA.length);
  // BOA CONVIVÊNCIA: atualiza a cada 1 hora
  let currentEtiquetaIndex = (initialHourSeed + 2) % Math.max(1, ETIQUETA_SOCIAL_DATA.length);
  let currentPodTickerIdx = initialHourSeed % 4;
  let currentGuiaCuriosidadeIdx = initialHourSeed % 8;
  let currentGuiaFatosIdx = initialHourSeed % 6;
  let currentGuiaHojeEDiaIdx = initialHourSeed % 5;
  let currentGuiaAbobrinhaIdx = initialHourSeed % 7;
  let currentGuiaPerguntaIdx = initialHourSeed % 5;
  let currentGuiaNiverIdx = initialHourSeed % 6;
  let currentCetTransitoIdx = initialHourSeed % 5;
  let currentAgenciaSpIdx = initialHourSeed % 4;
  // CLICKBUS: atualiza a cada 1 hora
  currentClickbusIndex = (initialHourSeed + 2) % Math.max(1, CLICKBUS_PROMOCOES_DATA.length);
  currentDesenhoRetroIndex = (initialHourSeed + 1) % Math.max(1, CLASSICOS_DESENHOS_DATA.length);
  currentPetloveIndex = (initialHourSeed + 1) % Math.max(1, PETLOVE_DICAS_BEM_ESTAR.length);
  currentAmomeupetIndex = (initialHourSeed + 1) % 5;
  currentBrasil61Index = (initialHourSeed + 1) % 4;
  currentEbcIndex = (initialHourSeed + 1) % 6;
  currentRadioGovIndex = (initialHourSeed + 1) % 5;
  currentAutoesporteIndex = (initialHourSeed + 1) % 5;
  currentRadio2Index = (initialHourSeed + 1) % 3;
  currentNewsIndex = (initialHourSeed * 3) % 20;

  let currentSaudacaoInfoIdx = 0;
  let currentGoogleNewsIdx = 0;
  let currentEcoviasIdx = 0;
  let currentSspSpIdx = 0;
  let currentBloombergIdx = 0;
  let currentAgroIdx = 0;
  let currentOmeleteIdx = 0;
  let currentAviacaoIdx = 0;
  let currentGazetaIdx = 0;
  let currentSenadoIdx = 0;
  let currentEstradasIdx = 0;
  let currentPolicia190Idx = 0;
  let currentCaminhoneiroIdx = 0;
  let currentAntena1Idx = 0;

  let currentTvEmissoraIndex = 0;
  let currentTvChannelGuideIndex = 0;

  // Guia de Programação Oficial da TV (espelho mi.tv/br/programacao)
  const DEFAULT_MITV_CHANNELS = [
    {
      name: 'Globo',
      logo: 'https://cdn.mitvstatic.com/channels/globo_s.jpg',
      programs: [
        { time: '08:30', title: 'Bom Dia Brasil', category: 'Jornalismo', synopsis: 'A cobertura das principais notícias do Brasil e do mundo com análises políticas e econômicas.', image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=600&q=80', progress: 85, isOngoing: true, isLive: true },
        { time: '09:30', title: 'Encontro com Patrícia Poeta', category: 'Variedades', synopsis: 'Informação, entretenimento e atrações musicais ao vivo com convidados especiais.', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: false }
      ]
    },
    {
      name: 'Record',
      logo: 'https://cdn.mitvstatic.com/channels/record_s.jpg',
      programs: [
        { time: '10:00', title: 'Hoje em Dia', category: 'Revista', synopsis: 'Prestação de serviço, notícias das celebridades, culinária e informação matinal.', image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=600&q=80', progress: 68, isOngoing: true, isLive: false },
        { time: '11:50', title: 'Balanço Geral SP', category: 'Jornalismo', synopsis: 'Jornalismo comunitário ao vivo com Reinaldo Gottino e o quadro A Hora da Venenosa.', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: true }
      ]
    },
    {
      name: 'SBT',
      logo: 'https://cdn.mitvstatic.com/channels/sbt_s.jpg',
      programs: [
        { time: '08:30', title: 'Primeiro Impacto', category: 'Jornalismo', synopsis: 'Reportagens investigativas, trânsito e as notícias mais urgentes da manhã.', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80', progress: 80, isOngoing: true, isLive: true },
        { time: '11:15', title: 'Chega Mais', category: 'Entretenimento', synopsis: 'Dicas de saúde, bem-estar, prestação de serviços e receitas culinárias.', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: true }
      ]
    },
    {
      name: 'Band',
      logo: 'https://cdn.mitvstatic.com/channels/band_s.jpg',
      programs: [
        { time: '11:00', title: 'Jogo Aberto', category: 'Esportes', synopsis: 'Debates esportivos acalorados com Renata Fan, Denílson e a resenha dos clubes.', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80', progress: 50, isOngoing: true, isLive: true },
        { time: '13:00', title: 'Os Donos da Bola', category: 'Futebol', synopsis: 'Comentários francos e bem-humorados do Craque Neto sobre o futebol brasileiro.', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: true }
      ]
    },
    {
      name: 'SporTV',
      logo: 'https://cdn.mitvstatic.com/channels/sportv_s.jpg',
      programs: [
        { time: '12:00', title: 'Seleção SporTV', category: 'Esportes', synopsis: 'Mesa redonda sobre a rodada do Brasileirão e análises táticas detalhadas.', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80', progress: 40, isOngoing: true, isLive: true },
        { time: '14:00', title: 'Redação SporTV', category: 'Jornalismo', synopsis: 'Debate esportivo e leitura das manchetes dos principais jornais do mundo.', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: true }
      ]
    },
    {
      name: 'ESPN',
      logo: 'https://cdn.mitvstatic.com/channels/espn_s.jpg',
      programs: [
        { time: '13:00', title: 'Futebol 360', category: 'Esportes', synopsis: 'Gols da rodada internacional, transferências e novidades das grandes ligas.', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=600&q=80', progress: 35, isOngoing: true, isLive: true },
        { time: '15:30', title: 'ESPN FC', category: 'Debates', synopsis: 'Mesa redonda com os comentaristas debatendo a UEFA Champions League e Libertadores.', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: true }
      ]
    },
    {
      name: 'TV Cultura',
      logo: 'https://cdn.mitvstatic.com/channels/cultura_s.jpg',
      programs: [
        { time: '11:30', title: 'Jornal da Tarde', category: 'Jornalismo', synopsis: 'Jornalismo crítico e aprofundado com reportagens sobre cidadania e cultura.', image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80', progress: 60, isOngoing: true, isLive: true },
        { time: '12:30', title: 'Quintal da Cultura', category: 'Infantil', synopsis: 'Histórias educativas, brincadeiras tradicionais e desenhos consagrados para a família.', image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: false }
      ]
    },
    {
      name: 'RedeTV!',
      logo: 'https://cdn.mitvstatic.com/channels/redetv_s.jpg',
      programs: [
        { time: '09:00', title: 'Manhã com Você', category: 'Variedades', synopsis: 'Entrevistas intimistas, alta gastronomia, música e variedades.', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=600&q=80', progress: 50, isOngoing: true, isLive: true },
        { time: '11:30', title: 'A Tarde É Sua', category: 'Entretenimento', synopsis: 'As notícias dos bastidores da televisão e do mundo artístico com Sonia Abrão.', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80', progress: 0, isOngoing: false, isLive: true }
      ]
    }
  ];
  let mitvChannelsList: any[] = [...DEFAULT_MITV_CHANNELS];

  function renderEmissoraSymbol(channelName: string, logoUrl?: string): string {
    const norm = (channelName || '').toLowerCase().trim();
    let badgeBg = 'linear-gradient(135deg, #002776, #001233)';
    let badgeText = '#ffffff';
    let symbolIcon = '<i class="fa-solid fa-tv" style="font-size:10px;"></i>';

    if (norm.includes('globo')) {
      badgeBg = 'linear-gradient(135deg, #0057b8, #002244)';
      badgeText = '#ffffff';
      symbolIcon = '<span style="display:inline-block; width:13px; height:13px; border-radius:50%; background:#ffffff; border:3px solid #0057b8; box-sizing:border-box; vertical-align:middle;"></span>';
    } else if (norm.includes('sbt')) {
      badgeBg = 'linear-gradient(135deg, #002f6c, #0055a5)';
      badgeText = '#ffffff';
      symbolIcon = '<span style="display:inline-block; width:13px; height:13px; border-radius:50%; background:radial-gradient(circle, #ffcc00 35%, #0088cc 75%, #002f6c 100%); vertical-align:middle;"></span>';
    } else if (norm.includes('record')) {
      badgeBg = 'linear-gradient(135deg, #0f2b5c, #001f3f)';
      badgeText = '#ffffff';
      symbolIcon = '<span style="display:inline-block; width:13px; height:13px; border-radius:50%; background:radial-gradient(circle, #00d2ff 28%, #0f2b5c 90%); vertical-align:middle;"></span>';
    } else if (norm.includes('band')) {
      badgeBg = 'linear-gradient(135deg, #009c3b, #004d1c)';
      badgeText = '#ffdf00';
      symbolIcon = '<span style="display:inline-block; width:13px; height:13px; border-radius:3px; background:#ffdf00; border:2px solid #009c3b; vertical-align:middle;"></span>';
    } else if (norm.includes('sportv')) {
      badgeBg = 'linear-gradient(135deg, #0284c7, #0369a1)';
      badgeText = '#ffffff';
      symbolIcon = '<i class="fa-solid fa-trophy" style="font-size:10px; color:#38bdf8;"></i>';
    } else if (norm.includes('espn')) {
      badgeBg = 'linear-gradient(135deg, #dc2626, #991b1b)';
      badgeText = '#ffffff';
      symbolIcon = '<strong style="font-size:10px; font-weight:900; font-style:italic;">E</strong>';
    } else if (norm.includes('cultura')) {
      badgeBg = 'linear-gradient(135deg, #16a34a, #14532d)';
      badgeText = '#ffffff';
      symbolIcon = '<i class="fa-solid fa-leaf" style="font-size:10px; color:#86efac;"></i>';
    } else if (norm.includes('redetv')) {
      badgeBg = 'linear-gradient(135deg, #ea580c, #7c2d12)';
      badgeText = '#ffffff';
      symbolIcon = '<i class="fa-solid fa-satellite-dish" style="font-size:10px; color:#fdba74;"></i>';
    }

    const badgeSpan = `<span class="ticker-channel-badge" style="display:inline-flex; align-items:center; gap:4px; padding:2px 7px; border-radius:6px; background:${badgeBg}; color:${badgeText}; font-weight:900; font-size:10px; letter-spacing:0.4px; vertical-align:middle; box-shadow:0 1px 4px rgba(0,0,0,0.3);">${symbolIcon} <span>${channelName}</span></span>`;

    if (logoUrl) {
      return `<span class="ticker-channel-wrap" style="display:inline-flex; align-items:center; vertical-align:middle;">` +
        `<img src="${logoUrl}" alt="" class="ticker-channel-logo" style="width:19px; height:19px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain; vertical-align:middle; margin-right:4px; box-shadow:0 1px 4px rgba(0,0,0,0.25);" onerror="this.style.display='none';" />` +
        `${badgeSpan}` +
      `</span>`;
    }
    return badgeSpan;
  }

  let activeTickerTopicFilter: TickerTopicFilter = 'all';

  function doesTickerStateMatchFilter(state: string, topic: TickerTopicFilter): boolean {
    if (state === 'intervalo_radio' || state === 'retorno_programacao') return false;
    if (topic === 'all') return true;
    if (topic === 'clima') return state.startsWith('clima_');
    if (topic === 'estacao_ano') return state === 'estacao_ano';
    if (topic === 'espn_nba') return state === 'espn_nba';
    if (topic === 'natgeo_mundo_animal') return state === 'natgeo_mundo_animal';
    if (topic === 'espn') return state === 'espn_noticias';
    if (topic === 'lance') return state === 'lance_noticias';
    if (topic === 'dazn') return state === 'dazn_noticias';
    if (topic === 'onefootball') return state === 'onefootball_noticias';
    if (topic === 'ogol_noticias') return state === 'ogol_noticias';
    if (topic === 'ogol_transfers') return state === 'ogol_transfers';
    if (topic === 'sbt_sports') return state === 'sbt_sports_noticias';
    if (topic === 'snb_turismo') return state === 'snb_turismo';
    if (topic === 'snb_kids') return state === 'snb_kids';
    if (topic === 'snb_boas_acoes') return state === 'snb_boas_acoes';
    if (topic === 'brasil_paralelo') return state === 'brasil_paralelo';
    if (topic === 'canal_rural_noticias') return state === 'canal_rural_noticias';
    if (topic === 'canal_rural_cotacoes') return state === 'canal_rural_cotacoes';
    if (topic === 'noticias_tv') return state === 'noticias_tv_todas';
    if (topic === 'noticias_tv_series') return state === 'noticias_tv_series';
    if (topic === 'noticias_tv_celebridades') return state === 'noticias_tv_celebridades';
    if (topic === 'noticias_tv_televisao') return state === 'noticias_tv_televisao';
    if (topic === 'oplanetatv_noticias') return state === 'oplanetatv_noticias';
    if (topic === 'oplanetatv_bastidores') return state === 'oplanetatv_bastidores';
    if (topic === 'otempo_ultimas') return state === 'otempo_ultimas';
    if (topic === 'otempo_sports') return state === 'otempo_sports';
    if (topic === 'bbc_brasil') return state === 'bbc_brasil';
    if (topic === 'camara_noticias') return state === 'camara_noticias';
    if (topic === 'poder360') return state === 'poder360_noticias';
    if (topic === 'educamais_biologia') return state === 'educamais_biologia';
    if (topic === 'todamateria_biologia') return state === 'todamateria_biologia';
    if (topic === 'gov_saude') return state === 'gov_saude_noticias';
    if (topic === 'exame') return state === 'exame_noticias';
    if (topic === 'gazeta_povo') return state === 'gazeta_povo';
    if (topic === 'agencia_brasil') return state === 'ebc_noticias';
    if (topic === 'radiogov') return state === 'radiogov_noticias';
    if (topic === 'brasil61') return state === 'brasil61_noticias';
    if (topic === 'agenciasp') return state === 'agenciasp_noticias';
    if (topic === 'soledade') return state === 'soledade_noticias';
    if (topic === 'correio24h') return state === 'correio24h_noticias';
    if (topic === 'radio2') return state === 'radio2_noticias';
    if (topic === 'cetsp') return state === 'cetsp_transito' || state === 'cetsp_noticias';
    if (topic === 'artesp') return state === 'artesp_trafego';
    if (topic === 'ecovias') return state === 'ecovias_noticias';
    if (topic === 'brasil_caminhoneiro') return state === 'brasil_caminhoneiro';
    if (topic === 'penaestrada') return state === 'penaestrada_noticias';
    if (topic === 'mobilidade_sampa') return state === 'mobilidade_sampa';
    if (topic === 'petlove_noticias') return state === 'petlove_noticias';
    if (topic === 'podcast') return state === 'podcasts_destaque';
    if (topic === 'palcomp3_gospel') return state === 'palcomp3_gospel';
    if (topic === 'suno_hits') return state === 'suno_sucessos';
    if (topic === 'wgospel_oracao') return state === 'wgospel_oracao';
    if (topic === 'presente_diario') return state === 'presente_diario' || state === 'devocional';
    if (topic === 'biblioteca_pregador') return state === 'biblioteca_pregador';
    if (topic === 'wgospel') return state === 'wgospel_saude_urgente' || state === 'wgospel_tempo_refletir' || state === 'wgospel_oracao';
    if (topic === 'vigaristas') return state === 'os_vigaristas';
    if (topic === 'curiosos') return state.startsWith('guia_') || state === 'dia_comemorativo';
    if (topic === 'desenhos') return state === 'desenhos_retro';
    if (topic === 'receitas') return state === 'tudogostoso_receita' || state === 'perdigao_receitas' || state === 'sadia_receitas';
    if (topic === 'perdigao_receitas') return state === 'perdigao_receitas';
    if (topic === 'sadia_receitas') return state === 'sadia_receitas';
    if (topic === 'sadia_produtos') return state === 'sadia_produtos';
    if (topic === 'perdigao_produtos') return state === 'perdigao_produtos';
    if (topic === 'friboi_mais') return state === 'friboi_mais';
    if (topic === 'vagalume_news') return state === 'vagalume_news';
    if (topic === 'carros') return state === 'webmotors_carros' || state === 'icarros_noticias' || state === 'autoesporte_noticias';
    if (topic === 'tv_agora') return state === 'programacao_tv_emissoras';
    if (topic === 'saimo_tv') return state === 'saimo_tv_destaque' || state === 'redecanais_destaque' || state === 'filmes_destaque';
    if (topic === 'offers' as any || topic === 'ofertas') return state === 'oferta_atacadao' || state === 'sadia_produtos' || state === 'perdigao_produtos' || state === 'vendas' || state === 'viagens_promocoes' || state === 'clickbus_promocoes';
    return true;
  }

  function mapTickerStateToTopic(state: string): TickerTopicFilter | null {
    if (!state) return null;
    if (state.startsWith('clima_')) return 'clima';
    if (state === 'estacao_ano') return 'estacao_ano';
    if (state === 'espn_nba') return 'espn_nba';
    if (state === 'natgeo_mundo_animal') return 'natgeo_mundo_animal';
    if (state === 'espn_noticias') return 'espn';
    if (state === 'lance_noticias') return 'lance';
    if (state === 'dazn_noticias') return 'dazn';
    if (state === 'onefootball_noticias') return 'onefootball';
    if (state === 'ogol_noticias') return 'ogol_noticias';
    if (state === 'ogol_transfers') return 'ogol_transfers';
    if (state === 'sbt_sports_noticias') return 'sbt_sports';
    if (state === 'snb_turismo') return 'snb_turismo';
    if (state === 'snb_kids') return 'snb_kids';
    if (state === 'snb_boas_acoes') return 'snb_boas_acoes';
    if (state === 'brasil_paralelo') return 'brasil_paralelo';
    if (state === 'canal_rural_noticias') return 'canal_rural_noticias';
    if (state === 'canal_rural_cotacoes') return 'canal_rural_cotacoes';
    if (state === 'noticias_tv_todas') return 'noticias_tv';
    if (state === 'noticias_tv_series') return 'noticias_tv_series';
    if (state === 'noticias_tv_celebridades') return 'noticias_tv_celebridades';
    if (state === 'noticias_tv_televisao') return 'noticias_tv_televisao';
    if (state === 'oplanetatv_noticias') return 'oplanetatv_noticias';
    if (state === 'oplanetatv_bastidores') return 'oplanetatv_bastidores';
    if (state === 'otempo_ultimas') return 'otempo_ultimas';
    if (state === 'otempo_sports') return 'otempo_sports';
    if (state === 'bbc_brasil') return 'bbc_brasil';
    if (state === 'camara_noticias') return 'camara_noticias';
    if (state === 'poder360_noticias') return 'poder360';
    if (state === 'educamais_biologia') return 'educamais_biologia';
    if (state === 'todamateria_biologia') return 'todamateria_biologia';
    if (state === 'gov_saude_noticias') return 'gov_saude';
    if (state === 'exame_noticias') return 'exame';
    if (state === 'gazeta_povo') return 'gazeta_povo';
    if (state === 'ebc_noticias') return 'agencia_brasil';
    if (state === 'radiogov_noticias') return 'radiogov';
    if (state === 'brasil61_noticias') return 'brasil61';
    if (state === 'agenciasp_noticias') return 'agenciasp';
    if (state === 'soledade_noticias') return 'soledade';
    if (state === 'correio24h_noticias') return 'correio24h';
    if (state === 'radio2_noticias') return 'radio2';
    if (state === 'cetsp_transito' || state === 'cetsp_noticias') return 'cetsp';
    if (state === 'artesp_trafego') return 'artesp';
    if (state === 'ecovias_noticias') return 'ecovias';
    if (state === 'brasil_caminhoneiro') return 'brasil_caminhoneiro';
    if (state === 'penaestrada_noticias') return 'penaestrada';
    if (state === 'mobilidade_sampa') return 'mobilidade_sampa';
    if (state === 'petlove_noticias') return 'petlove_noticias';
    if (state === 'podcasts_destaque') return 'podcast';
    if (state === 'palcomp3_gospel') return 'palcomp3_gospel';
    if (state === 'suno_sucessos') return 'suno_hits';
    if (state === 'wgospel_oracao') return 'wgospel_oracao';
    if (state === 'presente_diario' || state === 'devocional') return 'presente_diario';
    if (state === 'biblioteca_pregador') return 'biblioteca_pregador';
    if (state === 'wgospel_saude_urgente' || state === 'wgospel_tempo_refletir') return 'wgospel';
    if (state === 'os_vigaristas') return 'vigaristas';
    if (state.startsWith('guia_') || state === 'dia_comemorativo') return 'curiosos';
    if (state === 'desenhos_retro') return 'desenhos';
    if (state === 'tudogostoso_receita') return 'receitas';
    if (state === 'perdigao_receitas') return 'perdigao_receitas';
    if (state === 'sadia_receitas') return 'sadia_receitas';
    if (state === 'sadia_produtos') return 'sadia_produtos';
    if (state === 'perdigao_produtos') return 'perdigao_produtos';
    if (state === 'friboi_mais') return 'friboi_mais';
    if (state === 'vagalume_news') return 'vagalume_news';
    if (state === 'webmotors_carros' || state === 'icarros_noticias' || state === 'autoesporte_noticias') return 'carros';
    if (state === 'programacao_tv_emissoras') return 'tv_agora';
    if (state === 'saimo_tv_destaque' || state === 'redecanais_destaque' || state === 'filmes_destaque') return 'saimo_tv';
    if (state === 'oferta_atacadao' || state === 'vendas' || state === 'viagens_promocoes' || state === 'clickbus_promocoes') return 'ofertas';
    return null;
  }

  function getCombinedUpcomingMatchesForTicker(): any[] {
    const out: any[] = [];
    const seen = new Set<string>();
    const addGame = (g: any) => {
      if (!g || !g.homeName || !g.awayName) return;
      if (g.isFinished || g.status === 'ENCERRADO' || g.status === 'finished') return;
      const key = `${g.homeName.toLowerCase().trim()}_x_${g.awayName.toLowerCase().trim()}_${g.time || ''}`;
      if (seen.has(key)) return;
      seen.add(key);
      out.push(g);
    };
    (futebolNaTvList || []).forEach(addGame);
    (cachedTvGuideList || []).forEach(addGame);
    (window.todasAsPartidasParaBusca || []).forEach((ev: any) => {
      const st = ev?.status?.type?.state;
      if (st === 'post') return;
      const h = ev?.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'home');
      const a = ev?.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'away');
      if (!h || !a) return;
      addGame({
        league: ev.leagueName || 'Futebol',
        time: ev.horaInicio || '',
        utcTime: ev.date || undefined,
        status: st === 'in' ? 'AO VIVO' : 'HOJE',
        isLive: st === 'in',
        isFinished: false,
        homeName: h.team?.displayName || '',
        awayName: a.team?.displayName || '',
        homeLogo: h.team?.logo || '',
        awayLogo: a.team?.logo || '',
        ondeAssistir: ''
      });
    });
    return out;
  }

  function getMatchMinutesRemaining(g: any): number | null {
    if (!g || g.isLive || g.isIntervalo || g.isFinished || g.status === 'AO VIVO' || g.status === 'live' || g.status === 'ENCERRADO') return null;
    const nowMs = getSyncedScheduleNowMs();
    if (g.utcTime) {
      const ms = new Date(g.utcTime).getTime();
      if (!isNaN(ms)) {
        const diffMs = ms - nowMs;
        return Math.ceil(diffMs / 60000);
      }
    }
    if (g.ts && !isNaN(Number(g.ts))) {
      const diffMs = Number(g.ts) * 1000 - nowMs;
      return Math.ceil(diffMs / 60000);
    }
    if (g.time) {
      const cl = String(g.time).replace(/[^0-9:]/g, '').split(':');
      if (cl.length === 2) {
        const gMins = parseInt(cl[0], 10) * 60 + parseInt(cl[1], 10);
        if (!isNaN(gMins)) {
          let diffMins = gMins - getSaoPauloNowMinutes();
          if (diffMins < -720) diffMins += 1440;
          if (diffMins > 720) diffMins -= 1440;
          return diffMins;
        }
      }
    }
    return null;
  }

  function formatMatchStartTimeSaoPaulo(g: any): string {
    if (g?.time && /^\d{1,2}:\d{2}/.test(String(g.time).trim())) {
      return String(g.time).trim().slice(0, 5);
    }
    if (g?.utcTime) {
      const dt = new Date(g.utcTime);
      if (!isNaN(dt.getTime())) {
        try {
          return new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(dt);
        } catch {}
      }
    }
    if (g?.ts && !isNaN(Number(g.ts))) {
      const dt = new Date(Number(g.ts) * 1000);
      if (!isNaN(dt.getTime())) {
        try {
          return new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(dt);
        } catch {}
      }
    }
    return '';
  }

  function buildFiveMinuteCountdownItemHtml(g: any, _diffMins: number): string {
    const hLogo = resolveTeamLogo(g.homeName, g.homeLogo) || getFallbackShieldSvg(g.homeName);
    const aLogo = resolveTeamLogo(g.awayName, g.awayLogo) || getFallbackShieldSvg(g.awayName);
    const hEsc = escapeTickerText(g.homeName);
    const aEsc = escapeTickerText(g.awayName);
    const leagueEsc = escapeTickerText(g.league || 'FUTEBOL');
    const horaJogo = formatMatchStartTimeSaoPaulo(g) || g.time || 'HOJE';
    const horaText = `ÀS ${escapeTickerText(horaJogo)}`;
    const canalPart = g.ondeAssistir
      ? `<div style="color:#67e8f9; font-weight:800; font-size:11px; text-align:center;">Onde assistir: <span style="color:#ffffff;">${escapeTickerText(g.ondeAssistir)}</span></div>`
      : '';
    return `<div class="ticker-item ticker-keep-markup jogos-5min-item" style="display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; text-align:center; width:100%;">` +
      `<div style="display:flex; flex-direction:column; align-items:center; gap:3px;">` +
        `<span style="background:rgba(255,215,0,0.2); color:var(--yellow); font-weight:900; font-size:11px; padding:2px 10px; border-radius:99px; text-transform:uppercase; border:1px solid rgba(255,215,0,0.35);">${horaText}</span>` +
        `<span style="color:#ffdf00; font-weight:900; font-size:11px; text-transform:uppercase; letter-spacing:0.3px;">${leagueEsc}</span>` +
      `</div>` +
      `<div style="display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:8px; margin-top:2px;">` +
        `<span style="display:inline-flex; align-items:center; gap:5px;"><img class="ticker-team-shield" data-team="${hEsc}" src="${hLogo}" alt="" style="width:24px; height:24px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain;" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')" /><strong style="color:#ffffff; font-size:12.5px;">${hEsc}</strong></span>` +
        `<strong style="color:var(--yellow); font-weight:900; font-size:13px;">x</strong>` +
        `<span style="display:inline-flex; align-items:center; gap:5px;"><img class="ticker-team-shield" data-team="${aEsc}" src="${aLogo}" alt="" style="width:24px; height:24px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain;" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')" /><strong style="color:#ffffff; font-size:12.5px;">${aEsc}</strong></span>` +
      `</div>` +
      canalPart +
    `</div>`;
  }

  function getNextValidTickerStateItems() {
    let attempts = 0;
    while (attempts < tickerStatesSequence.length) {
      const state = tickerStatesSequence[tickerSequenceIndex];
      tickerSequenceIndex = (tickerSequenceIndex + 1) % tickerStatesSequence.length;
      if (!doesTickerStateMatchFilter(state, activeTickerTopicFilter)) {
        attempts++;
        continue;
      }
      let label = "";
      let className = "";
      let items: string[] = [];

      switch (state) {
        case 'saudacao': {
          const agoraSaudacao = new Date();
          const horaBrasiliaNum = parseInt(
            new Intl.DateTimeFormat('pt-BR', {
              timeZone: 'America/Sao_Paulo',
              hour: '2-digit',
              hour12: false
            }).format(agoraSaudacao),
            10
          );
          const hora = isNaN(horaBrasiliaNum) ? agoraSaudacao.getHours() : horaBrasiliaNum;
          let saudacaoPeriodo = "BOM DIA!";
          let desejoPeriodo = "Desejamos a você um excelente dia na companhia da Rádio Brasil Líder FM!";
          if (hora >= 0 && hora < 5) {
            saudacaoPeriodo = "BOA MADRUGADA!";
            desejoPeriodo = "Boa madrugada! Seguimos ao vivo 24 horas na Rádio Brasil Líder FM!";
          } else if (hora >= 5 && hora < 12) {
            saudacaoPeriodo = "BOM DIA!";
            desejoPeriodo = "Bom dia! Comece a manhã com os maiores sucessos na Rádio Brasil Líder FM!";
          } else if (hora >= 12 && hora < 18) {
            saudacaoPeriodo = "BOA TARDE!";
            desejoPeriodo = "Boa tarde! Aproveite a melhor programação ao vivo na Rádio Brasil Líder FM!";
          } else {
            saudacaoPeriodo = "BOA NOITE!";
            desejoPeriodo = "Boa noite! Curta grandes sucessos e muita música boa na Rádio Brasil Líder FM!";
          }

          label = saudacaoPeriodo;
          className = "ticker-label lbl-data";

          const dataHojeFmt = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
          }).format(agoraSaudacao);
          const horaFmt = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(agoraSaudacao);
          const progNoAr = GRADE_PROGRAMACAO_HORARIOS.find(p => hora >= p.startHour && hora < p.endHour) || GRADE_PROGRAMACAO_HORARIOS[0];
          const progDisplay = cleanProgramName(currentProgramName && currentProgramName !== 'Brasil Líder FM' ? currentProgramName : progNoAr.nome);

          const infoPool: string[] = [
            `${desejoPeriodo} Hoje é <strong style="color:var(--yellow);">${dataHojeFmt}</strong> • Brasília: <strong style="color:var(--green-glow);">${horaFmt}</strong> • No ar: <strong style="color:#ffffff;">${escapeDailyHtml(progDisplay)}</strong>.`,
            `Rádio Brasil Líder FM 24 horas no ar com os maiores sucessos, notícias em tempo real, previsão do tempo e futebol ao vivo — curta nossas músicas e compartilhe a rádio com os seus amigos e familiares!`,
            `Está gostando da nossa programação? Curta as músicas no player, envie seu pedido e compartilhe a Rádio Brasil Líder FM com seus amigos e familiares!`
          ];

          const infoSelecionada = infoPool[currentSaudacaoInfoIdx % infoPool.length];
          currentSaudacaoInfoIdx = (currentSaudacaoInfoIdx + 1) % infoPool.length;
          items = [
            `<div class="ticker-item"><span style="color:#ffffff; font-weight:700;">${infoSelecionada}</span></div>`
          ];
          break;
        }
        case 'intervalo_radio': {
          if (radioInInterval) {
            label = "INTERVALO";
            className = "ticker-label lbl-intervalo";
            items = [buildIntervalLetreiroItemHtml()];
          }
          break;
        }
        case 'no_ar':
        case 'tocou_as': {
          const trackItem = getNextHistoricoTocouAs();
          if (!trackItem) {
            // Regra do Usuário: se acabou de abrir o site e ainda não tocou músicas anteriores, exibe a música que está no ar agora
            label = "NO AR"; className = "ticker-label lbl-data";
            const curReal = getMusicaECantorAtualReal();
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:8px;">NO AR AGORA:</strong> <strong style="color:#ffffff;">${curReal.cantor}</strong> <span style="color:rgba(255,255,255,0.4); margin:0 6px;">—</span> <span style="color:#00ff88; font-weight:800;">${curReal.musica}</span></div>`
            ];
          } else {
            label = "TOCOU ÀS"; className = "ticker-label lbl-data";
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:8px;">ÀS ${trackItem.hora}:</strong> <strong style="color:#ffffff;">${trackItem.cantor}</strong> <span style="color:rgba(255,255,255,0.4); margin:0 6px;">—</span> <span style="color:#00ff88; font-weight:800;">${trackItem.musica}</span></div>`
            ];
          }
          break;
        }
        case 'programacao_tv_emissoras': {
          // Regra do Usuário: exibir Globo e todas as outras emissoras (Record, SBT, Band, SporTV, ESPN, TV Cultura, RedeTV!) sem repetir o nome
          label = "NA TV AGORA"; className = "ticker-label lbl-tv";
          const chList = (mitvChannelsList && mitvChannelsList.length > 0) ? mitvChannelsList : DEFAULT_MITV_CHANNELS;

          const defaultChannelPrograms: Record<string, any[]> = {
            'globo': [
              { time: '09:30', title: 'Encontro com Patrícia Poeta', synopsis: 'Informação, variedades e atrações musicais com convidados especiais.' },
              { time: '10:35', title: 'Mais Você', synopsis: 'Culinária, bem-estar e reportagens com Ana Maria Braga.' }
            ],
            'record': [
              { time: '10:00', title: 'Hoje em Dia', synopsis: 'Prestação de serviço, notícias das celebridades e informação matinal.' },
              { time: '11:50', title: 'Balanço Geral SP', synopsis: 'Jornalismo comunitário ao vivo com Reinaldo Gottino e A Hora da Venenosa.' }
            ],
            'sbt': [
              { time: '08:30', title: 'Primeiro Impacto', synopsis: 'Reportagens investigativas, trânsito e notícias urgentes do dia.' },
              { time: '11:15', title: 'Chega Mais', synopsis: 'Dicas de saúde, bem-estar e variedades ao vivo.' }
            ],
            'band': [
              { time: '11:00', title: 'Jogo Aberto', synopsis: 'Debates esportivos com Renata Fan e a resenha dos clubes.' },
              { time: '13:00', title: 'Os Donos da Bola', synopsis: 'Comentários e análises do Craque Neto sobre o futebol brasileiro.' }
            ],
            'sportv': [
              { time: '12:00', title: 'Seleção SporTV', synopsis: 'Mesa redonda sobre a rodada e análises táticas detalhadas.' },
              { time: '14:00', title: 'Redação SporTV', synopsis: 'Debate esportivo e manchetes dos jornais do mundo.' }
            ],
            'espn': [
              { time: '13:00', title: 'Futebol 360', synopsis: 'Gols da rodada internacional e novidades das grandes ligas.' },
              { time: '15:30', title: 'ESPN FC', synopsis: 'Debates sobre Champions League e Copa Libertadores.' }
            ],
            'cultura': [
              { time: '11:30', title: 'Jornal da Tarde', synopsis: 'Reportagens sobre cidadania, economia e cultura brasileira.' },
              { time: '12:30', title: 'Quintal da Cultura', synopsis: 'Histórias educativas e atrações para toda a família.' }
            ],
            'redetv': [
              { time: '09:00', title: 'Manhã com Você', synopsis: 'Entrevistas, gastronomia, música e prestação de serviço.' },
              { time: '11:30', title: 'A Tarde É Sua', synopsis: 'Bastidores da TV e mundo artístico com Sonia Abrão.' }
            ]
          };

          const buildChannelSegment = (channel: any) => {
            const chNorm = (channel?.name || '').toLowerCase();
            let matchedDefault = defaultChannelPrograms['globo'];
            for (const k of Object.keys(defaultChannelPrograms)) {
              if (chNorm.includes(k)) {
                matchedDefault = defaultChannelPrograms[k];
                break;
              }
            }
            const ongoingProg = channel.programs?.find((p: any) => p.isOngoing) || channel.programs?.[0] || matchedDefault[0];
            const ongoingIdx = channel.programs ? channel.programs.indexOf(ongoingProg) : 0;
            const nextProg = channel.programs?.[ongoingIdx + 1] || channel.programs?.[1] || matchedDefault[1];
            const symbolHtml = renderEmissoraSymbol(channel.name, channel.logo);
            return (
              `${symbolHtml}` +
              `<strong style="color:#ffffff; font-weight:800; font-size:12.5px;">${ongoingProg.title}</strong>` +
              (ongoingProg.synopsis ? `<span style="color:#e2e8f0; font-weight:600; font-size:12px;">— ${ongoingProg.synopsis}</span>` : '') +
              `<span style="background:rgba(255,255,255,0.18); color:var(--yellow); font-weight:900; padding:2px 7px; border-radius:4px; font-size:11px;">${ongoingProg.time || 'AO VIVO'}</span>` +
              `<span style="color:rgba(255,255,255,0.4); margin:0 6px;">•</span>` +
              `<span style="background:rgba(255,215,0,0.18); color:var(--yellow); font-weight:900; padding:2px 7px; border-radius:4px; font-size:10.5px;">A SEGUIR:</span>` +
              `<strong style="color:#38bdf8; font-weight:800; font-size:12.5px;">${nextProg.title}</strong>` +
              `<span style="background:rgba(255,255,255,0.18); color:var(--yellow); font-weight:900; padding:2px 7px; border-radius:4px; font-size:11px;">${nextProg.time || ''}</span>`
            );
          };

          const idx1 = currentTvChannelGuideIndex % chList.length;
          const idx2 = (currentTvChannelGuideIndex + 1) % chList.length;
          currentTvChannelGuideIndex = (currentTvChannelGuideIndex + 2) % chList.length;

          const ch1 = chList[idx1];
          const ch2 = chList.length > 1 ? chList[idx2] : null;
          const seg1 = buildChannelSegment(ch1);
          const seg2 = ch2 ? `<span style="color:var(--yellow); font-weight:900; margin:0 12px;">|</span>` + buildChannelSegment(ch2) : '';

          items = [
            `<div class="ticker-item tv-program-ticker-item" style="display:inline-flex; align-items:center; gap:8px;">${seg1}${seg2}</div>`
          ];
          break;
        }
        case 'amomeupet': {
          label = "AMO MEU PET"; className = "ticker-label lbl-data";
          if (amomeupetNewsList.length > 0) {
            const petNews = amomeupetNewsList[currentAmomeupetIndex % amomeupetNewsList.length];
            currentAmomeupetIndex = (currentAmomeupetIndex + 1) % amomeupetNewsList.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff; font-weight:800;">${petNews.title}</strong></div>`
            ];
          }
          break;
        }
        case 'petlove_bemestar': {
          label = "MUNDO PET"; className = "ticker-label";
          if (petloveNewsList && petloveNewsList.length > 0) {
            const pItem = petloveNewsList[currentPetloveIndex % petloveNewsList.length];
            currentPetloveIndex = (currentPetloveIndex + 1) % petloveNewsList.length;
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow);">${pItem.titulo} —</strong> <span style="color:#ffffff; font-weight:600;">${pItem.dica}</span></div>`
            ];
          }
          break;
        }
        case 'desenhos_retro': {
          label = "DESENHOS ANTIGOS"; className = "ticker-label lbl-data";
          const desList = (segredosDesenhosList && segredosDesenhosList.length > 0)
            ? segredosDesenhosList
            : CLASSICOS_DESENHOS_DATA;
          if (desList && desList.length > 0) {
            const itemDes: any = desList[currentDesenhoRetroIndex % desList.length];
            currentDesenhoRetroIndex = (currentDesenhoRetroIndex + 1) % desList.length;
            const rawCoverUrl = itemDes.imagem || itemDes.capa || '';
            const resolvedCoverUrl = rawCoverUrl.startsWith('http')
              ? resolvePosterDisplayUrl(rawCoverUrl, itemDes.titulo || '', 'Desenho')
              : rawCoverUrl;
            const capaImgHtml = resolvedCoverUrl
              ? `<img src="${resolvedCoverUrl}" data-orig-src="${escapeTickerText(rawCoverUrl)}" data-poster-title="${escapeTickerText(itemDes.titulo || '')}" data-poster-cat="Desenho" alt="" class="ticker-cartoon-cover" style="width:24px; height:28px; border-radius:4px; object-fit:cover; vertical-align:middle; display:inline-block;" onerror="window.handlePosterImgError && window.handlePosterImgError(this)" />`
              : '';
            const anoSuffix = itemDes.ano ? ` (${itemDes.ano})` : '';
            const studioSuffix = itemDes.estudio ? ` — ${itemDes.estudio}` : '';
            items = [
              `<div class="ticker-item ticker-cartoon-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                capaImgHtml +
                `<strong style="color:var(--yellow); font-weight:900;">${itemDes.titulo}${anoSuffix}${studioSuffix}:</strong> ` +
                `<span style="color:#ffffff; font-weight:600;">${itemDes.descricao || ''}</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'programacao_horario': {
          label = "PROGRAMAÇÃO"; className = "ticker-label lbl-data";
          const currentHour = new Date().getHours();
          const progAtual = GRADE_PROGRAMACAO_HORARIOS.find(p => currentHour >= p.startHour && currentHour < p.endHour) || GRADE_PROGRAMACAO_HORARIOS[0];
          const nextIdx = (GRADE_PROGRAMACAO_HORARIOS.indexOf(progAtual) + 1) % GRADE_PROGRAMACAO_HORARIOS.length;
          const progProximo = GRADE_PROGRAMACAO_HORARIOS[nextIdx];
          items = [
            `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:8px;">NO AR AGORA (${progAtual.horaTexto}):</strong> <strong style="color:#ffffff;">${progAtual.nome}</strong> <span style="color:var(--green-glow); font-weight:700;">com ${progAtual.locutor}</span> — <span style="color:#ffffff; font-weight:600;">${progAtual.descricao}</span> <span style="color:rgba(255,255,255,0.4); margin:0 8px;">•</span> <span style="color:var(--yellow); font-weight:800;">A Seguir (${progProximo.horaTexto}): ${progProximo.nome}</span></div>`
          ];
          break;
        }
        case 'top3_musicas': {
          label = "TOP 3 LÍDER"; className = "ticker-label lbl-data";
          if (musicasTop3 && musicasTop3.length >= 3) {
            const sortedTop3 = [...musicasTop3].sort((a, b) => b.votes - a.votes);
            const t1 = sortedTop3[0];
            const t2 = sortedTop3[1];
            const t3 = sortedTop3[2];
            items = [
              `<div class="ticker-item"><span style="background:rgba(255,215,0,0.25); color:#ffd700; font-weight:900; padding:2px 7px; border-radius:4px; font-size:11px; margin-right:5px;">1º LUGAR:</span> <strong style="color:#ffffff;">${t1.artist} - ${t1.name}</strong> <span style="color:var(--yellow); font-size:11.5px; font-weight:700;">(${t1.votes} votos)</span> <span style="color:rgba(255,255,255,0.4); margin:0 8px;">•</span> <span style="background:rgba(226,232,240,0.2); color:#e2e8f0; font-weight:900; padding:2px 7px; border-radius:4px; font-size:11px; margin-right:5px;">2º LUGAR:</span> <strong style="color:#ffffff;">${t2.artist} - ${t2.name}</strong> <span style="color:var(--yellow); font-size:11.5px; font-weight:700;">(${t2.votes} votos)</span> <span style="color:rgba(255,255,255,0.4); margin:0 8px;">•</span> <span style="background:rgba(205,127,50,0.2); color:#cd7f32; font-weight:900; padding:2px 7px; border-radius:4px; font-size:11px; margin-right:5px;">3º LUGAR:</span> <strong style="color:#ffffff;">${t3.artist} - ${t3.name}</strong> <span style="color:var(--yellow); font-size:11.5px; font-weight:700;">(${t3.votes} votos)</span></div>`
            ];
          }
          break;
        }
        case 'redecanais_destaque': {
          label = "CINEMA & SÉRIES"; className = "ticker-label lbl-data";
          const destaque = getLiveRedeCanaisDestaqueAtual(true);
          const proxiedPoster = resolvePosterDisplayUrl(destaque.poster || '', destaque.titulo, destaque.categoriaLabel);
          const escPosterTitle = (destaque.titulo || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const escPosterCat = (destaque.categoriaLabel || '').replace(/'/g, "\\'");
          const escRawPoster = (destaque.poster || '').replace(/'/g, "\\'");
          items = [
            `<div class="ticker-item" style="display:inline-flex; align-items:center; gap:8px;">` +
            `<img src="${proxiedPoster}" referrerpolicy="no-referrer" alt="${escapeTickerText(destaque.titulo)}" class="ticker-redecanais-cover" style="width:24px; height:34px; object-fit:cover; border-radius:4px; border:1px solid #ffd700; vertical-align:middle; display:inline-block; margin-right:4px;" onerror="window.handlePosterImgError && window.handlePosterImgError(this, '${escPosterTitle}', '${escPosterCat}', '${escRawPoster}');" />` +
            `<span style="background:linear-gradient(135deg, #009c3b, #002776); color:#ffd700; font-weight:900; padding:2px 8px; border-radius:4px; font-size:11px; text-transform:uppercase; letter-spacing:0.5px;">PARA HOJE INDICAMOS ESSE GRANDE SUCESSO:</span> ` +
            `<strong style="color:#ffffff; font-size:13px;">${escapeTickerText(destaque.titulo.toUpperCase())}</strong> ` +
            `<span style="background:${destaque.categoriaCor}; color:#ffffff; font-weight:800; font-size:10px; padding:2px 6px; border-radius:4px; text-transform:uppercase;">${escapeTickerText(destaque.categoriaLabel)}</span> ` +
            `<span style="color:#e2e8f0; font-weight:600; font-size:12.5px;">— ${escapeTickerText(destaque.sinopse)}</span> ` +
            `<a href="${destaque.url}" target="_blank" rel="noopener noreferrer" style="color:var(--yellow); font-weight:700; text-decoration:underline; margin-left:4px;">[RedeCanais]</a>` +
            `</div>`
          ];
          break;
        }
        case 'brasil61_noticias': {
          label = "BRASIL 61"; className = "ticker-label";
          if (brasil61NewsList.length > 0) {
            const b61 = brasil61NewsList[currentBrasil61Index % brasil61NewsList.length];
            currentBrasil61Index = (currentBrasil61Index + 1) % brasil61NewsList.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${b61.title}</strong></div>`
            ];
          }
          break;
        }
        case 'ebc_noticias': {
          label = "AGÊNCIA BRASIL"; className = "ticker-label";
          if (ebcNewsList.length > 0) {
            const ebcItem = ebcNewsList[currentEbcIndex % ebcNewsList.length];
            currentEbcIndex = (currentEbcIndex + 1) % ebcNewsList.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${ebcItem.title}</strong></div>`
            ];
          }
          break;
        }
        case 'radiogov_noticias': {
          label = "RÁDIO GOV EBC"; className = "ticker-label";
          if (radiogovNewsList && radiogovNewsList.length > 0) {
            const rgItem = radiogovNewsList[currentRadioGovIndex % radiogovNewsList.length];
            currentRadioGovIndex = (currentRadioGovIndex + 1) % radiogovNewsList.length;
            const rgText = typeof rgItem === 'string' ? rgItem : (rgItem.title || '');
            if (rgText) {
              items = [
                `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${rgText}</strong></div>`
              ];
            }
          }
          break;
        }
        case 'autoesporte_noticias': {
          label = "CARROS & MOTOS"; className = "ticker-label";
          if (autoesporteNewsList.length > 0) {
            const autoItem = autoesporteNewsList[currentAutoesporteIndex % autoesporteNewsList.length];
            currentAutoesporteIndex = (currentAutoesporteIndex + 1) % autoesporteNewsList.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${autoItem.title}</strong></div>`
            ];
          }
          break;
        }
        case 'radio2_noticias': {
          label = "RÁDIO 2 NOTÍCIAS"; className = "ticker-label";
          if (radio2NewsList.length > 0) {
            const r2Item = radio2NewsList[currentRadio2Index % radio2NewsList.length];
            currentRadio2Index = (currentRadio2Index + 1) % radio2NewsList.length;
            items = [
              `<div class="ticker-item"><span style="color:#ffffff; font-weight:700;">${r2Item.title}</span></div>`
            ];
          }
          break;
        }
        case 'clickbus_promocoes': {
          label = "CLICKBUS"; className = "ticker-label lbl-data";
          const cbList = (clickbusPromosList && clickbusPromosList.length > 0) ? clickbusPromosList : CLICKBUS_PROMOCOES_DATA;
          if (cbList && cbList.length > 0) {
            const cb = cbList[currentClickbusIndex % cbList.length];
            currentClickbusIndex = (currentClickbusIndex + 1) % cbList.length;
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow);">${escapeTickerText(cb.trecho)} — ${escapeTickerText(cb.preco)}</strong> <span style="color:#ffffff; font-weight:600;">(${escapeTickerText(cb.viacao)}) — Passagens promocionais saindo de São Paulo na ClickBus!</span></div>`
            ];
          }
          break;
        }
        case 'etiqueta_social': {
          label = "BOA CONVIVÊNCIA"; className = "ticker-label lbl-data";
          if (ETIQUETA_SOCIAL_DATA.length > 0) {
            const etiquetaItem = ETIQUETA_SOCIAL_DATA[currentEtiquetaIndex % ETIQUETA_SOCIAL_DATA.length];
            currentEtiquetaIndex = (currentEtiquetaIndex + 1) % ETIQUETA_SOCIAL_DATA.length;
            items = [
              `<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">${etiquetaItem}</span></div>`
            ];
          }
          break;
        }
        case 'gospel_news':
          label = "NOTÍCIAS GOSPEL"; className = "ticker-label";
          if (gospelNewsPool.length > 0) {
            items = [gospelNewsPool[currentGospelNewsIndex % gospelNewsPool.length]];
            currentGospelNewsIndex++;
          }
          break;
        case 'devocional':
          label = "DEVOCIONAL"; className = "ticker-label lbl-data";
          if (devocionalDoDia) {
            const cleanTitle = (devocionalDoDia.title || '')
              .replace(/^(?:DEVOCIONAL\s+DO\s+DIA|PRESENTE\s+DI[ÁA]RIO(?:\s*\([^)]*\))?)\s*[-—:]*\s*/i, '')
              .trim();
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:8px;">${cleanTitle || devocionalDoDia.title}:</strong> <span style="color:#ffffff; font-weight:700;">${devocionalDoDia.verse}</span> <span style="color:rgba(255,255,255,0.85); margin-left:6px; font-weight:600;">${devocionalDoDia.reflection}</span></div>`
            ];
          }
          break;
        case 'fotmob_news':
          label = "FUTEBOL"; className = "ticker-label lbl-placar";
          if (fotmobNewsList.length > 0) {
            const noticia = fotmobNewsList[fotmobNewsIndex % fotmobNewsList.length];
            fotmobNewsIndex = (fotmobNewsIndex + 1) % fotmobNewsList.length;
            const tituloFotmob = noticia.title || noticia.lead || '';
            items = [
              `<div class="ticker-item"><span class="portal-badge-fotmob" style="background:#009c3b; color:#fff; font-weight:900; padding:2px 7px; border-radius:4px; font-size:10px; margin-right:6px;">FUTEBOL</span> <span style="color:#ffffff; font-weight:600;">${tituloFotmob}</span></div>`
            ];
          }
          break;
        case 'estacao_ano': {
          label = "ESTAÇÃO DO ANO"; className = "ticker-label lbl-clima";
          const seasonInfo = getBrazilSeasonLedInfo();
          const sName = seasonInfo.seasonName;
          let seasonSvg = '';
          if (sName === 'VERÃO') {
            seasonSvg = '<svg class="ticker-season-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffd700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><circle cx="12" cy="12" r="4" fill="#ffd700"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
          } else if (sName === 'OUTONO') {
            seasonSvg = '<svg class="ticker-season-icon" viewBox="0 0 24 24" width="18" height="18" fill="#fb923c" stroke="#fed7aa" stroke-width="1.5" style="flex-shrink:0;"><path d="M12 2c2 3 6 4 6 9a6 6 0 1 1-12 0c0-5 4-6 6-9z"/><path d="M12 22V10" stroke="#7c2d12" stroke-width="1.8"/></svg>';
          } else if (sName === 'INVERNO') {
            seasonSvg = '<svg class="ticker-season-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" style="flex-shrink:0;"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>';
          } else {
            seasonSvg = '<svg class="ticker-season-icon" viewBox="0 0 24 24" width="18" height="18" fill="#f472b6" stroke="#fde047" stroke-width="1.4" style="flex-shrink:0;"><circle cx="12" cy="6.5" r="3"/><circle cx="17.2" cy="10.5" r="3"/><circle cx="15.2" cy="16.5" r="3"/><circle cx="8.8" cy="16.5" r="3"/><circle cx="6.8" cy="10.5" r="3"/><circle cx="12" cy="12" r="2.6" fill="#ffd700"/></svg>';
          }
          items = [
            `<div class="ticker-item ticker-keep-markup ticker-season-item" style="display:inline-flex; align-items:center; gap:8px;">` +
              seasonSvg +
              `<strong style="color:var(--yellow); font-weight:900;">${escapeTickerText(sName)}:</strong>` +
              `<span style="color:#ffffff; font-weight:700;">${escapeTickerText(seasonInfo.phrase)}</span>` +
            `</div>`
          ];
          break;
        }
        case 'saude': {
          label = "SAÚDE"; className = "ticker-label lbl-clima";
          if (SAUDE_PREVENCAO_EXERCICIOS.length > 0) {
            let saudeItem = SAUDE_PREVENCAO_EXERCICIOS[currentSaudeIndex % SAUDE_PREVENCAO_EXERCICIOS.length];
            currentSaudeIndex = (currentSaudeIndex + 1) % SAUDE_PREVENCAO_EXERCICIOS.length;
            saudeItem = saudeItem.replace(/^(?:SA[ÚU]DE\s*&\s*BEM[- ]ESTAR|PREVEN[ÇC][ÃA]O\s*&\s*SA[ÚU]DE)\s*:\s*/i, '').trim();
            items = [
              `<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">${saudeItem}</span></div>`
            ];
          }
          break;
        }
        case 'moda': {
          label = "MODA"; className = "ticker-label lbl-data";
          if (ESTILO_E_MODA.length > 0) {
            // Atualiza todo dia com base no dia do ano (evitando ficar preso no mesmo texto)
            const dailyModaIdx = (getDayOfYear() + 1) % ESTILO_E_MODA.length;
            let modaItem = ESTILO_E_MODA[dailyModaIdx];
            modaItem = modaItem.replace(/^MODA\s*&\s*ESTILO:\s*/i, '').trim();
            items = [
              `<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">${modaItem}</span></div>`
            ];
          }
          break;
        }
        case 'vendas': {
          label = "VENDAS"; className = "ticker-label lbl-data";
          if (PRODUTOS_VENDAS_DATA.length > 0) {
            const prod = PRODUTOS_VENDAS_DATA[currentVendasIndex % PRODUTOS_VENDAS_DATA.length];
            currentVendasIndex = (currentVendasIndex + 1) % PRODUTOS_VENDAS_DATA.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff;">${prod.nome}</strong> — <span style="color:var(--green-glow); font-weight:900; margin-right:6px;">${prod.precoPor}</span> <span style="color:#ffffff; font-weight:600;">(${prod.descontoBadge}) — ${prod.descricao}. Adquira agora pelo WhatsApp oficial!</span></div>`
            ];
          }
          break;
        }
        case 'oferta_atacadao': {
          const fallbackPromoImg = 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80';
          if (offersCycleStage === 'sadia' && sadiaProdutosList.length > 0) {
            label = "PRODUTOS SADIA"; className = "ticker-label lbl-placar";
            const prod = sadiaProdutosList[currentSadiaProdIdx % sadiaProdutosList.length];
            const nextIdx = (currentSadiaProdIdx + 1) % sadiaProdutosList.length;
            currentSadiaProdIdx = nextIdx;
            if (nextIdx === 0) {
              offersCycleStage = perdigaoProdutosList.length > 0 ? 'perdigao' : 'atacadao';
            }
            const imgSrc = prod.imagem ? `/api/image-proxy?url=${encodeURIComponent(prod.imagem)}` : fallbackPromoImg;
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; box-shadow:0 1px 4px rgba(0,0,0,0.35); flex-shrink:0; vertical-align:middle;">` +
                  `<img src="${imgSrc}" alt="${escapeTickerText(prod.nome)}" class="ticker-oferta-img" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:contain; border-radius:4px; display:block;" onerror="this.onerror=null; this.src='${fallbackPromoImg}'" />` +
                `</span>` +
                `<strong style="color:#ffffff;">${escapeTickerText(prod.nome)}:</strong> ` +
                `<span style="color:var(--green-glow); font-weight:900; margin:0 4px;">${escapeTickerText(prod.valor)}</span>` +
                `<span style="color:#fde047; font-weight:700;">• Onde comprar: ${escapeTickerText(prod.ondeComprar)}</span>` +
              `</div>`
            ];
            break;
          }
          if (offersCycleStage === 'perdigao' && perdigaoProdutosList.length > 0) {
            label = "PRODUTOS PERDIGÃO"; className = "ticker-label lbl-placar";
            const prod = perdigaoProdutosList[currentPerdigaoProdIdx % perdigaoProdutosList.length];
            const nextIdx = (currentPerdigaoProdIdx + 1) % perdigaoProdutosList.length;
            currentPerdigaoProdIdx = nextIdx;
            if (nextIdx === 0) {
              offersCycleStage = 'atacadao';
            }
            const imgSrc = prod.imagem ? `/api/image-proxy?url=${encodeURIComponent(prod.imagem)}` : fallbackPromoImg;
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; box-shadow:0 1px 4px rgba(0,0,0,0.35); flex-shrink:0; vertical-align:middle;">` +
                  `<img src="${imgSrc}" alt="${escapeTickerText(prod.nome)}" class="ticker-oferta-img" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:contain; border-radius:4px; display:block;" onerror="this.onerror=null; this.src='${fallbackPromoImg}'" />` +
                `</span>` +
                `<strong style="color:#ffffff;">${escapeTickerText(prod.nome)}:</strong> ` +
                `<span style="color:var(--green-glow); font-weight:900; margin:0 4px;">${escapeTickerText(prod.valor)}</span>` +
                `<span style="color:#fde047; font-weight:700;">• Onde comprar: ${escapeTickerText(prod.ondeComprar)}</span>` +
              `</div>`
            ];
            break;
          }
          label = "OFERTA ATACADÃO"; className = "ticker-label lbl-placar";
          if (ATACADAO_PROMOCOES_DATA.length > 0) {
            const promo = ATACADAO_PROMOCOES_DATA[currentAtacadaoIndex % ATACADAO_PROMOCOES_DATA.length];
            const nextIdx = (currentAtacadaoIndex + 1) % ATACADAO_PROMOCOES_DATA.length;
            currentAtacadaoIndex = nextIdx;
            if (nextIdx === 0) {
              offersCycleStage = sadiaProdutosList.length > 0 ? 'sadia' : (perdigaoProdutosList.length > 0 ? 'perdigao' : 'atacadao');
            }
            const precoDeTexto = (promo.precoDe && promo.precoDe !== 'undefined' && promo.precoDe !== promo.precoPor) ? ` (De: ${promo.precoDe})` : '';
            const promoImgSrc = promo.imagem || fallbackPromoImg;
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; box-shadow:0 1px 4px rgba(0,0,0,0.35); flex-shrink:0; vertical-align:middle; margin-right:6px;">` +
                  `<img src="${promoImgSrc}" alt="${promo.nome}" class="ticker-oferta-img" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:contain; border-radius:4px; display:block;" onerror="this.onerror=null; this.src='${fallbackPromoImg}'" />` +
                `</span>` +
                `<strong style="color:#ffffff;">${promo.nome}:</strong> ` +
                `<span style="color:var(--green-glow); font-weight:900; margin:0 6px;">${promo.precoPor}</span>` +
                `<span style="color:#ffffff; font-weight:600;">${precoDeTexto}. Oferta imperdível no Atacadão!</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'viagens_promocoes':
          label = "VIAGENS"; className = "ticker-label lbl-data";
          if (viagensPromocoesList.length > 0) {
            const viagem = viagensPromocoesList[currentViagensIndex % viagensPromocoesList.length];
            currentViagensIndex = (currentViagensIndex + 1) % viagensPromocoesList.length;
            const detTexto = viagem.detalhe ? ` — ${viagem.detalhe}` : '';
            items = [
              `<div class="ticker-item"><span style="background:#0284c7; color:#fff; font-weight:900; padding:2px 7px; border-radius:4px; font-size:10.5px; margin-right:6px;">${viagem.tag || viagem.tempoAtras || 'OFERTA'}</span> <strong style="color:#ffffff;">${viagem.titulo}</strong><span style="color:#e2e8f0; font-weight:600;">${detTexto}</span> <span style="color:var(--yellow); font-weight:700; margin-left:6px;">Confira e garanta sua viagem!</span></div>`
            ];
          }
          break;
        case 'estados_brasil': {
          label = "ESTADO DO DIA"; className = "ticker-label lbl-data";
          if (ESTADOS_BRASIL_ALFABETICO.length > 0) {
            const est = ESTADOS_BRASIL_ALFABETICO[currentEstadosIndex % ESTADOS_BRASIL_ALFABETICO.length];
            currentEstadosIndex = (currentEstadosIndex + 1) % ESTADOS_BRASIL_ALFABETICO.length;
            const bandeiraUrl = BANDEIRAS_ESTADOS_BRASIL[est.uf] || `/estados/${est.uf}.png`;
            items = [
              `<div class="ticker-item ticker-escudo-estado" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<img src="${bandeiraUrl}" alt="Bandeira de ${est.nome}" class="ticker-bandeira-img" style="width:26px; height:18px; object-fit:cover; border-radius:3px; vertical-align:middle; display:inline-block; flex-shrink:0; border:1px solid rgba(255,255,255,0.4); box-shadow:0 1px 3px rgba(0,0,0,0.3);" /> ` +
                `<strong style="color:var(--yellow); font-weight:900;">${est.nome} (${est.uf || est.sigla}) — Capital: ${est.capital}</strong> ` +
                `<span style="color:#ffffff; font-weight:600;">— ${est.caracteristicas}</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'generos_musicais': {
          label = "MÚSICA & HISTÓRIA"; className = "ticker-label lbl-data";
          if (GENEROS_MUSICAIS_HISTORIA_DATA.length > 0) {
            const gItem = GENEROS_MUSICAIS_HISTORIA_DATA[currentGenerosIndex % GENEROS_MUSICAIS_HISTORIA_DATA.length];
            currentGenerosIndex = (currentGenerosIndex + 1) % GENEROS_MUSICAIS_HISTORIA_DATA.length;
            items = [
              `<div class="ticker-item"><span style="color:#ffffff; font-weight:600;">${gItem}</span></div>`
            ];
          }
          break;
        }
        case 'podcasts_destaque': {
          label = "COBERTURA NACIONAL"; className = "ticker-label lbl-placar";
          const podItems = (PODCASTS_ITEMS && PODCASTS_ITEMS.length > 0) ? PODCASTS_ITEMS : podcastDataList;
          if (podItems && podItems.length > 0) {
            const podItem = podItems[currentPodTickerIdx % podItems.length];
            currentPodTickerIdx = (currentPodTickerIdx + 1) % podItems.length;
            const catTag = podItem.categoria ? `<span style="background:rgba(255,215,0,0.2); color:var(--yellow); font-weight:900; padding:2px 7px; border-radius:4px; font-size:10.5px; margin-right:6px;">${podItem.categoria}</span>` : '';
            const metaSuffix = [podItem.autor, podItem.duracao].filter(Boolean).join(' • ');
            items = [
              `<div class="ticker-item">${catTag}<strong style="color:#ffffff;">${podItem.titulo}</strong>${metaSuffix ? ` <span style="color:#94a3b8; font-weight:700; margin-left:6px;">(${metaSuffix})</span>` : ''} <span style="color:var(--green-glow); font-weight:700; margin-left:6px;">— Ouça no menu Podcast!</span></div>`
            ];
          }
          break;
        }
        case 'filmes_destaque': {
          label = "CINEMA & SÉRIES"; className = "ticker-label lbl-data";
          const destaque = getLiveRedeCanaisDestaqueAtual(true);
          const proxiedPoster = `/api/image-proxy?url=${encodeURIComponent(destaque.poster || '')}&title=${encodeURIComponent(destaque.titulo)}&cat=${encodeURIComponent(destaque.categoriaLabel)}`;
          const svgFallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="120" viewBox="0 0 80 120"><rect width="80" height="120" rx="8" fill="#0f172a"/><text x="40" y="64" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffd700" text-anchor="middle">${(destaque.titulo || 'TV').slice(0, 10)}</text></svg>`)}`;
          items = [
            `<div class="ticker-item" style="display:inline-flex; align-items:center; gap:8px;">` +
            `<img src="${proxiedPoster}" alt="${escapeTickerText(destaque.titulo)}" class="ticker-redecanais-cover" style="width:24px; height:34px; object-fit:cover; border-radius:4px; border:1px solid #ffd700; vertical-align:middle; display:inline-block; margin-right:4px;" onerror="this.onerror=null; this.src='${svgFallback}';" />` +
            `<span style="background:linear-gradient(135deg, #009c3b, #002776); color:#ffd700; font-weight:900; padding:2px 8px; border-radius:4px; font-size:11px; text-transform:uppercase; letter-spacing:0.5px;">PARA HOJE INDICAMOS ESSE GRANDE SUCESSO:</span> ` +
            `<strong style="color:#ffffff; font-size:13px;">${escapeTickerText(destaque.titulo.toUpperCase())}</strong> ` +
            `<span style="background:${destaque.categoriaCor}; color:#ffffff; font-weight:800; font-size:10px; padding:2px 6px; border-radius:4px; text-transform:uppercase;">${escapeTickerText(destaque.categoriaLabel)}</span> ` +
            `<span style="color:#e2e8f0; font-weight:600; font-size:12.5px;">— ${escapeTickerText(destaque.sinopse)}</span> ` +
            `<a href="${destaque.url}" target="_blank" rel="noopener noreferrer" style="color:var(--yellow); font-weight:700; text-decoration:underline; margin-left:4px;">[RedeCanais]</a>` +
            `</div>`
          ];
          break;
        }
        case 'guia_curiosidade_dia': {
          label = "CURIOSIDADE DO DIA"; className = "ticker-label lbl-info";
          const list = (guiaDosCuriososLive?.curiosidadesDoDia && guiaDosCuriososLive.curiosidadesDoDia.length > 0)
            ? guiaDosCuriososLive.curiosidadesDoDia
            : GUIA_DOS_CURIOSOS_DATA.curiosidadesDoDia;
          if (list && list.length > 0) {
            const cur = list[currentGuiaCuriosidadeIdx % list.length];
            currentGuiaCuriosidadeIdx = (currentGuiaCuriosidadeIdx + 1) % list.length;
            items = [
              `<div class="ticker-item"><span style="color:#38bdf8; font-weight:900; margin-right:6px;">GUIA DOS CURIOSOS:</span> <span style="color:#ffffff; font-weight:600;">${cur}</span></div>`
            ];
          }
          break;
        }
        case 'guia_fatos_dia': {
          label = "FATOS DO DIA"; className = "ticker-label lbl-hora";
          const list = (guiaDosCuriososLive?.fatosDoDia && guiaDosCuriososLive.fatosDoDia.length > 0)
            ? guiaDosCuriososLive.fatosDoDia
            : GUIA_DOS_CURIOSOS_DATA.fatosDoDia;
          if (list && list.length > 0) {
            const rawFt = list[currentGuiaFatosIdx % list.length] || '';
            currentGuiaFatosIdx = (currentGuiaFatosIdx + 1) % list.length;
            const ft = rawFt
              .replace(/^HISTÓRIA\s*&\s*FATOS\s*:?\s*/i, '')
              .replace(/^FATOS\s+HISTÓRICOS\s+DE\s+HOJE\s*:?\s*/i, '')
              .trim();
            items = [
              `<div class="ticker-item"><span style="color:#ffffff; font-weight:700;">${ft}</span></div>`
            ];
          }
          break;
        }
        case 'guia_hoje_dia': {
          label = "HOJE É DIA..."; className = "ticker-label lbl-data";
          const hojeSP = new Date();
          const partes = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' }).format(hojeSP).split('/');
          const chaveHoje = partes.length === 2 ? `${partes[0]}/${partes[1]}` : `${String(hojeSP.getDate()).padStart(2, '0')}/${String(hojeSP.getMonth() + 1).padStart(2, '0')}`;
          const efemHoje = efemeridesData[chaveHoje];
          const liveHoje = guiaDosCuriososLive?.hojeEDia && guiaDosCuriososLive.hojeEDia.length > 0 ? guiaDosCuriososLive.hojeEDia : [];
          const list = liveHoje.length > 0 ? liveHoje : (efemHoje && efemHoje.length > 0 ? efemHoje : [`Hoje (${chaveHoje}) na Rádio Brasil Líder FM`]);
          const hd = list[currentGuiaHojeEDiaIdx % list.length];
          currentGuiaHojeEDiaIdx = (currentGuiaHojeEDiaIdx + 1) % list.length;
          items = [
            `<div class="ticker-item"><span style="color:var(--green-glow); font-weight:900; margin-right:6px;">COMEMORAÇÕES:</span> <span style="color:#ffffff; font-weight:700;">${hd}</span></div>`
          ];
          break;
        }
        case 'guia_abobrinhas': {
          label = "ABOBRINHAS DO DIA"; className = "ticker-label lbl-economia";
          const list = (guiaDosCuriososLive?.abobrinhasDoDia && guiaDosCuriososLive.abobrinhasDoDia.length > 0)
            ? guiaDosCuriososLive.abobrinhasDoDia
            : GUIA_DOS_CURIOSOS_DATA.abobrinhasDoDia;
          if (list && list.length > 0) {
            const ab = list[currentGuiaAbobrinhaIdx % list.length];
            currentGuiaAbobrinhaIdx = (currentGuiaAbobrinhaIdx + 1) % list.length;
            items = [
              `<div class="ticker-item"><span style="color:#fbbf24; font-weight:900; margin-right:6px;">VOCÊ SABIA?</span> <span style="color:#ffffff; font-weight:600;">${ab}</span></div>`
            ];
          }
          break;
        }
        case 'guia_pergunta_curiosa': {
          label = "PERGUNTA CURIOSA"; className = "ticker-label lbl-clima";
          const list = (guiaDosCuriososLive?.perguntasCuriosas && guiaDosCuriososLive.perguntasCuriosas.length > 0)
            ? guiaDosCuriososLive.perguntasCuriosas
            : GUIA_DOS_CURIOSOS_DATA.perguntasCuriosas;
          if (list && list.length > 0) {
            const pq = list[currentGuiaPerguntaIdx % list.length];
            currentGuiaPerguntaIdx = (currentGuiaPerguntaIdx + 1) % list.length;
            items = [
              `<div class="ticker-item"><span style="color:#67e8f9; font-weight:900; margin-right:6px;">RESPOSTA CURIOSA:</span> <span style="color:#ffffff; font-weight:600;">${pq}</span></div>`
            ];
          }
          break;
        }
        case 'guia_aniversarios': {
          label = "ANIVERSÁRIOS"; className = "ticker-label lbl-data";
          const hoje = new Date();
          const partes = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' }).format(hoje).split('/');
          const chave = partes.length === 2 ? `${partes[0]}/${partes[1]}` : `${String(hoje.getDate()).padStart(2, '0')}/${String(hoje.getMonth() + 1).padStart(2, '0')}`;
          const list = (aniversariantesData && aniversariantesData[chave]) || GUIA_DOS_CURIOSOS_DATA.aniversarios;
          if (list && list.length > 0) {
            const an = list[currentGuiaNiverIdx % list.length];
            currentGuiaNiverIdx = (currentGuiaNiverIdx + 1) % list.length;
            items = [
              `<div class="ticker-item"><span style="color:var(--yellow); font-weight:900; margin-right:6px;">PARABÉNS HOJE:</span> <strong style="color:#ffffff;">${an}</strong></div>`
            ];
          }
          break;
        }
        case 'fotmob_tv': {
          label = "FUTEBOL NA TV"; className = "ticker-label lbl-placar";
          const sourceTv = (cachedTvGuideList && cachedTvGuideList.length > 0)
            ? cachedTvGuideList
            : (window.todasAsPartidasParaBusca || []).map((ev: any) => {
                const h = ev.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'home');
                const a = ev.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'away');
                const st = ev.status?.type?.state;
                return h && a ? {
                  league: ev.leagueName || 'Futebol',
                  time: ev.horaInicio || '',
                  homeName: h.team?.displayName || '',
                  awayName: a.team?.displayName || '',
                  homeLogo: h.team?.logo || '',
                  awayLogo: a.team?.logo || '',
                  homeScore: parseInt(h.score || '0', 10) || 0,
                  awayScore: parseInt(a.score || '0', 10) || 0,
                  isLive: st === 'in',
                  isFinished: st === 'post',
                  status: st === 'in' ? 'AO VIVO' : (st === 'post' ? 'ENCERRADO' : 'HOJE'),
                  isIntervalo: false
                } : null;
              }).filter(Boolean);

          if (sourceTv && sourceTv.length > 0) {
            const nowMinutes = getSaoPauloNowMinutes();
            const parseTimeToMins = (t: string) => {
              if (!t) return 9999;
              const cl = t.replace(/[^0-9:]/g, '').split(':');
              return cl.length === 2 ? parseInt(cl[0], 10) * 60 + parseInt(cl[1], 10) : 9999;
            };

            let validTvMatches = sourceTv.filter((m: any) => {
              if (m.isFinished || m.status === 'ENCERRADO') return false;
              const isLive = Boolean(m.isLive || m.status === 'AO VIVO' || m.isIntervalo);
              if (!isLive) {
                const mMins = parseTimeToMins(m.time);
                if (mMins >= 0 && mMins < 9999 && nowMinutes > mMins) return false;
              }
              return true;
            });

            if (validTvMatches.length === 0) {
              validTvMatches = sourceTv.slice(0, 12);
            }

            const orderedList = [...validTvMatches].sort((a: any, b: any) => {
              const aLive = Boolean(a.isLive || a.status === 'AO VIVO' || a.isIntervalo);
              const bLive = Boolean(b.isLive || b.status === 'AO VIVO' || b.isIntervalo);
              if (aLive && !bLive) return -1;
              if (!aLive && bLive) return 1;
              return parseTimeToMins(a.time) - parseTimeToMins(b.time);
            });

            const g = orderedList[currentTvGuideIndex % orderedList.length];
            currentTvGuideIndex++;

            const isLiveMatch = Boolean(g.isLive || g.status === 'AO VIVO' || g.isIntervalo);
            const gMins = parseTimeToMins(g.time);
            const gDiff = gMins - nowMinutes;
            let avisoTempoHtml = '';
            if (isLiveMatch) {
              avisoTempoHtml = `<span style="background:#ff1744; color:#ffffff; font-weight:900; font-size:11px; padding:2px 8px; border-radius:4px; text-transform:uppercase; margin-right:4px;">AO VIVO</span>`;
            } else if (g.isFinished || g.status === 'ENCERRADO') {
              avisoTempoHtml = `<span style="background:rgba(255,255,255,0.2); color:#ffffff; font-weight:900; font-size:10.5px; padding:2px 8px; border-radius:4px; text-transform:uppercase; margin-right:4px;">FINAL</span>`;
            } else if (gDiff === 0) {
              avisoTempoHtml = `<span style="background:#ff1744; color:#ffffff; font-weight:900; font-size:11px; padding:2px 8px; border-radius:4px; text-transform:uppercase; border:1px solid #ffffff; margin-right:4px;">COMEÇOU AGORA (${g.time})</span>`;
            } else if (gDiff === 5) {
              avisoTempoHtml = `<span style="background:#ff1744; color:#ffffff; font-weight:900; font-size:11px; padding:2px 8px; border-radius:4px; text-transform:uppercase; border:1px solid rgba(255,255,255,0.4); margin-right:4px;">VAI COMEÇAR EM 5 MINUTOS</span>`;
            }

            const hLogo = resolveTeamLogo(g.homeName, g.homeLogo) || getFallbackShieldSvg(g.homeName);
            const aLogo = resolveTeamLogo(g.awayName, g.awayLogo) || getFallbackShieldSvg(g.awayName);
            const hEsc = escapeTickerText(g.homeName);
            const aEsc = escapeTickerText(g.awayName);
            const showScore = (isLiveMatch || g.isFinished || g.status === 'ENCERRADO') && g.homeScore !== null && g.homeScore !== undefined && g.awayScore !== null && g.awayScore !== undefined;
            const scoreMid = showScore
              ? `<strong style="color:var(--yellow); font-weight:900; font-size:13.5px; margin:0 6px;">${g.homeScore} x ${g.awayScore}</strong>`
              : `<strong style="color:var(--yellow); font-weight:900; font-size:12px; margin:0 6px;">${g.time || 'x'}</strong>`;

            items = [
              `<div class="ticker-item tv-guide-ticker-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                avisoTempoHtml +
                `<span style="background:rgba(0,156,59,0.25); color:var(--yellow); font-weight:900; font-size:11px; padding:2px 8px; border-radius:4px; text-transform:uppercase; border:1px solid rgba(255,215,0,0.3);">${g.league || 'FUTEBOL'}</span>` +
                `<span style="display:inline-flex; align-items:center; gap:6px;"><img class="ticker-team-shield" data-team="${hEsc}" src="${hLogo}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain; vertical-align:middle; display:inline-block;" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')" /><strong style="color:#ffffff;">${hEsc}</strong></span>` +
                scoreMid +
                `<span style="display:inline-flex; align-items:center; gap:6px;"><img class="ticker-team-shield" data-team="${aEsc}" src="${aLogo}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain; vertical-align:middle; display:inline-block;" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')" /><strong style="color:#ffffff;">${aEsc}</strong></span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'noticias':
          label = "NOTÍCIAS"; className = "ticker-label";
          if (allNewsPool.length > 0) {
            items = [allNewsPool[currentNewsIndex % allNewsPool.length]];
            currentNewsIndex = (currentNewsIndex + 1) % allNewsPool.length;
          }
          break;
        case 'billboard_noticias': {
          label = "BILLBOARD NOTÍCIAS"; className = "ticker-label lbl-musica";
          if (billboardNewsList.length > 0) {
            const bItem = billboardNewsList[currentBillboardNewsIndex % billboardNewsList.length];
            currentBillboardNewsIndex = (currentBillboardNewsIndex + 1) % billboardNewsList.length;
            const cleanBTitle = (bItem.title || '').replace(/^Billboard\s+Brasil:\s*/i, '');
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff;">${cleanBTitle}</strong></div>`
            ];
          }
          break;
        }
        case 'billboard_agendas': {
          label = "BILLBOARD AGENDAS"; className = "ticker-label lbl-data";
          if (billboardAgendasList.length > 0) {
            const aItem = billboardAgendasList[currentBillboardAgendasIndex % billboardAgendasList.length];
            currentBillboardAgendasIndex = (currentBillboardAgendasIndex + 1) % billboardAgendasList.length;
            const cleanATitle = (aItem.title || '').replace(/^Agenda\s+Billboard:\s*/i, '');
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff;">${cleanATitle}</strong></div>`
            ];
          }
          break;
        }
        case 'cetsp_transito':
          label = "TRÂNSITO SP"; className = "ticker-label lbl-clima";
          if (cetspTransitoItems.length > 0) {
            items = cetspTransitoItems;
          }
          break;
        case 'cetsp_noticias':
          label = "CET-SP"; className = "ticker-label lbl-placar";
          if (cetspNoticiasItems.length > 0) {
            items = [cetspNoticiasItems[currentCetNewsIndex % cetspNoticiasItems.length]];
            currentCetNewsIndex++;
          }
          break;
        case 'agenciasp_noticias':
          label = "NOTÍCIAS SP"; className = "ticker-label lbl-data";
          if (agenciaspNoticiasItems.length > 0) {
            const rawAg = agenciaspNoticiasItems[currentAgenciaSpIdx % agenciaspNoticiasItems.length];
            currentAgenciaSpIdx = (currentAgenciaSpIdx + 1) % agenciaspNoticiasItems.length;
            items = [rawAg.replace(/AGÊNCIA\s+SP\s*(\([^)]*\))?\s*:?\s*/gi, '')];
          }
          break;
        case 'curiosidades':
          label = "CURIOSIDADES"; className = "ticker-label lbl-data";
          if (curiosidadesItems.length > 0) {
            items = [curiosidadesItems[currentCuriosidadeIndex % curiosidadesItems.length]];
            currentCuriosidadeIndex++;
          }
          break;
        case 'clima_norte':
          label = "CLIMA TEMPO"; className = "ticker-label lbl-clima";
          items = weatherDataByRegion.norte || [];
          break;
        case 'clima_nordeste':
          label = "CLIMA TEMPO"; className = "ticker-label lbl-clima";
          items = weatherDataByRegion.nordeste || [];
          break;
        case 'clima_centrooeste':
          label = "CLIMA TEMPO"; className = "ticker-label lbl-clima";
          items = weatherDataByRegion.centrooeste || [];
          break;
        case 'clima_sudeste':
          label = "CLIMA TEMPO"; className = "ticker-label lbl-clima";
          items = weatherDataByRegion.sudeste || [];
          break;
        case 'clima_sul':
          label = "CLIMA TEMPO"; className = "ticker-label lbl-clima";
          items = weatherDataByRegion.sul || [];
          break;
        case 'jogos_penaltis':
          label = "PÊNALTIS"; className = "ticker-label lbl-intervalo";
          items = penaltisQueue; break;
        case 'data_dia':
          label = "HOJE DIA"; className = "ticker-label lbl-data";
          items = dataDiaPool; break;
        case 'dia_comemorativo': {
          // Regra do Usuário: exibir somente a partir de 01 de Dezembro (hoje 30/11 não exibe)
          let mesSp = 0;
          let diaSp = '';
          try {
            const spYmd = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date()).split('-');
            if (spYmd.length === 3) {
              mesSp = parseInt(spYmd[1], 10);
              diaSp = spYmd[2].padStart(2, '0');
            }
          } catch {}
          if (mesSp === 12 && diaSp && DEZEMBRO_DIAS_COMEMORATIVOS[diaSp]?.length) {
            label = "DIA COMEMORATIVO"; className = "ticker-label lbl-data";
            const lista = DEZEMBRO_DIAS_COMEMORATIVOS[diaSp];
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:900; margin-right:6px;">${diaSp} DE DEZEMBRO:</strong> <span style="color:#ffffff; font-weight:700;">${lista.join(' • ')}</span></div>`
            ];
          }
          break;
        }
        case 'hora': {
          // Regra do Usuário: "HORA CERTA NAO PASSOU QUAL FOI O ERRO ARRUMA NO LETREIRO"
          label = "HORA CERTA"; className = "ticker-label lbl-hora";
          const agoraHora = new Date();
          const horaBrasilia = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
          }).format(agoraHora);
          items = [
            `<div class="ticker-item" id="tickerLiveClock"><strong style="color:var(--yellow);">HORÁRIO OFICIAL DE BRASÍLIA:</strong> <strong style="color:#ffffff; font-size:14px; margin:0 6px;">${horaBrasilia}</strong> — Sintonizado na <strong style="color:var(--green-glow);">Rádio Brasil Líder FM • Ao Vivo 24 Horas!</strong></div>`
          ];
          break;
        }
        case 'tudogostoso_receita': {
          label = "RECEITA DO DIA"; className = "ticker-label lbl-data";
          const recList = (tudogostosoLiveList && tudogostosoLiveList.length > 0) ? tudogostosoLiveList : null;
          const rec = recList
            ? recList[Math.abs(getDayOfYear() % recList.length)]
            : getReceitaTudoGostosoAtual();
          const detalhes = [
            rec.tempoPreparo ? `Preparo: ${rec.tempoPreparo}` : '',
            rec.rendimento ? `Rende: ${rec.rendimento}` : ''
          ].filter(Boolean).join(' • ');
          const extraDesc = [detalhes, rec.ingredientesResumo].filter(Boolean).join('. ');
          const recHref = rec.link || 'https://www.tudogostoso.com.br/receitas';
          items = [
            `<div class="ticker-item"><a href="${recHref}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:var(--yellow); font-weight:800;">${rec.nome}</strong>${extraDesc ? ` — <span style="color:#ffffff; font-weight:600;">${extraDesc}</span>` : ''}</a></div>`
          ];
          break;
        }
        case 'wgospel_saude_urgente': {
          label = "SAÚDE URGENTE"; className = "ticker-label lbl-clima";
          if (wgospelSaudeList.length > 0) {
            const it = wgospelSaudeList[currentWgospelSaudeIdx % wgospelSaudeList.length];
            currentWgospelSaudeIdx = (currentWgospelSaudeIdx + 1) % wgospelSaudeList.length;
            const tit = it.title || it.titulo || '';
            const resTxt = it.summary || it.resumo || '';
            const resumoHtml = resTxt ? ` — <span style="color:#e2e8f0; font-weight:600;">${resTxt}</span>` : '';
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.wgospel.com/saudeurgente/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:800;">${tit}</strong>${resumoHtml}</a></div>`
            ];
          }
          break;
        }
        case 'wgospel_tempo_refletir': {
          label = "TEMPO DE REFLETIR"; className = "ticker-label lbl-data";
          if (wgospelReflexaoList.length > 0) {
            const it = wgospelReflexaoList[currentWgospelReflexaoIdx % wgospelReflexaoList.length];
            currentWgospelReflexaoIdx = (currentWgospelReflexaoIdx + 1) % wgospelReflexaoList.length;
            const tit = it.title || it.titulo || '';
            const resTxt = it.summary || it.resumo || '';
            const resumoHtml = resTxt ? ` — <span style="color:#e2e8f0; font-weight:600;">${resTxt}</span>` : '';
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.wgospel.com/tempoderefletir/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:var(--yellow); font-weight:800;">${tit}</strong>${resumoHtml}</a></div>`
            ];
          }
          break;
        }
        case 'icarros_noticias': {
          label = "ICARROS"; className = "ticker-label";
          if (icarrosNewsList.length > 0) {
            const it = icarrosNewsList[currentIcarrosIdx % icarrosNewsList.length];
            currentIcarrosIdx = (currentIcarrosIdx + 1) % icarrosNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.icarros.com.br/noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${it.title}</strong></a></div>`
            ];
          }
          break;
        }
        case 'webmotors_carros': {
          label = "WEBMOTORS SP"; className = "ticker-label lbl-economia";
          if (webmotorsCarrosList.length > 0) {
            const car = webmotorsCarrosList[currentWebmotorsIdx % webmotorsCarrosList.length];
            currentWebmotorsIdx = (currentWebmotorsIdx + 1) % webmotorsCarrosList.length;
            const carImgSrc = car.imagem || '';
            const carImgHtml = carImgSrc
              ? `<img src="${carImgSrc}" alt="" class="ticker-car-img" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`
              : '';
            const modeloFull = [car.titulo || car.modelo, car.versao].filter(Boolean).join(' ');
            const cidadeTxt = car.cidade
              ? (car.cidade.toUpperCase().includes('SP') ? car.cidade : `${car.cidade} - SP`)
              : 'São Paulo - SP';
            const detalhesCar = [car.ano, car.km, cidadeTxt].filter(Boolean).join(' • ');
            const carHref = car.link || 'https://www.webmotors.com.br/carros-usados/sp/precoate.150000';
            items = [
              `<div class="ticker-item ticker-car-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                carImgHtml +
                `<a href="${carHref}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none; display:inline-flex; align-items:center; gap:6px;">` +
                  `<strong style="color:#ffffff; font-weight:800;">${modeloFull}</strong>` +
                  (car.preco ? `<span style="background:rgba(0,156,59,0.35); border:1px solid #00ff88; color:#00ff88; font-weight:900; padding:1px 7px; border-radius:4px; font-size:12px;">${car.preco}</span>` : '') +
                  (detalhesCar ? `<span style="color:#e2e8f0; font-weight:600;">(${detalhesCar})</span>` : '') +
                `</a>` +
              `</div>`
            ];
          }
          break;
        }
        case 'intervalo':
          label = "NO INTERVALO"; className = "ticker-label lbl-intervalo";
          if (placarIntervalo.length > 0) {
            items = placarIntervalo.map((ev: any) => {
              const m = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'home');
              const v = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'away');
              const msg = formatTickerMatchScore(m, v);
              return `<div class="ticker-item" style="display:flex;align-items:center;">${msg}</div>`;
            });
          }
          break;
        case 'presente_diario': {
          label = "PRESENTE DIÁRIO"; className = "ticker-label lbl-data";
          const spToday = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          }).format(new Date());
          if (devocionalDoDia && devocionalDoDia.title) {
            const cleanTitle = (devocionalDoDia.title || '')
              .replace(/^(?:DEVOCIONAL\s+DO\s+DIA|PRESENTE\s+DI[ÁA]RIO(?:\s*\([^)]*\))?)\s*[-—:]*\s*/i, '')
              .trim();
            items = [
              `<div class="ticker-item ticker-keep-markup"><span style="background:rgba(255,215,0,0.2); color:var(--yellow); font-weight:900; padding:1px 6px; border-radius:4px; font-size:11px; margin-right:6px;">${escapeTickerText(devocionalDoDia.date || spToday)}</span><strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(cleanTitle || devocionalDoDia.title)}</strong> — <span style="color:#ffffff; font-weight:700;">${escapeTickerText(devocionalDoDia.verse)}</span> ${devocionalDoDia.reflection ? `<span style="color:#e2e8f0; font-weight:600; margin-left:4px;">${escapeTickerText(devocionalDoDia.reflection)}</span>` : ''}</div>`
            ];
          } else {
            const dev = getPresenteDiarioDoDia();
            items = [
              `<div class="ticker-item ticker-keep-markup"><span style="background:rgba(255,215,0,0.2); color:var(--yellow); font-weight:900; padding:1px 6px; border-radius:4px; font-size:11px; margin-right:6px;">${spToday}</span><strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(dev.titulo)}</strong> <span style="color:#ffffff; font-weight:700;">(${escapeTickerText(dev.leituraBiblica)}):</span> <span style="color:#ffffff; font-style:italic;">"${escapeTickerText(dev.versiculoChave)}"</span> — <span style="color:#ffffff; font-weight:600;">${escapeTickerText(dev.mensagem)}</span></div>`
            ];
          }
          break;
        }
        case 'biblioteca_pregador': {
          label = "PREGAÇÕES RECENTES"; className = "ticker-label lbl-data";
          if (bibliotecaPregacoesList.length > 0) {
            const preg = bibliotecaPregacoesList[currentBibliotecaPregIdx % bibliotecaPregacoesList.length];
            currentBibliotecaPregIdx = (currentBibliotecaPregIdx + 1) % bibliotecaPregacoesList.length;
            items = [
              `<div class="ticker-item ticker-keep-markup biblioteca-pregador-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(preg.tema)}</strong>` +
                `<a href="${preg.link}" target="_blank" rel="noopener noreferrer" class="ticker-action-btn" style="text-decoration:none;">Acessar Pregação</a>` +
              `</div>`
            ];
          } else {
            const esb = getBibliotecaPregadorEsbocoAtual();
            items = [
              `<div class="ticker-item ticker-keep-markup biblioteca-pregador-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(esb.titulo)}</strong>` +
                `<a href="${esb.link}" target="_blank" rel="noopener noreferrer" class="ticker-action-btn" style="text-decoration:none;">Acessar Pregação</a>` +
              `</div>`
            ];
          }
          break;
        }
        case 'jogos_faltando_5min':
        case 'futebol_natv_jogos': {
          // Movido do letreiro rolante para o letreiro fixo centralizado de 8 segundos abaixo do Principal
          break;
        }
        case 'espn_noticias': {
          label = "ESPN FUTEBOL"; className = "ticker-label lbl-placar";
          if (espnNewsList.length > 0) {
            const it = espnNewsList[currentEspnIdx % espnNewsList.length];
            currentEspnIdx = (currentEspnIdx + 1) % espnNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.espn.com.br/futebol/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'lance_noticias': {
          label = "LANCE!"; className = "ticker-label lbl-placar";
          if (lanceNewsList.length > 0) {
            const it = lanceNewsList[currentLanceIdx % lanceNewsList.length];
            currentLanceIdx = (currentLanceIdx + 1) % lanceNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.lance.com.br/mais-noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'dazn_noticias': {
          label = "DAZN NEWS"; className = "ticker-label lbl-placar";
          if (daznNewsList.length > 0) {
            const it = daznNewsList[currentDaznIdx % daznNewsList.length];
            currentDaznIdx = (currentDaznIdx + 1) % daznNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.dazn.com/pt-BR/news'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'onefootball_noticias': {
          label = "ONEFOOTBALL"; className = "ticker-label lbl-placar";
          if (onefootballNewsList.length > 0) {
            const it = onefootballNewsList[currentOnefootballIdx % onefootballNewsList.length];
            currentOnefootballIdx = (currentOnefootballIdx + 1) % onefootballNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://onefootball.com/pt-br/inicio'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'ogol_noticias': {
          label = "OGOL NOTÍCIAS"; className = "ticker-label lbl-placar";
          if (ogolNoticiasList.length > 0) {
            const it = ogolNoticiasList[currentOgolNoticiasIdx % ogolNoticiasList.length];
            currentOgolNoticiasIdx = (currentOgolNoticiasIdx + 1) % ogolNoticiasList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.ogol.com.br/noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'ogol_transfers': {
          label = "MERCADO • OGOL"; className = "ticker-label lbl-placar";
          if (ogolTransfersList.length > 0) {
            const tr = ogolTransfersList[currentOgolTransfersIdx % ogolTransfersList.length];
            currentOgolTransfersIdx = (currentOgolTransfersIdx + 1) % ogolTransfersList.length;
            const playerFallbackSvg = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#0f172a"/><circle cx="16" cy="11" r="5" fill="#94a3b8"/><path d="M6 28c1-6 5-9 10-9s9 3 10 9" fill="#94a3b8"/></svg>`)}`;
            const rawPlayerPhoto = tr.playerPhoto || '';
            const pPhotoSrc = rawPlayerPhoto.startsWith('http')
              ? `/api/image-proxy?url=${encodeURIComponent(rawPlayerPhoto)}&title=${encodeURIComponent(tr.playerName)}`
              : (rawPlayerPhoto || playerFallbackSvg);
            const fShieldSrc = tr.fromLogo || getFallbackShieldSvg(tr.fromClub);
            const tShieldSrc = tr.toLogo || getFallbackShieldSvg(tr.toClub);
            const statusTag = tr.feeText || tr.statusLabel || 'Transferência';
            const posBadge = tr.position ? `<span style="color:#93c5fd; font-size:10.5px; font-weight:800;">(${escapeTickerText(tr.position)})</span>` : '';
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:7px;">` +
                `<span style="display:inline-flex; align-items:center; gap:7px; color:inherit;">` +
                  `<img class="ticker-ogol-player-photo" referrerPolicy="no-referrer" src="${pPhotoSrc}" alt="${escapeTickerText(tr.playerName)}" style="width:24px; height:24px; border-radius:50%; object-fit:cover; background:#0f172a; border:1.5px solid #ffdf00;" onerror="this.onerror=null; this.src='${playerFallbackSvg}';" />` +
                  `<strong style="color:#ffffff; font-weight:900;">${escapeTickerText(tr.playerName)}</strong>` +
                  posBadge +
                  `<span style="display:inline-flex; align-items:center; gap:4px;"><img class="ticker-team-shield" src="${fShieldSrc}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain;" onerror="this.style.display='none'" /><span style="color:#cbd5e1; font-weight:700;">${escapeTickerText(tr.fromClub)}</span></span>` +
                  `<span style="color:#ffdf00; font-weight:900; font-size:13px;">➔</span>` +
                  `<span style="display:inline-flex; align-items:center; gap:4px;"><img class="ticker-team-shield" src="${tShieldSrc}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain;" onerror="this.style.display='none'" /><strong style="color:#00ff88; font-weight:800;">${escapeTickerText(tr.toClub)}</strong></span>` +
                  `<span style="background:rgba(255,223,0,0.18); color:#ffdf00; font-size:10px; font-weight:800; padding:1px 6px; border-radius:4px; border:1px solid rgba(255,223,0,0.4);">${escapeTickerText(statusTag)}</span>` +
                `</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'snb_turismo': {
          label = "TURISMO & GASTRONOMIA"; className = "ticker-label lbl-info";
          if (snbTurismoList.length > 0) {
            const it = snbTurismoList[currentSnbTurismoIdx % snbTurismoList.length];
            currentSnbTurismoIdx = (currentSnbTurismoIdx + 1) % snbTurismoList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.sonoticiaboa.com.br/turismo-gastronomia'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'snb_kids': {
          label = "SÓ NOTÍCIA BOA • KIDS"; className = "ticker-label lbl-data";
          if (snbKidsList.length > 0) {
            const it = snbKidsList[currentSnbKidsIdx % snbKidsList.length];
            currentSnbKidsIdx = (currentSnbKidsIdx + 1) % snbKidsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.sonoticiaboa.com.br/kids'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'snb_boas_acoes': {
          label = "BOAS AÇÕES"; className = "ticker-label lbl-clima";
          if (snbBoasAcoesList.length > 0) {
            const it = snbBoasAcoesList[currentSnbBoasAcoesIdx % snbBoasAcoesList.length];
            currentSnbBoasAcoesIdx = (currentSnbBoasAcoesIdx + 1) % snbBoasAcoesList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.sonoticiaboa.com.br/boas-acoes'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'brasil_paralelo': {
          label = "BRASIL PARALELO"; className = "ticker-label";
          if (brasilParaleloList.length > 0) {
            const it = brasilParaleloList[currentBrasilParaleloIdx % brasilParaleloList.length];
            currentBrasilParaleloIdx = (currentBrasilParaleloIdx + 1) % brasilParaleloList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.brasilparalelo.com.br/noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'canal_rural_noticias': {
          label = "CANAL RURAL"; className = "ticker-label lbl-clima";
          if (canalRuralNoticiasList.length > 0) {
            const it = canalRuralNoticiasList[currentCanalRuralNoticiasIdx % canalRuralNoticiasList.length];
            currentCanalRuralNoticiasIdx = (currentCanalRuralNoticiasIdx + 1) % canalRuralNoticiasList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.canalrural.com.br/ultimas-noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'canal_rural_cotacoes': {
          label = "COTAÇÕES AGRO"; className = "ticker-label lbl-economia";
          if (canalRuralCotacoesList.length > 0) {
            const batch: string[] = [];
            const takeCount = Math.min(3, canalRuralCotacoesList.length);
            for (let k = 0; k < takeCount; k++) {
              const q = canalRuralCotacoesList[(currentCanalRuralCotacoesIdx + k) % canalRuralCotacoesList.length];
              const trendLower = (q.trend || '').toLowerCase();
              const trendBg = trendLower.includes('alta')
                ? 'rgba(0,200,83,0.22); color:#00ff88; border:1px solid rgba(0,255,136,0.4)'
                : (trendLower.includes('baixa')
                  ? 'rgba(255,23,68,0.22); color:#ff6b81; border:1px solid rgba(255,23,68,0.45)'
                  : 'rgba(255,215,0,0.18); color:#ffdf00; border:1px solid rgba(255,215,0,0.4)');
              const iconUrl = q.icon ? `/api/image-proxy?url=${encodeURIComponent(q.icon)}` : '';
              const iconHtml = iconUrl
                ? `<span class="ticker-cotacao-icon-wrap" style="margin-right:6px;"><img src="${iconUrl}" alt="" class="ticker-cotacao-icon" onerror="this.parentElement.style.display='none'" /></span>`
                : '';
              batch.push(
                `<span class="ticker-cotacao-entry" style="display:inline-flex; align-items:center; gap:8px;">` +
                  iconHtml +
                  `<strong style="color:#ffffff; font-weight:800;">${escapeTickerText(q.name)}</strong>` +
                  `<strong style="color:var(--yellow); font-weight:900;">${escapeTickerText(q.price)}</strong>` +
                  `<span style="background:${trendBg}; font-size:10px; font-weight:900; padding:1px 6px; border-radius:4px; text-transform:uppercase;">${escapeTickerText(q.trend)}</span>` +
                `</span>`
              );
            }
            currentCanalRuralCotacoesIdx = (currentCanalRuralCotacoesIdx + takeCount) % canalRuralCotacoesList.length;
            items = [
              `<div class="ticker-item ticker-keep-markup ticker-cotacao-item" style="display:inline-flex; align-items:center; gap:14px;">${batch.join('<span style="color:rgba(255,255,255,0.35); font-weight:700;">•</span>')}</div>`
            ];
          }
          break;
        }
        case 'soledade_noticias': {
          label = "SOLEDADE NOTÍCIAS"; className = "ticker-label";
          if (soledadeNewsList.length > 0) {
            const it = soledadeNewsList[currentSoledadeIdx % soledadeNewsList.length];
            currentSoledadeIdx = (currentSoledadeIdx + 1) % soledadeNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.soledadenoticias.com.br/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'correio24h_noticias': {
          label = "CORREIO 24H"; className = "ticker-label";
          if (correio24hNewsList.length > 0) {
            const it = correio24hNewsList[currentCorreio24hIdx % correio24hNewsList.length];
            currentCorreio24hIdx = (currentCorreio24hIdx + 1) % correio24hNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.correio24horas.com.br/ultimas'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'palcomp3_gospel': {
          label = "TOP GOSPEL"; className = "ticker-label lbl-musica";
          if (topGospelTracksList.length > 0) {
            const t = topGospelTracksList[currentTopGospelIdx % topGospelTracksList.length];
            currentTopGospelIdx = (currentTopGospelIdx + 1) % topGospelTracksList.length;
            const isThisPlaying = activeTickerTrackId === t.id;
            const btnTxt = isThisPlaying ? 'Tocando... (Parar)' : 'Ouvir Agora';
            items = [
              `<div class="ticker-item ticker-keep-markup ticker-special-audio-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span style="color:var(--green-glow); font-weight:900;">Ouça esse grande sucesso gospel:</span> ` +
                `<strong style="color:#ffffff; font-weight:800;">${escapeTickerText(t.artist)}</strong>` +
                `<span style="color:rgba(255,255,255,0.45);">—</span>` +
                `<strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(t.title)}</strong>` +
                `<button type="button" class="ticker-action-btn${isThisPlaying ? ' is-playing' : ''}" data-track-id="${escapeTickerText(t.id)}" data-default-label="Ouvir Agora" onclick="window.playTickerSpecialTrack && window.playTickerSpecialTrack('${escapeTickerText(t.id)}', event)">${btnTxt}</button>` +
              `</div>`
            ];
          }
          break;
        }
        case 'suno_sucessos': {
          label = "SUCESSO ESPECIAL"; className = "ticker-label lbl-musica";
          if (sunoPlaylistTracksList.length > 0) {
            const t = sunoPlaylistTracksList[currentSunoTrackIdx % sunoPlaylistTracksList.length];
            currentSunoTrackIdx = (currentSunoTrackIdx + 1) % sunoPlaylistTracksList.length;
            const isThisPlaying = activeTickerTrackId === t.id;
            const btnTxt = isThisPlaying ? 'Tocando... (Parar)' : 'Ouvir Agora';
            items = [
              `<div class="ticker-item ticker-keep-markup ticker-special-audio-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span style="color:var(--green-glow); font-weight:900;">Ouça agora esse sucesso:</span> ` +
                `<strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(t.title)}</strong>` +
                `<button type="button" class="ticker-action-btn${isThisPlaying ? ' is-playing' : ''}" data-track-id="${escapeTickerText(t.id)}" data-default-label="Ouvir Agora" onclick="window.playTickerSpecialTrack && window.playTickerSpecialTrack('${escapeTickerText(t.id)}', event)">${btnTxt}</button>` +
              `</div>`
            ];
          }
          break;
        }
        case 'os_vigaristas': {
          label = "FRASES ENGRAÇADAS"; className = "ticker-label lbl-info";
          if (osVigaristasList.length > 0) {
            const q = osVigaristasList[currentOsVigaristasIdx % osVigaristasList.length];
            currentOsVigaristasIdx = (currentOsVigaristasIdx + 1) % osVigaristasList.length;
            items = [
              `<div class="ticker-item ticker-keep-markup vigaristas-item"><span style="color:#ffffff; font-weight:700;">"${escapeTickerText(q.quote)}"</span></div>`
            ];
          }
          break;
        }
        case 'noticias_tv_todas': {
          label = "NOTÍCIAS DA TV"; className = "ticker-label lbl-tv";
          if (noticiasTvTodasList.length > 0) {
            const it = noticiasTvTodasList[currentNoticiasTvTodasIdx % noticiasTvTodasList.length];
            currentNoticiasTvTodasIdx = (currentNoticiasTvTodasIdx + 1) % noticiasTvTodasList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://noticiasdatv.uol.com.br/todas-as-noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'noticias_tv_series': {
          label = "SÉRIES • TV"; className = "ticker-label lbl-info";
          if (noticiasTvSeriesList.length > 0) {
            const it = noticiasTvSeriesList[currentNoticiasTvSeriesIdx % noticiasTvSeriesList.length];
            currentNoticiasTvSeriesIdx = (currentNoticiasTvSeriesIdx + 1) % noticiasTvSeriesList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://noticiasdatv.uol.com.br/canal/series-3'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'noticias_tv_celebridades': {
          label = "CELEBRIDADES"; className = "ticker-label lbl-data";
          if (noticiasTvCelebridadesList.length > 0) {
            const it = noticiasTvCelebridadesList[currentNoticiasTvCelebridadesIdx % noticiasTvCelebridadesList.length];
            currentNoticiasTvCelebridadesIdx = (currentNoticiasTvCelebridadesIdx + 1) % noticiasTvCelebridadesList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://noticiasdatv.uol.com.br/canal/celebridades-5'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'gov_saude_noticias': {
          label = "MINISTÉRIO DA SAÚDE"; className = "ticker-label lbl-clima";
          if (govSaudeNewsList.length > 0) {
            const it = govSaudeNewsList[currentGovSaudeIdx % govSaudeNewsList.length];
            currentGovSaudeIdx = (currentGovSaudeIdx + 1) % govSaudeNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.gov.br/saude/pt-br/assuntos/noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'exame_noticias': {
          label = "EXAME"; className = "ticker-label lbl-economia";
          if (exameNewsList.length > 0) {
            const it = exameNewsList[currentExameIdx % exameNewsList.length];
            currentExameIdx = (currentExameIdx + 1) % exameNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://exame.com/ultimas-noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'wgospel_oracao': {
          label = "ORO POR VOCÊ"; className = "ticker-label lbl-data";
          if (wgospelOracoesList.length > 0) {
            const t = wgospelOracoesList[currentWgospelOracaoIdx % wgospelOracoesList.length];
            currentWgospelOracaoIdx = (currentWgospelOracaoIdx + 1) % wgospelOracoesList.length;
            const isThisPlaying = activeTickerTrackId === t.id;
            const btnTxt = isThisPlaying ? 'Tocando... (Parar)' : 'Ouvir Agora';
            items = [
              `<div class="ticker-item ticker-keep-markup ticker-special-audio-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span style="color:var(--green-glow); font-weight:900;">Ouça essa linda oração:</span> ` +
                `<strong style="color:var(--yellow); font-weight:800;">${escapeTickerText(t.title)}</strong>` +
                `<button type="button" class="ticker-action-btn${isThisPlaying ? ' is-playing' : ''}" data-track-id="${escapeTickerText(t.id)}" data-default-label="Ouvir Agora" onclick="window.playTickerSpecialTrack && window.playTickerSpecialTrack('${escapeTickerText(t.id)}', event)">${btnTxt}</button>` +
              `</div>`
            ];
          }
          break;
        }
        case 'saimo_tv_destaque': {
          label = "CINEMA & SÉRIES"; className = "ticker-label lbl-info";
          const stv = getLiveRedeCanaisDestaqueAtual(true);
          const proxiedStvPoster = resolvePosterDisplayUrl(stv.poster || '', stv.titulo, stv.categoriaLabel);
          const escStvTitle = (stv.titulo || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const escStvCat = (stv.categoriaLabel || '').replace(/'/g, "\\'");
          const escStvRaw = (stv.poster || '').replace(/'/g, "\\'");
          items = [
            `<div class="ticker-item tv-program-ticker-item" style="display:inline-flex; align-items:center; gap:10px;">` +
              `<img src="${proxiedStvPoster}" referrerpolicy="no-referrer" alt="${escapeTickerText(stv.titulo)}" class="ticker-redecanais-cover" style="width:28px; height:38px; object-fit:cover; border-radius:4px; box-shadow:0 2px 8px rgba(0,0,0,0.5); vertical-align:middle; border:1px solid rgba(255,255,255,0.2);" onerror="window.handlePosterImgError && window.handlePosterImgError(this, '${escStvTitle}', '${escStvCat}', '${escStvRaw}');" />` +
              `<span style="background:${stv.categoriaCor}; color:#ffffff; font-size:10px; font-weight:800; padding:2px 6px; border-radius:4px; text-transform:uppercase;">${escapeTickerText(stv.categoriaLabel)}</span> ` +
              `<strong style="color:#ffffff; font-weight:800;">${escapeTickerText(stv.titulo)} (${escapeTickerText(stv.ano)}):</strong> ` +
              `<span style="color:#ffffff; font-weight:600;">${escapeTickerText(stv.sinopse)}</span> ` +
              `<a href="${stv.url}" target="_blank" rel="noopener noreferrer" style="color:var(--yellow); font-weight:700; text-decoration:underline; margin-left:6px;">[Assistir no RedeCanais]</a>` +
            `</div>`
          ];
          break;
        }
        case 'jornal_paraiba': {
          label = "JORNAL DA PARAÍBA"; className = "ticker-label";
          const list = extraPortalsData.jornaldaparaiba || [];
          if (list.length > 0) {
            const it = list[currentExtraPortalIdx.jornaldaparaiba % list.length];
            currentExtraPortalIdx.jornaldaparaiba++;
            items = [`<div class="ticker-item"><a href="${it.link || 'https://jornaldaparaiba.com.br/ultimas'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${it.title}</strong></a></div>`];
          } else {
            items = [`<div class="ticker-item"><a href="https://jornaldaparaiba.com.br/ultimas" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">Jornal da Paraíba — Acompanhe as últimas notícias da Paraíba, Brasil e mundo</strong></a></div>`];
          }
          break;
        }
        case 'natgeo_brasil': {
          label = "NATIONAL GEOGRAPHIC"; className = "ticker-label lbl-info";
          const list = extraPortalsData.natgeo || [];
          if (list.length > 0) {
            const it = list[currentExtraPortalIdx.natgeo % list.length];
            currentExtraPortalIdx.natgeo++;
            items = [`<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></div>`];
          } else {
            items = [`<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">Ciência, natureza, história e meio ambiente</strong></div>`];
          }
          break;
        }
        case 'natgeo_mundo_animal': {
          label = "MUNDO ANIMAL"; className = "ticker-label lbl-clima";
          if (natgeoMundoAnimalList.length > 0) {
            const it = natgeoMundoAnimalList[currentNatgeoMundoAnimalIdx % natgeoMundoAnimalList.length];
            currentNatgeoMundoAnimalIdx = (currentNatgeoMundoAnimalIdx + 1) % natgeoMundoAnimalList.length;
            items = [`<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></div>`];
          }
          break;
        }
        case 'espn_nba': {
          label = "NBA"; className = "ticker-label lbl-placar";
          if (espnNbaGamesList.length > 0) {
            const g = espnNbaGamesList[currentEspnNbaIdx % espnNbaGamesList.length];
            currentEspnNbaIdx = (currentEspnNbaIdx + 1) % espnNbaGamesList.length;
            const aLogo = g.awayLogo ? String(g.awayLogo) : getFallbackShieldSvg(g.awayName);
            const hLogo = g.homeLogo ? String(g.homeLogo) : getFallbackShieldSvg(g.homeName);
            const isFin = Boolean(g.isFinal || g.isFinished || g.state === 'post');
            const statusBg = g.isLive ? 'rgba(239,68,68,0.28); color:#fca5a5; border:1px solid rgba(239,68,68,0.5)' : (isFin ? 'rgba(0,200,83,0.22); color:#6ee7b7; border:1px solid rgba(0,200,83,0.4)' : 'rgba(255,215,0,0.2); color:#fde047; border:1px solid rgba(255,215,0,0.4)');
            const pFallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#0f172a"/><circle cx="12" cy="8" r="4" fill="#94a3b8"/><path d="M5 21c1-5 4-7 7-7s6 2 7 7" fill="#94a3b8"/></svg>')}`;

            const leadersList = Array.isArray(g.leaders) && g.leaders.length > 0
              ? g.leaders
              : (g.leaderName ? [{ playerName: g.leaderName, headshot: g.leaderPhoto, statShort: g.leaderStats }] : []);

            const leadersHtml = leadersList.slice(0, 2).map((ldr: any) => {
              const pName = escapeTickerText(ldr.playerName || '');
              if (!pName) return '';
              const pImg = ldr.headshot ? String(ldr.headshot) : pFallback;
              const pStat = ldr.statShort ? `<span style="color:#93c5fd; font-weight:800; font-size:11px;">(${escapeTickerText(ldr.statShort)})</span>` : '';
              return (
                `<span style="display:inline-flex; align-items:center; gap:5px;">` +
                  `<img class="ticker-nba-player-photo" referrerPolicy="no-referrer" src="${pImg}" alt="${pName}" style="width:22px; height:22px; border-radius:50%; object-fit:cover; background:#0f172a; border:1.5px solid #ffd700;" onerror="this.onerror=null; this.src='${pFallback}';" />` +
                  `<strong style="color:#fde047; font-weight:800;">${pName}</strong>` +
                  pStat +
                `</span>`
              );
            }).filter(Boolean).join('<span style="color:rgba(255,255,255,0.35); margin:0 4px;">|</span>');

            const nbaDateTag = [g.dayLabel, g.timeLabel].filter(Boolean).join(' • ');
            items = [
              `<div class="ticker-item ticker-keep-markup ticker-nba-item" style="display:inline-flex; align-items:center; gap:8px;">` +
                (nbaDateTag ? `<span style="background:rgba(29,66,138,0.55); color:#ffdf00; font-size:10px; font-weight:900; padding:1px 7px; border-radius:4px; border:1px solid rgba(255,223,0,0.4);">${escapeTickerText(nbaDateTag)}</span>` : '') +
                `<span style="display:inline-flex; align-items:center; gap:5px;"><img class="ticker-team-shield" referrerPolicy="no-referrer" src="${aLogo}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain;" onerror="this.style.display='none'" /><strong style="color:#ffffff;">${escapeTickerText(g.awayName)}</strong></span>` +
                (g.state !== 'pre'
                  ? `<span style="background:rgba(255,255,255,0.14); color:#ffffff; font-weight:900; padding:1px 7px; border-radius:5px;">${escapeTickerText(g.awayScore ?? '0')} x ${escapeTickerText(g.homeScore ?? '0')}</span>`
                  : `<strong style="color:#ffdf00; font-weight:900;">x</strong>`) +
                `<span style="display:inline-flex; align-items:center; gap:5px;"><img class="ticker-team-shield" referrerPolicy="no-referrer" src="${hLogo}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain;" onerror="this.style.display='none'" /><strong style="color:#ffffff;">${escapeTickerText(g.homeName)}</strong></span>` +
                `<span style="background:${statusBg}; font-size:10px; font-weight:900; padding:1px 6px; border-radius:4px; text-transform:uppercase;">${escapeTickerText(g.statusText || 'NBA')}</span>` +
                (leadersHtml ? `<span style="color:rgba(255,255,255,0.4); margin:0 4px;">•</span>${leadersHtml}` : '') +
              `</div>`
            ];
          }
          break;
        }
        case 'meutimao_corinthians': {
          label = "MEU TIMÃO"; className = "ticker-label lbl-placar";
          const list = extraPortalsData.meutimao || [];
          if (list.length > 0) {
            const it = list[currentExtraPortalIdx.meutimao % list.length];
            currentExtraPortalIdx.meutimao++;
            items = [`<div class="ticker-item"><a href="${it.link || 'https://www.meutimao.com.br/noticias-do-corinthians'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${it.title}</strong></a></div>`];
          } else {
            items = [`<div class="ticker-item"><a href="https://www.meutimao.com.br/noticias-do-corinthians" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">Meu Timão — Últimas notícias, jogos e bastidores do Corinthians</strong></a></div>`];
          }
          break;
        }
        case 'spfc_noticias': {
          label = "SÃO PAULO FC"; className = "ticker-label lbl-placar";
          const list = extraPortalsData.spfc || [];
          if (list.length > 0) {
            const it = list[currentExtraPortalIdx.spfc % list.length];
            currentExtraPortalIdx.spfc++;
            items = [`<div class="ticker-item"><a href="${it.link || 'https://www.saopaulofc.net/noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${it.title}</strong></a></div>`];
          } else {
            items = [`<div class="ticker-item"><a href="https://www.saopaulofc.net/noticias/" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">São Paulo FC — Notícias oficiais do Tricolor Paulista</strong></a></div>`];
          }
          break;
        }
        case 'palmeiras_noticias': {
          label = "PALMEIRAS"; className = "ticker-label lbl-placar";
          const list = extraPortalsData.palmeiras || [];
          if (list.length > 0) {
            const it = list[currentExtraPortalIdx.palmeiras % list.length];
            currentExtraPortalIdx.palmeiras++;
            items = [`<div class="ticker-item"><a href="${it.link || 'https://palmeiras.com.br/central-de-midia/noticias/?q=esportes'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${it.title}</strong></a></div>`];
          } else {
            items = [`<div class="ticker-item"><a href="https://palmeiras.com.br/central-de-midia/noticias/?q=esportes" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">Palmeiras — Central de Mídia e notícias do Verdão</strong></a></div>`];
          }
          break;
        }
        case 'santos_noticias': {
          label = "SANTOS FC"; className = "ticker-label lbl-placar";
          const list = extraPortalsData.santos || [];
          if (list.length > 0) {
            const it = list[currentExtraPortalIdx.santos % list.length];
            currentExtraPortalIdx.santos++;
            items = [`<div class="ticker-item"><a href="${it.link || 'https://www.santosfc.com.br/artigos/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${it.title}</strong></a></div>`];
          } else {
            items = [`<div class="ticker-item"><a href="https://www.santosfc.com.br/artigos/" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">Santos FC — Artigos e notícias oficiais do Peixe</strong></a></div>`];
          }
          break;
        }
        case 'google_news': {
          label = "ÚLTIMAS DE HOJE"; className = "ticker-label";
          if (noticiasHojeList.length > 0) {
            const gn = noticiasHojeList[currentGoogleNewsIdx % noticiasHojeList.length];
            currentGoogleNewsIdx = (currentGoogleNewsIdx + 1) % noticiasHojeList.length;
            const timeBadge = gn.hora ? `<span style="background:rgba(0,156,59,0.28); color:var(--green-glow); font-weight:900; font-size:10.5px; padding:1px 6px; border-radius:4px; margin-right:6px;">${escapeTickerText(gn.hora)}</span>` : '';
            items = [
              `<div class="ticker-item">${timeBadge}<strong style="color:var(--yellow); font-weight:800; margin-right:6px;">[${escapeTickerText(gn.portal || 'HOJE')}]</strong> <span style="color:#ffffff; font-weight:700;">${escapeTickerText(gn.title)}</span></div>`
            ];
          } else {
            const gn = GOOGLE_NEWS_HEADLINES[currentGoogleNewsIdx % GOOGLE_NEWS_HEADLINES.length];
            currentGoogleNewsIdx = (currentGoogleNewsIdx + 1) % GOOGLE_NEWS_HEADLINES.length;
            items = [
              `<div class="ticker-item"><strong style="color:var(--yellow); font-weight:800;">[Google News • ${gn.secao}]:</strong> <span style="color:#ffffff; font-weight:700;">${gn.titulo}</span></div>`
            ];
          }
          break;
        }
        case 'ecovias_noticias': {
          label = "ECOVIAS IMIGRANTES"; className = "ticker-label lbl-clima";
          if (ecoviasNewsList.length > 0) {
            const it = ecoviasNewsList[currentEcoviasLiveIdx % ecoviasNewsList.length];
            currentEcoviasLiveIdx = (currentEcoviasLiveIdx + 1) % ecoviasNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.ecoviasimigrantes.com.br/noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          } else {
            const ecoItem = ECOVIAS_NOTICIAS_ITEMS[currentEcoviasIdx % ECOVIAS_NOTICIAS_ITEMS.length];
            currentEcoviasIdx = (currentEcoviasIdx + 1) % ECOVIAS_NOTICIAS_ITEMS.length;
            items = [
              `<div class="ticker-item"><a href="https://www.ecoviasimigrantes.com.br/noticias" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${ecoItem}</strong></a></div>`
            ];
          }
          break;
        }
        case 'policia_ssp_sp': {
          label = "SSP-SP NOTÍCIAS"; className = "ticker-label lbl-placar";
          const sspItem = SSP_SP_NOTICIAS_ITEMS[currentSspSpIdx % SSP_SP_NOTICIAS_ITEMS.length];
          currentSspSpIdx = (currentSspSpIdx + 1) % SSP_SP_NOTICIAS_ITEMS.length;
          items = [
            `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${sspItem}</strong></div>`
          ];
          break;
        }
        case 'bloomberg_noticias': {
          label = "BLOOMBERG LÍNEA"; className = "ticker-label lbl-economia";
          const blItem = BLOOMBERG_LINEA_ITEMS[currentBloombergIdx % BLOOMBERG_LINEA_ITEMS.length];
          currentBloombergIdx = (currentBloombergIdx + 1) % BLOOMBERG_LINEA_ITEMS.length;
          items = [
            `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${blItem}</strong></div>`
          ];
          break;
        }
        case 'agro_noticias': {
          label = "AGRO NOTÍCIAS"; className = "ticker-label lbl-data";
          const agroItem = AGRO_NOTICIAS_ITEMS[currentAgroIdx % AGRO_NOTICIAS_ITEMS.length];
          currentAgroIdx = (currentAgroIdx + 1) % AGRO_NOTICIAS_ITEMS.length;
          items = [
            `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${agroItem}</strong></div>`
          ];
          break;
        }
        case 'omelete_cinema': {
          label = "OMELETE & CINEMA"; className = "ticker-label lbl-info";
          const omItem = OMELETE_CINEMA_ITEMS[currentOmeleteIdx % OMELETE_CINEMA_ITEMS.length];
          currentOmeleteIdx = (currentOmeleteIdx + 1) % OMELETE_CINEMA_ITEMS.length;
          items = [
            `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${omItem}</strong></div>`
          ];
          break;
        }
        case 'aviacao_viagens': {
          label = "AEROIN & VIAGENS"; className = "ticker-label lbl-clima";
          const avItem = AVIACAO_VIAGENS_ITEMS[currentAviacaoIdx % AVIACAO_VIAGENS_ITEMS.length];
          currentAviacaoIdx = (currentAviacaoIdx + 1) % AVIACAO_VIAGENS_ITEMS.length;
          items = [
            `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${avItem}</strong></div>`
          ];
          break;
        }
        case 'sbt_sports_noticias': {
          label = "SBT SPORTS"; className = "ticker-label lbl-placar";
          if (sbtSportsNewsList.length > 0) {
            const it = sbtSportsNewsList[currentSbtSportsIdx % sbtSportsNewsList.length];
            currentSbtSportsIdx = (currentSbtSportsIdx + 1) % sbtSportsNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://sports.sbt.com.br/noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'gazeta_povo': {
          label = "GAZETA DO POVO"; className = "ticker-label lbl-data";
          if (gazetaPovoNewsList.length > 0) {
            const it = gazetaPovoNewsList[currentGazetaPovoLiveIdx % gazetaPovoNewsList.length];
            currentGazetaPovoLiveIdx = (currentGazetaPovoLiveIdx + 1) % gazetaPovoNewsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.gazetadopovo.com.br/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          } else {
            const gpItem = GAZETA_DO_POVO_ITEMS[currentGazetaIdx % GAZETA_DO_POVO_ITEMS.length];
            currentGazetaIdx = (currentGazetaIdx + 1) % GAZETA_DO_POVO_ITEMS.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff; font-weight:700;">${gpItem}</strong></div>`
            ];
          }
          break;
        }
        case 'otempo_ultimas': {
          label = "O TEMPO"; className = "ticker-label";
          if (otempoUltimasList.length > 0) {
            const it = otempoUltimasList[currentOTempoUltimasIdx % otempoUltimasList.length];
            currentOTempoUltimasIdx = (currentOTempoUltimasIdx + 1) % otempoUltimasList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.otempo.com.br/ultimas'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'otempo_sports': {
          label = "O TEMPO SPORTS"; className = "ticker-label lbl-placar";
          if (otempoSportsList.length > 0) {
            const it = otempoSportsList[currentOTempoSportsIdx % otempoSportsList.length];
            currentOTempoSportsIdx = (currentOTempoSportsIdx + 1) % otempoSportsList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.otempo.com.br/sports'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'bbc_brasil': {
          label = "BBC NEWS BRASIL"; className = "ticker-label lbl-info";
          if (bbcBrasilList.length > 0) {
            const it = bbcBrasilList[currentBbcBrasilIdx % bbcBrasilList.length];
            currentBbcBrasilIdx = (currentBbcBrasilIdx + 1) % bbcBrasilList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.bbc.com/portuguese/topics/c340q430z4vt'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'camara_noticias': {
          label = "CÂMARA NOTÍCIAS"; className = "ticker-label lbl-economia";
          if (camaraNoticiasList.length > 0) {
            const it = camaraNoticiasList[currentCamaraIdx % camaraNoticiasList.length];
            currentCamaraIdx = (currentCamaraIdx + 1) % camaraNoticiasList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.camara.leg.br/noticias/ultimas'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'poder360_noticias': {
          label = "PODER360"; className = "ticker-label lbl-economia";
          if (poder360List.length > 0) {
            const it = poder360List[currentPoder360Idx % poder360List.length];
            currentPoder360Idx = (currentPoder360Idx + 1) % poder360List.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://www.poder360.com.br/poder-hoje/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'educamais_biologia': {
          label = "ENEM • BIOLOGIA"; className = "ticker-label lbl-data";
          if (educamaisBiologiaList.length > 0) {
            const it = educamaisBiologiaList[currentEducamaisIdx % educamaisBiologiaList.length];
            currentEducamaisIdx = (currentEducamaisIdx + 1) % educamaisBiologiaList.length;
            const resumoHtml = it.summary
              ? ` — <span style="color:#e2e8f0; font-weight:600;">${escapeTickerText(it.summary)}</span>`
              : '';
            items = [
              `<div class="ticker-item ticker-keep-markup"><a href="${it.link || 'https://www.educamaisbrasil.com.br/enem/biologia'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:var(--yellow); font-weight:900;">[${escapeTickerText(it.title)}]:</strong> <span style="color:#ffffff; font-weight:800;">Biologia ENEM</span>${resumoHtml}</a></div>`
            ];
          }
          break;
        }
        case 'todamateria_biologia': {
          label = "TODA MATÉRIA BIOLOGIA"; className = "ticker-label lbl-clima";
          if (todamateriaBiologiaList.length > 0) {
            const it = todamateriaBiologiaList[currentTodaMateriaIdx % todamateriaBiologiaList.length];
            currentTodaMateriaIdx = (currentTodaMateriaIdx + 1) % todamateriaBiologiaList.length;
            const resumoHtml = it.summary ? ` — <span style="color:#e2e8f0; font-weight:600;">${escapeTickerText(it.summary)}</span>` : '';
            items = [
              `<div class="ticker-item ticker-keep-markup"><a href="${it.link || 'https://www.todamateria.com.br/biologia/zoologia/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:var(--yellow); font-weight:900;">[${escapeTickerText(it.tema)}]:</strong> <strong style="color:#ffffff; font-weight:800;">${escapeTickerText(it.title)}</strong>${resumoHtml}</a></div>`
            ];
          }
          break;
        }
        case 'noticias_tv_televisao': {
          label = "TELEVISÃO • TV"; className = "ticker-label lbl-tv";
          if (noticiasTvTelevisaoList.length > 0) {
            const it = noticiasTvTelevisaoList[currentNoticiasTvTelevisaoIdx % noticiasTvTelevisaoList.length];
            currentNoticiasTvTelevisaoIdx = (currentNoticiasTvTelevisaoIdx + 1) % noticiasTvTelevisaoList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://noticiasdatv.uol.com.br/canal/televisao-1'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'oplanetatv_noticias': {
          label = "O PLANETA TV"; className = "ticker-label lbl-tv";
          if (oplanetaTvNoticiasList.length > 0) {
            const it = oplanetaTvNoticiasList[currentOPlanetaTvNoticiasIdx % oplanetaTvNoticiasList.length];
            currentOPlanetaTvNoticiasIdx = (currentOPlanetaTvNoticiasIdx + 1) % oplanetaTvNoticiasList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://oplanetatv.clickgratis.com.br/noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'oplanetatv_bastidores': {
          label = "BASTIDORES TV"; className = "ticker-label lbl-data";
          if (oplanetaTvBastidoresList.length > 0) {
            const it = oplanetaTvBastidoresList[currentOPlanetaTvBastidoresIdx % oplanetaTvBastidoresList.length];
            currentOPlanetaTvBastidoresIdx = (currentOPlanetaTvBastidoresIdx + 1) % oplanetaTvBastidoresList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://oplanetatv.clickgratis.com.br/noticias/bastidores/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'petlove_noticias': {
          label = "PETLOVE NOTÍCIAS"; className = "ticker-label lbl-info";
          if (petloveNoticiasList.length > 0) {
            const it = petloveNoticiasList[currentPetloveNoticiasIdx % petloveNoticiasList.length];
            currentPetloveNoticiasIdx = (currentPetloveNoticiasIdx + 1) % petloveNoticiasList.length;
            const resumoHtml = it.summary
              ? ` — <span style="color:#e2e8f0; font-weight:600;">${escapeTickerText(it.summary)}</span>`
              : '';
            items = [
              `<div class="ticker-item ticker-keep-markup"><a href="${it.link || 'https://www.petlove.com.br/dicas/petlovers/noticias'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:800;">${escapeTickerText(it.title)}</strong>${resumoHtml}</a></div>`
            ];
          }
          break;
        }
        case 'brasil_caminhoneiro': {
          label = "BRASIL CAMINHONEIRO"; className = "ticker-label lbl-data";
          if (brasilCaminhoneiroList.length > 0) {
            const it = brasilCaminhoneiroList[currentBrasilCaminhoneiroIdx % brasilCaminhoneiroList.length];
            currentBrasilCaminhoneiroIdx = (currentBrasilCaminhoneiroIdx + 1) % brasilCaminhoneiroList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://brasilcaminhoneiro.com.br/category/noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'artesp_trafego': {
          label = "ARTESP RODOVIAS"; className = "ticker-label lbl-clima";
          if (artespTrafegoList.length > 0) {
            const it = artespTrafegoList[currentArtespIdx % artespTrafegoList.length];
            currentArtespIdx = (currentArtespIdx + 1) % artespTrafegoList.length;
            const alertTag = it.hasAlert
              ? `<span style="background:#ef4444; color:#ffffff; font-weight:900; font-size:10px; padding:1px 6px; border-radius:4px; margin-right:6px; text-transform:uppercase;">ATENÇÃO</span>`
              : `<span style="background:rgba(0,156,59,0.28); color:var(--yellow); font-weight:900; font-size:10px; padding:1px 6px; border-radius:4px; margin-right:6px; text-transform:uppercase;">RODOVIA SP</span>`;
            items = [
              `<div class="ticker-item ticker-keep-markup"><a href="${it.link || 'https://ccm.artesp.sp.gov.br/rodovias/trafego'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;">${alertTag}<strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'penaestrada_noticias': {
          label = "PÉ NA ESTRADA"; className = "ticker-label lbl-data";
          if (penaEstradaList.length > 0) {
            const it = penaEstradaList[currentPenaEstradaIdx % penaEstradaList.length];
            currentPenaEstradaIdx = (currentPenaEstradaIdx + 1) % penaEstradaList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://penaestrada.com.br/noticias/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'mobilidade_sampa': {
          label = "MOBILIDADE SAMPA"; className = "ticker-label lbl-clima";
          if (mobilidadeSampaList.length > 0) {
            const it = mobilidadeSampaList[currentMobilidadeSampaIdx % mobilidadeSampaList.length];
            currentMobilidadeSampaIdx = (currentMobilidadeSampaIdx + 1) % mobilidadeSampaList.length;
            items = [
              `<div class="ticker-item"><a href="${it.link || 'https://mobilidadesampa.com.br/'}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:none;"><strong style="color:#ffffff; font-weight:700;">${escapeTickerText(it.title)}</strong></a></div>`
            ];
          }
          break;
        }
        case 'perdigao_receitas': {
          label = "PERDIGÃO RECEITAS"; className = "ticker-label lbl-data";
          const rec = perdigaoReceitaDia || (perdigaoReceitasList.length > 0 ? perdigaoReceitasList[Math.abs(getDayOfYear() % perdigaoReceitasList.length)] : null);
          if (rec && rec.nome) {
            const imgUrl = rec.imagem ? `/api/image-proxy?url=${encodeURIComponent(rec.imagem)}` : '';
            const imgHtml = imgUrl
              ? `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; flex-shrink:0;"><img src="${imgUrl}" alt="" class="ticker-oferta-img" style="width:100%; height:100%; object-fit:cover; border-radius:4px; display:block;" onerror="this.parentElement.style.display='none'" /></span>`
              : '';
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                imgHtml +
                `<strong style="color:var(--yellow); font-weight:900;">${escapeTickerText(rec.nome)}</strong>` +
                `<span style="background:rgba(255,215,0,0.2); color:#fde047; font-size:10.5px; font-weight:900; padding:1px 7px; border-radius:4px;">${escapeTickerText(rec.tempoMinutos)}</span>` +
                `<span style="background:rgba(0,200,83,0.22); color:#6ee7b7; font-size:10.5px; font-weight:900; padding:1px 7px; border-radius:4px;">${escapeTickerText(rec.porcoes)}</span>` +
                (rec.categoria ? `<span style="color:#e2e8f0; font-weight:600;">— ${escapeTickerText(rec.categoria)}</span>` : '') +
              `</div>`
            ];
          }
          break;
        }
        case 'sadia_receitas': {
          label = "SADIA RECEITAS"; className = "ticker-label lbl-data";
          const rec = sadiaReceitaDia || (sadiaReceitasList.length > 0 ? sadiaReceitasList[Math.abs(getDayOfYear() % sadiaReceitasList.length)] : null);
          if (rec && rec.nome) {
            const imgUrl = rec.imagem ? `/api/image-proxy?url=${encodeURIComponent(rec.imagem)}` : '';
            const imgHtml = imgUrl
              ? `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; flex-shrink:0;"><img src="${imgUrl}" alt="" class="ticker-oferta-img" style="width:100%; height:100%; object-fit:cover; border-radius:4px; display:block;" onerror="this.parentElement.style.display='none'" /></span>`
              : '';
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                imgHtml +
                `<strong style="color:var(--yellow); font-weight:900;">${escapeTickerText(rec.nome)}</strong>` +
                `<span style="background:rgba(255,215,0,0.2); color:#fde047; font-size:10.5px; font-weight:900; padding:1px 7px; border-radius:4px;">${escapeTickerText(rec.tempoMinutos)}</span>` +
                `<span style="background:rgba(0,200,83,0.22); color:#6ee7b7; font-size:10.5px; font-weight:900; padding:1px 7px; border-radius:4px;">${escapeTickerText(rec.porcoes)}</span>` +
                (rec.categoria ? `<span style="color:#e2e8f0; font-weight:600;">— ${escapeTickerText(rec.categoria)}</span>` : '') +
              `</div>`
            ];
          }
          break;
        }
        case 'sadia_produtos': {
          label = "PRODUTOS SADIA"; className = "ticker-label lbl-placar";
          if (sadiaProdutosList.length > 0) {
            const prod = sadiaProdutosList[currentSadiaProdIdx % sadiaProdutosList.length];
            currentSadiaProdIdx = (currentSadiaProdIdx + 1) % sadiaProdutosList.length;
            const fallbackImg = 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80';
            const imgSrc = prod.imagem ? `/api/image-proxy?url=${encodeURIComponent(prod.imagem)}` : fallbackImg;
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; box-shadow:0 1px 4px rgba(0,0,0,0.35); flex-shrink:0;">` +
                  `<img src="${imgSrc}" alt="${escapeTickerText(prod.nome)}" class="ticker-oferta-img" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:contain; border-radius:4px; display:block;" onerror="this.onerror=null; this.src='${fallbackImg}'" />` +
                `</span>` +
                `<strong style="color:#ffffff;">${escapeTickerText(prod.nome)}:</strong> ` +
                `<span style="color:var(--green-glow); font-weight:900; margin:0 4px;">${escapeTickerText(prod.valor)}</span>` +
                `<span style="color:#fde047; font-weight:700;">• Onde comprar: ${escapeTickerText(prod.ondeComprar)}</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'perdigao_produtos': {
          label = "PRODUTOS PERDIGÃO"; className = "ticker-label lbl-placar";
          if (perdigaoProdutosList.length > 0) {
            const prod = perdigaoProdutosList[currentPerdigaoProdIdx % perdigaoProdutosList.length];
            currentPerdigaoProdIdx = (currentPerdigaoProdIdx + 1) % perdigaoProdutosList.length;
            const fallbackImg = 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80';
            const imgSrc = prod.imagem ? `/api/image-proxy?url=${encodeURIComponent(prod.imagem)}` : fallbackImg;
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; background:#ffffff; border-radius:6px; padding:2px; box-shadow:0 1px 4px rgba(0,0,0,0.35); flex-shrink:0;">` +
                  `<img src="${imgSrc}" alt="${escapeTickerText(prod.nome)}" class="ticker-oferta-img" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:contain; border-radius:4px; display:block;" onerror="this.onerror=null; this.src='${fallbackImg}'" />` +
                `</span>` +
                `<strong style="color:#ffffff;">${escapeTickerText(prod.nome)}:</strong> ` +
                `<span style="color:var(--green-glow); font-weight:900; margin:0 4px;">${escapeTickerText(prod.valor)}</span>` +
                `<span style="color:#fde047; font-weight:700;">• Onde comprar: ${escapeTickerText(prod.ondeComprar)}</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'friboi_mais': {
          label = "FRIBOI+"; className = "ticker-label lbl-economia";
          if (friboiMaisList.length > 0) {
            const it = friboiMaisList[currentFriboiMaisIdx % friboiMaisList.length];
            currentFriboiMaisIdx = (currentFriboiMaisIdx + 1) % friboiMaisList.length;
            const imgUrl = it.imagem ? `/api/image-proxy?url=${encodeURIComponent(it.imagem)}` : '';
            const imgHtml = imgUrl
              ? `<span class="ticker-oferta-img-wrap" style="display:inline-flex; align-items:center; justify-content:center; width:24px; height:24px; background:#ffffff; border-radius:6px; padding:2px; flex-shrink:0;"><img src="${imgUrl}" alt="" class="ticker-oferta-img" style="width:100%; height:100%; object-fit:contain; border-radius:4px; display:block;" onerror="this.parentElement.style.display='none'" /></span>`
              : '';
            items = [
              `<div class="ticker-item ticker-keep-markup" style="display:inline-flex; align-items:center; gap:8px;">` +
                imgHtml +
                `<strong style="color:var(--yellow); font-weight:900;">${escapeTickerText(it.titulo)}:</strong> ` +
                `<span style="color:#ffffff; font-weight:600;">${escapeTickerText(it.descricao)}</span>` +
              `</div>`
            ];
          }
          break;
        }
        case 'vagalume_news': {
          label = "VAGALUME NEWS"; className = "ticker-label lbl-musica";
          if (vagalumeNewsList.length > 0) {
            const it = vagalumeNewsList[currentVagalumeNewsIdx % vagalumeNewsList.length];
            currentVagalumeNewsIdx = (currentVagalumeNewsIdx + 1) % vagalumeNewsList.length;
            items = [
              `<div class="ticker-item"><strong style="color:#ffffff; font-weight:800;">${escapeTickerText(it.title)}</strong>${it.summary ? ` — <span style="color:#e2e8f0; font-weight:600;">${escapeTickerText(it.summary)}</span>` : ''}</div>`
            ];
          }
          break;
        }
      }
      if (items && items.length > 0) return { state, label, className, items, isFallback: false };
      attempts++;
    }
    if (allNewsPool.length > 0) {
      const fbNews = allNewsPool[currentNewsIndex % allNewsPool.length];
      currentNewsIndex = (currentNewsIndex + 1) % allNewsPool.length;
      return { state: 'noticias', label: "NOTÍCIAS", className: "ticker-label", items: [fbNews], isFallback: activeTickerTopicFilter !== 'all' };
    }
    const horaAgora = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(new Date());
    return {
      state: 'hora',
      label: "HORA CERTA",
      className: "ticker-label lbl-hora",
      items: [`<div class="ticker-item"><strong style="color:var(--yellow);">HORÁRIO OFICIAL DE BRASÍLIA:</strong> <strong style="color:#ffffff; font-size:14px; margin:0 6px;">${horaAgora}</strong> — <span style="color:var(--green-glow); font-weight:800;">Rádio Brasil Líder FM • Ao Vivo 24 Horas!</span></div>`],
      isFallback: true
    };
  }

  // Preserva os escudos, capas de desenhos, fotos de jogadores NBA/oGol, ícones de estação e remove links externos e prefixos redundantes
  function stripDuplicateTickerPrefix(html: string, label: string): string {
    if (!html || !label) return html;
    const normStr = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const normLabel = normStr(label);
    if (!normLabel) return html;

    let out = html;
    const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const cleanLabelRaw = label.replace(/[•\-—]/g, ' ').replace(/\s+/g, ' ').trim();
    if (cleanLabelRaw.length >= 3) {
      const variants = [
        label.trim(),
        cleanLabelRaw,
        cleanLabelRaw.replace(/\s+/g, '\\s+')
      ];
      for (const v of variants) {
        const prefixRe = new RegExp(`^(\\s*(?:<[^>]+>\\s*)*)${escapeRe(v)}\\s*[:\\-–—•]+\\s*`, 'i');
        out = out.replace(prefixRe, '$1');
      }
    }

    // Remove badge inicial dentro do ticker-item somente quando for uma etiqueta curta idêntica ao rótulo fixo (#tickerLabelText)
    try {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = out;
      const rootItem = wrapper.querySelector('.ticker-item') || wrapper.firstElementChild;
      if (rootItem && rootItem.firstElementChild) {
        const firstEl = rootItem.firstElementChild as HTMLElement;
        const firstText = normStr(firstEl.textContent || '');
        const tag = firstEl.tagName.toLowerCase();
        if ((tag === 'span' || tag === 'strong' || tag === 'b') && firstText && firstText.length <= 32 && (firstText === normLabel || normLabel.includes(firstText) || firstText.includes(normLabel))) {
          if (!firstEl.querySelector('img, svg, button') && rootItem.children.length > 1) {
            firstEl.remove();
            out = wrapper.innerHTML;
          }
        }
      }
    } catch {}
    return out;
  }

  function cleanTickerItemHtml(html: string): string {
    if (!html) return '';
    // Nunca permite links clicáveis <a href> dentro do letreiro para impedir saída acidental da página no modo celular
    const withoutAnchors = html
      .replace(/<a\b[^>]*>/gi, '<span style="color:inherit;text-decoration:none;">')
      .replace(/<\/a>/gi, '</span>');

    if (
      withoutAnchors.includes('ticker-keep-markup') ||
      withoutAnchors.includes('ticker-special-audio-item') ||
      withoutAnchors.includes('ticker-action-btn') ||
      withoutAnchors.includes('biblioteca-pregador-item') ||
      withoutAnchors.includes('futebol-natv-item') ||
      withoutAnchors.includes('jogos-5min-item') ||
      withoutAnchors.includes('vigaristas-item') ||
      withoutAnchors.includes('ticker-weather-item') ||
      withoutAnchors.includes('weather-3d-icon-wrap') ||
      withoutAnchors.includes('ticker-escudo-estado') ||
      withoutAnchors.includes('ticker-bandeira-img') ||
      withoutAnchors.includes('ticker-cartoon-item') ||
      withoutAnchors.includes('ticker-cartoon-cover') ||
      withoutAnchors.includes('ticker-car-item') ||
      withoutAnchors.includes('ticker-car-img') ||
      withoutAnchors.includes('ticker-season-item') ||
      withoutAnchors.includes('ticker-season-icon') ||
      withoutAnchors.includes('ticker-nba-item') ||
      withoutAnchors.includes('ticker-nba-player-photo') ||
      withoutAnchors.includes('ticker-ogol-player-photo') ||
      withoutAnchors.includes('tv-guide-ticker-item') ||
      withoutAnchors.includes('tv-program-ticker-item') ||
      withoutAnchors.includes('ticker-team-shield') ||
      withoutAnchors.includes('ticker-team-logo') ||
      withoutAnchors.includes('ticker-oferta-img') ||
      withoutAnchors.includes('ticker-oferta-img-wrap') ||
      withoutAnchors.includes('ticker-cotacao-item') ||
      withoutAnchors.includes('ticker-cotacao-icon') ||
      withoutAnchors.includes('ticker-redecanais-cover') ||
      withoutAnchors.includes('redecanais') ||
      withoutAnchors.includes('oferta_atacadao') ||
      withoutAnchors.includes('Atacadão') ||
      withoutAnchors.includes('atacadao') ||
      withoutAnchors.includes('GUIA DOS CURIOSOS') ||
      withoutAnchors.includes('CURIOSIDADE DO DIA') ||
      withoutAnchors.includes('FATOS DO DIA') ||
      withoutAnchors.includes('HOJE É DIA') ||
      withoutAnchors.includes('ABOBRINHAS DO DIA') ||
      withoutAnchors.includes('PERGUNTA CURIOSA') ||
      withoutAnchors.includes('ANIVERSÁRIOS')
    ) {
      return withoutAnchors.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, '');
    }
    let sanitized = withoutAnchors
      .replace(/<img\b[^>]*>/gi, '')
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, '')
      .replace(/<i\b[^>]*class="[^"]*fa-[^"]*"[^>]*>[\s\S]*?<\/i>/gi, '')
      .replace(/<i\b[^>]*>\s*<\/i>/gi, '');

    sanitized = sanitized
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, '')
      .replace(/MODA\s*&\s*ESTILO\s*:?\s*/gi, '')
      .replace(/SAÚDE\s*&\s*BEM-ESTAR\s*:?\s*/gi, '')
      .replace(/ENQUETE\s+DO\s+DIA\s*:?\s*/gi, '')
      .replace(/PASSAGENS\s+PROMO\s*:?\s*/gi, '')
      .replace(/ETIQUETA\s+SOCIAL\s*:?\s*/gi, '')
      .replace(/RÁDIO\s+2\s+JORNALISMO\s*(\([^)]*\))?\s*:?\s*/gi, '')
      .replace(/ÁUDIO\s+NOTÍCIA\s*:?\s*/gi, '')
      .replace(/\bTEMA\s*:\s*/gi, '')
      .replace(/AGÊNCIA\s+SP\s*(\([^)]*\))?\s*:?\s*/gi, '')
      .replace(/PETLOVE\s+BEM-ESTAR\s*:?\s*/gi, '')
      .replace(/DESENHO\s+RETRÔ\s*:?\s*/gi, '')
      .replace(/BILLBOARD\s+BRASIL\s*:?\s*/gi, '')
      .replace(/SHOWS\s*&\s*TURNÊS\s*:?\s*/gi, '')
      .replace(/TOP\s+3\s+DA\s+SEMANA\s*:?\s*/gi, '')
      .replace(/PRODUTO\s+EM\s+DESTAQUE\s*:?\s*/gi, '')
      .replace(/AUTOESPORTE\s*:?\s*/gi, '')
      .replace(/RECEITA\s+DO\s+DIA\s*:?\s*/gi, '')
      .replace(/TUDOGOSTOSO\s*:?\s*/gi, '')
      .replace(/BOLETIM\s+RÁDIO\s+2\s*:?\s*/gi, '')
      .replace(/PORTAL\s+190\s+PM-SP\s*:?\s*/gi, '');
    return sanitized;
  }

  // Regra: Presente Diário atualizado exatamente para a data de hoje
  async function carregarPresenteDiarioTransMundial() {
    try {
      const res = await fetch('/api/presentediario');
      if (res.ok) {
        const d = await res.json();
        if (d && d.title) {
          const spToday = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          }).format(new Date());
          devocionalDoDia = {
            title: d.title,
            verse: d.reference ? `${d.reference} — "${d.keyVerse}"` : (d.keyVerse || ''),
            reflection: d.excerpt || '',
            source: 'Rádio Trans Mundial',
            date: d.date || spToday
          };
          devocionalFilaHora = true;
        }
      }
    } catch {}
  }

  const notifiedStarting5Min = new Set<string>();
  const notifiedStarting0Min = new Set<string>();

  function getSaoPauloNowMinutes(): number {
    const now = new Date(getSyncedScheduleNowMs());
    try {
      const spStr = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
      const parts = spStr.split(':');
      if (parts.length === 2) {
        return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      }
    } catch {}
    return now.getHours() * 60 + now.getMinutes();
  }

  // Alerta fixo centralizado de 8 segundos embaixo do Principal para Futebol na TV (quando faltam 5 min ou na hora do início)
  function verificarFutebolNaTvAlertaLetreiro() {
    const allUpcoming = getCombinedUpcomingMatchesForTicker();
    if (!allUpcoming || allUpcoming.length === 0) return;

    for (const g of allUpcoming) {
      const diff = getMatchMinutesRemaining(g);
      if (diff === null) continue;
      const matchKey = `${(g.homeName || '').toLowerCase()}_${(g.awayName || '').toLowerCase()}_${g.time || ''}`;

      if (diff > 0 && diff <= 5 && !notifiedStarting5Min.has(matchKey)) {
        notifiedStarting5Min.add(matchKey);
        enqueueFixedCenterAlertBanner('futebol_tv', '', buildFiveMinuteCountdownItemHtml(g, diff));
      }

      if (diff === 0 && !notifiedStarting0Min.has(matchKey)) {
        notifiedStarting0Min.add(matchKey);
        enqueueFixedCenterAlertBanner('futebol_tv', 'COMEÇOU', buildFiveMinuteCountdownItemHtml(g, 0));
      }
    }
  }

  const tickerHistory: Array<{ state?: string; label: string; className: string; html: string }> = [];
  let currentTickerHistoryIndex = -1;
  const recentTickerFingerprints: string[] = [];

  let tickerWatchdogTimeout: any = null;
  let tickerAnimStartTime = 0;
  let tickerRemainingMs = 0;
  let tickerCurrentSpeedPxPerSec = 46;
  let activeFinalizeTickerPass: (() => void) | null = null;

  function scheduleTickerWatchdog(delayMs: number) {
    if (tickerWatchdogTimeout) {
      clearTimeout(tickerWatchdogTimeout);
      tickerWatchdogTimeout = null;
    }
    tickerWatchdogTimeout = setTimeout(() => {
      if (!isTickerAnimating || !activeFinalizeTickerPass) return;
      // Nunca interrompe enquanto pausado ou com aba oculta
      if (isTickerPaused || document.hidden) {
        scheduleTickerWatchdog(1200);
        return;
      }
      const track = $('ticker-track');
      const container = track?.parentElement as HTMLElement | null;
      if (track && container) {
        const trackRect = track.getBoundingClientRect();
        const contRect = container.getBoundingClientRect();
        // Se a última letra ainda não saiu completamente pela esquerda da barra, aguarda finalizar 100%
        if (trackRect.right > contRect.left + 2) {
          const remainingPx = Math.max(20, trackRect.right - contRect.left);
          const extraWaitMs = Math.min(8000, Math.max(700, Math.ceil((remainingPx / tickerCurrentSpeedPxPerSec) * 1000) + 400));
          scheduleTickerWatchdog(extraWaitMs);
          return;
        }
      }
      activeFinalizeTickerPass();
    }, Math.max(500, delayMs));
  }

  // O letreiro corre livre e continuamente até finalizar 100% do texto sem pular ou cortar
  let tickerTrackClickGuardAttached = false;
  function renderizarItemDoLetreiro(item: { state?: string; label: string; className: string; html: string }) {
    const track = $('ticker-track');
    const labelBox = $('tickerLabelText');
    const labelWrapper = document.querySelector('.ticker-label') as HTMLElement;
    if (!track || !labelBox) return;

    const liveTopic = item.state ? mapTickerStateToTopic(item.state) : null;
    document.querySelectorAll('.ticker-filter-dot-btn:not(.ticker-filter-pinned-btn)').forEach((btn) => {
      const btnTopic = btn.getAttribute('data-topic');
      if (liveTopic && btnTopic === liveTopic) {
        btn.classList.add('is-live-topic');
      } else {
        btn.classList.remove('is-live-topic');
      }
    });

    if (!tickerTrackClickGuardAttached) {
      tickerTrackClickGuardAttached = true;
      track.addEventListener('click', (ev: Event) => {
        const tgt = ev.target as HTMLElement | null;
        if (!tgt || tgt.closest('.ticker-action-btn')) return;
        const anchor = tgt.closest('a');
        if (anchor) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, true);
    }

    isTickerAnimating = true;
    clearTimeout(waitTimeout);
    if (tickerWatchdogTimeout) {
      clearTimeout(tickerWatchdogTimeout);
      tickerWatchdogTimeout = null;
    }

    track.style.animation = 'none';
    labelBox.innerText = item.label;
    if (labelWrapper) labelWrapper.className = item.className;
    // Sem espaço vazio no final e sem repetir no texto corrido o mesmo nome já exibido em #tickerLabelText
    track.innerHTML = stripDuplicateTickerPrefix(item.html, item.label);
    void track.offsetWidth;

    const container = track.parentElement as HTMLElement;
    const containerWidth = container ? Math.max(container.clientWidth, 300) : window.innerWidth;
    const totalTrackWidth = Math.max(track.scrollWidth, containerWidth + 10);
    const isMobileScreen = window.innerWidth <= 768;
    // Velocidade constante idêntica em px/s tanto no Principal (Tudo) quanto em qualquer filtro específico
    const speedPxPerSec = isMobileScreen ? 28 : 32;
    tickerCurrentSpeedPxPerSec = speedPxPerSec;
    const animDuration = totalTrackWidth / speedPxPerSec;

    const finalizeTickerPass = () => {
      if (!isTickerAnimating) return;
      isTickerAnimating = false;
      activeFinalizeTickerPass = null;
      if (tickerWatchdogTimeout) {
        clearTimeout(tickerWatchdogTimeout);
        tickerWatchdogTimeout = null;
      }
      track.onanimationend = null;
      track.innerHTML = '';
      clearTimeout(waitTimeout);
      waitTimeout = setTimeout(processNextTickerItem, 2000);
    };

    activeFinalizeTickerPass = finalizeTickerPass;
    tickerAnimStartTime = Date.now();
    tickerRemainingMs = Math.ceil(animDuration * 1000);

    track.onanimationend = (ev: AnimationEvent) => {
      // Ignora animationend de elementos filhos (ex: ícones SVG) que façam bubbling até #ticker-track
      if (ev.target !== track || (ev.animationName && ev.animationName !== 'tickerPass')) return;
      finalizeTickerPass();
    };
    track.style.animation = `tickerPass ${animDuration.toFixed(2)}s linear forwards`;
    track.style.animationPlayState = isTickerPaused ? 'paused' : 'running';

    if (!isTickerPaused) {
      scheduleTickerWatchdog(tickerRemainingMs + 3000);
    }
  }

  let lastShownTickerFingerprint = '';

  function processNextTickerItem() {
    // Nunca interrompe uma notícia/informação que está passando — sempre espera concluir 100%
    if (isTickerAnimating) return;

    const track = $('ticker-track');
    const labelBox = $('tickerLabelText');
    if (!track || !labelBox) return;

    let itemToShow: { state?: string; label: string; className: string; html: string; isFallback?: boolean } | null = null;

    // Intervalo e Retorno à programação passam exclusivamente no LED do player; na fila do letreiro seguem apenas outros alertas válidos
    while (tickerAlertQueue.length > 0 && !itemToShow) {
      const nextAlert: any = tickerAlertQueue.shift();
      if (!nextAlert) continue;
      if (nextAlert.type === 'intervalo_radio' || nextAlert.type === 'retorno_programacao') {
        continue;
      }
      if (nextAlert.html && nextAlert.html.trim()) {
        let dynamicHtml = nextAlert.html;
        if (nextAlert.type === 'futebol_tv_5m' && nextAlert.match) {
          const liveDiff = getMatchMinutesRemaining(nextAlert.match);
          if (liveDiff === null || liveDiff <= 0 || liveDiff > 5) {
            continue;
          }
          dynamicHtml = buildFiveMinuteCountdownItemHtml(nextAlert.match, liveDiff);
        }
        const alertLabel = nextAlert.type === 'var'
          ? 'VAR AO VIVO'
          : (nextAlert.type === 'futebol_tv_5m'
            ? 'FUTEBOL NA TV'
            : (nextAlert.type === 'futebol_tv_0m' ? 'COMEÇOU AGORA' : 'ALERTA'));
        const alertClass = 'ticker-label lbl-placar';
        itemToShow = {
          state: nextAlert.type,
          label: alertLabel,
          className: alertClass,
          html: cleanTickerItemHtml(dynamicHtml)
        };
      }
    }

    // Percorre TODA a sequência do letreiro em ordem sem pular notícias nem informações
    if (!itemToShow) {
      for (let tryCount = 0; tryCount < tickerStatesSequence.length; tryCount++) {
        const stateData = getNextValidTickerStateItems();
        const uniqueItems: string[] = [];
        const seenInBatch = new Set<string>();
        for (const rawIt of stateData.items) {
          const cleaned = cleanTickerItemHtml(rawIt);
          const textOnly = cleaned.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
          if (textOnly && !seenInBatch.has(textOnly)) {
            seenInBatch.add(textOnly);
            uniqueItems.push(cleaned);
          }
        }
        if (uniqueItems.length === 0) continue;

        const joinedHtml = uniqueItems.join('<span style="color:rgba(255,255,255,0.35); margin:0 18px; font-weight:700;">•</span>');
        const fingerprint = `${stateData.label}::${joinedHtml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase()}`;

        // Só evita repetir exatamente a mesma notícia/informação duas vezes seguidas
        if (fingerprint !== lastShownTickerFingerprint || tryCount >= tickerStatesSequence.length - 1) {
          lastShownTickerFingerprint = fingerprint;
          itemToShow = {
            state: stateData.state,
            label: stateData.label,
            className: stateData.className,
            html: joinedHtml,
            isFallback: Boolean((stateData as any).isFallback)
          };
          break;
        }
      }
    }

    if (itemToShow) {
      isCurrentTickerFallback = Boolean(itemToShow.isFallback);
      tickerHistory.push(itemToShow);
      if (tickerHistory.length > 50) tickerHistory.shift();
      currentTickerHistoryIndex = tickerHistory.length - 1;
      renderizarItemDoLetreiro(itemToShow);
    }
  }

  window.setTickerTopicFilter = (topic: TickerTopicFilter) => {
    activeTickerTopicFilter = topic;
    document.querySelectorAll('.ticker-filter-dot-btn').forEach(btn => {
      const btnTopic = btn.getAttribute('data-topic');
      if (btnTopic === topic) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });

    lastShownTickerFingerprint = '';
    tickerSequenceIndex = 0;

    // Se o letreiro já estava rodando, reinicia imediatamente no assunto selecionado sem aguardar o próximo ciclo
    const track = $('ticker-track');
    isTickerAnimating = false;
    activeFinalizeTickerPass = null;
    clearTimeout(waitTimeout);
    if (tickerWatchdogTimeout) {
      clearTimeout(tickerWatchdogTimeout);
      tickerWatchdogTimeout = null;
    }
    if (track) {
      track.onanimationend = null;
      track.style.animation = 'none';
      track.innerHTML = '';
    }
    if (topic === 'cetsp' || topic === 'artesp' || topic === 'ecovias') {
      void carregarServicosExternos();
    } else if (topic !== 'all') {
      void fetchSingleTickerTopic(topic);
      void carregarTodasAsNovasNoticias();
    }
    processNextTickerItem();
  };

  function renderNoticiasTicker() {
    carregarEfemeridesEAniversariantes();
    processNextTickerItem();
    if (noticiasHojeList.length === 0) {
      void loadHomeNews();
    }
    void carregarServicosExternos();
  }

  let vinhetaRecorrenteTimer: any = null;

  function animarLetrasLogoComBrilhoEZoom() {
    // Logotipo e texto permanecem estáveis sem piscar
  }

  let vinheta10Interval: any = null;

  function setLogotipoPiscando(_ativo: boolean) {
    document.querySelectorAll('.radio-logo-piscar').forEach(el => {
      el.classList.remove('radio-logo-piscar');
    });
  }

  function piscarLogotipoRadio(_duracaoMs = 8000) {
    // Regra do Usuário: "pelo amor de DEUS PARA DE PISCAR O LOGOTIPO ESTA ME DANDO DOR DE CABEÇA.ELE SÓ PISCA QUANDO A VINHETA DE TRANSIÇÃO TOCAR."
    // O logotipo só pisca enquanto a vinheta de transição/abertura estiver tocando
  }

  function initLogotipoVinhetaListeners() {
    const introAudio = $('introAudio') as HTMLAudioElement;
    const vinheta10Audio = $('vinheta10Audio') as HTMLAudioElement;
    const vinhetaTransicaoAudio = $('vinhetaTransicaoAudio') as HTMLAudioElement;
    const podcastVinhetaAudio = $('podcastVinhetaAudio') as HTMLAudioElement;
    const top3IntroAudio = $('top3IntroAudio') as HTMLAudioElement;

    [introAudio, vinheta10Audio, vinhetaTransicaoAudio, podcastVinhetaAudio, top3IntroAudio].forEach(audio => {
      if (audio) {
        audio.addEventListener('play', () => setLogotipoPiscando(true));
        audio.addEventListener('playing', () => setLogotipoPiscando(true));
        audio.addEventListener('pause', () => setLogotipoPiscando(false));
        audio.addEventListener('ended', () => setLogotipoPiscando(false));
        audio.addEventListener('error', () => setLogotipoPiscando(false));
      }
    });
    // Inicializa sem piscar
    setLogotipoPiscando(false);
  }

  function tocarVinheta10Minutos() {
    if (isProcessingGoalNotification) return;
    const vinheta10 = ($('vinheta10Audio') || $('introAudio')) as HTMLAudioElement;
    if (vinheta10) {
      try {
        vinheta10.pause();
        if (!vinheta10.src || (!vinheta10.src.endsWith('/vinheta.mp3') && !vinheta10.src.startsWith('blob:'))) {
          vinheta10.src = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
        }
        try { if (vinheta10.readyState > 0) vinheta10.currentTime = 0; } catch {}
        vinheta10.volume = getUserVolume();
        setLogotipoPiscando(true);
        vinheta10.play().then(() => setLogotipoPiscando(true)).catch(() => setLogotipoPiscando(false));
        vinheta10.onended = () => setLogotipoPiscando(false);
      } catch {
        setLogotipoPiscando(false);
      }
    } else {
      setLogotipoPiscando(false);
    }
  }
  window.tocarVinheta10Minutos = tocarVinheta10Minutos;

  function tocarVinhetaAbertura() {
    const vAudio = ($('introAudio') || $('vinheta10Audio')) as HTMLAudioElement;
    if (vAudio) {
      try {
        vAudio.pause();
        if (!vAudio.src || (!vAudio.src.endsWith('/vinheta.mp3') && !vAudio.src.startsWith('blob:'))) {
          vAudio.src = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
        }
        try { if (vAudio.readyState > 0) vAudio.currentTime = 0; } catch {}
        vAudio.volume = getUserVolume();
        setLogotipoPiscando(true);
        vAudio.play().then(() => setLogotipoPiscando(true)).catch(() => setLogotipoPiscando(false));
        vAudio.onended = () => setLogotipoPiscando(false);
      } catch {
        setLogotipoPiscando(false);
      }
    } else {
      setLogotipoPiscando(false);
    }
    animarLetrasLogoComBrilhoEZoom();
  }
  window.tocarVinhetaAbertura = tocarVinhetaAbertura;

  let siteJaIniciado = false;

  function forcarTocarRadio() {
    userManuallyPaused = false;
    startStreamingVoxHD();
  }

  function hasPreviouslyEnteredSite(): boolean {
    try {
      if ((window as any).__radioSiteIniciado === true) return true;
      if (localStorage.getItem('radio_site_iniciado') === 'true') return true;
      if (sessionStorage.getItem('radio_site_iniciado') === 'true') return true;
      if (document.cookie && document.cookie.includes('radio_site_iniciado=true')) return true;
      if (typeof window.name === 'string' && window.name.includes('__BRASIL_LIDER_INICIADO__')) return true;
    } catch {}
    return false;
  }

  function persistSiteEnteredMarkers() {
    siteJaIniciado = true;
    try { (window as any).__radioSiteIniciado = true; } catch {}
    try { document.body.classList.add('site-iniciado'); } catch {}
    try { localStorage.setItem('radio_site_iniciado', 'true'); } catch {}
    try { sessionStorage.setItem('radio_site_iniciado', 'true'); } catch {}
    try { document.cookie = 'radio_site_iniciado=true; path=/; max-age=31536000; SameSite=Lax'; } catch {}
    try {
      if (typeof window.name === 'string' && !window.name.includes('__BRASIL_LIDER_INICIADO__')) {
        window.name = `${window.name} __BRASIL_LIDER_INICIADO__`.trim();
      }
    } catch {}
  }

  function iniciarSiteComAbertura() {
    persistSiteEnteredMarkers();

    unlockAllAudioElements();
    iniciarSite();
    if (typeof (window as any).ensureHomePlaylistMutedPlaying === 'function') {
      (window as any).ensureHomePlaylistMutedPlaying();
    }

    const overlay = $('siteAberturaOverlay');
    if (overlay) {
      overlay.classList.add('fade-out');
      overlay.style.pointerEvents = 'none';
      setTimeout(() => {
        overlay.style.display = 'none';
      }, 150);
    }

    if (typeof (window as any).__marcarSiteIniciado === 'function') {
      (window as any).__marcarSiteIniciado();
    }

    // Regra do Usuário: "quando faltar 3 segundos para terminar imediatamente o player já toca sem interferir na vinheta"
    userManuallyPaused = false;
    hasSessionStartedStream = true;

    const introAudio = ($('introAudio') as HTMLAudioElement) || new Audio(VINHETA_OFICIAL_URL);
    setLogotipoPiscando(true);
    setPlayerVinhetaMode(true);
    updatePlayerLed('Brasil Líder FM', '24 Horas No Ar');
    isSiteOpeningVinhetaPlaying = true;

    let streamDisparado = false;
    const iniciarPlayerDaRadio = () => {
      if (streamDisparado) return;
      streamDisparado = true;
      setLogotipoPiscando(false);
      setPlayerVinhetaMode(false);
      startStreamingVoxHD();
    };

    const verificarFimDaVinheta = () => {
      if (!streamDisparado && introAudio.duration && isFinite(introAudio.duration)) {
        const remaining = introAudio.duration - introAudio.currentTime;
        // Faltando 3 segundos para encerrar a vinheta, o player toca imediatamente sem interferir ou pausar a vinheta
        if (remaining <= 3.0 && remaining > 0) {
          iniciarPlayerDaRadio();
        }
      }
    };

    introAudio.addEventListener('timeupdate', verificarFimDaVinheta);
    introAudio.addEventListener('ended', () => {
      isSiteOpeningVinhetaPlaying = false;
      iniciarPlayerDaRadio();
    }, { once: true });
    introAudio.addEventListener('error', () => {
      isSiteOpeningVinhetaPlaying = false;
      iniciarPlayerDaRadio();
    }, { once: true });

    try {
      introAudio.currentTime = 0;
      introAudio.volume = getUserVolume();
      const playPromise = introAudio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setPlaying();
        }).catch(() => {
          isSiteOpeningVinhetaPlaying = false;
          iniciarPlayerDaRadio();
        });
      }
    } catch {
      isSiteOpeningVinhetaPlaying = false;
      iniciarPlayerDaRadio();
    }
  }
  window.iniciarSiteComAbertura = iniciarSiteComAbertura;

  let siteContentInitialized = false;
  function iniciarSite() {
    if (siteContentInitialized) return;
    siteContentInitialized = true;
    siteJaIniciado = true;

    renderNoticiasTicker();

    // Mantém navegação pelas abas
    try {
      const savedPage = sessionStorage.getItem('radio_active_page') || window.location.hash.replace('#', '');
      if (savedPage && $(savedPage)) {
        goTo(savedPage);
      }
    } catch {}

    setTimeout(() => {
      buscarPlacarGeral();
      dispararShowcaseBolinha3DEPlacarTvSeNecessario();
    }, 1200);
  }
  window.iniciarSite = iniciarSite;

  function updateListeners() {
    const listenersEl = $('listenersCount');
    if (!listenersEl) return;
    const h = new Date().getHours();
    const ouvintesNum = (h >= 8 && h < 15) ? Math.floor(Math.random() * 8) + 8 : Math.floor(Math.random() * 3) + 3;
    listenersEl.innerHTML = `<span style="width:6px;height:6px;background:var(--green-glow);border-radius:50%;display:inline-block;animation:blinkDot 1.5s infinite;margin-right:6px;"></span> ${ouvintesNum} CONECTADOS`;
  }
  setInterval(updateListeners, 60000);
  updateListeners();

  // Regra 2: "enquete pode excluir governador ,centralizado presidente."
  function updateElections() {
    if (!$('votosFlavio')) return;
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const elapsedMins = (now.getTime() - startOfDay.getTime()) / 60000;
    const t = elapsedMins / 1440;
    const totalBase = Math.floor(t * 100);
    const pctAlvoLula1 = 50 + (15 * t);
    const lulaBase1 = Math.round(totalBase * (pctAlvoLula1 / 100));
    const uLula1 = parseInt(localStorage.getItem('vote_lula') || '0', 10);
    const lulaVotos1 = lulaBase1 + uLula1;
    const flavioVotos = lulaVotos1 + 10 + parseInt(localStorage.getItem('vote_flavio') || '0', 10);
    const total1 = flavioVotos + lulaVotos1;
    if (total1 > 0) {
      if ($('barFlavio')) $('barFlavio')!.style.width = ((flavioVotos / total1) * 100) + '%';
      if ($('barLula')) $('barLula')!.style.width = ((lulaVotos1 / total1) * 100) + '%';
      if ($('pctFlavio')) $('pctFlavio')!.innerText = ((flavioVotos / total1) * 100).toFixed(1) + '%';
      if ($('pctLula')) $('pctLula')!.innerText = ((lulaVotos1 / total1) * 100).toFixed(1) + '%';
    }
    if ($('votosFlavio')) $('votosFlavio')!.innerText = flavioVotos.toLocaleString('pt-BR') + ' votos';
    if ($('votosLula')) $('votosLula')!.innerText = lulaVotos1.toLocaleString('pt-BR') + ' votos';
  }
  setInterval(updateElections, 5000);
  updateElections();

  window.userVoteElections = (candidate: string) => {
    const isPresidente = candidate === 'flavio' || candidate === 'lula';
    const isGovernador = candidate === 'tarcisio' || candidate === 'haddad';
    const cooldownMs = 10 * 60 * 1000; // 10 minutos de cooldown

    if (isPresidente) {
      const lastVote = parseInt(localStorage.getItem('last_vote_pres') || '0', 10);
      const elapsed = Date.now() - lastVote;
      if (lastVote > 0 && elapsed < cooldownMs) {
        const remainingSec = Math.ceil((cooldownMs - elapsed) / 1000);
        const mins = Math.floor(remainingSec / 60);
        const secs = remainingSec % 60;
        const msgEl = $('eleicoesMsgPresidente');
        if (msgEl) {
          msgEl.style.color = '#ff1744';
          msgEl.innerText = `Você já votou! Aguarde ${mins}m ${secs}s para votar novamente para Presidente.`;
          setTimeout(() => { if (msgEl) msgEl.innerText = ''; }, 5000);
        }
        return;
      }
      localStorage.setItem('last_vote_pres', String(Date.now()));
      const key = 'vote_' + candidate;
      const v = parseInt(localStorage.getItem(key) || '0', 10);
      localStorage.setItem(key, String(v + 1));
      const msgEl = $('eleicoesMsgPresidente');
      if (msgEl) {
        msgEl.style.color = 'var(--green)';
        msgEl.innerText = 'Voto computado com sucesso! Você pode votar novamente em 10 minutos.';
        setTimeout(() => { if (msgEl) msgEl.innerText = ''; }, 5000);
      }
      updateElections();
    }
  };

  function getPortalBrandClass(nome: string): string {
    const norm = (nome || '').toLowerCase().trim();
    if (norm.includes('ge') || norm.includes('globo esporte')) return 'src-ge';
    if (norm.includes('g1')) return 'src-g1';
    if (norm.includes('cnn')) return 'src-cnn';
    if (norm.includes('uol')) return 'src-uol';
    if (norm.includes('metrópoles') || norm.includes('metropoles')) return 'src-metropoles';
    if (norm.includes('terra')) return 'src-terra';
    if (norm.includes('band')) return 'src-band';
    if (norm.includes('folha')) return 'src-folha';
    if (norm.includes('estadão') || norm.includes('estadao')) return 'src-estadao';
    if (norm.includes('bbc')) return 'src-bbc';
    if (norm.includes('jovem pan') || norm.includes('jp')) return 'src-jp';
    if (norm.includes('r7')) return 'src-r7';
    if (norm.includes('gazeta')) return 'src-gazeta';
    if (norm.includes('valor')) return 'src-valor';
    if (norm.includes('o globo') || norm.includes('oglobo')) return 'src-oglobo';
    if (norm.includes('lance')) return 'src-lance';
    if (norm.includes('espn')) return 'src-espn';
    if (norm.includes('agência sp') || norm.includes('agencia sp')) return 'src-agenciasp';
    if (norm.includes('agência brasil') || norm.includes('agencia brasil')) return 'src-agenciabrasil';
    if (norm.includes('carta capital') || norm.includes('cartacapital')) return 'src-cartacapital';
    if (norm.includes('techtudo')) return 'src-techtudo';
    if (norm.includes('olhar digital')) return 'src-olhardigital';
    if (norm.includes('canaltech')) return 'src-canaltech';
    if (norm.includes('tecmundo')) return 'src-tecmundo';
    if (norm.includes('jovem nerd')) return 'src-jovemnerd';
    if (norm.includes('omelete')) return 'src-omelete';
    if (norm.includes('antena 1') || norm.includes('antena1')) return 'src-antena1';
    if (norm.includes('brasileirão') || norm.includes('brasileirao')) return 'src-brasileirao';
    if (norm.includes('sbt')) return 'src-sbt';
    if (norm.includes('veja')) return 'src-veja';
    if (norm.includes('o tempo') || norm.includes('otempo')) return 'src-otempo';
    if (norm.includes('nsc')) return 'src-nsc';
    if (norm.includes('tribuna')) return 'src-tribuna';
    if (norm.includes('diário do nordeste') || norm.includes('diario do nordeste')) return 'src-diario';
    if (norm.includes('commercio')) return 'src-jc';
    if (norm.includes('a tarde')) return 'src-atarde';
    if (norm.includes('nd mais') || norm.includes('ndmais')) return 'src-ndmais';
    if (norm.includes('correio do povo')) return 'src-correiodopovo';
    if (norm.includes('poder360') || norm.includes('poder 360')) return 'src-poder360';
    if (norm.includes('exame')) return 'src-exame';
    if (norm.includes('infomoney')) return 'src-infomoney';
    if (norm.includes('canal rural')) return 'src-canalrural';
    if (norm.includes('correio braziliense')) return 'src-correio';
    if (norm.includes('gzh')) return 'src-gzh';
    if (norm.includes('google')) return 'src-googlenews';
    return '';
  }

  function renderPortalLogoBadge(nome: string): string {
    const norm = (nome || '').toLowerCase().trim();
    if (norm.includes('ge') || norm === 'globo esporte') {
      return `<span class="portal-badge-ge">ge</span>`;
    }
    if (norm.includes('g1')) {
      return `<span class="portal-badge-g1">g1</span>`;
    }
    if (norm.includes('cnn')) {
      return `<span class="portal-badge-cnn"><span class="portal-cnn-txt">CNN</span><span class="portal-cnn-sub">BRASIL</span></span>`;
    }
    if (norm.includes('uol')) {
      return `<span class="portal-badge-uol"><span class="portal-uol-dot"></span><span class="portal-uol-txt">UOL</span></span>`;
    }
    if (norm.includes('metrópoles') || norm.includes('metropoles')) {
      return `<span class="portal-badge-metropoles">METRÓPOLES</span>`;
    }
    if (norm.includes('terra')) {
      return `<span class="portal-badge-terra"><span class="portal-terra-txt">terra</span></span>`;
    }
    if (norm.includes('band')) {
      return `<span class="portal-badge-band">BAND</span>`;
    }
    if (norm.includes('folha')) {
      return `<span class="portal-badge-folha">FOLHA</span>`;
    }
    if (norm.includes('estadão') || norm.includes('estadao')) {
      return `<span class="portal-badge-estadao">ESTADÃO</span>`;
    }
    if (norm.includes('bbc')) {
      return `<span class="portal-badge-bbc"><span class="bbc-box">B</span><span class="bbc-box">B</span><span class="bbc-box">C</span><span class="bbc-br">BRASIL</span></span>`;
    }
    if (norm.includes('jovem pan') || norm.includes('jp')) {
      return `<span class="portal-badge-jp"><span class="jp-logo">JP</span><span class="jp-news">NEWS</span></span>`;
    }
    if (norm.includes('r7')) {
      return `<span class="portal-badge-r7">R7</span>`;
    }
    if (norm.includes('gazeta')) {
      return `<span class="portal-badge-gazeta">GAZETA</span>`;
    }
    if (norm.includes('valor')) {
      return `<span class="portal-badge-valor">VALOR</span>`;
    }
    if (norm.includes('o globo') || norm.includes('oglobo')) {
      return `<span class="portal-badge-oglobo">O GLOBO</span>`;
    }
    if (norm.includes('lance')) {
      return `<span class="portal-badge-lance">LANCE!</span>`;
    }
    if (norm.includes('espn')) {
      return `<span class="portal-badge-espn">ESPN</span>`;
    }
    if (norm.includes('agência sp') || norm.includes('agencia sp')) {
      return `<span class="portal-badge-agenciasp">GOV.SP</span>`;
    }
    if (norm.includes('agência brasil') || norm.includes('agencia brasil')) {
      return `<span class="portal-badge-agenciabrasil">AGÊNCIA BRASIL</span>`;
    }
    if (norm.includes('carta capital') || norm.includes('cartacapital')) {
      return `<span class="portal-badge-cartacapital">CARTA CAPITAL</span>`;
    }
    if (norm.includes('sbt')) {
      return `<span class="portal-badge-sbt">SBT NEWS</span>`;
    }
    if (norm.includes('veja')) {
      return `<span class="portal-badge-veja">VEJA</span>`;
    }
    if (norm.includes('o tempo') || norm.includes('otempo')) {
      return `<span class="portal-badge-otempo">O TEMPO</span>`;
    }
    if (norm.includes('gzh')) {
      return `<span class="portal-badge-gzh">GZH</span>`;
    }
    if (norm.includes('nsc')) {
      return `<span class="portal-badge-nsc">NSC TOTAL</span>`;
    }
    if (norm.includes('poder360') || norm.includes('poder 360')) {
      return `<span class="portal-badge-poder">PODER360</span>`;
    }
    if (norm.includes('exame')) {
      return `<span class="portal-badge-exame">EXAME</span>`;
    }
    if (norm.includes('infomoney')) {
      return `<span class="portal-badge-infomoney">INFOMONEY</span>`;
    }
    if (norm.includes('canal rural')) {
      return `<span class="portal-badge-rural">CANAL RURAL</span>`;
    }
    if (norm.includes('correio braziliense') || norm.includes('correio')) {
      return `<span class="portal-badge-correio">CORREIO</span>`;
    }
    if (norm.includes('techtudo')) {
      return `<span class="portal-badge-techtudo">techtudo</span>`;
    }
    if (norm.includes('olhar digital')) {
      return `<span class="portal-badge-olhardigital">olhar digital</span>`;
    }
    if (norm.includes('canaltech')) {
      return `<span class="portal-badge-canaltech">canaltech</span>`;
    }
    if (norm.includes('tecmundo')) {
      return `<span class="portal-badge-tecmundo">tecmundo</span>`;
    }
    if (norm.includes('jovem nerd')) {
      return `<span class="portal-badge-jovemnerd">JN</span>`;
    }
    if (norm.includes('omelete')) {
      return `<span class="portal-badge-omelete">OMELETE</span>`;
    }
    if (norm.includes('antena 1') || norm.includes('antena1')) {
      return `<span class="portal-badge-antena1">ANTENA 1</span>`;
    }
    if (norm.includes('brasileirão') || norm.includes('brasileirao')) {
      return `<span class="portal-badge-brasileirao">BRASILEIRÃO</span>`;
    }
    if (norm.includes('google')) {
      return `<span class="portal-badge-googlenews">Google News</span>`;
    }
    return `<span class="portal-badge-generic">${nome.toUpperCase()}</span>`;
  }

  function renderInitialNewsGrids() {
    // 1. Notícias de Futebol no menu Futebol na TV foram removidas conforme solicitado
    const futebolGrid = $('futebol-news-grid');
    if (futebolGrid) {
      futebolGrid.style.display = 'none';
    }

    // 2. Notícias de Música e Entretenimento (debaixo de Top 3)
    const entretenimentoGrid = $('entretenimento-news-grid');
    if (entretenimentoGrid && (!entretenimentoGrid.innerHTML || entretenimentoGrid.innerHTML.trim() === '')) {
      entretenimentoGrid.innerHTML = fallbackNoticiasEntretenimento.map(item => {
        const brandCls = getPortalBrandClass(item.fonte);
        return `
          <a href="#" onclick="event.preventDefault();" class="home-news-card">
            <span class="home-news-source ${brandCls}">${item.fonte}</span>
            <div class="home-news-title">${item.titulo}</div>
            <div style="font-size:10px; color:var(--text-3); margin-top:auto;">Portal ${item.fonte} &rarr;</div>
          </a>
        `;
      }).join('');
    }

    // 3. Notícias de Podcast e Tecnologia (debaixo de Podcast)
    const podcastGrid = $('podcast-news-grid');
    if (podcastGrid && (!podcastGrid.innerHTML || podcastGrid.innerHTML.trim() === '')) {
      const first = fallbackNoticiasPodcast[0];
      podcastGrid.innerHTML = `
        <a href="${first.link}" target="_blank" rel="noopener noreferrer" class="podcast-news-item podcast-news-large">
          <img src="${first.img}" alt="News">
          <div class="podcast-news-overlay">
            <span class="home-news-source ${getPortalBrandClass(first.source)}" style="margin-bottom:8px;">${first.source}</span>
            <div class="podcast-news-title">${first.title}</div>
          </div>
        </a>
        ${fallbackNoticiasPodcast.slice(1, 5).map(n => `
          <a href="${n.link}" target="_blank" rel="noopener noreferrer" class="podcast-news-item podcast-news-small">
            <img src="${n.img}" alt="News">
            <div class="podcast-news-overlay">
              <span class="home-news-source ${getPortalBrandClass(n.source)}" style="margin-bottom:4px; font-size:9px;">${n.source}</span>
              <div class="podcast-news-title">${n.title}</div>
            </div>
          </a>
        `).join('')}
      `;
    }

  }

  async function parseFeedToHTML(feedsArray: Array<{ nome: string; url: string }>, limit = 10, _icone = "📰 Notícia:") {
    const cards: string[] = [];
    const seenTitles = new Set<string>();

    // Limita requisições externas simultâneas ao rss2json (máx 4 por chamada) para não travar a rede do navegador
    const promises = feedsArray.map(async (p, idx) => {
      let portalAdded = false;

      if (idx < 4) {
        const feedUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(p.url)}`;
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 2500);
          const res = await fetch(feedUrl, { signal: controller.signal });
          clearTimeout(timeoutId);
          const data = await res.json();
          if (data.status === 'ok' && data.items && data.items.length > 0) {
            data.items.slice(0, 2).forEach((item: any) => {
              const rawTitle = decodificarEntidades(item.title).split(' - ')[0].trim();
              const normalized = rawTitle.toLowerCase().replace(/[^a-z0-9]/g, '');
              if (!seenTitles.has(normalized) && rawTitle.length > 8) {
                seenTitles.add(normalized);
                portalAdded = true;
                const link = item.link;
                const brandCls = getPortalBrandClass(p.nome);
                cards.push(`
                  <a href="${link}" target="_blank" rel="noopener noreferrer" class="home-news-card">
                    <span class="home-news-source ${brandCls}">${p.nome}</span>
                    <div class="home-news-title">${rawTitle}</div>
                    <div style="font-size:10px; color:var(--text-3); margin-top:auto;">Ler matéria completa &rarr;</div>
                  </a>
                `);
                allNewsPool.push(`<div class="ticker-item">${renderPortalLogoBadge(p.nome)} <span style="color:#ffffff; font-weight:600; margin-left:4px;">${rawTitle}</span></div>`);
              }
            });
          }
        } catch {}
      }

      // Fallback com notícias exclusivas e não repetidas para cada portal
      if (!portalAdded && fallbackNoticiasPortais) {
        const fb = fallbackNoticiasPortais.find(f => f.fonte.toLowerCase() === p.nome.toLowerCase());
        if (fb) {
          const norm = fb.titulo.toLowerCase().replace(/[^a-z0-9]/g, '');
          if (!seenTitles.has(norm)) {
            seenTitles.add(norm);
            const brandCls = getPortalBrandClass(fb.fonte);
            cards.push(`
              <a href="#" onclick="event.preventDefault();" class="home-news-card">
                <span class="home-news-source ${brandCls}">${fb.fonte}</span>
                <div class="home-news-title">${fb.titulo}</div>
                <div style="font-size:10px; color:var(--text-3); margin-top:auto;">Portal ${fb.fonte} &rarr;</div>
              </a>
            `);
            allNewsPool.push(`<div class="ticker-item">${renderPortalLogoBadge(fb.fonte)} <span style="color:#ffffff; font-weight:600; margin-left:4px;">${fb.titulo}</span></div>`);
          }
        }
      }
    });

    await Promise.allSettled(promises);
    cards.sort(() => 0.5 - Math.random());
    return cards.slice(0, limit);
  }

  async function loadHomeNews() {
    try {
      const res = await fetch(`/api/noticias/hoje?_=${Date.now()}`, { cache: 'no-store', signal: AbortSignal.timeout(6500) });
      if (res.ok) {
        const data = await res.json();
        const freshItems = Array.isArray(data?.items) ? data.items : (Array.isArray(data) ? data : []);
        if (freshItems.length > 0) {
          noticiasHojeList = freshItems;
          allNewsPool = freshItems.map((it: any) => {
            const portal = String(it.portal || 'Notícias').trim();
            const title = escapeTickerText(String(it.title || '').trim());
            const timeBadge = it.hora
              ? `<span style="background:rgba(0,156,59,0.28); color:var(--green-glow); font-weight:900; font-size:10.5px; padding:1px 6px; border-radius:4px; margin-left:6px;">${escapeTickerText(it.hora)}</span>`
              : '';
            return `<div class="ticker-item">${renderPortalLogoBadge(portal)}${timeBadge} <span style="color:#ffffff; font-weight:600; margin-left:6px;">${title}</span></div>`;
          });
          currentNewsIndex = 0;
          wakeTickerForLoadedTopics(['all']);
          return;
        }
      }
    } catch {}

    // Fallback para fontes ao vivo já carregadas pelo servidor antes de recorrer a texto genérico
    const liveCombined: Array<{ portal: string; title: string }> = [];
    const pushLive = (arr: any[], portal: string) => {
      if (!Array.isArray(arr)) return;
      for (const item of arr.slice(0, 6)) {
        const t = String(item?.title || '').trim();
        if (t.length > 18) liveCombined.push({ portal, title: t });
      }
    };
    pushLive(bbcBrasilList, 'BBC Brasil');
    pushLive(ebcNewsList, 'Agência Brasil');
    pushLive(poder360List, 'Poder360');
    pushLive(otempoUltimasList, 'O Tempo');
    pushLive(exameNewsList, 'Exame');
    pushLive(brasil61NewsList, 'Brasil 61');
    pushLive(correio24hNewsList, 'Correio 24h');
    pushLive(soledadeNewsList, 'Soledade Notícias');

    if (liveCombined.length > 0) {
      allNewsPool = liveCombined.map(it =>
        `<div class="ticker-item">${renderPortalLogoBadge(it.portal)} <span style="color:#ffffff; font-weight:600; margin-left:4px;">${escapeTickerText(it.title)}</span></div>`
      );
      currentNewsIndex = 0;
      return;
    }

    allNewsPool = [];
    await parseFeedToHTML(mainFeeds, 10, "📰 Notícia:");
    currentNewsIndex = 0;
  }

  async function loadFutebolNews() {
    // Cards de notícias de futebol removidos do menu Futebol na TV
    const futebolGrid = $('futebol-news-grid');
    if (futebolGrid) futebolGrid.style.display = 'none';
  }

  async function loadEntretenimentoNews() {
    const htmlArray = await parseFeedToHTML(entretenimentoFeeds, 10);
    if (htmlArray.length < 5 && fallbackNoticiasEntretenimento) {
      fallbackNoticiasEntretenimento.forEach(item => {
        const brandCls = getPortalBrandClass(item.fonte);
        htmlArray.push(`
          <a href="#" onclick="event.preventDefault();" class="home-news-card">
            <span class="home-news-source ${brandCls}">${item.fonte}</span>
            <div class="home-news-title">${item.titulo}</div>
            <div style="font-size:10px; color:var(--text-3); margin-top:auto;">Portal ${item.fonte} &rarr;</div>
          </a>
        `);
      });
    }
    if (htmlArray.length > 0 && $('entretenimento-news-grid')) {
      $('entretenimento-news-grid')!.innerHTML = htmlArray.slice(0, 10).join('');
    }
  }

  async function loadPoliticaNews() {
    const htmlArray = await parseFeedToHTML(politicaFeeds, 10, "🏛️ Política:");
    const defaultPoliticaCards = [
      { fonte: "Eleições 2026", titulo: "TSE atualiza calendário eleitoral e regras para campanhas digitais e biometria." },
      { fonte: "Congresso", titulo: "Câmara e Senado debatem pautas econômicas e reformas tributárias para o novo semestre." },
      { fonte: "Pesquisa", titulo: "Novos levantamentos mostram empate técnico na disputa presidencial de 2026." },
      { fonte: "Governo SP", titulo: "Governo de São Paulo anuncia pacote de investimentos em infraestrutura e transporte." },
      { fonte: "STF", titulo: "Supremo Tribunal Federal pauta decisões cruciais sobre segurança jurídica e marcos legais." }
    ];
    while (htmlArray.length < 10) {
      const item = defaultPoliticaCards[htmlArray.length % defaultPoliticaCards.length];
      const brandCls = getPortalBrandClass(item.fonte);
      htmlArray.push(`
        <a href="#" onclick="event.preventDefault();" class="home-news-card">
          <span class="home-news-source ${brandCls}">${item.fonte}</span>
          <div class="home-news-title">${item.titulo}</div>
          <div style="font-size:10px; color:var(--text-3); margin-top:auto;">Acompanhe a cobertura &rarr;</div>
        </a>
      `);
    }
    if ($('politica-news-grid')) $('politica-news-grid')!.innerHTML = htmlArray.slice(0, 10).join('');
  }

  async function loadPodcastImagesNews() {
    const htmlArray: Array<{ title: string; link: string; img: string; source: string }> = [];
    const promises = podcastFeeds.map(async p => {
      const feedUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(p.url + '?t=' + Date.now())}`;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);
        const res = await fetch(feedUrl, { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json();
        if (data.status === 'ok' && data.items && data.items.length > 0) {
          data.items.forEach((item: any) => {
            const thumb = item.thumbnail || (item.enclosure && item.enclosure.link) || (item.description.match(/src="(https?:\/\/[^"]+)"/) || [])[1];
            if (thumb && htmlArray.length < 5) {
              const titulo = decodificarEntidades(item.title).split(' - ')[0];
              htmlArray.push({ title: titulo, link: item.link, img: thumb, source: p.nome });
            }
          });
        }
      } catch {}
    });

    await Promise.allSettled(promises);

    if (fallbackNoticiasPodcast) {
      fallbackNoticiasPodcast.forEach(fb => {
        if (!htmlArray.some(x => x.source === fb.source)) {
          htmlArray.push(fb);
        }
      });
    }

    const targetGrid = $('home-image-news-grid') || $('podcast-news-grid');
    if (htmlArray.length > 0 && targetGrid) {
      const first = htmlArray[0];
      targetGrid.innerHTML = `
        <a href="${first.link}" target="_blank" rel="noopener noreferrer" class="podcast-news-item podcast-news-large">
          <img src="${first.img}" alt="News" loading="lazy">
          <div class="podcast-news-overlay">
            <span class="home-news-source ${getPortalBrandClass(first.source)}" style="margin-bottom:8px;">${first.source}</span>
            <div class="podcast-news-title">${first.title}</div>
          </div>
        </a>
        ${htmlArray.slice(1, 16).map(n => `
          <a href="${n.link}" target="_blank" rel="noopener noreferrer" class="podcast-news-item podcast-news-small">
            <img src="${n.img}" alt="News" loading="lazy">
            <div class="podcast-news-overlay">
              <span class="home-news-source ${getPortalBrandClass(n.source)}" style="margin-bottom:4px; font-size:9px;">${n.source}</span>
              <div class="podcast-news-title">${n.title}</div>
            </div>
          </a>
        `).join('')}
      `;
    }
  }

  function getAvatarFromName(fullName: string) {
    if (!fullName) return 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80';
    const first = fullName.trim().split(' ')[0].toLowerCase();
    const isFemale = /a$/i.test(first) || ['míriam', 'raquel', 'carmen', 'eliane', 'aline', 'iris', 'ruth', 'ester', 'beatriz', 'elis', 'taís', 'lilian', 'amanda', 'mariana', 'larissa', 'camila', 'fernanda'].includes(first);
    let hash = 0;
    for (let i = 0; i < fullName.length; i++) hash = fullName.charCodeAt(i) + ((hash << 5) - hash);
    const femaleAvatars = [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80'
    ];
    const maleAvatars = [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&h=150&q=80'
    ];
    const list = isFemale ? femaleAvatars : maleAvatars;
    return list[Math.abs(hash) % list.length];
  }

  let pedidoShowcaseIndex = 0;
  let pedidoShowcaseTimer: any = null;

  function renderPedidos() {
    const container = $('listaPedidosOuvintes');
    if (!container) return;
    let saved = JSON.parse(localStorage.getItem('radio_custom_requests_v2') || '[]');
    saved = saved.filter((p: any) => 
      (Date.now() - p.time) < 86400000 && 
      !p.nome.toUpperCase().includes('ARTUR') && 
      !p.nome.toUpperCase().includes('GABRIEL') && 
      !(p.pedido && p.pedido.toUpperCase().includes('CRUEL SUMMER'))
    );
    localStorage.setItem('radio_custom_requests_v2', JSON.stringify(saved));

    // Regra 7: Calcula dinamicamente o dia da semana atual em português
    const diasSemana = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
    const hojeDiaSemana = diasSemana[new Date().getDay()];

    const bancoDePedidosBase = [
      { nome: "Beatriz Lima", pedido: "Die With A Smile - Lady Gaga & Bruno Mars", oferecimento: `para minha irmã Júlia em Curitiba neste ${hojeDiaSemana}.`, estado: "Paraná" },
      { nome: "Felipe Santos", pedido: "Me Leva Pra Casa - Israel & Rodolffo", oferecimento: `para todos os amigos na chácara em Goiânia neste ${hojeDiaSemana}.`, estado: "Goiás" },
      { nome: "Camila Duarte", pedido: "Birds of a Feather - Billie Eilish", oferecimento: `para a galera de Boa Viagem e Olinda ligada na Líder FM!`, estado: "Pernambuco" },
      { nome: "Thiago Moreira", pedido: "Save Your Tears - The Weeknd", oferecimento: `dedicado a todos os motoristas e ouvintes de Campinas neste ${hojeDiaSemana}.`, estado: "São Paulo" },
      { nome: "Larissa Ramos", pedido: "Beautiful Things - Benson Boone", oferecimento: `para meu namorado André em Fortaleza neste ${hojeDiaSemana}!`, estado: "Ceará" },
      { nome: "Rafael Costa", pedido: "Evidências - Chitãozinho & Xororó", oferecimento: `para os amigos do churrasco de domingo em Porto Alegre!`, estado: "Rio Grande do Sul" },
      { nome: "Mariana Souza", pedido: "A Gente Dá Certo - Lauana Prado", oferecimento: `para meu esposo Carlos em Belo Horizonte neste ${hojeDiaSemana}.`, estado: "Minas Gerais" },
      { nome: "Lucas Oliveira", pedido: "Várias Queixas - Gilsons", oferecimento: `para a turma do Pelourinho curtindo a Líder FM em Salvador!`, estado: "Bahia" },
      { nome: "Renan Matos", pedido: "PocPoc - Pedro Sampaio", oferecimento: `para a galera do treino no Parque da Cidade em Brasília!`, estado: "Distrito Federal" },
      { nome: "Isabela Freitas", pedido: "Voando pro Pará - Joelma", oferecimento: `dedicado aos ouvintes de Manaus e de todo o Norte!`, estado: "Amazonas" },
      { nome: "Bruno Nogueira", pedido: "Tempo Perdido - Legião Urbana", oferecimento: `para a galera da praia da Joaquina curtindo a melhor rádio!`, estado: "Santa Catarina" },
      { nome: "Aline Moreira", pedido: "Caju - Liniker", oferecimento: `para toda a família em Vitória curtindo o dia!`, estado: "Espírito Santo" },
      { nome: "Rodrigo Silveira", pedido: "Gostava Tanto de Você - Tim Maia", oferecimento: `para a galera de Copacabana e Niterói no Rio!`, estado: "Rio de Janeiro" },
      { nome: "Juliana Mendes", pedido: "Ai Preto - L7NNON & Biel do Furdunço", oferecimento: `para os amigos de Belém do Pará curtindo a rádio!`, estado: "Pará" },
      { nome: "Gustavo Rocha", pedido: "Balada Boa - Gusttavo Lima", oferecimento: `para a comitiva de Cuiabá ligada na Líder FM!`, estado: "Mato Grosso" },
      { nome: "Fernanda Ribeiro", pedido: "Anunciação - Alceu Valença", oferecimento: `para todos os conterrâneos de João Pessoa e Campina Grande!`, estado: "Paraíba" },
      { nome: "Cláudio Pires", pedido: "Ilha do Amor - Tribo de Jah", oferecimento: `para a família no Centro Histórico de São Luís!`, estado: "Maranhão" },
      { nome: "Débora Brandão", pedido: "Minha Mulher Não Deixa Não - Reginho", oferecimento: `para a galera de Maceió e da Praia do Francês!`, estado: "Alagoas" },
      { nome: "Marcio Fagundes", pedido: "Esperando na Janela - Gilberto Gil", oferecimento: `para todo o litoral de Natal e Ponta Negra!`, estado: "Rio Grande do Norte" },
      { nome: "Vanessa Cavalcante", pedido: "Chorei na Vaquejada - Eric Land", oferecimento: `para todos os ouvintes de Teresina e Parnaíba!`, estado: "Piauí" }
    ];

    const todosPedidos = [...saved, ...bancoDePedidosBase];
    const MAX_PEDIDOS_POR_LOTE = 10;
    const totalLotes = Math.ceil(todosPedidos.length / MAX_PEDIDOS_POR_LOTE);
    const loteIndex = pedidoShowcaseIndex % totalLotes;
    const start = loteIndex * MAX_PEDIDOS_POR_LOTE;
    const pedidosAtuais = todosPedidos.slice(start, start + MAX_PEDIDOS_POR_LOTE);

    container.innerHTML = `
      <div style="width:100%; display:flex; flex-direction:column; gap:12px;">
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:12px; width:100%;">
          ${pedidosAtuais.map((p: any) => `
            <div class="pedido-card-item" style="background:#ffffff; border:1px solid var(--line); border-radius:14px; padding:14px 16px; box-shadow:0 4px 14px rgba(0,0,0,0.04); display:flex; flex-direction:column; gap:6px; transition:transform 0.2s ease;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:14px; font-weight:900; color:var(--blue-deep);">${p.nome}</span>
                <span style="background:rgba(0,156,59,0.12); color:var(--green); font-weight:900; padding:3px 10px; border-radius:99px; font-size:11px;">
                  ${p.estado}
                </span>
              </div>
              <div style="font-size:13px; color:var(--text-1);">
                <strong style="color:var(--green); font-weight:800;">Música:</strong> <span style="font-weight:700;">${p.pedido}</span>
              </div>
              <div style="font-size:12px; color:var(--text-2); font-style:italic;">
                "Ofereço: ${p.oferecimento}"
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    if (pedidoShowcaseTimer) clearInterval(pedidoShowcaseTimer);
    // Regra do Usuário: a cada 5 minutos troca no máximo 10 pessoas e estado
    pedidoShowcaseTimer = setInterval(() => {
      pedidoShowcaseIndex++;
      renderPedidos();
    }, 5 * 60 * 1000);
  }

  window.enviarPedido = (e: any) => {
    e.preventDefault();
    const nome = ($('reqNome') as HTMLInputElement).value;
    const estado = ($('reqEstado') as HTMLInputElement).value;
    const musica = ($('reqMusica') as HTMLInputElement).value;
    const oferecimento = ($('reqOferecimento') as HTMLInputElement).value;
    const novoPedido = { nome, estado, pedido: musica, oferecimento, time: Date.now() };
    const saved = JSON.parse(localStorage.getItem('radio_custom_requests_v2') || '[]');
    saved.unshift(novoPedido);
    localStorage.setItem('radio_custom_requests_v2', JSON.stringify(saved));
    e.target.reset();
    renderPedidos();
    alert("Seu pedido foi registrado na central!");
  };

  let lastScheduledProgHourKey = '';
  function updateProgramacao() {
    const now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();
    try {
      const spTimeParts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now).split(':');
      if (spTimeParts.length === 3) {
        h = parseInt(spTimeParts[0], 10);
        m = parseInt(spTimeParts[1], 10);
        s = parseInt(spTimeParts[2], 10);
      }
    } catch {}
    const progH = h % 2 !== 0 ? h - 1 : h;
    const elapsedMinutes = ((h - progH) * 60) + m + (s / 60);
    const pct = (elapsedMinutes / 120) * 100;
    document.querySelectorAll('.prog-card').forEach(c => {
      const cardH = parseInt(c.getAttribute('data-hour') || '-1');
      const bar = c.querySelector('.prog-progress-bar') as HTMLElement;
      if (cardH === progH) {
        c.classList.add('current');
        if (bar) bar.style.width = pct.toFixed(1) + '%';
      } else {
        c.classList.remove('current');
        if (bar) bar.style.width = '0%';
      }
    });

    const progNoAr = GRADE_PROGRAMACAO_HORARIOS.find(p => h >= p.startHour && h < p.endHour);
    if (progNoAr) {
      const hourSlotKey = `${h}_${progNoAr.nome}`;
      if (lastScheduledProgHourKey && lastScheduledProgHourKey !== hourSlotKey) {
        lastScheduledProgHourKey = hourSlotKey;
        void notifyProgramStarted(progNoAr.nome);
      } else if (!lastScheduledProgHourKey) {
        lastScheduledProgHourKey = hourSlotKey;
      }
    }
  }
  setInterval(updateProgramacao, 10000);

  let musicasTop3: any[] = [];
  let currentPreviewId: string | null = null;
  let currentTop3Genero = '';
  const top3Aberturas: Record<number, string> = {
    1: 'https://files.catbox.moe/iw1va1.mp3',
    2: 'https://files.catbox.moe/03w41b.mp3',
    3: 'https://files.catbox.moe/4e415w.mp3'
  };

  // Evita pré-carregar múltiplos arquivos MP3 no startup para não concorrer com o player principal

  // Regra 4: MÚSICAS QUE CURTIR: apenas músicas que o ouvinte curtir pelo player, persistente no localStorage
  let musicasCurtidasPool: string[] = [];
  try {
    const savedLiked = localStorage.getItem('radio_playlist_musicas_curtidas_persistente_v1');
    if (savedLiked) {
      const parsed = JSON.parse(savedLiked);
      if (Array.isArray(parsed)) {
        // Remove quaisquer músicas mocadas antigas que o usuário não curtiu
        const indesejadas = [
          "barulho do foguete",
          "canudinho",
          "todo seu",
          "pipoco",
          "escrito nas estrelas",
          "meio termo"
        ];
        musicasCurtidasPool = parsed.filter(m => !indesejadas.some(u => m.toLowerCase().includes(u)));
        localStorage.setItem('radio_playlist_musicas_curtidas_persistente_v1', JSON.stringify(musicasCurtidasPool));
      }
    }
  } catch {
    musicasCurtidasPool = [];
  }

  function renderLikedSongsTicker() {
    const bar = $('top3LikedTickerBar');
    const track = $('top3LikedTickerTrack');
    if (!track) return;
    if (bar) bar.style.display = 'flex';
    if (!musicasCurtidasPool || musicasCurtidasPool.length === 0) {
      track.innerHTML = `<span class="liked-song-empty" style="color:rgba(255,255,255,0.7); font-size:12px; font-weight:600; padding:0 8px;">Toque no botão 'Curtir' no player durante as músicas para salvar sua playlist favorita aqui!</span>`;
      return;
    }
    const items = musicasCurtidasPool.map(m => `
      <span class="liked-song-item" style="display:inline-flex; align-items:center; gap:6px;">
        <span style="color:var(--yellow); font-size:12px;">🎵</span>
        <span style="color:#ffffff; font-weight:700;">${m}</span>
      </span>
    `).join('<span class="liked-separator" style="color:rgba(255,255,255,0.35); margin:0 18px; font-weight:700;">•</span>');
    track.innerHTML = items;
  }

  function adicionarMusicaCurtida(musica: string) {
    if (!musica || musica.trim() === '' || musica.includes('Carregando') || musica.includes('Conectando')) return;
    const clean = musica.trim();
    if (!musicasCurtidasPool.includes(clean)) {
      musicasCurtidasPool.unshift(clean);
      if (musicasCurtidasPool.length > 50) musicasCurtidasPool.pop();
      try {
        localStorage.setItem('radio_playlist_musicas_curtidas_persistente_v1', JSON.stringify(musicasCurtidasPool));
      } catch {}
      renderLikedSongsTicker();
    }
  }

  function removerMusicaCurtida(musica: string) {
    if (!musica) return;
    const clean = musica.trim();
    musicasCurtidasPool = musicasCurtidasPool.filter(m => m.toLowerCase() !== clean.toLowerCase());
    try {
      localStorage.setItem('radio_playlist_musicas_curtidas_persistente_v1', JSON.stringify(musicasCurtidasPool));
    } catch {}
    renderLikedSongsTicker();
  }

  function getGeneroForEpoch(epoch: number): string {
    return top3Generos[epoch % top3Generos.length] || top3Generos[0];
  }

  function carregarMusicasDoGenero(genero: string) {
    currentTop3Genero = genero;
    const filtradas = bancoDeMusicas3.filter(m => m.genero === genero);
    if (filtradas.length >= 3) {
      return filtradas.slice(0, 3).map(t => ({ ...t, votes: 0, id: 'm_' + t.id }));
    }
    const outros = bancoDeMusicas3.filter(m => m.genero !== genero);
    return [...filtradas, ...outros].slice(0, 3).map(t => ({ ...t, votes: 0, id: 'm_' + t.id }));
  }

  // Regra 3: EXCLUIR ESSE TEXTO DEIXAR SEM Gênero da Hora: House & Club • Troca a cada 1 hora • Meta: 100 Votos
  function updateTop3HeaderBadge() {
    const badge = $('top3HourlyBadge');
    if (badge) {
      badge.innerHTML = '';
      badge.style.display = 'none';
    }
    renderLikedSongsTicker();
  }

  async function fetchCoversTop3() {
    for (let i = 0; i < musicasTop3.length; i++) {
      const m = musicasTop3[i];
      if (!m.cover || m.cover === '' || m.cover.includes('ui-avatars') || !m.album) {
        try {
          const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(m.name + ' ' + m.artist)}&entity=song&limit=1`);
          const d = await res.json();
          if (d.results && d.results.length > 0) {
            const item = d.results[0];
            if (item.artworkUrl100) m.cover = item.artworkUrl100.replace('100x100bb', '600x600bb');
            if (item.previewUrl) m.preview = item.previewUrl;
            if (item.collectionName && !m.album) m.album = item.collectionName;
          } else if (!m.cover) {
            m.cover = `https://ui-avatars.com/api/?name=${encodeURIComponent(m.artist)}&background=random`;
          }
        } catch {
          if (!m.cover) m.cover = `https://ui-avatars.com/api/?name=${encodeURIComponent(m.artist)}&background=random`;
        }
      }
    }
    localStorage.setItem('radio_top3_disputa_v14', JSON.stringify(musicasTop3));
    renderCharts3();
  }

  function rotacionarTop3NovosDesafiantes() {
    const currentEpoch = Math.floor(Date.now() / 3600000);
    const proxEpoch = currentEpoch + 1;
    const proxGenero = getGeneroForEpoch(proxEpoch);
    musicasTop3 = carregarMusicasDoGenero(proxGenero);
    localStorage.setItem('radio_top3_disputa_v14', JSON.stringify(musicasTop3));
    localStorage.setItem('top3_epoch_v14', proxEpoch.toString());
    localStorage.setItem('top3_genero_v14', proxGenero);
    fetchCoversTop3();
    updateTop3HeaderBadge();
  }

  function simularSubidaDeVotosTop3() {
    if (!musicasTop3 || musicasTop3.length < 3) return;
    const now = new Date();
    const minAtual = now.getMinutes();
    const secAtual = now.getSeconds();

    // Calcula os votos subindo suavemente até atingir a meta
    const progressoHora = Math.min(1, Math.max(0.18, (minAtual * 60 + secAtual) / 3540));
    const metaLider = Math.min(100, Math.max(18, Math.round(progressoHora * 100)));

    musicasTop3.sort((a, b) => b.votes - a.votes);
    if (musicasTop3[0].votes < metaLider) {
      musicasTop3[0].votes = metaLider;
      musicasTop3[1].votes = Math.max(12, Math.round(metaLider * 0.88) - 4);
      musicasTop3[2].votes = Math.max(7, Math.round(metaLider * 0.76) - 8);
      localStorage.setItem('radio_top3_disputa_v14', JSON.stringify(musicasTop3));
      renderCharts3();
    }
  }

  let currentTop3Epoch1h = Math.floor(Date.now() / 3600000);
  let isFetchingBillboardTop3 = false;

  async function carregarBillboardHot100Top3(forceRefresh: boolean = false) {
    if (isFetchingBillboardTop3) return;
    isFetchingBillboardTop3 = true;
    try {
      const epoch1h = Math.floor(Date.now() / 3600000);
      currentTop3Epoch1h = epoch1h;
      const savedEpoch = parseInt(localStorage.getItem('top3_billboard_epoch1h_v2') || '0', 10);
      if (!forceRefresh && savedEpoch === epoch1h) {
        try {
          const cachedStr = localStorage.getItem('radio_top3_disputa_v15');
          if (cachedStr) {
            const parsed = JSON.parse(cachedStr);
            if (Array.isArray(parsed) && parsed.length >= 3 && String(parsed[0]?.id || '').startsWith(`bb_${epoch1h}_`)) {
              musicasTop3 = parsed.slice(0, 3);
              renderCharts3();
              fetchCoversTop3();
              return;
            }
          }
        } catch {}
      }

      const res = await fetch(`/api/billboard/hot-100-top3?epoch=${epoch1h}${forceRefresh ? '&refresh=1' : ''}`);
      if (res.ok) {
        const data: any = await res.json();
        const tracks = Array.isArray(data?.tracks) ? data.tracks : [];
        if (tracks.length >= 3) {
          musicasTop3 = tracks.slice(0, 3).map((t: any, idx: number) => ({
            id: t.id || `bb_${epoch1h}_${idx + 1}`,
            name: String(t.name || '').trim(),
            artist: String(t.artist || '').trim(),
            album: String(t.album || `${t.name} - Billboard Hot 100`),
            cover: String(t.cover || ''),
            preview: String(t.preview || ''),
            votes: 1250 - idx * 180,
            pct: 100 - idx * 15
          }));
          localStorage.setItem('radio_top3_disputa_v15', JSON.stringify(musicasTop3));
          localStorage.setItem('top3_billboard_epoch1h_v2', String(epoch1h));
          localStorage.setItem('top3_genero_v15', 'Billboard Hot 100');
          renderCharts3();
          fetchCoversTop3();
          return;
        }
      }
    } catch {
    } finally {
      isFetchingBillboardTop3 = false;
    }

    if (!musicasTop3 || musicasTop3.length < 3) {
      musicasTop3 = bancoDeMusicas3.map((m, idx) => ({
        ...m,
        votes: 1250 - idx * 180,
        pct: 100 - idx * 15
      }));
      localStorage.setItem('radio_top3_disputa_v15', JSON.stringify(musicasTop3));
      renderCharts3();
      fetchCoversTop3();
    }
  }

  function checkTop3Reset() {
    try {
      for (let v = 3; v <= 14; v++) {
        localStorage.removeItem(`radio_top3_disputa_v${v}`);
        localStorage.removeItem(`top3_genero_v${v}`);
        localStorage.removeItem(`top3_epoch_v${v}`);
      }
      localStorage.removeItem('top3_billboard_epoch3h_v1');
    } catch {}

    updateTop3HeaderBadge();
    void carregarBillboardHot100Top3(false);

    // Verifica a cada 60 segundos se completou nova hora para sortear 3 novas músicas do Billboard Hot 100 sem repetir
    setInterval(() => {
      const epochAgora = Math.floor(Date.now() / 3600000);
      if (epochAgora !== currentTop3Epoch1h) {
        currentTop3Epoch1h = epochAgora;
        void carregarBillboardHot100Top3(true);
      }
    }, 60000);
  }

  let previewTimer: any = null;

  function renderCharts3() {
    const list = $('chartsList');
    if (!list) return;
    updateTop3HeaderBadge();
    musicasTop3.sort((a, b) => b.votes - a.votes);
    const audioPreview = $('itunesPreview') as HTMLAudioElement;
    const top3IntroAudio = $('top3IntroAudio') as HTMLAudioElement;
    const isPlayingMusic = (audioPreview && !audioPreview.paused);
    const isPlayingVinheta = (top3IntroAudio && !top3IntroAudio.paused);

    const medals = ['🥇 TOP 1', '🥇 TOP 2', '🥇 TOP 3'];
    const rankTitles = ['Mais Pedida da Líder', 'Em Alta na Rádio', 'Desafiante da Semana'];

    let html = '';
    musicasTop3.slice(0, 3).forEach((s, i) => {
      // Regra do Usuário: Top 1, Top 2 e Top 3 todos com a mesma cor ouro do primeiro
      const matchedData = bancoDeMusicas3.find(b => b.name.toLowerCase() === (s.name || '').toLowerCase());
      const fallbackCover = matchedData?.cover || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80';
      const capaUrl = (s.cover && !s.cover.includes('ui-avatars')) ? s.cover : fallbackCover;
      const albumNome = s.album || matchedData?.album || `${s.name} - Single`;

      const isThisTrackCurrent = (currentPreviewId === s.id);
      const isThisVinhetaPlaying = isThisTrackCurrent && isPlayingVinheta;
      const isThisMusicPlaying = isThisTrackCurrent && isPlayingMusic;

      let btnText = '<i class="fa-solid fa-play"></i>';
      let btnClass = 'btn-play-chart';
      let btnTitle = 'Ouvir Abertura e Música';

      if (isThisVinhetaPlaying) {
        btnText = '<i class="fa-solid fa-play"></i>';
        btnClass = 'btn-play-chart vinheta-pulsing';
        btnTitle = 'Abertura oficial tocando';
      } else if (isThisMusicPlaying) {
        btnText = '<i class="fa-solid fa-pause"></i>';
        btnClass = 'btn-play-chart playing';
        btnTitle = 'Pausar música';
      }

      const pct = Math.min(100, Math.max(0, s.votes));

      html += `
        <div class="top3-player-card" data-rank="${i}">
          <div class="top3-card-header" style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; width:100%; margin:0 auto 4px auto; gap:4px;">
            <span class="top3-rank-badge" style="background:#ffd700; color:#000000; border:1.5px solid #d97706; box-shadow:0 4px 12px rgba(255,215,0,0.45); font-weight:900; margin:0 auto; text-align:center;">
              ${medals[i] || 'TOP ' + (i + 1)}
            </span>
            <span class="top3-status-pill" style="margin:0 auto; text-align:center; display:inline-block;">${rankTitles[i] || 'Top 3'}</span>
          </div>

          <div class="top3-cover-container">
            <img src="${capaUrl}" alt="${s.name}" class="top3-cover-img" onerror="this.onerror=null; this.src='${fallbackCover}'" />
          </div>

          <div class="top3-meta-info">
            <h4 class="top3-track-name" title="${s.name}">${s.name}</h4>
            <p class="top3-artist-name">${s.artist}</p>
            <div class="top3-album-badge" style="display:inline-flex; align-items:center; gap:6px; margin-top:6px; padding:3px 10px; background:rgba(0,156,59,0.08); border:1px solid rgba(0,156,59,0.18); border-radius:6px; font-size:11.5px; font-weight:700; color:var(--blue-deep);">
              <i class="fa-solid fa-compact-disc" style="color:var(--green); font-size:13px;"></i>
              <span><strong style="color:var(--green); font-weight:800;">Álbum:</strong> ${albumNome}</span>
            </div>
          </div>

          <div class="top3-votes-box">
            <div class="top3-votes-row">
              <span>Votação do Ouvinte</span>
              <strong>${s.votes} votos</strong>
            </div>
            <div class="top3-votes-bar-track">
              <div class="top3-votes-bar-fill" style="width: ${pct}%;"></div>
            </div>
          </div>

          <div class="preview-progress" id="prog_${s.id}" style="width:100%; height:5px; background:#e2e8f0; border-radius:6px; margin-bottom:12px; overflow:hidden;">
            <div class="preview-bar" style="width:0%; height:100%; background:var(--green); transition: width 0.2s linear;"></div>
          </div>

          <div class="top3-card-actions">
            <button class="${btnClass}" id="btn_prev_${s.id}" title="${btnTitle}" onclick="playTop3Track('${s.preview}', '${s.id}', ${i + 1})">
              ${btnText}
            </button>
            <div class="top3-vote-buttons-row">
              <button class="btn-vote-chart up" title="Votar (+1)" onclick="voteSong3('${s.id}', 1)">
                <i class="fa-solid fa-thumbs-up"></i>
              </button>
              <button class="btn-vote-chart down" title="Descurtir (-1)" onclick="voteSong3('${s.id}', -1)">
                <i class="fa-solid fa-thumbs-down"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    });
    list.innerHTML = html;
  }

  function executarMusicaPreview(previewUrl: string, trackId: string) {
    const audio = $('itunesPreview') as HTMLAudioElement;
    if (!audio || !previewUrl) {
      currentPreviewId = null;
      renderCharts3();
      return;
    }
    if (previewTimer) clearInterval(previewTimer);
    audio.src = previewUrl;
    audio.currentTime = 0;
    audio.play().then(() => {
      renderCharts3();
      previewTimer = setInterval(() => {
        const progContainer = $(`prog_${trackId}`);
        const bar = progContainer?.querySelector('.preview-bar') as HTMLElement;
        if (bar && audio.duration) {
          const maxSec = Math.min(45, audio.duration || 45);
          const pct = Math.min(100, (audio.currentTime / maxSec) * 100);
          bar.style.width = pct + '%';
        }
        if (audio.currentTime >= 45 || audio.paused || audio.ended) {
          clearInterval(previewTimer);
          if (audio.currentTime >= 45) {
            audio.pause();
            currentPreviewId = null;
            renderCharts3();
          }
        }
      }, 250);
    }).catch(() => {
      currentPreviewId = null;
      renderCharts3();
    });
    audio.onended = () => {
      if (previewTimer) clearInterval(previewTimer);
      currentPreviewId = null;
      renderCharts3();
    };
  }

  window.playTop3Track = (previewUrl: string, trackId: string, rankPosition: number) => {
    const audio = $('itunesPreview') as HTMLAudioElement;
    const introAudio = $('top3IntroAudio') as HTMLAudioElement;

    // Regra 2: "quando clicar na abertura enquanto esta tocando a vinheta o player toca imediatamente."
    if (currentPreviewId === trackId && introAudio && !introAudio.paused) {
      introAudio.pause();
      introAudio.currentTime = 0;
      executarMusicaPreview(previewUrl, trackId);
      return;
    }

    if (currentPreviewId === trackId && audio && !audio.paused) {
      audio.pause();
      currentPreviewId = null;
      renderCharts3();
      return;
    }

    stopAllOtherMedia('preview');
    currentPreviewId = trackId;
    const aberturaUrl = top3Aberturas[rankPosition];
    if (aberturaUrl && introAudio) {
      if (introAudio.src !== aberturaUrl) {
        introAudio.src = aberturaUrl;
      }
      introAudio.currentTime = 0;
      // Pre-carrega a música antecipadamente para tocar sem delay quando a vinheta acabar
      if (audio && previewUrl) {
        if (audio.src !== previewUrl) {
          audio.src = previewUrl;
        }
        audio.preload = 'auto';
        try { audio.load(); } catch {}
      }
      introAudio.play().then(() => {
        renderCharts3();
        introAudio.onended = () => executarMusicaPreview(previewUrl, trackId);
      }).catch(() => executarMusicaPreview(previewUrl, trackId));
      renderCharts3();
    } else {
      executarMusicaPreview(previewUrl, trackId);
    }
  };

  (window as any).executarMusicaPreviewDireto = (previewUrl: string, trackId: string) => {
    const introAudio = $('top3IntroAudio') as HTMLAudioElement;
    if (introAudio) { introAudio.pause(); introAudio.currentTime = 0; }
    stopAllOtherMedia('preview');
    currentPreviewId = trackId;
    executarMusicaPreview(previewUrl, trackId);
  };

  window.voteSong3 = (id: string, val: number) => {
    const track = musicasTop3.find(m => m.id === id);
    if (track) {
      track.votes += val;
      localStorage.setItem('radio_top3_disputa_v14', JSON.stringify(musicasTop3));
      if (val > 0) {
        adicionarMusicaCurtida(`${track.artist} - ${track.name}`);
      }
      renderCharts3();
    }
  };

  let podcastDataList = [...PODCASTS_ITEMS.slice(0, 4)];
  let podcastTracks = PODCASTS_ITEMS.slice(0, 4).map(p => p.url);
  let podcastTitles = PODCASTS_ITEMS.slice(0, 4).map(p => `${p.autor}: ${p.titulo}`);
  let podTrackIndex = 0;

  function initPodcastUI() {
    const podPlaylistDOM = $('podPlaylistDOM');
    const podAudio = $('podcastAudio') as HTMLAudioElement;
    if (!podPlaylistDOM) return;
    const dateToday = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());
    const itemsHoje = PODCASTS_ITEMS.slice(0, 4);
    podPlaylistDOM.innerHTML = itemsHoje.map((item, i) => {
      const catBadge = item.categoria ? `<strong style="color:var(--green); font-size:10px; text-transform:uppercase; margin-right:6px;">[${escapeDailyHtml(item.categoria)}]</strong>` : '';
      const metaInfo = [item.autor, item.data || dateToday, item.duracao].filter(Boolean).join(' • ');
      const metaTag = metaInfo ? ` <strong style="color:#64748b; font-size:10px; margin-left:6px;">• ${escapeDailyHtml(metaInfo)}</strong>` : ` <strong style="color:var(--green); font-size:10.5px; margin-left:6px;">• HOJE (${dateToday})</strong>`;
      return `
        <div id="pod-t-${i}" class='pod-track ${i === podTrackIndex ? 'active' : ''}' onclick='selectPodcast(${i})'>
          <i class='fa-solid fa-circle-play' style='flex-shrink:0;'></i>
          <div class='pod-marquee'>
            <span class='pod-track-title' title='${escapeDailyHtml(item.titulo)}'>${catBadge}${escapeDailyHtml(item.titulo)}${metaTag}</span>
          </div>
        </div>
      `;
    }).join('');
    if (podTrackIndex >= itemsHoje.length) podTrackIndex = 0;
    if (podcastTracks.length > 0 && podAudio && podAudio.paused && !isPodcastPlayingVinheta) {
      podAudio.src = podcastTracks[podTrackIndex];
      podAudio.load();
    }
    const podBar = $('podProgressBar');
    if (podBar && !podBar.getAttribute('data-seek-init')) {
      podBar.setAttribute('data-seek-init', 'true');
      podBar.addEventListener('click', (e: MouseEvent) => {
        const podA = $('podcastAudio') as HTMLAudioElement;
        if (podA && podA.duration && isFinite(podA.duration)) {
          const rect = podBar.getBoundingClientRect();
          const clickX = e.clientX - rect.left;
          const ratio = Math.max(0, Math.min(1, clickX / rect.width));
          podA.currentTime = ratio * podA.duration;
        }
      });
    }
  }

  let lastPodcastListSig = '';
  // Notícias em Áudio — Radioagência Nacional (EBC) com rotação automática a cada 2 horas
  async function carregarAudiosNoticiasEmAudio() {
    try {
      const res = await fetch('/api/radioweb/audios');
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length > 0) {
          const dateToday = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());
          const novosItens = list.slice(0, 4).map((it: any, idx: number) => ({
            id: it.id || `ebc_audio_${idx}`,
            categoria: it.categoria || 'Radioagência',
            autor: it.autor || 'Radioagência Nacional',
            duracao: it.duracao || '',
            titulo: it.titulo,
            tamanho: it.tamanho || '',
            url: it.url,
            data: it.data || dateToday
          }));
          const sig = novosItens.map(p => `${p.url}|${p.titulo}|${p.data}`).join(';;');
          if (sig === lastPodcastListSig) return;
          lastPodcastListSig = sig;
          PODCASTS_ITEMS.splice(0, PODCASTS_ITEMS.length, ...novosItens);
          podcastDataList = [...novosItens];
          podcastTracks = PODCASTS_ITEMS.map(p => p.url);
          podcastTitles = PODCASTS_ITEMS.map(p => `${p.autor}: ${p.titulo}`);
          initPodcastUI();
        }
      }
    } catch {}
  }



  function renderRodapeOfertasMarquee() {
    const track = document.querySelector('.apoiadores-marquee-track');
    if (!track) return;

    const fallbackImg = 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80';
    const buildAtacadaoCard = (promo: any, idx: number) => `
      <div class="sponsor-card" data-key="atc-${promo.id}-${idx}" style="width:250px; flex-shrink:0; padding:16px 12px;">
        <div class="sponsor-logo" style="background:#ffffff; border-radius:12px; padding:8px; height:115px; display:flex; align-items:center; justify-content:center;">
          <img src="${promo.imagem || fallbackImg}" alt="${escapeTickerText(promo.nome)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallbackImg}'" style="width:100%; height:100%; object-fit:contain;" />
        </div>
        <span style="background:#ff1744; color:#ffffff; font-size:9.5px; font-weight:900; padding:3px 12px; border-radius:99px; text-transform:uppercase; margin:0 auto 6px auto; align-self:center; text-align:center; box-shadow:0 2px 6px rgba(255,23,68,0.25);">
          ${escapeTickerText(promo.descontoBadge || 'OFERTA')}
        </span>
        <div style="font-size:10.5px; font-weight:800; color:var(--green); text-transform:uppercase; margin-bottom:3px;">
          ${escapeTickerText(promo.categoria || 'Oferta')} • Atacadão
        </div>
        <strong style="font-size:13px; color:var(--blue-deep); margin-bottom:6px; line-height:1.25; height:32px; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;">
          ${escapeTickerText(promo.nome)}
        </strong>
        <div style="font-size:16px; font-weight:900; color:var(--blue-deep); margin-bottom:10px;">
          ${escapeTickerText(promo.precoPor || '')}
        </div>
        <a class="sponsor-zap" href="${promo.linkCatalogo || 'https://www.atacadao.com.br/'}" target="_blank" rel="noopener noreferrer" style="background:var(--green); color:#ffffff; width:100%; justify-content:center; box-sizing:border-box;">
          <i class="fa-solid fa-bag-shopping"></i> Ver no Catálogo
        </a>
      </div>
    `;

    const buildBrandProdCard = (prod: any, brand: 'Sadia' | 'Perdigão', badgeColor: string, idx: number) => {
      const imgUrl = prod.imagem ? `/api/image-proxy?url=${encodeURIComponent(prod.imagem)}` : fallbackImg;
      const buyHref = prod.linkComprar || prod.link || 'https://www.mercatoemcasa.com.br/';
      return `
        <div class="sponsor-card" data-key="${brand.toLowerCase()}-${prod.id || idx}-${idx}" style="width:250px; flex-shrink:0; padding:16px 12px;">
          <div class="sponsor-logo" style="background:#ffffff; border-radius:12px; padding:8px; height:115px; display:flex; align-items:center; justify-content:center;">
            <img src="${imgUrl}" alt="${escapeTickerText(prod.nome)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallbackImg}'" style="width:100%; height:100%; object-fit:contain;" />
          </div>
          <span style="background:${badgeColor}; color:#ffffff; font-size:9.5px; font-weight:900; padding:3px 12px; border-radius:99px; text-transform:uppercase; margin:0 auto 6px auto; align-self:center; text-align:center; box-shadow:0 2px 6px rgba(0,0,0,0.2);">
            ${brand.toUpperCase()} • OFICIAL
          </span>
          <div style="font-size:10.5px; font-weight:800; color:var(--green); text-transform:uppercase; margin-bottom:3px;">
            Onde comprar: Mercato em Casa
          </div>
          <strong style="font-size:13px; color:var(--blue-deep); margin-bottom:6px; line-height:1.25; height:32px; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;">
            ${escapeTickerText(prod.nome)}
          </strong>
          <div style="font-size:16px; font-weight:900; color:var(--blue-deep); margin-bottom:10px;">
            ${escapeTickerText(prod.valor || 'Confira o valor')}
          </div>
          <a class="sponsor-zap" href="${buyHref}" target="_blank" rel="noopener noreferrer" style="background:${badgeColor}; color:#ffffff; width:100%; justify-content:center; box-sizing:border-box;">
            <i class="fa-solid fa-cart-shopping"></i> Comprar • Mercato em Casa
          </a>
        </div>
      `;
    };

    // Ordem obrigatória: todos do Atacadão -> Sadia Produtos -> Perdigão Produtos (duplicado para rolagem contínua)
    const sadiaSlice = sadiaProdutosList.slice(0, 12);
    const perdigaoSlice = perdigaoProdutosList.slice(0, 12);
    const sequenceHtml = [
      ...ATACADAO_PROMOCOES_DATA.map((p, i) => buildAtacadaoCard(p, i)),
      ...sadiaSlice.map((p, i) => buildBrandProdCard(p, 'Sadia', '#e11d48', i)),
      ...perdigaoSlice.map((p, i) => buildBrandProdCard(p, 'Perdigão', '#d97706', i))
    ].join('');

    const totalCards = ATACADAO_PROMOCOES_DATA.length + sadiaSlice.length + perdigaoSlice.length;
    const durationSec = Math.max(150, Math.round(totalCards * 4.5));
    (track as HTMLElement).style.animationDuration = `${durationSec}s`;
    track.innerHTML = sequenceHtml + sequenceHtml;
  }

  // Regra do Usuário: Ofertas Atacadão, seguidas por Sadia Produtos e Perdigão Produtos
  async function carregarOfertasAtacadao() {
    try {
      const [resAtc, resSad, resPerd] = await Promise.allSettled([
        fetch('/api/atacadao/ofertas'),
        fetch('/api/sadia/produtos'),
        fetch('/api/perdigao/produtos')
      ]);
      if (resAtc.status === 'fulfilled' && resAtc.value.ok) {
        const ofertas = await resAtc.value.json();
        if (Array.isArray(ofertas) && ofertas.length > 0) {
          ATACADAO_PROMOCOES_DATA.splice(0, ATACADAO_PROMOCOES_DATA.length, ...ofertas);
        }
      }
      if (resSad.status === 'fulfilled' && resSad.value.ok) {
        const sadia = await resSad.value.json();
        if (Array.isArray(sadia) && sadia.length > 0) {
          sadiaProdutosList = sadia;
        }
      }
      if (resPerd.status === 'fulfilled' && resPerd.value.ok) {
        const perd = await resPerd.value.json();
        if (Array.isArray(perd) && perd.length > 0) {
          perdigaoProdutosList = perd;
        }
      }
      renderRodapeOfertasMarquee();
    } catch {}
  }

  function updatePodUI() {
    const podPlaylistDOM = $('podPlaylistDOM');
    if (!podPlaylistDOM) return;
    const tracks = podPlaylistDOM.querySelectorAll('.pod-track');
    const podPageActive = Boolean(document.getElementById('page-podcast')?.classList.contains('active-page'));
    tracks.forEach((el, idx) => {
      if (idx === podTrackIndex) {
        el.classList.add('active');
        if (podPageActive) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } else {
        el.classList.remove('active');
      }
    });
  }

  let isPodcastPlayingVinheta = false;
  let isRadioDuckedForPodcast = false;

  function restoreRadioVolumeFromPodcast() {
    isRadioDuckedForPodcast = false;
    const activeRadio = getActiveAudio();
    if (activeRadio) {
      fadeInDeck(activeRadio, getUserVolume(), 1.1);
    }
  }

  function duckRadioVolumeForPodcast() {
    isRadioDuckedForPodcast = true;
    const activeRadio = getActiveAudio();
    if (activeRadio && !activeRadio.paused) {
      clearDeckFade(activeRadio);
      const startVol = Math.max(0.15, activeRadio.volume || getUserVolume());
      const targetVol = Math.min(startVol, 0.15);
      const startTime = Date.now();
      const durationMs = 650;
      (activeRadio as any).__fadeTimer = setInterval(() => {
        const progress = Math.min(1, (Date.now() - startTime) / durationMs);
        const curve = Math.cos(progress * Math.PI * 0.5);
        try {
          activeRadio.volume = targetVol + (startVol - targetVol) * curve;
        } catch {}
        if (progress >= 1) {
          clearDeckFade(activeRadio);
          try { activeRadio.volume = targetVol; } catch {}
        }
      }, 30);
    }
  }

  function stopAllPodcastAudioElements() {
    const podAudio = $('podcastAudio') as HTMLAudioElement;
    if (podAudio) {
      try {
        podAudio.pause();
        podAudio.onended = null;
        podAudio.onerror = null;
      } catch {}
    }
    const vinhetaAudio = ($('podcastVinhetaAudio') || $('introAudio')) as HTMLAudioElement;
    if (vinhetaAudio) {
      try {
        vinhetaAudio.pause();
        vinhetaAudio.onended = null;
        vinhetaAudio.onerror = null;
      } catch {}
    }
    isPodcastPlayingVinheta = false;
  }

  function loadPodcastTrack(autoplay = true, comVinheta = true) {
    const podAudio = $('podcastAudio') as HTMLAudioElement;
    const podPlayIcon = $('podPlayIcon');
    if (podcastTracks.length === 0 || !podAudio) return;

    // Regra do Usuário: para imediatamente qualquer áudio anterior para não acavalar
    stopAllPodcastAudioElements();
    updatePodUI();

    if (autoplay) {
      duckRadioVolumeForPodcast();
      stopAllOtherMedia('podcast');

      const targetSrc = podcastTracks[podTrackIndex] || PODCASTS_ITEMS[0]?.url || '';
      if (podPlayIcon) podPlayIcon.className = 'fa-solid fa-pause';
      const progressBarReset = ($('podProgress') || document.querySelector('.phone-bar-progress')) as HTMLElement;
      if (progressBarReset) progressBarReset.style.width = '0%';
      setLogotipoPiscando(true);

      const iniciarAudioDoPodcast = () => {
        isPodcastPlayingVinheta = false;
        let retriedWithProxy = false;
        podAudio.src = targetSrc;
        podAudio.currentTime = 0;
        podAudio.muted = false;
        podAudio.volume = 1.0;
        setLogotipoPiscando(true);

        const tryFallbackProxyOrNext = () => {
          if (!retriedWithProxy && targetSrc && !targetSrc.includes('/api/audio-proxy')) {
            retriedWithProxy = true;
            podAudio.src = `/api/audio-proxy?url=${encodeURIComponent(targetSrc)}`;
            podAudio.currentTime = 0;
            podAudio.muted = false;
            podAudio.volume = 1.0;
            podAudio.play().catch(() => {
              if (podTrackIndex < podcastTracks.length - 1) {
                podTrackIndex++;
                loadPodcastTrack(true, false);
              } else {
                if (podPlayIcon) podPlayIcon.className = 'fa-solid fa-play';
                setLogotipoPiscando(false);
                restoreRadioVolumeFromPodcast();
              }
            });
            return;
          }
          if (podTrackIndex < podcastTracks.length - 1) {
            podTrackIndex++;
            loadPodcastTrack(true, false);
          } else {
            if (podPlayIcon) podPlayIcon.className = 'fa-solid fa-play';
            setLogotipoPiscando(false);
            restoreRadioVolumeFromPodcast();
          }
        };

        podAudio.onerror = () => {
          tryFallbackProxyOrNext();
        };

        podAudio.onended = () => {
          // Regra do Usuário: "quando terminar o primeiro ja vai para o segundo assim em até acabar quando terminar o volume do player volta a 100 porcento."
          if (podTrackIndex < podcastTracks.length - 1) {
            podTrackIndex++;
            loadPodcastTrack(true, false);
          } else {
            // Acabaram os áudios do podcast
            if (podPlayIcon) podPlayIcon.className = 'fa-solid fa-play';
            setLogotipoPiscando(false);
            restoreRadioVolumeFromPodcast();
          }
        };

        podAudio.ontimeupdate = () => {
          const progressBar = ($('podProgress') || document.querySelector('.phone-bar-progress')) as HTMLElement;
          if (progressBar && podAudio.duration && isFinite(podAudio.duration) && podAudio.duration > 0) {
            const pct = (podAudio.currentTime / podAudio.duration) * 100;
            progressBar.style.width = `${pct}%`;
          }
        };

        const playPromise = podAudio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn('Direct podcast play failed, retrying via proxy:', err);
            tryFallbackProxyOrNext();
          });
        }
      };

      const vinhetaAudio = ($('podcastVinhetaAudio') || $('introAudio')) as HTMLAudioElement;
      if (comVinheta && vinhetaAudio) {
        try {
          isPodcastPlayingVinheta = true;
          vinhetaAudio.src = getResolvedPreloadedUrl(VINHETA_OFICIAL_URL);
          vinhetaAudio.currentTime = 0;
          vinhetaAudio.volume = 1.0;

          let vinhetaEndedDispatched = false;
          const onVinhetaDone = () => {
            if (vinhetaEndedDispatched) return;
            vinhetaEndedDispatched = true;
            vinhetaAudio.removeEventListener('ended', onVinhetaDone);
            vinhetaAudio.removeEventListener('error', onVinhetaDone);
            iniciarAudioDoPodcast();
          };

          vinhetaAudio.addEventListener('ended', onVinhetaDone);
          vinhetaAudio.addEventListener('error', onVinhetaDone);
          const vPromise = vinhetaAudio.play();
          if (vPromise !== undefined) {
            vPromise.catch(() => {
              onVinhetaDone();
            });
          }
          setTimeout(() => {
            if (isPodcastPlayingVinheta && !vinhetaEndedDispatched) {
              onVinhetaDone();
            }
          }, 8500);
        } catch {
          iniciarAudioDoPodcast();
        }
      } else {
        iniciarAudioDoPodcast();
      }
    } else {
      podAudio.src = podcastTracks[podTrackIndex] || PODCASTS_ITEMS[0]?.url || '';
      podAudio.load();
    }
  }

  // Regra do Usuário: "no podcast quando passo para outro áudio aquele para e vai para o que cliquei não fica acavalando os audios do podcast."
  window.selectPodcast = (index: number) => {
    unlockAllAudioElements();
    podTrackIndex = index;
    // Ao clicar em uma faixa, para a anterior imediatamente e toca a clicada sem vinheta e sem acavalar!
    loadPodcastTrack(true, false);
  };

  window.togglePodcast = () => {
    unlockAllAudioElements();
    const podAudio = $('podcastAudio') as HTMLAudioElement;
    const podPlayIcon = $('podPlayIcon');
    if (podcastTracks.length === 0 || !podAudio) return;
    if (podAudio.paused && !isPodcastPlayingVinheta) {
      loadPodcastTrack(true, false);
    } else {
      stopAllPodcastAudioElements();
      setLogotipoPiscando(false);
      if (podPlayIcon) podPlayIcon.className = 'fa-solid fa-play';
      // Regra do Usuário: ao pausar ou terminar o podcast, o volume do player volta ao normal (100%)
      restoreRadioVolumeFromPodcast();
    }
  };

  window.nextPodcast = () => {
    unlockAllAudioElements();
    if (podcastTracks.length === 0 || podTrackIndex >= podcastTracks.length - 1) return;
    podTrackIndex++;
    loadPodcastTrack(true, false);
  };

  window.prevPodcast = () => {
    unlockAllAudioElements();
    if (podcastTracks.length === 0 || podTrackIndex === 0) return;
    podTrackIndex--;
    loadPodcastTrack(true, false);
  };

  let placarAndamento: any[] = [];
  let placarIntervalo: any[] = [];
  let placarEncerrados: any[] = [];
  let placarAgendados: any[] = [];
  let placarScoresAnteriores: Record<string, Record<string, number>> = {};
  let goalTimestamps: Record<string, any> = {};

  function formatBRSafeDate(dateObj: Date) {
    try {
      return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(dateObj);
    } catch {
      const pad = (n: number) => String(n).padStart(2, '0');
      return `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}`;
    }
  }

  function isMatchInPast(ev: any): boolean {
    if (!ev) return true;
    if (ev.status?.type?.state === 'post') return true;

    const hojeYMD = formatBRSafeDate(new Date());
    let matchYMD = '';
    const link = ev.matchDetailUrl || '';
    const dateMatch = link.match(/(\d{2})-(\d{2})-(\d{4})/);
    if (dateMatch) {
      matchYMD = `${dateMatch[3]}-${dateMatch[2]}-${dateMatch[1]}`;
    } else if (ev.date) {
      try {
        const d = new Date(ev.date);
        if (!isNaN(d.getTime())) {
          matchYMD = formatBRSafeDate(d);
        }
      } catch {}
    }

    // Se a data for anterior a hoje (ex: 29/08, 04/09, 12/09, 19/09, 25/09, 26/09):
    if (matchYMD && matchYMD < hojeYMD) {
      return true;
    }

    // Se for do dia de hoje e o horário já passou há mais de 20 minutos sem iniciar:
    if (matchYMD === hojeYMD && ev.horaInicioMinutos !== undefined) {
      const nowSP = new Date();
      const spTime = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(nowSP);
      const [h, m] = spTime.split(':').map(Number);
      const currentHoraMinutos = h * 60 + m;
      if (ev.horaInicioMinutos < currentHoraMinutos - 20) {
        return true;
      }
    }

    return false;
  }

  function isJogoDoDiaAtual(ev: any): boolean {
    if (!ev) return false;
    const hojeYMD = formatBRSafeDate(new Date());

    // 1. Link do placar de futebol com /DD-MM-YYYY-
    const link = ev.matchDetailUrl || '';
    const dateMatch = link.match(/(\d{2})-(\d{2})-(\d{4})/);
    if (dateMatch) {
      const linkYMD = `${dateMatch[3]}-${dateMatch[2]}-${dateMatch[1]}`;
      return linkYMD === hojeYMD;
    }

    // 2. Data do evento (ISO ou objeto Date)
    if (ev.date) {
      try {
        const d = new Date(ev.date);
        if (!isNaN(d.getTime())) {
          return formatBRSafeDate(d) === hojeYMD;
        }
      } catch {}
    }

    return false;
  }

  function formatTickerMatchScore(mandante: any, visitante: any): string {
    const sHome = parseInt(mandante?.score ?? '0', 10);
    const sAway = parseInt(visitante?.score ?? '0', 10);

    let homeColor = '#ffffff';
    let homeScoreColor = '#ffffff';
    let awayColor = '#ffffff';
    let awayScoreColor = '#ffffff';
    let xColor = '#718096';

    if (!isNaN(sHome) && !isNaN(sAway)) {
      if (sHome > sAway) {
        // Time mandante ganhou: fica branco. Time visitante perdeu: fica em cinza com o número de gol
        homeColor = '#ffffff';
        homeScoreColor = '#ffffff';
        awayColor = '#8e9aa8';
        awayScoreColor = '#8e9aa8';
      } else if (sAway > sHome) {
        // Time visitante ganhou: fica branco. Time mandante perdeu: fica em cinza com o número de gol
        homeColor = '#8e9aa8';
        homeScoreColor = '#8e9aa8';
        awayColor = '#ffffff';
        awayScoreColor = '#ffffff';
      } else {
        // Empate: ambos brancos
        homeColor = '#ffffff';
        homeScoreColor = '#ffffff';
        awayColor = '#ffffff';
        awayScoreColor = '#ffffff';
        xColor = 'var(--yellow)';
      }
    }

    return `<span style="color:${homeColor}; font-weight:800;">${mandante?.team?.displayName || ''}</span> ` +
      `<span style="color:${homeScoreColor}; margin:0 4px; font-weight:900;">${mandante?.score ?? '0'}</span> ` +
      `<span style="color:${xColor}; margin:0 4px; font-weight:700;">X</span> ` +
      `<span style="color:${awayScoreColor}; margin:0 4px; font-weight:900;">${visitante?.score ?? '0'}</span> ` +
      `<span style="color:${awayColor}; font-weight:800;">${visitante?.team?.displayName || ''}</span>`;
  }

  function formatarDataHora(dataString: string) {
    try {
      const dataEvento = new Date(dataString);
      const formatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
      return formatter.format(dataEvento).replace(',', ' às ');
    } catch {
      return '';
    }
  }

  function formatarHoraInicio(dataString: string) {
    try {
      const dataEvento = new Date(dataString);
      const formatter = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
      return formatter.format(dataEvento);
    } catch {
      return '';
    }
  }

  function formatarDataHoraProximoJogo(ev: any): string {
    try {
      let dia = '';
      let mes = '';
      let horaMin = ev.horaInicio || '';

      if (ev.matchDetailUrl) {
        const dm = ev.matchDetailUrl.match(/(\d{2})-(\d{2})-(\d{4})/);
        if (dm) {
          dia = dm[1];
          mes = dm[2];
        }
      }

      let dObj: Date | null = null;
      if (ev.date) {
        const d = new Date(ev.date);
        if (!isNaN(d.getTime())) dObj = d;
      }

      if (dObj) {
        const dayFmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' }).format(dObj);
        const parts = dayFmt.split('/');
        dia = parts[0];
        mes = parts[1];
        if (!horaMin) {
          horaMin = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }).format(dObj);
        }
      }

      const agora = new Date();
      const hojeStr = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' }).format(agora);
      const amanhaObj = new Date(agora.getTime() + 86400000);
      const amanhaStr = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit' }).format(amanhaObj);

      const matchDateStr = `${dia}/${mes}`;
      let prefixoData = dia && mes ? `${dia}/${mes}` : 'Em breve';
      if (dia && mes) {
        if (matchDateStr === hojeStr) {
          prefixoData = 'HOJE';
        } else if (matchDateStr === amanhaStr) {
          prefixoData = `AMANHÃ (${dia}/${mes})`;
        } else {
          prefixoData = `${dia}/${mes}`;
        }
      }

      if (horaMin && horaMin.includes(':')) {
        return `${prefixoData} às ${horaMin}`;
      }
      return prefixoData;
    } catch {
      return ev.horaInicio ? `às ${ev.horaInicio}` : 'Em breve';
    }
  }

  async function carregarDetalhesPartida(evento: any) {
    if (!evento) return;
    const id = evento.id;
    const isLive = evento.status?.type?.state === 'in' || evento.status?.type?.state === '2';
    const homeCompetitor = evento.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'home');
    const awayCompetitor = evento.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'away');
    const homeScore = parseInt(homeCompetitor?.score || '0');
    const awayScore = parseInt(awayCompetitor?.score || '0');
    const totalGoalsExpected = homeScore + awayScore;

    if (window.matchDetailsCache && window.matchDetailsCache[id]) {
      const cached = window.matchDetailsCache[id];
      const cachedGoalsCount = (cached.details || []).filter((d: any) => d.isGoal && !d.isAnulado).length;
      const now = Date.now();
      const age = now - (cached.timestamp || 0);

      // Se a partida não está ao vivo e já temos todos os detalhes ou o cache é recente (< 60s)
      if (!isLive && cachedGoalsCount >= totalGoalsExpected && age < 60000) {
        if (cached.details && cached.details.length > 0) {
          evento.competitions[0].details = cached.details;
        }
        if (cached.horaInicio) {
          evento.horaInicio = cached.horaInicio;
        }
        return;
      }
      // Se está ao vivo e o cache é extremamente recente (< 10s) e já contém todos os gols
      if (isLive && cachedGoalsCount >= totalGoalsExpected && age < 10000) {
        if (cached.details && cached.details.length > 0) {
          evento.competitions[0].details = cached.details;
        }
        if (cached.horaInicio) {
          evento.horaInicio = cached.horaInicio;
        }
        return;
      }
    }

    if (evento.rawId || evento.id?.startsWith('fotmob_')) {
      try {
        const rawGid = evento.rawId || evento.id.replace('fotmob_', '');
        await fetchFotmobMatchDetails(rawGid, evento.id);
        if (window.matchDetailsCache?.[evento.id]?.details) {
          evento.competitions[0].details = window.matchDetailsCache[evento.id].details;
        }
      } catch {}
      return;
    }
  }

  function isIntervalo(ev: any): boolean {
    if (!ev) return false;
    if (ev.isIntervalo === true) return true;
    if (!ev.status) return false;
    const type = ev.status.type || {};
    const detail = String(type.detail || '').toLowerCase().trim();
    const shortDetail = String(type.shortDetail || '').toLowerCase().trim();
    const description = String(type.description || '').toLowerCase().trim();
    const name = String(type.name || '').toLowerCase().trim();

    if (name.includes('halftime') || name.includes('status_halftime')) {
      return true;
    }

    const keywords = ['intervalo', 'halftime', 'half-time', 'half time', 'ht', 'fim do 1', 'entretiempo', 'medio tiempo', 'int.', 'int'];
    if (keywords.some(k => detail === k || detail.includes(k) || shortDetail === k || description.includes(k) || name.includes(k))) {
      return true;
    }

    if (detail === 'int' || detail.startsWith('int ') || shortDetail === 'int') {
      return true;
    }

    return false;
  }

  function isShootoutMatch(ev: any): boolean {
    if (!ev) return false;
    if (ev.isShootout === true || ev.isPenalties === true || ev.isPenaltis === true) return true;
    const detailStr = String(ev.status?.type?.detail || ev.status?.type?.description || ev.status?.type?.shortDetail || ev.statusText || '').toLowerCase();
    const nameStr = String(ev.status?.type?.name || '').toLowerCase();
    return detailStr.includes('penal') || detailStr.includes('pênal') || detailStr.includes('shootout') || detailStr.includes('disputa') || nameStr.includes('shootout') || ev.status?.period === 5;
  }

  function getTeamColor(name: string) {
    const colors = ['#002776', '#ffdf00', '#009c3b', '#ff1744', '#8e24aa', '#d50000', '#0288d1', '#f7931a', '#000000', '#1a2a40'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
  }

  // Regra do Usuário: "nomes dos times no placar da TV são apenas as siglas dos times, aumentando mais o escudo sem quebrar as barras do placar da TV."
  const TEAM_SIGLAS_MAP: Record<string, string> = {
    // Série A & B Brasil
    'flamengo': 'FLA',
    'palmeiras': 'PAL',
    'corinthians': 'COR',
    'sao paulo': 'SAO',
    'são paulo': 'SAO',
    'santos': 'SAN',
    'gremio': 'GRE',
    'grêmio': 'GRE',
    'internacional': 'INT',
    'cruzeiro': 'CRU',
    'atletico-mg': 'CAM',
    'atletico mineiro': 'CAM',
    'atlético mineiro': 'CAM',
    'atlético-mg': 'CAM',
    'botafogo': 'BOT',
    'botafogo-rj': 'BOT',
    'fluminense': 'FLU',
    'vasco': 'VAS',
    'vasco da gama': 'VAS',
    'bahia': 'BAH',
    'fortaleza': 'FOR',
    'athletico-pr': 'CAP',
    'athletico paranaense': 'CAP',
    'atlético paranaense': 'CAP',
    'coritiba': 'CFC',
    'criciuma': 'CRI',
    'criciúma': 'CRI',
    'cuiaba': 'CUI',
    'cuiabá': 'CUI',
    'atletico-go': 'ACG',
    'atlético-go': 'ACG',
    'vitoria': 'VIT',
    'vitória': 'VIT',
    'juventude': 'JUV',
    'red bull bragantino': 'RBB',
    'bragantino': 'RBB',
    'sport': 'SPO',
    'sport recife': 'SPO',
    'ceara': 'CEA',
    'ceará': 'CEA',
    'goias': 'GOI',
    'goiás': 'GOI',
    'chapecoense': 'CHA',
    'paysandu': 'PAY',
    'avai': 'AVA',
    'avaí': 'AVA',
    'novorizontino': 'NOV',
    'gremio novorizontino': 'NOV',
    'mirassol': 'MIR',
    'guarani': 'GUA',
    'ponte preta': 'PON',
    'america-mg': 'AME',
    'américa mineiro': 'AME',
    'vila nova': 'VIL',
    'crb': 'CRB',
    'ituano': 'ITU',
    'operario-pr': 'OPE',
    'operário-pr': 'OPE',
    'operario ferroviario': 'OPE',
    'remo': 'REM',
    'nautico': 'NAU',
    'náutico': 'NAU',
    'csa': 'CSA',
    'confianca': 'CON',
    'confiança': 'CON',
    'figueirense': 'FIG',
    'sampaio correa': 'SAM',
    'sampaio corrêa': 'SAM',
    'volta redonda': 'VOL',
    'ypiranga': 'YPI',
    'ypiranga-rs': 'YPI',
    'ferroviaria': 'FER',
    'ferroviária': 'FER',
    'sao bernardo': 'SBO',
    'são bernardo': 'SBO',
    'londrina': 'LON',
    'athletic club': 'ATH',
    'athletic-mg': 'ATH',
    'amazonas': 'AMA',
    'amazonas fc': 'AMA',
    'brusque': 'BRU',
    'botafogo-sp': 'BSP',

    // Argentina / Conmebol
    'boca juniors': 'BOC',
    'boca': 'BOC',
    'river plate': 'RIV',
    'river': 'RIV',
    'racing club': 'RAC',
    'racing': 'RAC',
    'independiente': 'IND',
    'san lorenzo': 'SLO',
    'velez sarsfield': 'VEL',
    'velez': 'VEL',
    'estudiantes': 'EST',
    'estudiantes de la plata': 'EST',
    'rosario central': 'ROS',
    'newells old boys': 'NEW',
    'newells': 'NEW',
    'talleres': 'TAL',
    'lanus': 'LAN',
    'lanús': 'LAN',
    'argentinos juniors': 'ARG',
    'huracan': 'HUR',
    'huracán': 'HUR',
    'banfield': 'BAN',
    'defensa y justicia': 'DEF',
    'godoy cruz': 'GOD',
    'platense': 'PLA',
    'colo-colo': 'COL',
    'universidad de chile': 'UCH',
    'universidad catolica': 'UCA',
    'penarol': 'PEN',
    'peñarol': 'PEN',
    'nacional-uru': 'NAC',
    'nacional': 'NAC',
    'olimpia': 'OLI',
    'cerro porteno': 'CER',
    'cerro porteño': 'CER',
    'libertad': 'LIB',
    'sporting cristal': 'CRI',
    'alianza lima': 'ALI',
    'universitario': 'UNI',
    'melgar': 'MEL',
    'liga de quito': 'LDU',
    'barcelona-equ': 'BSC',
    'independiente del valle': 'IDV',

    // Europa
    'real madrid': 'RMA',
    'barcelona': 'BAR',
    'atletico madrid': 'ATM',
    'atlético de madrid': 'ATM',
    'manchester city': 'MCI',
    'manchester united': 'MUN',
    'liverpool': 'LIV',
    'arsenal': 'ARS',
    'chelsea': 'CHE',
    'tottenham': 'TOT',
    'newcastle': 'NEW',
    'aston villa': 'AST',
    'bayern munich': 'BAY',
    'bayern munchen': 'BAY',
    'bayern de munique': 'BAY',
    'borussia dortmund': 'DOR',
    'bayer leverkusen': 'LEV',
    'rb leipzig': 'LEI',
    'psg': 'PSG',
    'paris saint-germain': 'PSG',
    'marseille': 'MAR',
    'olympique de marseille': 'MAR',
    'monaco': 'MON',
    'juventus': 'JUV',
    'milan': 'MIL',
    'ac milan': 'MIL',
    'inter': 'INT',
    'inter milan': 'INT',
    'inter de milão': 'INT',
    'napoli': 'NAP',
    'roma': 'ROM',
    'lazio': 'LAZ',
    'atalanta': 'ATA',
    'benfica': 'BEN',
    'porto': 'POR',
    'sporting cp': 'SPO',
    'ajax': 'AJA',
    'feyenoord': 'FEY',
    'psv': 'PSV',

    // Seleções
    'brasil': 'BRA',
    'argentina': 'ARG',
    'uruguai': 'URU',
    'colombia': 'COL',
    'colômbia': 'COL',
    'chile': 'CHI',
    'paraguai': 'PAR',
    'equador': 'EQU',
    'peru': 'PER',
    'venezuela': 'VEN',
    'bolivia': 'BOL',
    'bolívia': 'BOL',
    'alemanha': 'ALE',
    'franca': 'FRA',
    'frança': 'FRA',
    'inglaterra': 'ING',
    'espanha': 'ESP',
    'italia': 'ITA',
    'itália': 'ITA',
    'portugal': 'POR',
    'holanda': 'HOL',
    'paises baixos': 'HOL',
    'belgica': 'BEL',
    'bélgica': 'BEL',
    'croacia': 'CRO',
    'croácia': 'CRO',
    'estados unidos': 'EUA',
    'eua': 'EUA',
    'mexico': 'MEX',
    'méxico': 'MEX',
    'japao': 'JAP',
    'japão': 'JAP'
  };

  function getTeamSigla(rawName: string): string {
    if (!rawName) return 'TIM';
    const trimmed = rawName.trim();
    const clean = trimmed.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (TEAM_SIGLAS_MAP[clean]) return TEAM_SIGLAS_MAP[clean];
    if (TEAM_SIGLAS_MAP[trimmed.toLowerCase()]) return TEAM_SIGLAS_MAP[trimmed.toLowerCase()];
    for (const [k, v] of Object.entries(TEAM_SIGLAS_MAP)) {
      if (clean === k || clean.includes(k) || k.includes(clean)) return v;
    }
    const words = trimmed.split(/\s+/).filter(w => w.length > 2 && !['dos', 'das', 'del', 'the', 'club', 'clube', 'futebol', 'ec', 'fc'].includes(w.toLowerCase()));
    if (words.length >= 3) {
      return (words[0][0] + words[1][0] + words[2][0]).toUpperCase();
    }
    const alphaOnly = trimmed.replace(/[^A-Za-z0-9]/g, '');
    return (alphaOnly.substring(0, 3) || 'TIM').toUpperCase();
  }

  // Regra do Usuário: "Liga MX Femenil Apertura Playoff esse campeonato é femenino a bola de notificação tem que ser rosa eo placar da tv tambem rosa."
  function isWomensCompetition(text?: string | null): boolean {
    if (!text) return false;
    const t = String(text).toLowerCase();
    return (
      /\(\s*w\s*\)/i.test(t) ||
      /\bwomen'?s\b/i.test(t) ||
      /\bfem\.?\b/i.test(t) ||
      t.includes('femenil') ||
      t.includes('feminin') ||
      t.includes('women') ||
      t.includes('frauen') ||
      t.includes('dames') ||
      t.includes('femenin') ||
      t.includes('féminin') ||
      t.includes('feminina') ||
      t.includes('feminino') ||
      t.includes('w-league') ||
      t.includes('nwsl') ||
      t.includes('damallsvenskan') ||
      t.includes('liga mx femenil')
    );
  }

  let hide3DBallTimer: any = null;
  function show3DBall(isWomens: boolean, durationMs: number = 5000) {
    const ball = $('goal3DBall');
    const tag = $('goal3DBallTag');
    if (tag) {
      tag.textContent = '';
      tag.style.display = 'none';
    }
    if (!ball) return;
    if (hide3DBallTimer) {
      clearTimeout(hide3DBallTimer);
      hide3DBallTimer = null;
    }
    ball.classList.remove('hide', 'mens', 'womens');
    ball.classList.add(isWomens ? 'womens' : 'mens');
    ball.style.display = 'flex';
    // força reflow para reiniciar animação de escala
    void ball.offsetWidth;
    ball.classList.add('show');
    hide3DBallTimer = setTimeout(() => {
      hide3DBall();
    }, Math.max(1000, durationMs));
  }

  function hide3DBall() {
    if (hide3DBallTimer) {
      clearTimeout(hide3DBallTimer);
      hide3DBallTimer = null;
    }
    const ball = $('goal3DBall');
    if (!ball) return;
    ball.classList.remove('show');
    ball.classList.add('hide');
    setTimeout(() => {
      if (!ball.classList.contains('show')) {
        ball.style.display = 'none';
      }
    }, 320);
  }

  const teamLogoClientCache = new Map<string, string>();

  function normalizeTeamName(name: string): string {
    if (!name) return 'Time';
    const clean = name.trim();
    if (clean.toLowerCase() === 'clube de corridas') return 'Racing Club';
    return clean;
  }

  function getFallbackShieldSvg(teamName: string): string {
    const initial = (teamName || 'T').trim().charAt(0).toUpperCase();
    const color = getTeamColor(teamName) || '#002776';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
      `<defs><linearGradient id="g_${initial}" x1="0%" y1="0%" x2="100%" y2="100%">` +
      `<stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs>` +
      `<path d="M50 6 L88 18 C88 58 50 92 50 92 C50 92 12 58 12 18 Z" fill="url(#g_${initial})" stroke="#ffffff" stroke-width="4"/>` +
      `<path d="M50 14 L80 24 C80 54 50 82 50 82 C50 82 20 54 20 24 Z" fill="none" stroke="#fbbf24" stroke-width="2"/>` +
      `<text x="50" y="58" font-family="'Sora', sans-serif" font-size="34" font-weight="900" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${initial}</text>` +
      `</svg>`;
    try {
      return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
    } catch {
      return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    }
  }



  function wrapCrestUrl(url?: string): string {
    if (!url || typeof url !== 'string') return '';
    const trimmed = url.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('/api/image-proxy') || trimmed.startsWith('data:')) return trimmed;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      // Apenas sites que bloqueiam hotlink externo passam pelo proxy; CDNs públicos carregam diretamente inclusive em deploy estático
      const needsProxy =
        trimmed.includes('futebolnatv.com.br') ||
        trimmed.includes('placardefutebol');
      if (needsProxy) {
        return `/api/image-proxy?url=${encodeURIComponent(trimmed)}&cat=crest`;
      }
    }
    return trimmed;
  }

  function resolveTeamLogo(name: string, externalLogoUrl?: string): string {
    if (!name) return '';

    const wrappedExternal = wrapCrestUrl(externalLogoUrl);
    // Prioridade máxima: URL de origem autêntica (FotMob, ESPN, TheSportsDB, etc.), nunca escudo genérico
    if (
      externalLogoUrl &&
      typeof externalLogoUrl === 'string' &&
      externalLogoUrl.startsWith('http') &&
      !externalLogoUrl.endsWith('.html') &&
      !externalLogoUrl.includes('default-team-logo') &&
      !knownBrokenLogosSet.has(externalLogoUrl) &&
      !knownBrokenLogosSet.has(wrappedExternal)
    ) {
      return wrappedExternal;
    }

    const norm = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    let clean = name.trim().toLowerCase()
      .replace(/-(mg|sp|rj|rs|pr|ba|pe|ce|sc|go)$/i, '')
      .replace(/\s+f\.?c\.?$/i, '')
      .replace(/\s+e\.?c\.?$/i, '')
      .trim();

    const cleanNorm = norm(name)
      .replace(/-(mg|sp|rj|rs|pr|ba|pe|ce|sc|go)$/i, '')
      .replace(/\s+f\.?c\.?$/i, '')
      .replace(/\s+e\.?c\.?$/i, '')
      .trim();

    if (clean === 'clube de corridas' || cleanNorm === 'clube de corridas') clean = 'racing club';

    if (clean === 'hong kong' || cleanNorm === 'hong kong' || clean === 'hong kong china' || cleanNorm === 'hong kong china') {
      return 'https://a.espncdn.com/i/teamlogos/countries/500/hkg.png';
    }

    // Correspondência estrita por chave exata no mapa estático (sem substring solto para evitar escudo de outro clube)
    if (TEAM_SHIELDS_MAP[clean] && !knownBrokenLogosSet.has(TEAM_SHIELDS_MAP[clean])) {
      return TEAM_SHIELDS_MAP[clean];
    }
    if (TEAM_SHIELDS_MAP[cleanNorm] && !knownBrokenLogosSet.has(TEAM_SHIELDS_MAP[cleanNorm])) {
      return TEAM_SHIELDS_MAP[cleanNorm];
    }
    const rawLower = name.trim().toLowerCase();
    if (TEAM_SHIELDS_MAP[rawLower] && !knownBrokenLogosSet.has(TEAM_SHIELDS_MAP[rawLower])) {
      return TEAM_SHIELDS_MAP[rawLower];
    }

    let base = clean
      .replace(/\s*(sub[-\s]?\d+|u[-\s]?\d+|feminino|fem\b|women|femenino)/gi, '')
      .replace(/-(mg|sp|rj|rs|pr|ba|pe|ce|sc|go)$/i, '')
      .replace(/\s+f\.?c\.?$/i, '')
      .replace(/\s+e\.?c\.?$/i, '')
      .trim();

    let baseNorm = cleanNorm
      .replace(/\s*(sub[-\s]?\d+|u[-\s]?\d+|feminino|fem\b|women|femenino)/gi, '')
      .replace(/-(mg|sp|rj|rs|pr|ba|pe|ce|sc|go)$/i, '')
      .replace(/\s+f\.?c\.?$/i, '')
      .replace(/\s+e\.?c\.?$/i, '')
      .trim();

    if (base && TEAM_SHIELDS_MAP[base] && !knownBrokenLogosSet.has(TEAM_SHIELDS_MAP[base])) {
      return TEAM_SHIELDS_MAP[base];
    }
    if (baseNorm && TEAM_SHIELDS_MAP[baseNorm] && !knownBrokenLogosSet.has(TEAM_SHIELDS_MAP[baseNorm])) {
      return TEAM_SHIELDS_MAP[baseNorm];
    }

    // Cache de escudos reais verificados (nunca SVG genérico)
    const cacheKey = (baseNorm || cleanNorm || clean).trim();
    if (teamLogoClientCache.has(cacheKey)) {
      const cached = teamLogoClientCache.get(cacheKey)!;
      if (cached && !cached.startsWith('data:image/svg') && !knownBrokenLogosSet.has(cached)) {
        return cached;
      }
    }

    const targetNameForSlug = base || name;
    const slugKey = targetNameForSlug.toLowerCase().trim();
    if (!pendingCrestFetches.has(slugKey)) {
      pendingCrestFetches.add(slugKey);
      fetch(`/api/team-crest?team=${encodeURIComponent(name.trim() || slugKey)}`)
        .then(r => r.json())
        .then(d => {
          if (d && d.logoUrl && !d.logoUrl.includes('placeholder') && !knownBrokenLogosSet.has(d.logoUrl)) {
            const safeUrl = wrapCrestUrl(d.logoUrl);
            const pre = new Image();
            pre.onload = () => {
              teamLogoClientCache.set(cacheKey, safeUrl);
              const normTarget = norm(name);
              document.querySelectorAll('img[data-team]').forEach((el: any) => {
                const attr = (el.getAttribute('data-team') || '').trim();
                if (attr === name || norm(attr) === normTarget) {
                  el.src = safeUrl;
                }
              });
            };
            pre.onerror = () => {
              knownBrokenLogosSet.add(d.logoUrl);
              knownBrokenLogosSet.add(safeUrl);
            };
            pre.src = safeUrl;
          }
        })
        .catch(() => {});
    }

    return getFallbackShieldSvg(name);
  }

  function getTeamInitials(name: string): string {
    if (!name) return 'FC';
    const clean = name.replace(/[-_]/g, ' ').trim();
    const words = clean.split(/\s+/).filter(w => !['de', 'da', 'do', 'dos', 'das', 'e', 'fc', 'ec', 'sc', 'sp', 'rj', 'mg', 'rs', 'pr'].includes(w.toLowerCase()));
    if (words.length >= 2) {
      return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
    }
    return clean.slice(0, Math.min(3, clean.length)).toUpperCase();
  }

  const brokenLogosSet = new Set<string>();
  const brokenMatchesSet = new Set<string>();
  (window as any).brokenLogosSet = brokenLogosSet;
  (window as any).brokenMatchesSet = brokenMatchesSet;

  function cleanScorerNameAndMinute(rawName: string, minuteStr?: string): string {
    let text = (rawName || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    text = text.replace(/^(Gol|Goal|GOL)\s*[-:]?\s*/i, '').replace(/\s*\(Gol\)/i, '').trim();

    let extraTag = '';
    if (text.toLowerCase().includes('(pênalti)') || text.toLowerCase().includes('(penalti)')) extraTag = ' (pênalti)';
    else if (text.toLowerCase().includes('(contra)')) extraTag = ' (contra)';
    text = text.replace(/\s*\(pênalti\)/gi, '').replace(/\s*\(penalti\)/gi, '').replace(/\s*\(contra\)/gi, '').trim();

    // Extrai qualquer minuto embutido (ex: 3', 45'+2, 1°T 27', 1°T 45'+3', 2°T 58', 2°T 90'+4')
    let embeddedMin = '';
    const minM = text.match(/(?:[12]°\s*T\s*\d+(?:['\+]+\d+)?['\+]*|\d+(?:['\+]+\d+)?['\+]*)/i);
    if (minM) {
      embeddedMin = minM[0];
      text = text.replace(/(?:[12]°\s*T\s*\d+(?:['\+]+\d+)?['\+]*|\d+(?:['\+]+\d+)?['\+]*)/gi, ' ').replace(/\s+/g, ' ').trim();
    }
    const rawFinalMin = (minuteStr && minuteStr.trim()) || embeddedMin;

    // Remove pontuação nas bordas
    text = text.replace(/^[,;.\-\s]+|[,;.\-\s]+$/g, '').trim();

    // Se o nome completo estiver duplicado em metades (ex: "Vanderson Vanderson" ou "Gabriel Barbosa Gabriel Barbosa")
    let words = text.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length % 2 === 0) {
      const half = words.length / 2;
      const part1 = words.slice(0, half).join(' ').toLowerCase();
      const part2 = words.slice(half).join(' ').toLowerCase();
      if (part1 === part2) {
        words = words.slice(0, half);
      }
    }

    // Remove palavras idênticas consecutivas
    const deduped: string[] = [];
    for (const w of words) {
      if (deduped.length === 0 || deduped[deduped.length - 1].toLowerCase() !== w.toLowerCase()) {
        deduped.push(w);
      }
    }

    let clean = deduped.join(' ').trim().toUpperCase();

    if (rawFinalMin) {
      let minFmt = rawFinalMin.replace(/['′]/g, '').trim();
      // Se não tiver período especificado, calcula 1°T ou 2°T
      if (!minFmt.includes('1°T') && !minFmt.includes('2°T') && !minFmt.toLowerCase().includes('prorr')) {
        const num = parseInt(minFmt.split('+')[0], 10);
        if (!isNaN(num)) {
          if (num <= 45) minFmt = `1°T ${minFmt}`;
          else minFmt = `2°T ${minFmt}`;
        }
      }
      clean = `${clean} ${minFmt}`;
    }
    if (extraTag) {
      clean = `${clean}${extraTag}`;
    }
    return clean.trim();
  }

  function cleanScorerPlayerNameOnly(rawName: string): string {
    let text = (rawName || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    text = text.replace(/^(Gol|Goal|GOL)\s*[-:]?\s*/i, '').replace(/\s*\(Gol\)/i, '').trim();
    let extraTag = '';
    if (/\((?:contra|og|gc|c|own\s*goal)\)/i.test(text) || /\b(?:gol\s+contra|own\s+goal)\b/i.test(text)) {
      extraTag = ' (contra)';
    } else if (text.toLowerCase().includes('(pênalti)') || text.toLowerCase().includes('(penalti)')) {
      extraTag = ' (pênalti)';
    }
    text = text
      .replace(/\s*\((?:pênalti|penalti|contra|og|gc|c|own\s*goal)\)/gi, '')
      .replace(/\b(?:gol\s+contra|own\s+goal)\b/gi, '')
      .trim();
    // Remove qualquer indicação de minuto ou tempo (ex: 2°T 65', 1°T 45'+2, 38', 55', 1°T 15)
    text = text.replace(/(?:[12]°\s*T\s*\d*(?:['\+]+\d+)?['\+]*|\d+(?:['\+]+\d+)?['\+]*)/gi, ' ').replace(/\s+/g, ' ').trim();
    text = text.replace(/^[,;:\-–—\s]+|[,;:\-–—\s]+$/g, '').trim();

    let words = text.split(/\s+/).filter(Boolean);
    if (words.length >= 2 && words.length % 2 === 0) {
      const half = words.length / 2;
      const part1 = words.slice(0, half).join(' ').toLowerCase();
      const part2 = words.slice(half).join(' ').toLowerCase();
      if (part1 === part2) {
        words = words.slice(0, half);
      }
    }
    const deduped: string[] = [];
    for (const w of words) {
      if (deduped.length === 0 || deduped[deduped.length - 1].toLowerCase() !== w.toLowerCase()) {
        deduped.push(w);
      }
    }
    const firstNameOnly = (deduped[0] || '').replace(/^[,;:\-–—\s]+|[,;:\-–—\s]+$/g, '').trim();
    // Capitaliza com a primeira letra maiúscula e as demais minúsculas se vier em ALL CAPS
    const formattedName = firstNameOnly.length > 1 && firstNameOnly === firstNameOnly.toUpperCase()
      ? firstNameOnly.charAt(0) + firstNameOnly.slice(1).toLowerCase()
      : firstNameOnly;
    return (formattedName + extraTag).trim();
  }

  // Regra do Usuário: "Nao precisa repetir assim Gol contra MASOUD (contra)69' deixa apenas Masoud (contra) 2°T 69'."
  function formatarNomeJogadorComContra(rawName: string, isOwn?: boolean): string {
    if (!rawName) return '';
    let clean = rawName.replace(/^Gol contra\s+/i, '').replace(/<[^>]+>/g, '').trim();
    const isContra = Boolean(isOwn || /\((?:contra|og|gc|c|own\s*goal)\)/i.test(clean) || /\bgol\s+contra\b/i.test(clean));
    clean = clean.replace(/\s*\((?:pênalti|penalti|contra|og|gc|c|own\s*goal)\)/gi, '')
                 .replace(/\b(?:gol\s+contra|own\s+goal)\b/gi, '')
                 .trim();
    if (clean.length > 1 && clean === clean.toUpperCase()) {
      clean = clean.charAt(0) + clean.slice(1).toLowerCase();
    }
    return isContra ? `${clean} (contra)` : clean;
  }

  function formatarMinutosComPeriodo(rawMin: string): string {
    if (!rawMin) return '';
    const clean = rawMin.trim();
    if (clean.includes('1°T') || clean.includes('2°T') || clean.toLowerCase().includes('prorr')) {
      return clean;
    }
    const parts = clean.split(',').map(p => p.trim()).filter(Boolean);
    const formatted = parts.map(pt => {
      if (pt.includes('1°T') || pt.includes('2°T')) return pt;
      const numMatch = pt.match(/(\d+)/);
      if (!numMatch) return pt;
      const num = parseInt(numMatch[1], 10);
      const mStr = pt.includes("'") ? pt : `${pt}'`;
      if (num <= 45) {
        return `1°T ${mStr}`;
      } else {
        return `2°T ${mStr}`;
      }
    });
    return formatted.join(', ');
  }

  function parseMinuteNumber(minStr: string | number): number {
    if (!minStr) return 0;
    if (typeof minStr === 'number') return minStr;
    const clean = String(minStr).replace(/['\s]/g, '');
    if (clean.includes('Prorr') || clean.includes('ET')) {
      const numPart = clean.replace(/.*(?:Prorr|ET)/i, '');
      const num = parseInt(numPart, 10) || 90;
      return num >= 90 ? num : 90 + num;
    }
    if (clean.includes('2°T') || clean.includes('2T')) {
      const numPart = clean.replace(/.*2°?T/i, '');
      if (numPart.includes('+')) {
        const p = numPart.split('+');
        const b = parseInt(p[0], 10) || 45;
        const base = b >= 45 ? b : 45 + b;
        return base + (parseInt(p[1], 10) || 0);
      }
      const val = parseInt(numPart, 10);
      if (isNaN(val)) return 46;
      return val >= 45 ? val : 45 + val;
    }
    if (clean.includes('1°T') || clean.includes('1T')) {
      const numPart = clean.replace(/.*1°?T/i, '');
      if (numPart.includes('+')) {
        const p = numPart.split('+');
        return (parseInt(p[0], 10) || 45) + (parseInt(p[1], 10) || 0);
      }
      return parseInt(numPart, 10) || 0;
    }
    if (clean.includes('+')) {
      const p = clean.split('+');
      return (parseInt(p[0], 10) || 0) + (parseInt(p[1], 10) || 0);
    }
    const match = clean.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  const knownBrokenLogosSet = (window as any).knownBrokenLogosSet || ((window as any).knownBrokenLogosSet = new Set<string>());
  const pendingCrestFetches = (window as any).pendingCrestFetches || ((window as any).pendingCrestFetches = new Set<string>());

  (window as any).handleBrokenShield = (img: HTMLImageElement, teamName: string, _matchId?: string) => {
    if (!img) return;
    img.onerror = null;
    if (img.src) knownBrokenLogosSet.add(img.src);

    let base = (teamName || '')
      .toLowerCase()
      .replace(/\s*(sub[-\s]?\d+|u[-\s]?\d+|feminino|fem\b|women|femenino)/gi, '')
      .replace(/-(mg|sp|rj|rs|pr|ba|pe|ce|sc|go)$/i, '')
      .replace(/\s+f\.?c\.?$/i, '')
      .replace(/\s+e\.?c\.?$/i, '')
      .trim();

    let baseNorm = (teamName || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s*(sub[-\s]?\d+|u[-\s]?\d+|feminino|fem\b|women|femenino)/gi, '')
      .replace(/-(mg|sp|rj|rs|pr|ba|pe|ce|sc|go)$/i, '')
      .replace(/\s+f\.?c\.?$/i, '')
      .replace(/\s+e\.?c\.?$/i, '')
      .trim();

    // Hong Kong
    if (base.includes('hong kong') || baseNorm.includes('hong kong') || base.includes('hongkong')) {
      img.src = 'https://a.espncdn.com/i/teamlogos/countries/500/hkg.png';
      teamLogoClientCache.set(base, img.src);
      return;
    }

    if (base && TEAM_SHIELDS_MAP[base]) {
      img.src = TEAM_SHIELDS_MAP[base];
      teamLogoClientCache.set(base, img.src);
      return;
    }
    if (baseNorm && TEAM_SHIELDS_MAP[baseNorm]) {
      img.src = TEAM_SHIELDS_MAP[baseNorm];
      teamLogoClientCache.set(baseNorm, img.src);
      return;
    }

    const fetchLookupName = (teamName || img.getAttribute('alt') || img.getAttribute('data-team') || '').trim();
    const targetKey = (baseNorm || base || fetchLookupName).toLowerCase().trim();
    const fallbackSvg = getFallbackShieldSvg(fetchLookupName || teamName);
    img.src = fallbackSvg;

    if (pendingCrestFetches.has(targetKey)) return;
    pendingCrestFetches.add(targetKey);

    fetch(`/api/team-crest?team=${encodeURIComponent(fetchLookupName || targetKey)}`)
      .then(r => r.json())
      .then(d => {
        if (d && d.logoUrl && !d.logoUrl.includes('placeholder') && !knownBrokenLogosSet.has(d.logoUrl)) {
          const safeUrl = wrapCrestUrl(d.logoUrl);
          const pre = new Image();
          pre.onload = () => {
            teamLogoClientCache.set(targetKey, safeUrl);
            const normTarget = (fetchLookupName || targetKey).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            document.querySelectorAll('img[data-team]').forEach((el: any) => {
              const attr = (el.getAttribute('data-team') || '').trim();
              const normAttr = attr.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
              if (attr === fetchLookupName || normAttr === normTarget) {
                el.src = safeUrl;
              }
            });
          };
          pre.onerror = () => {
            knownBrokenLogosSet.add(d.logoUrl);
            knownBrokenLogosSet.add(safeUrl);
          };
          pre.src = safeUrl;
        }
      })
      .catch(() => {});
  };

  function gerarEscudoHtml(team: any, size = 56, extraClass = '', matchId = '', isHome = true): string {
    let name = team?.displayName || team?.name || 'Time';
    if (name === 'Clube de Corridas') name = 'Racing Club';

    // Regra do Usuário: "NOS ESCUDOS QUANDO FOR GOL TROCAR O ESCUDO PELA BOLINHA 3D DE NOTIFICAÇÃO GIRANDO FICAR 10 SEGUNDOS E DEPOIS VOLTA PARA O ESCUDO COM O RESULTADO DO GOL MENOS NO ESCUDO DO PLACAR DA TV NAO FAZER."
    const goalKey = matchId ? `${matchId}_${isHome ? 'home' : 'away'}` : '';
    const isGoalActive = goalKey && (window as any).activeGoalTeamMatches?.[goalKey] && (Date.now() - (window as any).activeGoalTeamMatches[goalKey] < 10000);

    if (isGoalActive) {
      return `
        <div class="time-escudo-wrapper bolinha-3d-escudo ${extraClass}" style="width:${size}px; height:${size}px; position:relative; flex-shrink:0; display:flex; align-items:center; justify-content:center; background:transparent !important; overflow:visible !important;">
          <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png" alt="Gol!" class="spinning-3d-ball" style="width:${Math.round(size * 0.92)}px; height:${Math.round(size * 0.92)}px; object-fit:contain; filter:drop-shadow(0 0 10px #ffd700) drop-shadow(0 4px 10px rgba(0,0,0,0.5));" />
        </div>
      `;
    }

    let logoUrl = resolveTeamLogo(name, team?.logo);
    if (!logoUrl) {
      logoUrl = getFallbackShieldSvg(name);
    }
    const escTeam = escapeDailyHtml(name);
    const escMatchId = escapeDailyHtml(String(matchId || ''));

    // ESCUDOS EM 3D AUTÊNTICOS SEM CORTE E SEM FUNDO QUADRADO
    return `
      <div class="time-escudo-wrapper escudo-3d-box ${extraClass}" style="width:${size}px; height:${size}px; position:relative; flex-shrink:0; display:flex; align-items:center; justify-content:center; background:transparent !important; overflow:visible !important;">
        <img
          src="${logoUrl}"
          alt="${escTeam}"
          data-team="${escTeam}"
          onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '', '${escMatchId}')"
          class="escudo-3d-img"
          style="width:100%; height:100%; max-width:100%; max-height:100%; object-fit:contain; display:block; background:transparent !important; border:none !important; border-radius:0 !important; mix-blend-mode:multiply;"
        />
      </div>
    `;
  }

  function contarGolsDoJogador(details: any[], nomeJogador: string): number {
    if (!details || details.length === 0 || !nomeJogador) return 1;
    const cleanTarget = nomeJogador
      .replace(/^(Gol|Goal|GOL)\s*[-:]?\s*/i, '')
      .replace(/[\d+'′\s,]+/g, ' ')
      .replace(/\(.*?\)/g, '')
      .trim()
      .toLowerCase();

    if (!cleanTarget || cleanTarget.length < 2) return 1;
    const tokens = cleanTarget.split(/\s+/).filter(t => t.length > 2);

    const golsDoJogador = details.filter((d: any) => {
      if (d.isAnulado || d.disallowed) return false;
      const isGoal = d.isGoal === true || d.scoringPlay === true || d.type?.id === '17' || d.type?.id === '70' || (d.type?.text && d.type.text.toLowerCase().includes('goal'));
      if (!isGoal) return false;
      const rawP = (d.player || d.participants?.[0]?.athlete?.displayName || d.participants?.[0]?.athlete?.shortName || d.athlete?.shortName || '').replace(/^(Gol|Goal|GOL)\s*[-:]?\s*/i, '').trim().toLowerCase();
      if (!rawP) return false;
      if (rawP.includes(cleanTarget) || cleanTarget.includes(rawP)) return true;
      return tokens.length > 0 && tokens.some(t => rawP.includes(t));
    });
    return Math.max(1, golsDoJogador.length);
  }

  function isValidPlayerName(name: string | null | undefined): boolean {
    if (!name) return false;
    const clean = name
      .replace(/^(Gol|Goal|GOL)\s*[-:]?\s*/i, '')
      .replace(/(?:[12]°\s*t|1t|2t|prorr|et)/gi, '')
      .replace(/[\d+'′\s,\(\)\-\.\:–—]+/g, '')
      .trim()
      .toLowerCase();
    if (clean.length < 2) return false;
    const forbidden = ['gol', 'goal', 'jogador', 'player', 'time', 'casa', 'fora', 'autor', 'scorer', 'desconhecido', 'undefined', 'null', 'nan', 'analisando', 'analisando o gol', 'verificando'];
    if (forbidden.includes(clean) || clean.includes('analisando') || clean.includes('verificando')) return false;
    return true;
  }

  function extrairAutorDoGol(details: any[], isHomeGoal: boolean): string | null {
    if (!details || details.length === 0) return null;
    const targetSide = isHomeGoal ? 'home' : 'away';
    const gols = details.filter((d: any) => 
      (d.teamSide ? d.teamSide === targetSide : true) && 
      (d.isGoal === true || d.scoringPlay === true || d.type?.id === '17' || d.type?.id === '70') &&
      !d.isAnulado && !d.disallowed
    );
    if (gols.length > 0) {
      const lastG = gols[gols.length - 1];
      let nome = (lastG.player || lastG.participants?.[0]?.athlete?.shortName || lastG.participants?.[0]?.athlete?.displayName || '').trim();
      nome = nome.replace(/^(Gol|Goal|GOL)\s*[-:]?\s*/i, '').replace(/\s*\(Gol\)/i, '').trim();
      if (isValidPlayerName(nome)) {
        return cleanScorerPlayerNameOnly(nome);
      }
    }
    return null;
  }

  async function obterNomeAutorDoGolComEspera(evento: any, isHomeGoal: boolean, maxWaitMs = 25000): Promise<string | null> {
    if (!evento) return null;
    const startTime = Date.now();
    let currentDetails = evento.competitions?.[0]?.details || window.matchDetailsCache?.[evento.id]?.details;
    let autor = extrairAutorDoGol(currentDetails, isHomeGoal);
    if (isValidPlayerName(autor)) return autor;

    while (Date.now() - startTime < maxWaitMs) {
      if (window.matchDetailsCache) {
        delete window.matchDetailsCache[evento.id];
      }
      await carregarDetalhesPartida(evento);
      currentDetails = evento.competitions?.[0]?.details || window.matchDetailsCache?.[evento.id]?.details;
      autor = extrairAutorDoGol(currentDetails, isHomeGoal);
      if (isValidPlayerName(autor)) return autor;
      await new Promise(resolve => setTimeout(resolve, 1200));
    }
    return null;
  }

  let hudGoalTimer: any = null;
  let activeScorerPollId = 0;
  let bottomGoalRotatorTimer: any = null;
  let last3DBallShownTimestamp = 0;

  window.closeGoalPopup = () => {
    if (hudGoalTimer) {
      clearTimeout(hudGoalTimer);
      hudGoalTimer = null;
    }
    if (bottomGoalRotatorTimer) {
      clearTimeout(bottomGoalRotatorTimer);
      bottomGoalRotatorTimer = null;
    }
    const popup = $('goalPopupCard');
    if (popup) {
      popup.classList.remove('show', 'active');
      popup.style.display = 'none';
      popup.style.visibility = 'hidden';
      popup.style.opacity = '0';
      popup.style.pointerEvents = 'none';
    }
    const subBar = $('tvVarSubBar');
    if (subBar) subBar.style.display = 'none';

    const scoreCenter = document.querySelector('.tv-score-center');
    if (scoreCenter) scoreCenter.classList.remove('tv-score-var-anulado');
    const scoreH = $('tvScoreHome');
    const scoreA = $('tvScoreAway');
    if (scoreH) scoreH.classList.remove('score-blinking', 'score-flip');
    if (scoreA) scoreA.classList.remove('score-blinking', 'score-flip');
    const divider = document.querySelector('.tv-score-divider') as HTMLElement;
    if (divider) divider.style.visibility = 'visible';
    const tvTimeEl = $('tvTime');
    if (tvTimeEl) {
      tvTimeEl.classList.remove('var-anulado-bar', 'tv-time-var-anulado');
      tvTimeEl.innerText = '';
      tvTimeEl.style.display = 'none';
    }
    const evH = $('tvEventsHome');
    const evA = $('tvEventsAway');
    if (evH) evH.innerHTML = '';
    if (evA) evA.innerHTML = '';
    const goalsBottom = $('tvGoalsBottomBar');
    if (goalsBottom) goalsBottom.innerHTML = '';
    isTvScoreboardOrBallActive = false;
  };

  const anuladosNotifiedSet = (window as any).anuladosNotifiedSet || ((window as any).anuladosNotifiedSet = new Set<string>());
  try {
    const savedAnulados = sessionStorage.getItem('radio_var_anulados_v3');
    if (savedAnulados) {
      JSON.parse(savedAnulados).forEach((k: string) => anuladosNotifiedSet.add(k));
    }
  } catch {}

  function dispararAlertaVarAnulado(dadosVar: {
    timeNome: string;
    evento?: any;
    homeScore: number;
    awayScore: number;
    oldHomeScore?: number;
    oldAwayScore?: number;
    isHomeVar?: boolean;
    logoH?: string;
    logoA?: string;
    homeName?: string;
    awayName?: string;
    liga?: string;
    isWomens?: boolean;
    jogadorAnulado?: string;
    cronometroAnulado?: string;
  }) {
    const norm = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const cleanHome = normalizeTeamName(dadosVar.homeName || 'Time');
    const cleanAway = normalizeTeamName(dadosVar.awayName || 'Time');
    const normHome = norm(cleanHome);
    const normAway = norm(cleanAway);
    const normTeamVar = norm(dadosVar.timeNome || '');

    let isHomeVarResolved = dadosVar.isHomeVar !== false;
    if (dadosVar.oldAwayScore !== undefined && dadosVar.awayScore < dadosVar.oldAwayScore) {
      isHomeVarResolved = false;
    } else if (dadosVar.oldHomeScore !== undefined && dadosVar.homeScore < dadosVar.oldHomeScore) {
      isHomeVarResolved = true;
    } else if (normTeamVar && normAway && (normTeamVar.includes(normAway) || normAway.includes(normTeamVar)) && !(normHome && normTeamVar.includes(normHome))) {
      isHomeVarResolved = false;
    } else if (normTeamVar && normHome && (normTeamVar.includes(normHome) || normHome.includes(normTeamVar)) && !(normAway && normTeamVar.includes(normAway))) {
      isHomeVarResolved = true;
    }

    let revertedHome = Number(dadosVar.homeScore ?? 0);
    let revertedAway = Number(dadosVar.awayScore ?? 0);
    if (isHomeVarResolved && dadosVar.oldHomeScore !== undefined && revertedHome >= dadosVar.oldHomeScore) {
      revertedHome = Math.max(0, dadosVar.oldHomeScore - 1);
    } else if (!isHomeVarResolved && dadosVar.oldAwayScore !== undefined && revertedAway >= dadosVar.oldAwayScore) {
      revertedAway = Math.max(0, dadosVar.oldAwayScore - 1);
    }

    // Registra o gol anulado pelo VAR no placar com X em vermelho, escrito "VAR anulou", nome do jogador e cronômetro!
    if (!(window as any).varCancelledGoalsByMatch) (window as any).varCancelledGoalsByMatch = {};
    const side = isHomeVarResolved ? 'home' : 'away';
    const rawPlayer = dadosVar.jogadorAnulado || dadosVar.timeNome || (side === 'home' ? cleanHome : cleanAway);
    const cleanPlayer = cleanScorerPlayerNameOnly(rawPlayer) || normalizeTeamName(dadosVar.timeNome || 'Jogador');
    let minuteStr = dadosVar.cronometroAnulado || '';
    if (!minuteStr && rawPlayer) {
      const mMatch = String(rawPlayer).match(/(\d+(?:\+\d+)?'?)/);
      if (mMatch) minuteStr = mMatch[1].endsWith("'") ? mMatch[1] : `${mMatch[1]}'`;
    }
    if (!minuteStr && dadosVar.evento?.status?.displayClock) {
      const dc = String(dadosVar.evento.status.displayClock).replace(/'/g, '').trim();
      if (dc) minuteStr = `${dc}'`;
    }
    if (!minuteStr) minuteStr = "VAR";

    const varRecord = {
      teamSide: side,
      isAnulado: true,
      player: cleanPlayer,
      minute: minuteStr,
      minNum: parseMinuteNumber(minuteStr) || 45
    };

    const matchKeysForVar = [
      dadosVar.evento?.id,
      dadosVar.evento?.rawId ? String(dadosVar.evento.rawId) : '',
      dadosVar.evento?.rawId ? `fotmob_${dadosVar.evento.rawId}` : '',
      `${normHome}_vs_${normAway}`
    ].filter(Boolean);

    matchKeysForVar.forEach(mk => {
      if (!(window as any).varCancelledGoalsByMatch[mk]) {
        (window as any).varCancelledGoalsByMatch[mk] = [];
      }
      const list = (window as any).varCancelledGoalsByMatch[mk];
      if (!list.some((x: any) => x.teamSide === varRecord.teamSide && x.player === varRecord.player && x.minute === varRecord.minute)) {
        list.push(varRecord);
      }
    });

    // Se o placar da TV estiver exibindo essa partida no momento, atualiza o placar revertido e faz o dígito do time anulado piscar
    const popupCardEl = $('goalPopupCard');
    if (popupCardEl && popupCardEl.classList.contains('show')) {
      const tvNameH = norm($('tvNameHome')?.innerText || '');
      const tvNameA = norm($('tvNameAway')?.innerText || '');
      if (tvNameH && tvNameA && (tvNameH.includes(normHome.slice(0, 4)) || normHome.includes(tvNameH.slice(0, 4)))) {
        const scoreHEl = $('tvScoreHome');
        const scoreAEl = $('tvScoreAway');
        if (scoreHEl) {
          scoreHEl.innerText = String(revertedHome);
          scoreHEl.classList.toggle('score-blinking', isHomeVarResolved);
        }
        if (scoreAEl) {
          scoreAEl.innerText = String(revertedAway);
          scoreAEl.classList.toggle('score-blinking', !isHomeVarResolved);
        }
      }
    }

    renderPlacares();
    if (cachedTvGuideList && cachedTvGuideList.length > 0) {
      renderTvGuideCards(cachedTvGuideList);
    }

    const teamKey = `${norm(dadosVar.timeNome)}_anulado_${revertedHome}_${revertedAway}`;
    const varKey = `${normHome}_vs_${normAway}_${revertedHome}_${revertedAway}`;
    if (anuladosNotifiedSet.has(varKey) || anuladosNotifiedSet.has(teamKey)) {
      return;
    }
    anuladosNotifiedSet.add(varKey);
    anuladosNotifiedSet.add(teamKey);
    try {
      sessionStorage.setItem('radio_var_anulados_v3', JSON.stringify(Array.from(anuladosNotifiedSet)));
    } catch {}

    const timeDisplay = normalizeTeamName(dadosVar.timeNome || 'Time').toUpperCase();

    // Formatação solicitada pelo usuário: "✖ VAR ANULOU: com o nome do jogador e o cronômetro 1°T 34"."
    const cleanMin = String(minuteStr || '').replace(/['"]/g, '').trim();
    const minNum = parseMinuteNumber(cleanMin) || 0;
    const period = dadosVar.evento?.status?.period;
    const isFirstHalf = period === 1 || (minNum > 0 && minNum <= 45);
    const halfPrefix = isFirstHalf ? '1°T' : '2°T';
    const tempoVarFormatado = (cleanMin && cleanMin !== 'VAR') ? `${halfPrefix} ${cleanMin}"` : halfPrefix;

    const isPlayerValid = isValidPlayerName(cleanPlayer) &&
      cleanPlayer.toLowerCase() !== timeDisplay.toLowerCase() &&
      !timeDisplay.toLowerCase().includes(cleanPlayer.toLowerCase()) &&
      !cleanPlayer.toLowerCase().includes(timeDisplay.toLowerCase());

    const hLogoSrc = resolveTeamLogo(cleanHome, dadosVar.logoH) || getFallbackShieldSvg(cleanHome);
    const aLogoSrc = resolveTeamLogo(cleanAway, dadosVar.logoA) || getFallbackShieldSvg(cleanAway);
    const teamLogoSrc = (isHomeVarResolved ? hLogoSrc : aLogoSrc) || resolveTeamLogo(dadosVar.timeNome) || resolveTeamLogo(timeDisplay);
    const shieldHtml = teamLogoSrc
      ? `<img class="ticker-team-shield" src="${teamLogoSrc}" alt="" style="width:20px; height:20px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain; flex-shrink:0;" onerror="this.style.display='none'" />`
      : '';
    const hShieldMini = hLogoSrc
      ? `<img class="ticker-team-shield" src="${hLogoSrc}" alt="" style="width:18px; height:18px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain; flex-shrink:0;" onerror="this.style.display='none'" />`
      : '';
    const aShieldMini = aLogoSrc
      ? `<img class="ticker-team-shield" src="${aLogoSrc}" alt="" style="width:18px; height:18px; border-radius:50%; background:#ffffff; padding:1px; object-fit:contain; flex-shrink:0;" onerror="this.style.display='none'" />`
      : '';
    const playerText = isPlayerValid ? cleanPlayer : `GOL ANULADO (${timeDisplay})`;
    const homeScoreHtml = `<span class="${isHomeVarResolved ? 'var-ticker-score-blink' : ''}" style="${isHomeVarResolved ? '' : 'color:var(--yellow); font-weight:900;'}">${revertedHome}</span>`;
    const awayScoreHtml = `<span class="${!isHomeVarResolved ? 'var-ticker-score-blink' : ''}" style="${!isHomeVarResolved ? '' : 'color:var(--yellow); font-weight:900;'}">${revertedAway}</span>`;
    const placarAtualPart = (cleanHome && cleanAway && dadosVar.homeScore !== undefined && dadosVar.awayScore !== undefined)
      ? `<div class="var-alert-score-row"><span style="color:#94a3b8; font-weight:800;">PLACAR:</span><span class="var-alert-team">${hShieldMini}<strong style="color:#ffffff;">${cleanHome}</strong></span><span class="var-alert-score-box">${homeScoreHtml}<span style="color:rgba(255,255,255,0.7); font-weight:800;">x</span>${awayScoreHtml}</span><span class="var-alert-team"><strong style="color:#ffffff;">${cleanAway}</strong>${aShieldMini}</span></div>`
      : '';
    const varFixedBodyHtml = `<div class="var-alert-event-row">${shieldHtml}<strong style="color:#ffffff; font-weight:900;">${playerText}</strong><span style="color:var(--yellow); font-weight:900;">${tempoVarFormatado}</span></div>${placarAtualPart}`;
    enqueueFixedCenterAlertBanner('var', '✖ VAR ANULOU', varFixedBodyHtml);

    hide3DBall();
  }

  // Fila de notificações de gol para anunciar TODOS os gols sequencialmente com Bolinha 3D + Placar da TV
  const goalNotificationsQueue: any[] = [];
  let isProcessingGoalNotification = false;

  const notifiedGoalsSet = (window as any).notifiedGoalsSet || ((window as any).notifiedGoalsSet = new Set<string>());
  const shownTVScoreboardResultsSet = (window as any).shownTVScoreboardResultsSet || ((window as any).shownTVScoreboardResultsSet = new Set<string>());
  try {
    const savedGoals = sessionStorage.getItem('radio_notified_goals_v5');
    if (savedGoals) {
      JSON.parse(savedGoals).forEach((k: string) => notifiedGoalsSet.add(k));
    }
  } catch {}

  function isVideoPlayingWithSound(): boolean {
    const movieModal = $('moviePlayerModal');
    if (movieModal && movieModal.style.display !== 'none') {
      return true;
    }
    const videos = Array.from(document.querySelectorAll('video')) as HTMLVideoElement[];
    if (videos.some(v => !v.paused && !v.muted && v.volume > 0.05)) {
      return true;
    }
    return false;
  }

  function dispararNotificacaoGol(dadosGol: any) {
    if (!siteJaIniciado) {
      return;
    }
    const overlay = $('siteAberturaOverlay');
    if (overlay && overlay.style.display !== 'none' && !overlay.classList.contains('fade-out')) {
      return;
    }
    if (isVideoPlayingWithSound()) {
      return;
    }
    const canonicalKey = (dadosGol.homeName && dadosGol.awayName ? `${normalizeTeamName(dadosGol.homeName)}_${normalizeTeamName(dadosGol.awayName)}` : '') || dadosGol.matchKeyCanonical || String(dadosGol.evento?.id || '');
    const goalDedupKey = `${canonicalKey}_H${dadosGol.homeScore}_A${dadosGol.awayScore}`;
    if (!dadosGol.isTest && notifiedGoalsSet.has(goalDedupKey)) {
      return;
    }
    if (!dadosGol.isTest) {
      notifiedGoalsSet.add(goalDedupKey);
      try {
        sessionStorage.setItem('radio_notified_goals_v5', JSON.stringify(Array.from(notifiedGoalsSet)));
      } catch {}
    }

    goalNotificationsQueue.push(dadosGol);

    // Troca o escudo pela Bolinha 3D girando por 10 segundos no card do jogo e pisca o placar por 5 segundos
    const evId = String(dadosGol.evento?.id || '');
    const rawId = dadosGol.evento?.rawId ? String(dadosGol.evento.rawId) : String(evId).replace('fotmob_', '');
    const canon = String(canonicalKey || '');
    const gSide = dadosGol.isHomeGoal ? 'home' : 'away';

    if (!(window as any).activeGoalTeamMatches) (window as any).activeGoalTeamMatches = {};
    if (!(window as any).goalTeamTimestamps) (window as any).goalTeamTimestamps = {};
    if (!(window as any).goalScoreFlashingTimestamps) (window as any).goalScoreFlashingTimestamps = {};
    const nowTime = Date.now();
    const keysToRegister: string[] = [];
    if (evId) keysToRegister.push(`${evId}_${gSide}`);
    if (rawId) {
      keysToRegister.push(`${rawId}_${gSide}`);
      keysToRegister.push(`fotmob_${rawId}_${gSide}`);
    }
    if (canon) keysToRegister.push(`${canon}_${gSide}`);

    keysToRegister.forEach(k => {
      (window as any).activeGoalTeamMatches[k] = nowTime;
      (window as any).goalTeamTimestamps[k] = nowTime;
      (window as any).goalScoreFlashingTimestamps[k] = nowTime;
    });

    renderPlacares();

    setTimeout(() => {
      if ((window as any).goalScoreFlashingTimestamps) {
        keysToRegister.forEach(k => {
          delete (window as any).goalScoreFlashingTimestamps[k];
        });
      }
      renderPlacares();
    }, 5000);

    setTimeout(() => {
      if ((window as any).activeGoalTeamMatches) {
        keysToRegister.forEach(k => {
          delete (window as any).activeGoalTeamMatches[k];
          if ((window as any).goalTeamTimestamps) delete (window as any).goalTeamTimestamps[k];
        });
      }
      renderPlacares();
    }, 10000);

    processNextGoalNotification();
  }

  let lastGoalNotificationFinishedAt = 0;

  async function processNextGoalNotification() {
    if (isProcessingGoalNotification || goalNotificationsQueue.length === 0) return;
    isProcessingGoalNotification = true;

    while (goalNotificationsQueue.length > 0) {
      const elapsedSinceLast = Date.now() - lastGoalNotificationFinishedAt;
      if (lastGoalNotificationFinishedAt > 0 && elapsedSinceLast < 10000) {
        await new Promise(resolve => setTimeout(resolve, 10000 - elapsedSinceLast));
      }

      const dadosGol = goalNotificationsQueue.shift();
      if (!dadosGol) break;

      const ballBefore = last3DBallShownTimestamp;
      try {
        await executarNotificacaoGol(dadosGol);
      } catch (e) {
        console.error('Erro ao executar notificação de gol:', e);
      }
      if (last3DBallShownTimestamp !== ballBefore) {
        lastGoalNotificationFinishedAt = Date.now();
        // Aguarda o placar da TV finalizar sua exibição antes de iniciar a próxima bolinha 3D
        const waitStart = Date.now();
        while (isTvScoreboardOrBallActive && Date.now() - waitStart < 12000) {
          await new Promise(resolve => setTimeout(resolve, 400));
        }
      }

      if (goalNotificationsQueue.length > 0) {
        await new Promise(resolve => setTimeout(resolve, 2500));
      }
    }

    isProcessingGoalNotification = false;
  }

  const pendingGoalsToCheck = new Map<string, any>();
  function schedulePendingGoalCheck(matchId: string, dadosGol: any) {
    const rawId = String(matchId || '').replace('fotmob_', '').trim();
    if (!rawId || pendingGoalsToCheck.has(rawId)) return;
    pendingGoalsToCheck.set(rawId, dadosGol);
    let attempts = 0;
    const interval = setInterval(async () => {
      attempts++;
      if (attempts > 35 || !pendingGoalsToCheck.has(rawId)) {
        clearInterval(interval);
        pendingGoalsToCheck.delete(rawId);
        return;
      }
      try {
        await fetchFotmobMatchDetails(rawId, `fotmob_${rawId}`, true);
        const dets = window.matchDetailsCache?.[`fotmob_${rawId}`]?.details || window.matchDetailsCache?.[rawId]?.details;
        if (Array.isArray(dets)) {
          const sideGols = dets.filter((d: any) => d.isGoal && !d.isAnulado && (d.teamSide ? d.teamSide === (dadosGol.isHomeGoal ? 'home' : 'away') : true));
          if (sideGols.length > 0) {
            const lastG = sideGols[sideGols.length - 1];
            const rawName = lastG.player || lastG.nameStr || lastG.playerName || '';
            const candidate = cleanScorerPlayerNameOnly(rawName);
            if (candidate && isValidPlayerName(candidate) && !candidate.startsWith('GOL •') && !candidate.toLowerCase().includes('analisando') && !candidate.toLowerCase().includes('verificando')) {
              clearInterval(interval);
              pendingGoalsToCheck.delete(rawId);
              dadosGol.scorer = candidate;
              dadosGol.minute = lastG.minute || lastG.clock?.displayValue || lastG.minNum || dadosGol.minute || '';
              renderPlacares();
              if (cachedTvGuideList && cachedTvGuideList.length > 0) {
                renderTvGuideCards(cachedTvGuideList);
              }
              goalNotificationsQueue.push(dadosGol);
              processNextGoalNotification();
            }
          }
        }
      } catch {}
    }, 2500);
  }

  let isTvScoreboardOrBallActive = false;
  let cicloBolinhaExecutando = false;

  function isTeamNameMatchPlayer(pName: string, tHome: string, tAway: string): boolean {
    const normStr = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\d+'′\s,\(\)\-\.\:–—]+/g, '').replace(/[^a-z0-9]/g, '');
    const cleanP = normStr(pName);
    const cleanH = normStr(tHome);
    const cleanA = normStr(tAway);
    const sigH = normStr(getTeamSigla(tHome || ''));
    const sigA = normStr(getTeamSigla(tAway || ''));
    if (!cleanP || cleanP.length < 2) return true;
    if (cleanH && (cleanH === cleanP || cleanH.includes(cleanP) || cleanP.includes(cleanH))) return true;
    if (cleanA && (cleanA === cleanP || cleanA.includes(cleanP) || cleanP.includes(cleanA))) return true;
    if (sigH && cleanP === sigH) return true;
    if (sigA && cleanP === sigA) return true;
    return false;
  }

  function formatGoalClockStrict(rawMinute: string | number | undefined, periodHint?: number): string {
    const str = String(rawMinute ?? '').trim();
    if (!str) return '';
    // Rejeita status genéricos da partida (HT, FT, AO VIVO, ENCERRADO, INTERVALO)
    if (/^(ht|ft|ao vivo|encerrado|intervalo|live|halftime|fulltime)$/i.test(str)) return '';

    const has1T = /1°?\s*t/i.test(str);
    const has2T = /2°?\s*t/i.test(str);
    const hasET = /prorr|\bet\b/i.test(str);
    const minMatch = str.match(/(\d{1,3}(?:\+\d{1,2})?)/);
    if (!minMatch) return '';

    const minToken = minMatch[1];
    const baseNum = parseInt(minToken.split('+')[0], 10) || 0;
    if (baseNum <= 0) return '';

    let prefix = '';
    if (has1T) prefix = '1°T';
    else if (has2T) prefix = '2°T';
    else if (hasET) prefix = 'PRORR';
    else if (periodHint === 1) prefix = '1°T';
    else if (periodHint === 2) prefix = '2°T';
    else prefix = baseNum <= 45 ? '1°T' : '2°T';

    return `${prefix} ${minToken}''`;
  }

  function resolveStrictGoalEventInfo(
    rawScorer: string | undefined,
    rawMinute: string | number | undefined,
    periodHint: number | undefined,
    homeTeam: string,
    awayTeam: string
  ): { playerName: string; goalClock: string } | null {
    const rawStr = String(rawScorer || '').trim();
    if (!rawStr) return null;
    if (/\b(?:checando|analisando|verificando)\b/i.test(rawStr)) return null;

    const cleanedPlayer = cleanScorerPlayerNameOnly(rawStr);
    if (!cleanedPlayer || !isValidPlayerName(cleanedPlayer)) return null;
    if (isTeamNameMatchPlayer(cleanedPlayer, homeTeam, awayTeam)) return null;

    const minCandidate = (rawMinute !== undefined && rawMinute !== null && String(rawMinute).trim() !== '')
      ? rawMinute
      : (rawStr.match(/(?:[12]°?\s*T\s*)?\d{1,3}(?:\+\d{1,2})?['′]*/i)?.[0] || '');
    const goalClock = formatGoalClockStrict(minCandidate, periodHint);
    return { playerName: cleanedPlayer, goalClock };
  }

  function renderTvScoreboardPopup(opts: {
    homeName: string;
    awayName: string;
    homeLogo?: string;
    awayLogo?: string;
    homeScore: number;
    awayScore: number;
    isHomeGoal?: boolean;
    liga?: string;
    tempo?: string;
    scorer?: string;
    isWomens?: boolean;
    durationMs?: number;
  }) {
    const popup = $('goalPopupCard');
    if (!popup) return;

    const cleanHome = normalizeTeamName(opts.homeName || 'Time Casa');
    const cleanAway = normalizeTeamName(opts.awayName || 'Time Fora');
    const validatedPlayer = cleanScorerPlayerNameOnly(opts.scorer || '');
    if (!validatedPlayer || !isValidPlayerName(validatedPlayer) || isTeamNameMatchPlayer(validatedPlayer, cleanHome, cleanAway)) {
      isTvScoreboardOrBallActive = false;
      return;
    }

    if (hudGoalTimer) {
      clearTimeout(hudGoalTimer);
      hudGoalTimer = null;
    }

    const isWomens = Boolean(opts.isWomens);

    const tvBoard = $('tvScoreboard');
    const tvChamps = $('tvChamps');
    popup.classList.toggle('womens-match', isWomens);
    if (tvBoard) tvBoard.classList.toggle('womens-match', isWomens);
    if (tvChamps) {
      tvChamps.classList.toggle('womens-match', isWomens);
      tvChamps.innerText = (opts.liga || 'AO VIVO').toUpperCase();
    }

    const applyTeamShield = (imgId: string, fbId: string, teamName: string, logoCandidate?: string) => {
      const imgEl = $(imgId) as HTMLImageElement | null;
      const fbEl = $(fbId);
      const sigla = getTeamSigla(teamName);
      if (fbEl) fbEl.textContent = sigla.slice(0, 3);
      const fallbackSvg = getFallbackShieldSvg(teamName);
      const resolved = resolveTeamLogo(teamName, logoCandidate) || fallbackSvg;
      if (imgEl) {
        // Nunca exibe alt de texto bruto ao lado da sigla se o escudo demorar ou falhar
        imgEl.alt = '';
        imgEl.onload = () => {
          imgEl.style.display = 'block';
          if (fbEl) fbEl.style.display = 'none';
        };
        imgEl.onerror = () => {
          imgEl.onerror = null;
          imgEl.src = fallbackSvg;
          imgEl.style.display = 'block';
          if (fbEl) fbEl.style.display = 'none';
        };
        if (resolved.startsWith('data:')) {
          imgEl.style.display = 'block';
          if (fbEl) fbEl.style.display = 'none';
          imgEl.src = resolved;
        } else {
          if (fbEl) fbEl.style.display = 'flex';
          imgEl.style.display = 'none';
          imgEl.src = resolved;
          if (imgEl.complete && imgEl.naturalWidth > 0) {
            imgEl.style.display = 'block';
            if (fbEl) fbEl.style.display = 'none';
          }
        }
      }
    };

    applyTeamShield('tvLogoHome', 'tvFallbackHome', cleanHome, opts.homeLogo);
    applyTeamShield('tvLogoAway', 'tvFallbackAway', cleanAway, opts.awayLogo);

    const nameH = $('tvNameHome');
    const nameA = $('tvNameAway');
    if (nameH) nameH.innerText = getTeamSigla(cleanHome);
    if (nameA) nameA.innerText = getTeamSigla(cleanAway);

    const colorH = $('tvColorHome');
    const colorA = $('tvColorAway');
    if (colorH) colorH.style.background = getTeamColor(cleanHome);
    if (colorA) colorA.style.background = getTeamColor(cleanAway);

    const scoreCenter = document.querySelector('.tv-score-center');
    if (scoreCenter) scoreCenter.classList.remove('tv-score-var-anulado');
    const subBar = $('tvVarSubBar');
    if (subBar) subBar.style.display = 'none';
    const divider = document.querySelector('.tv-score-divider') as HTMLElement | null;
    if (divider) divider.style.visibility = 'visible';

    const scoreH = $('tvScoreHome');
    const scoreA = $('tvScoreAway');
    if (scoreH) {
      scoreH.innerText = String(opts.homeScore ?? 0);
      scoreH.classList.remove('score-flip', 'score-blinking');
      if (opts.isHomeGoal === true) {
        void scoreH.offsetWidth;
        scoreH.classList.add('score-flip', 'score-blinking');
        setTimeout(() => scoreH.classList.remove('score-blinking'), 5000);
      }
    }
    if (scoreA) {
      scoreA.innerText = String(opts.awayScore ?? 0);
      scoreA.classList.remove('score-flip', 'score-blinking');
      if (opts.isHomeGoal === false) {
        void scoreA.offsetWidth;
        scoreA.classList.add('score-flip', 'score-blinking');
        setTimeout(() => scoreA.classList.remove('score-blinking'), 5000);
      }
    }

    const tvTimeEl = $('tvTime');
    if (tvTimeEl) {
      tvTimeEl.classList.remove('var-anulado-bar', 'tv-time-var-anulado');
      const cleanGoalClock = (opts.tempo || '').trim().toUpperCase();
      if (cleanGoalClock && !/^(AO VIVO|HT|FT|ENCERRADO|INTERVALO|GOL!?)$/i.test(cleanGoalClock)) {
        tvTimeEl.innerText = cleanGoalClock;
        tvTimeEl.style.display = '';
      } else {
        tvTimeEl.innerText = '';
        tvTimeEl.style.display = 'none';
      }
    }

    const evH = $('tvEventsHome');
    const evA = $('tvEventsAway');
    if (evH) evH.innerHTML = '';
    if (evA) evA.innerHTML = '';

    const goalsBottom = $('tvGoalsBottomBar');
    if (goalsBottom) {
      goalsBottom.innerHTML = `
        <div class="tv-bottom-goal-slide tv-bottom-goal-scorer">
          <span class="tv-bottom-goal-balls">⚽</span>
          <span class="tv-bottom-goal-player tv-scorer-player-text">${escapeDailyHtml(validatedPlayer)}</span>
        </div>
      `;
    }

    isTvScoreboardOrBallActive = true;
    popup.classList.remove('hide');
    popup.style.display = 'flex';
    popup.style.visibility = 'visible';
    popup.style.opacity = '1';
    popup.style.pointerEvents = 'auto';
    void popup.offsetWidth;
    popup.classList.add('show', 'active');

    const stayMs = Math.max(5000, opts.durationMs || 9000);
    hudGoalTimer = setTimeout(() => {
      window.closeGoalPopup?.();
    }, stayMs);
  }

  async function executarNotificacaoGol(dadosGol: any) {
    // Regra do Usuário: o placar da TV aparece quando o jogador fizer gol, NUNCA com 0x0
    if (!dadosGol.isTest && (dadosGol.homeScore === 0 && dadosGol.awayScore === 0)) {
      return;
    }

    const cleanHome = normalizeTeamName(dadosGol.homeName || 'Time');
    const cleanAway = normalizeTeamName(dadosGol.awayName || 'Time');

    const tvMatch = (cachedTvGuideList || []).find((m: any) =>
      (m.id === dadosGol.evento?.id || m.id === dadosGol.evento?.rawId || `fotmob_${m.id}` === dadosGol.evento?.id) ||
      (normalizeTeamName(m.homeName) === cleanHome && normalizeTeamName(m.awayName) === cleanAway)
    );
    if (tvMatch) {
      if (tvMatch.homeLogo) dadosGol.logoH = tvMatch.homeLogo;
      if (tvMatch.awayLogo) dadosGol.logoA = tvMatch.awayLogo;
      if (!dadosGol.isTest && tvMatch.homeScore !== null && tvMatch.homeScore !== undefined) dadosGol.homeScore = tvMatch.homeScore;
      if (!dadosGol.isTest && tvMatch.awayScore !== null && tvMatch.awayScore !== undefined) dadosGol.awayScore = tvMatch.awayScore;
      if (tvMatch.league) dadosGol.liga = tvMatch.league;
    }

    if (isVideoPlayingWithSound()) {
      return;
    }

    const extractLatestGoalEvent = (dets: any[]): { player: string; minute: string } | null => {
      if (!dets || !Array.isArray(dets)) return null;
      const sideGols = dets.filter((d: any) => d.isGoal && !d.isAnulado && (d.teamSide ? d.teamSide === (dadosGol.isHomeGoal ? 'home' : 'away') : true));
      if (sideGols.length === 0) return null;
      const lastG = sideGols[sideGols.length - 1];
      const rawName = lastG.player || lastG.nameStr || lastG.playerName || lastG.participants?.[0]?.athlete?.shortName || lastG.participants?.[0]?.athlete?.displayName || '';
      const rawMin = String(lastG.minute || lastG.clock?.displayValue || lastG.minNum || '').trim();
      return { player: rawName, minute: rawMin };
    };

    let rawScorerCandidate = String(dadosGol.scorer || '').trim();
    let rawMinuteCandidate = String(dadosGol.minute || dadosGol.minuto || '').trim();

    if (tvMatch) {
      const matchDets = tvMatch.details || window.matchDetailsCache?.[tvMatch.id]?.details || window.matchDetailsCache?.[`fotmob_${tvMatch.id}`]?.details;
      const latestEv = extractLatestGoalEvent(matchDets);
      if (latestEv) {
        if (!rawScorerCandidate) rawScorerCandidate = latestEv.player;
        if (!rawMinuteCandidate) rawMinuteCandidate = latestEv.minute;
      }
    }
    if ((!rawScorerCandidate || !rawMinuteCandidate) && dadosGol.evento) {
      const matchDets = dadosGol.evento.competitions?.[0]?.details || window.matchDetailsCache?.[dadosGol.evento.id]?.details;
      const latestEv = extractLatestGoalEvent(matchDets);
      if (latestEv) {
        if (!rawScorerCandidate) rawScorerCandidate = latestEv.player;
        if (!rawMinuteCandidate) rawMinuteCandidate = latestEv.minute;
      }
    }
    if (!dadosGol.isTest && !rawScorerCandidate && dadosGol.evento) {
      const awaitedScorer = await obterNomeAutorDoGolComEspera(dadosGol.evento, Boolean(dadosGol.isHomeGoal), 3500);
      if (awaitedScorer && isValidPlayerName(awaitedScorer)) {
        rawScorerCandidate = awaitedScorer;
        const matchDets = dadosGol.evento.competitions?.[0]?.details || window.matchDetailsCache?.[dadosGol.evento.id]?.details;
        const latestEv = extractLatestGoalEvent(matchDets);
        if (latestEv && !rawMinuteCandidate) rawMinuteCandidate = latestEv.minute;
      }
    }

    if (isVideoPlayingWithSound()) {
      return;
    }

    // Garante que é APENAS UM jogador válido e nunca um termo genérico ou nome de time
    if (rawScorerCandidate.includes(',')) rawScorerCandidate = rawScorerCandidate.split(',').pop()!.trim();
    if (rawScorerCandidate.includes('•')) rawScorerCandidate = rawScorerCandidate.split('•').pop()!.trim();
    if (rawScorerCandidate.includes('|')) rawScorerCandidate = rawScorerCandidate.split('|').pop()!.trim();

    const periodHint = dadosGol.evento?.status?.period;
    const goalInfo = resolveStrictGoalEventInfo(rawScorerCandidate, rawMinuteCandidate, periodHint, cleanHome, cleanAway);

    renderPlacares();
    if (cachedTvGuideList && cachedTvGuideList.length > 0) {
      renderTvGuideCards(cachedTvGuideList);
    }

    if (!goalInfo) {
      if (!dadosGol.isTest && dadosGol.evento?.id && !dadosGol._fromPendingCheck) {
        schedulePendingGoalCheck(String(dadosGol.evento.id), { ...dadosGol, _fromPendingCheck: true });
      }
      return;
    }

    const isFemininoGol = Boolean(
      dadosGol.isWomens ||
      isWomensCompetition(`${dadosGol.liga || ''} ${cleanHome} ${cleanAway}`)
    );

    isTvScoreboardOrBallActive = true;
    show3DBall(isFemininoGol, 5000);
    last3DBallShownTimestamp = Date.now();

    await new Promise(resolve => setTimeout(resolve, 5000));
    hide3DBall();
    await new Promise(resolve => setTimeout(resolve, 340));

    if (isVideoPlayingWithSound()) {
      isTvScoreboardOrBallActive = false;
      return;
    }

    renderTvScoreboardPopup({
      homeName: cleanHome,
      awayName: cleanAway,
      homeLogo: dadosGol.logoH,
      awayLogo: dadosGol.logoA,
      homeScore: Number(dadosGol.homeScore ?? 0),
      awayScore: Number(dadosGol.awayScore ?? 0),
      isHomeGoal: dadosGol.isHomeGoal,
      liga: dadosGol.liga || 'AO VIVO',
      tempo: goalInfo.goalClock,
      scorer: goalInfo.playerName,
      isWomens: isFemininoGol,
      durationMs: 9000
    });
  }

  async function exibirResultadoNoPlacarTv(m: any, durationMs = 8000) {
    if (!m || !siteJaIniciado || isVideoPlayingWithSound() || isTvScoreboardOrBallActive) return;
    const overlay = $('siteAberturaOverlay');
    if (overlay && overlay.style.display !== 'none' && !overlay.classList.contains('fade-out')) return;

    const comp = m.competitions?.[0];
    const homeComp = comp?.competitors?.find((c: any) => c.homeAway === 'home');
    const awayComp = comp?.competitors?.find((c: any) => c.homeAway === 'away');
    if (!homeComp || !awayComp) return;

    const homeScore = Number(homeComp.score ?? 0);
    const awayScore = Number(awayComp.score ?? 0);
    if (homeScore + awayScore <= 0) return;

    const homeName = normalizeTeamName(homeComp.team?.displayName || 'CASA');
    const awayName = normalizeTeamName(awayComp.team?.displayName || 'FORA');
    const details = comp?.details || window.matchDetailsCache?.[m.id]?.details || [];
    const goalsList = Array.isArray(details)
      ? details.filter((d: any) => (d.isGoal || d.scoringPlay) && !d.isAnulado && !d.disallowed)
      : [];
    if (goalsList.length === 0) return;

    const lastGoal = goalsList[goalsList.length - 1];
    const rawScorer = lastGoal.player || lastGoal.nameStr || lastGoal.playerName || '';
    const rawMin = lastGoal.minute || lastGoal.clock?.displayValue || lastGoal.minNum || '';
    const goalInfo = resolveStrictGoalEventInfo(rawScorer, rawMin, m.status?.period, homeName, awayName);
    if (!goalInfo) return;

    const normPart = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
    const resultKey = `${normPart(homeName)}_vs_${normPart(awayName)}_H${homeScore}_A${awayScore}`;
    if (shownTVScoreboardResultsSet.has(resultKey)) return;
    shownTVScoreboardResultsSet.add(resultKey);

    const isHomeGoal = lastGoal.teamSide ? lastGoal.teamSide === 'home' : homeScore >= awayScore;
    const isWomens = Boolean(
      m.isWomens ||
      isWomensCompetition(`${m.leagueName || ''} ${homeName} ${awayName}`)
    );

    isTvScoreboardOrBallActive = true;
    show3DBall(isWomens, 5000);
    last3DBallShownTimestamp = Date.now();

    await new Promise(resolve => setTimeout(resolve, 5000));
    hide3DBall();
    await new Promise(resolve => setTimeout(resolve, 340));

    if (isVideoPlayingWithSound()) {
      isTvScoreboardOrBallActive = false;
      return;
    }

    renderTvScoreboardPopup({
      homeName,
      awayName,
      homeLogo: homeComp.team?.logo,
      awayLogo: awayComp.team?.logo,
      homeScore,
      awayScore,
      isHomeGoal,
      liga: m.leagueName || 'AO VIVO',
      tempo: goalInfo.goalClock,
      scorer: goalInfo.playerName,
      isWomens,
      durationMs
    });
  }

  async function executarCicloBolinhaEPlacar() {
    if (cicloBolinhaExecutando || !siteJaIniciado || isTvScoreboardOrBallActive || isProcessingGoalNotification) return;
    const overlay = $('siteAberturaOverlay');
    if (overlay && overlay.style.display !== 'none' && !overlay.classList.contains('fade-out')) return;
    if (isVideoPlayingWithSound()) return;

    cicloBolinhaExecutando = true;
    try {
      const candidates = [...(placarAndamento || []), ...(placarIntervalo || [])].filter((m: any) => {
        const comp = m?.competitions?.[0];
        const h = Number(comp?.competitors?.find((c: any) => c.homeAway === 'home')?.score ?? 0);
        const a = Number(comp?.competitors?.find((c: any) => c.homeAway === 'away')?.score ?? 0);
        return h + a > 0;
      });
      for (const m of candidates) {
        if (isTvScoreboardOrBallActive || isProcessingGoalNotification) break;
        await exibirResultadoNoPlacarTv(m, 8000);
        if (isTvScoreboardOrBallActive) break;
      }
    } finally {
      cicloBolinhaExecutando = false;
    }
  }

  (window as any).halftimeClocks = (window as any).halftimeClocks || {};

  function getOrInitHalftimeClock(matchId: string) {
    if (!(window as any).halftimeClocks[matchId]) {
      (window as any).halftimeClocks[matchId] = {
        startMs: Date.now(),
        durationMs: 15 * 60 * 1000 // 15 minutos regressivos
      };
    }
    return (window as any).halftimeClocks[matchId];
  }

  // Regra do Usuário: "NO MENU INICIO E NOS OUTROS TAMBEM POR INTERVALO E FAZER UM CRONOMETRO PARA VOLTAR DO INTERVALO 15 MINUTOS ATE ZERAR AI PÕE JÁ VAI COMEÇAR O SEGUNDO TEMPO AI TIRA E POE O CRONOMETRO DO 2°T"
  function renderIntervaloBadgeHtml(matchId: string): string {
    const htClock = getOrInitHalftimeClock(matchId);
    const elapsedMs = Date.now() - htClock.startMs;
    const totalDurationMs = 15 * 60 * 1000;
    const remainingSecs = Math.max(0, Math.ceil((totalDurationMs - elapsedMs) / 1000));

    if (remainingSecs > 0) {
      const rMins = Math.floor(remainingSecs / 60);
      const rSecs = remainingSecs % 60;
      const displayCountdown = `${String(rMins).padStart(2, '0')}:${String(rSecs).padStart(2, '0')}`;
      return `
        <div class="match-intervalo-live" data-match-id="${matchId}" style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <div style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:900; color:#ff8f00; text-transform:uppercase; letter-spacing:0.5px;">
            <span>INTERVALO</span>
          </div>
          <div class="match-intervalo-digits" style="font-size:18px; font-weight:900; color:var(--blue-deep); margin-top:2px; font-family:'Sora',sans-serif; letter-spacing:0.5px;">${displayCountdown}</div>
          <div style="margin-top:4px;">
            <span class="jogo-status intervalo" style="background:#ff8f00; color:#fff; font-weight:900; padding:4px 14px; border-radius:6px; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; box-shadow:0 2px 8px rgba(255,143,0,0.35); display:inline-block;">RETORNO DO INTERVALO</span>
          </div>
        </div>
      `;
    } else if (elapsedMs < totalDurationMs + 20000) {
      return `
        <div class="match-intervalo-live" data-match-id="${matchId}" style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <span class="jogo-status" style="background:#009c3b; color:#fff; font-weight:900; padding:6px 14px; border-radius:6px; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; box-shadow:0 2px 8px rgba(0,156,59,0.35); display:inline-block; animation:pulseIntervalo 1.5s infinite;">JÁ VAI COMEÇAR O SEGUNDO TEMPO</span>
        </div>
      `;
    } else {
      const secondHalfSecs = 45 * 60 + Math.floor((elapsedMs - totalDurationMs - 20000) / 1000);
      const sMins = Math.floor(secondHalfSecs / 60);
      const sSecs = secondHalfSecs % 60;
      const display2T = `${String(sMins).padStart(2, '0')}:${String(sSecs).padStart(2, '0')}`;
      return `
        <div class="match-intervalo-live" data-match-id="${matchId}" style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <div style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:900; color:var(--green); text-transform:uppercase; letter-spacing:0.5px;">
            <span class="match-clock-period-text">2°T</span>
          </div>
          <div class="match-intervalo-digits" style="font-size:18px; font-weight:900; color:var(--blue-deep); margin-top:2px; font-family:'Sora',sans-serif; letter-spacing:0.5px;">${display2T}</div>
          <div style="margin-top:4px;">
            <span class="jogo-status" style="background:var(--green); color:#fff; font-weight:900; padding:4px 12px; border-radius:6px; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; display:inline-block;">EM ANDAMENTO</span>
          </div>
        </div>
      `;
    }
  }

  function getRemainingMs(evento: any): number {
    if (!evento) return 0;
    const now = getSyncedScheduleNowMs();
    if (evento.date) {
      const t = new Date(evento.date).getTime();
      if (!isNaN(t)) return t - now;
    }
    if (typeof evento.horaInicioMinutos === 'number') {
      const d = new Date();
      const matchD = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(evento.horaInicioMinutos / 60), evento.horaInicioMinutos % 60, 0);
      return matchD.getTime() - now;
    }
    return 0;
  }

  function formatCountdownRemaining(evento: any): string {
    const diff = getRemainingMs(evento);
    if (diff <= 0) return 'Começando agora';
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);

    if (days > 0) {
      const dText = days === 1 ? '1 dia' : `${days} dias`;
      const hText = hours > 0 ? ` ${hours}h` : '';
      return `Começa em ${dText}${hText}`;
    }

    if (hours > 0) {
      const hText = hours === 1 ? '1h' : `${hours}h`;
      const mText = mins > 0 ? ` ${mins}min` : '';
      return `Começa em ${hText}${mText}`;
    }

    if (mins > 0) {
      return `Começa em ${mins} min`;
    }

    return `Começa em ${totalSec}s`;
  }

  function gerarHtmlDoJogo(evento: any, isFixedMainMatch: boolean = false, isMainCard: boolean = false) {
    if (isFixedMainMatch) isMainCard = true;
    const comp = evento.competitions[0];
    const mandante = comp.competitors.find((c: any) => c.homeAway === 'home');
    const visitante = comp.competitors.find((c: any) => c.homeAway === 'away');

    mandante.team.displayName = normalizeTeamName(mandante.team.displayName);
    visitante.team.displayName = normalizeTeamName(visitante.team.displayName);

    let horaInicioDoJogo = evento.horaInicio;
    if (!horaInicioDoJogo || horaInicioDoJogo === 'Ao Vivo' || !horaInicioDoJogo.includes(':')) {
      if (evento.date) {
        try {
          const d = new Date(evento.date);
          if (!isNaN(d.getTime())) {
            horaInicioDoJogo = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
          }
        } catch {}
      }
    }
    if (!horaInicioDoJogo || !horaInicioDoJogo.includes(':')) {
      horaInicioDoJogo = formatarDataHora(evento.date)?.split(' às ')?.[1] || '';
    }
    if (!horaInicioDoJogo || !horaInicioDoJogo.includes(':')) {
      horaInicioDoJogo = '10:00';
    }

    let statusText = evento.status.type.detail;
    let tipo = 'agendado';
    let cronometroHtml = '';
    let colorMandante = 'var(--blue-deep)';
    let colorVisitante = 'var(--blue-deep)';

    if (evento.status.type.state === 'post') {
      tipo = 'encerrado'; statusText = "Encerrado";
      if (parseInt(mandante.score) > parseInt(visitante.score)) colorVisitante = 'var(--cinza)';
      else if (parseInt(visitante.score) > parseInt(mandante.score)) colorMandante = 'var(--cinza)';
    } else if (evento.status.type.state === 'in') {
      if (isIntervalo(evento)) {
        tipo = 'intervalo'; statusText = 'Intervalo';
        (window as any).matchInInterval = (window as any).matchInInterval || {};
        (window as any).matchInInterval[evento.id] = true;
      } else {
        tipo = 'aovivo';
        const wasInInterval = (window as any).matchInInterval?.[evento.id];
        if (wasInInterval) {
          delete (window as any).matchInInterval[evento.id];
        }

        const clockStr = evento.status.displayClock ? evento.status.displayClock.split("+")[0].replace("'", "").trim() : "00:00";
        const parts = clockStr.split(":");
        let apiSeconds = 0;
        if (parts.length === 2) apiSeconds = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
        else if (parts.length === 1) apiSeconds = parseInt(parts[0], 10) * 60;

        let periodNum = evento.status.period || (apiSeconds > 45 * 60 ? 2 : 1);
        if (periodNum === 2 && apiSeconds <= 45 * 60) {
          apiSeconds = 45 * 60 + (apiSeconds > 0 ? apiSeconds : 0);
        }

        const detailStr = String(evento.status?.type?.detail || evento.status?.type?.description || evento.status?.type?.shortDetail || '').toLowerCase();
        const isShootout = detailStr.includes('penal') || detailStr.includes('shootout') || evento.status?.period === 5;
        const isExtraTime = detailStr.includes('prorr') || detailStr.includes('extra') || detailStr.includes('aet') || evento.status?.period === 3 || evento.status?.period === 4;

        let periodText = "Ao Vivo";
        if (isShootout) periodText = "Pênaltis";
        else if (evento.status?.period === 3 || (isExtraTime && apiSeconds <= 105 * 60)) periodText = "1°T Prorr.";
        else if (evento.status?.period === 4 || (isExtraTime && apiSeconds > 105 * 60)) periodText = "2°T Prorr.";
        else if (periodNum === 1) periodText = "1°T";
        else if (periodNum === 2) periodText = "2°T";

        const addedTimeVal = evento.status.addedClock ? (evento.status.addedClock.startsWith('+') ? evento.status.addedClock : `+${evento.status.addedClock}`) : "";

        // Regra 8: "quando o time que sair do intervalo ja vim fazendo contagem no cronometro nao é pra ficar parado."
        if (wasInInterval || !window.liveMatchClocks[evento.id] || Math.abs(apiSeconds - window.liveMatchClocks[evento.id].baseSecs) > 120) {
          window.liveMatchClocks[evento.id] = { baseSecs: Math.max(periodNum === 2 ? 45 * 60 : 0, apiSeconds), lastUpdate: Date.now() };
        } else if (apiSeconds > window.liveMatchClocks[evento.id].baseSecs) {
          window.liveMatchClocks[evento.id].baseSecs = apiSeconds;
          window.liveMatchClocks[evento.id].lastUpdate = Date.now();
        }

        let currentClockSecs = 0;
        if (window.liveMatchClocks[evento.id]) {
          currentClockSecs = window.liveMatchClocks[evento.id].baseSecs + Math.floor((Date.now() - window.liveMatchClocks[evento.id].lastUpdate) / 1000);
        } else {
          currentClockSecs = apiSeconds;
        }
        const cMins = Math.floor(currentClockSecs / 60);
        const cSecs = currentClockSecs % 60;
        const initialDigits = `${String(cMins).padStart(2, '0')}:${String(cSecs).padStart(2, '0')}`;

        if (isShootout) {
          cronometroHtml = `
            <div class="match-clock-live" data-match-id="${evento.id}" data-period="Pênaltis">
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
                <span class="jogo-status" style="background:#8e24aa; color:#fff; font-weight:900; padding:4px 10px; border-radius:8px; font-size:11px; letter-spacing:0.5px;">DISPUTA DE PÊNALTIS</span>
              </div>
            </div>
          `;
        } else {
          // Regra 3: Não inventar acréscimos se não vier do site (apenas se addedTimeVal existir)
          let addedTimeDisplay = '';
          if (addedTimeVal) {
            addedTimeDisplay = addedTimeVal.replace(/['\s]/g, '');
          }

          const isFimPrimeiroTempo = (periodNum === 1 && (apiSeconds >= 45 * 60 || initialDigits === '45:00' || clockStr === '45:00' || clockStr.startsWith('45:')));

          if (isFimPrimeiroTempo || isIntervalo(evento)) {
            cronometroHtml = renderIntervaloBadgeHtml(evento.id);
          } else {
            cronometroHtml = `
              <div class="match-clock-live" data-match-id="${evento.id}" data-period="${periodText}">
                <div style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
                  <div style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:900; color:var(--green); text-transform:uppercase; letter-spacing:0.5px;">
                    <span class="match-clock-period-text">${periodText}</span>
                    ${addedTimeDisplay ? `<span class="match-clock-added" style="color:#ff1744; font-weight:900; font-size:11px; background:rgba(255,23,68,0.1); padding:1px 5px; border-radius:4px;" title="Acréscimos">(${addedTimeDisplay})</span>` : ''}
                  </div>
                  <div class="match-clock-digits" style="font-size:18px; font-weight:900; color:var(--blue-deep); margin-top:2px; font-family:'Sora',sans-serif; letter-spacing:0.5px;">${initialDigits}</div>
                </div>
              </div>
            `;
          }
        }
      }
    } else if (evento.status.type.state === 'pre') {
      statusText = evento.isGuiaDeTV ? evento.status.type.detail : formatarDataHoraProximoJogo(evento);
    }

    const golsMandante: { icon: string; text: string; minNum: number; isAnulado?: boolean; isOwnGoal?: boolean; minute?: string; playerName?: string }[] = [];
    const golsVisitante: { icon: string; text: string; minNum: number; isAnulado?: boolean; isOwnGoal?: boolean; minute?: string; playerName?: string }[] = [];
    const cartoesMandante: { icon: string; text: string; minNum: number }[] = [];
    const cartoesVisitante: { icon: string; text: string; minNum: number }[] = [];

    let lastGoalTeamId: any = null;

    // Integração: No placar onde fica o nome do jogador que fez o gol, pega do "Programação de Futebol na TV" (cachedTvGuideList)
    let tvMatchForGoals: any = null;
    if (cachedTvGuideList && cachedTvGuideList.length > 0) {
      const cleanH = normalizeTeamName(mandante.team.displayName || '');
      const cleanA = normalizeTeamName(visitante.team.displayName || '');
      const evId = String(evento.id || evento.rawId || '');
      tvMatchForGoals = cachedTvGuideList.find((t: any) => {
        const tId = String(t.id || '');
        if (evId && (tId === evId || `fotmob_${tId}` === evId || evId.replace('fotmob_', '') === tId)) return true;
        if (cleanH && cleanA) {
          const th = normalizeTeamName(t.homeName || '');
          const ta = normalizeTeamName(t.awayName || '');
          if (th === cleanH && ta === cleanA) return true;
          if ((th.includes(cleanH) || cleanH.includes(th)) && (ta.includes(cleanA) || cleanA.includes(ta))) return true;
        }
        return false;
      });
    }

    const tvGuideDetails = tvMatchForGoals ? (tvMatchForGoals.details || window.matchDetailsCache?.[tvMatchForGoals.id]?.details || window.matchDetailsCache?.[`fotmob_${tvMatchForGoals.id}`]?.details) : null;
    const compDetails = comp.details || window.matchDetailsCache?.[evento.id]?.details || tvGuideDetails;

    const totalScoreNow = (parseInt(mandante.score || '0', 10) || 0) + (parseInt(visitante.score || '0', 10) || 0);
    const confirmedGoalsNow = Array.isArray(compDetails)
      ? compDetails.filter((d: any) => (d.isGoal === true || d.scoringPlay === true || d.type?.text === 'Goal' || d.type?.text === 'Own Goal') && !d.isAnulado && !d.disallowed).length
      : 0;
    const needsGoalDetails = (totalScoreNow > 0 && confirmedGoalsNow < totalScoreNow) || !compDetails || compDetails.length === 0;
    if (needsGoalDetails && (evento.status?.type?.state === 'in' || evento.status?.type?.state === 'post' || totalScoreNow > 0)) {
      const targetRawId = tvMatchForGoals?.id || evento.rawId || String(evento.id || '').replace(/^fotmob_/, '');
      if (targetRawId) {
        fetchFotmobMatchDetails(targetRawId, evento.id, totalScoreNow > 0 && confirmedGoalsNow < totalScoreNow, {
          home: mandante.team?.displayName || '',
          away: visitante.team?.displayName || ''
        });
      }
    }
    const seenEventKeys = new Set<string>();
    if ((tipo === 'aovivo' || tipo === 'encerrado' || tipo === 'intervalo') && compDetails) {
      if (!comp.details) comp.details = compDetails;
      compDetails.forEach((d: any) => {
        const isHome = d.teamSide ? d.teamSide === 'home' : (d.team?.id === mandante.team.id);
        const rawPlayer = d.player || d.participants?.[0]?.athlete?.displayName || d.athletesInvolved?.[0]?.displayName || d.athlete?.displayName || d.participants?.[0]?.athlete?.shortName || d.athletesInvolved?.[0]?.shortName || d.athlete?.shortName || '';
        if (!rawPlayer) return;
        let player = rawPlayer.replace(/\.{2,}/g, '').trim();
        const isOwnGoal = Boolean(
          d.ownGoal === true ||
          d.isOwnGoal === true ||
          d.type?.id === '97' ||
          (d.type?.text && d.type.text.toLowerCase().includes('own goal')) ||
          /\((?:og|gc|c|contra|own\s*goal)\)/i.test(player)
        );
        player = player.replace(/\s*\((?:og|gc|c|own\s*goal)\)/gi, ' (contra)');
        if (isOwnGoal && !player.toLowerCase().includes('(contra)')) {
          player = `${player} (contra)`;
        }
        const min = d.minute || (d.clock?.displayValue ? d.clock.displayValue + "'" : '');

        const isAnulado = d.isAnulado === true || d.disallowed === true ||
          (d.type?.text && (d.type.text.toLowerCase().includes('disallow') || d.type.text.toLowerCase().includes('anulado'))) ||
          (d.text && (d.text.toLowerCase().includes('disallow') || d.text.toLowerCase().includes('anulado')));

        const isGoal = (d.isGoal === true || d.scoringPlay === true || d.type?.text === 'Goal' || d.type?.text === 'Own Goal' || d.type?.id === '17' || d.type?.id === '70' || d.type?.id === '97' || isOwnGoal) && !isAnulado;
        const isYellow = d.isYellow === true || d.yellowCard === true || d.type?.text === 'Yellow Card' || d.type?.id === '94' || d.type?.id === '3';
        const isRed = d.isRed === true || d.redCard === true || d.type?.text === 'Red Card' || d.type?.id === '4';

        let scorerClean = cleanScorerPlayerNameOnly(player);
        if (isOwnGoal && !scorerClean.toLowerCase().includes('(contra)')) {
          scorerClean = `${scorerClean.replace(/\s*\(pênalti\)/gi, '')} (contra)`;
        }
        if (!isValidPlayerName(scorerClean)) return;
        const minNum = typeof d.minNum === 'number' ? d.minNum : parseMinuteNumber(min || player);

        // Deduplicação estrita para evitar repetir o mesmo gol no mesmo minuto
        const dedupKey = `${isHome ? 'H' : 'A'}_${scorerClean.toLowerCase().trim()}_${minNum}_${isAnulado ? 'V' : (isGoal ? 'G' : (isRed ? 'R' : (isYellow ? 'Y' : 'O')))}`;
        if (seenEventKeys.has(dedupKey)) return;
        seenEventKeys.add(dedupKey);

        const minClean = String(min || '').replace(/'/g, '').trim();
        const minFormatted = minClean ? formatarMinutosComPeriodo(minClean) : (minNum > 0 ? formatarMinutosComPeriodo(String(minNum)) : '');

        if (isAnulado) {
          const item = { icon: '✖', text: `VAR anulou${minFormatted ? ' ' + minFormatted : ''}`, minNum, isAnulado: true, minute: minFormatted, playerName: 'VAR anulou' };
          if (isHome) golsMandante.push(item);
          else golsVisitante.push(item);
        } else if (isGoal) {
          const formattedPlayer = formatarNomeJogadorComContra(scorerClean, isOwnGoal);
          const goalText = formattedPlayer;
          const item = { icon: '⚽', text: goalText, minNum, isAnulado: false, isOwnGoal, minute: minFormatted, playerName: formattedPlayer };
          if (isHome) {
            golsMandante.push(item);
          } else {
            golsVisitante.push(item);
          }
          lastGoalTeamId = isHome ? mandante.team.id : visitante.team.id;
        } else if (isYellow || isRed) {
          const item = { icon: isRed ? '🟥' : '🟨', text: `${scorerClean}${minFormatted ? ' ' + minFormatted : ''}`, minNum, minute: minFormatted, playerName: scorerClean };
          if (isHome) cartoesMandante.push(item);
          else cartoesVisitante.push(item);
        }
      });
    }

    // Inclui gols anulados pelo VAR registrados em tempo real para esta partida
    const normM = (mandante.team.displayName || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const normV = (visitante.team.displayName || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const extraVars = [
      ...((window as any).varCancelledGoalsByMatch?.[evento.id] || []),
      ...((window as any).varCancelledGoalsByMatch?.[`${normM}_vs_${normV}`] || [])
    ];
    extraVars.forEach((vr: any) => {
      const mFmt = vr.minute ? formatarMinutosComPeriodo(vr.minute) : '';
      const txt = `VAR anulou ${vr.player || 'Jogador'}${mFmt ? ' ' + mFmt : ''}`;
      const targetArr = vr.teamSide === 'home' ? golsMandante : golsVisitante;
      if (!targetArr.some(x => x.isAnulado && x.text === txt)) {
        targetArr.push({ icon: '✖', text: txt, minNum: vr.minNum || 45, isAnulado: true });
      }
    });

    // Regra 1: Ordem cronológica de quem fez o gol primeiro para o último (ordem crescente por minuto)
    golsMandante.sort((a, b) => a.minNum - b.minNum);
    golsVisitante.sort((a, b) => a.minNum - b.minNum);
    cartoesMandante.sort((a, b) => a.minNum - b.minNum);
    cartoesVisitante.sort((a, b) => a.minNum - b.minNum);

    // Regra do Usuário: "No placar se o jogador fizer dois gols põe duas bolas, se for gol contra ponha o nome do jogador e (contra)" + cronômetro bem perto do nome do jogador
    const agruparGolsPorJogador = (listaGols: { icon: string; text: string; minNum: number; isAnulado?: boolean; isOwnGoal?: boolean; minute?: string; playerName?: string }[]) => {
      const agrupados: { icon: string; text: string; minNum: number; isAnulado?: boolean; isOwnGoal?: boolean; count: number; minutesList: string[]; baseName: string }[] = [];
      for (const g of listaGols) {
        if (g.isAnulado) {
          agrupados.push({ ...g, count: 1, minutesList: g.minute ? [g.minute] : [], baseName: g.playerName || g.text });
          continue;
        }
        const baseName = (g.playerName || g.text).trim();
        const key = baseName.toLowerCase();
        const existente = agrupados.find(item => !item.isAnulado && item.baseName.toLowerCase() === key);
        if (existente) {
          existente.count += 1;
          existente.icon = '⚽'.repeat(existente.count);
          if (g.minute && !existente.minutesList.includes(g.minute)) {
            existente.minutesList.push(g.minute);
          }
          const formattedMinutes = existente.minutesList.map(m => formatarMinutosComPeriodo(m)).join(', ');
          existente.text = formattedMinutes ? `${existente.baseName} ${formattedMinutes}` : existente.baseName;
        } else {
          const mList = g.minute ? [g.minute] : [];
          const formattedMinutes = mList.map(m => formatarMinutosComPeriodo(m)).join(', ');
          agrupados.push({
            ...g,
            icon: '⚽',
            count: 1,
            minutesList: mList,
            baseName,
            text: formattedMinutes ? `${baseName} ${formattedMinutes}` : baseName
          });
        }
      }
      return agrupados;
    };

    const golsMandanteAgrupados = agruparGolsPorJogador(golsMandante);
    const golsVisitanteAgrupados = agruparGolsPorJogador(golsVisitante);

    // Regra do Usuário: "nos placares de jogos da tv nao pedi para por checando em gol que ainda nao saiu apenas quando o time fizer gol e ainda nao tiver o nome do jogador ai sim voce poe checando quando souber o nome do jogador que fez o gol ai voce tira checando e poe o nome dele."
    const isMatchLive = Boolean(evento.status?.type?.state === 'in' || (evento as any).isLive || (evento as any).status === 'AO VIVO');
    const countHomeGoalsConfirmed = golsMandanteAgrupados.reduce((s, g) => s + (g.isAnulado ? 0 : (g.count || 1)), 0);
    const countAwayGoalsConfirmed = golsVisitanteAgrupados.reduce((s, g) => s + (g.isAnulado ? 0 : (g.count || 1)), 0);
    const homeScoreNum = parseInt(String(mandante.score || 0), 10) || 0;
    const awayScoreNum = parseInt(String(visitante.score || 0), 10) || 0;

    const isRecentGoalH = Boolean(
      ((window as any).goalTeamTimestamps?.[`${evento.id}_home`] && (Date.now() - (window as any).goalTeamTimestamps[`${evento.id}_home`] < 35000)) ||
      ((window as any).goalTeamTimestamps?.[`${evento.rawId}_home`] && (Date.now() - (window as any).goalTeamTimestamps[`${evento.rawId}_home`] < 35000))
    );
    const isRecentGoalA = Boolean(
      ((window as any).goalTeamTimestamps?.[`${evento.id}_away`] && (Date.now() - (window as any).goalTeamTimestamps[`${evento.id}_away`] < 35000)) ||
      ((window as any).goalTeamTimestamps?.[`${evento.rawId}_away`] && (Date.now() - (window as any).goalTeamTimestamps[`${evento.rawId}_away`] < 35000))
    );

    if (isMatchLive && isRecentGoalH && homeScoreNum > countHomeGoalsConfirmed) {
      const diffH = homeScoreNum - countHomeGoalsConfirmed;
      for (let i = 0; i < diffH; i++) {
        golsMandanteAgrupados.push({
          icon: '⚽',
          text: 'Checando',
          minNum: 999,
          isAnulado: false,
          count: 1,
          minutesList: [],
          baseName: 'Checando'
        });
      }
    }

    if (isMatchLive && isRecentGoalA && awayScoreNum > countAwayGoalsConfirmed) {
      const diffA = awayScoreNum - countAwayGoalsConfirmed;
      for (let i = 0; i < diffA; i++) {
        golsVisitanteAgrupados.push({
          icon: '⚽',
          text: 'Checando',
          minNum: 999,
          isAnulado: false,
          count: 1,
          minutesList: [],
          baseName: 'Checando'
        });
      }
    }

    const rotatorEventsMandante = golsMandanteAgrupados.length > 0 ? golsMandanteAgrupados : cartoesMandante;
    const rotatorEventsVisitante = golsVisitanteAgrupados.length > 0 ? golsVisitanteAgrupados : cartoesVisitante;

    const formatGoalTextRedContra = (txt: string, isOwn?: boolean): string => {
      const escaped = escapeDailyHtml(txt || '');
      if (isOwn || /\(contra\)/i.test(escaped)) {
        const replaced = escaped.replace(/(\(contra\))/gi, '<span class="own-goal-red">$1</span>');
        return replaced.includes('own-goal-red') ? replaced : `${replaced} <span class="own-goal-red">(contra)</span>`;
      }
      return escaped;
    };

    // Regra 6: Aumenta mais os painéis para mostrar os nomes dos jogadores que fizerem gols
    const renderTeamEventsRotator = (events: { icon: string; text: string; isAnulado?: boolean; isOwnGoal?: boolean }[], side: 'home' | 'away') => {
      if (!events || events.length === 0) return '';
      if (events.length === 1) {
        const ev = events[0];
        const iconPart = ev.icon ? `<span style="font-size:12px; margin-right:4px; letter-spacing:1px;">${ev.icon}</span>` : '';
        return `
          <div class="time-events-rotator time-events-${side}" data-current-index="0" data-total-slides="1">
            <div class="event-slide active-slide ${ev.isAnulado ? 'anulado' : ''}" data-slide-index="0">
              ${iconPart}
              <span class="player-tv-text" style="font-size:12px; font-weight:800; color:var(--blue-deep); line-height:1.35; text-align:center; max-width:100%; word-break:break-word; white-space:normal; background:rgba(0,156,59,0.08); padding:4px 10px; border-radius:6px; border:1px solid rgba(0,156,59,0.2);">${formatGoalTextRedContra(ev.text, ev.isOwnGoal)}</span>
            </div>
          </div>
        `;
      }
      const slidesHtml = events.map((ev, i) => {
        const iconPart = ev.icon ? `<span style="font-size:12px; margin-right:4px; letter-spacing:1px;">${ev.icon}</span>` : '';
        return `
          <div class="event-slide ${i === 0 ? 'active-slide' : ''} ${ev.isAnulado ? 'anulado' : ''}" data-slide-index="${i}">
            ${iconPart}
            <span class="player-tv-text" style="font-size:12px; font-weight:800; color:var(--blue-deep); line-height:1.35; text-align:center; max-width:100%; word-break:break-word; white-space:normal; background:rgba(0,156,59,0.08); padding:4px 10px; border-radius:6px; border:1px solid rgba(0,156,59,0.2);">${formatGoalTextRedContra(ev.text, ev.isOwnGoal)}</span>
          </div>
        `;
      }).join('');
      return `<div class="time-events-rotator time-events-${side}" data-current-index="0" data-total-slides="${events.length}">${slidesHtml}</div>`;
    };

    // Regra 3: Nos painéis mantenha apenas essa parte ⚽ GOLS ⚽ ... com duas bolas se o jogador fez 2 gols e (contra) em vermelho se foi gol contra
    let eventsBoardHtml = '';
    const temGols = golsMandanteAgrupados.length > 0 || golsVisitanteAgrupados.length > 0;
    if (temGols) {
      eventsBoardHtml = `
        <div class="match-events-board">
          <div class="match-events-section goals-section">
            <div class="match-events-section-header goals-hdr">
              <span>⚽</span> GOLS
            </div>
            <div class="match-events-grid">
              <div class="match-events-side home-side">
                ${golsMandanteAgrupados.map(g => `<span class="match-event-pill goal-pill"><span>${g.icon}</span> <span>${formatGoalTextRedContra(g.text, g.isOwnGoal)}</span></span>`).join('')}
              </div>
              <div class="match-events-side away-side">
                ${golsVisitanteAgrupados.map(g => `<span class="match-event-pill goal-pill"><span>${formatGoalTextRedContra(g.text, g.isOwnGoal)}</span> <span>${g.icon}</span></span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Regra 12: Excluir " - JOGO PRINCIPAL" dos títulos
    const labelJogoPrincipal = "";
    let placar = 'vs';
    let centralBadge = '';
    if (evento.status.type.state !== 'pre') {
      const isHGoalActive = Boolean((window as any).activeGoalTeamMatches?.[`${evento.id}_home`] && (Date.now() - (window as any).activeGoalTeamMatches[`${evento.id}_home`] < 10000));
      const isAGoalActive = Boolean((window as any).activeGoalTeamMatches?.[`${evento.id}_away`] && (Date.now() - (window as any).activeGoalTeamMatches[`${evento.id}_away`] < 10000));
      const isCenterSpinning = isHGoalActive || isAGoalActive;
      const scH = `<span style="color:${isHGoalActive ? '#ff1744' : '#000000'} !important;">${mandante.score}</span>`;
      const scA = `<span style="color:${isAGoalActive ? '#ff1744' : '#000000'} !important;">${visitante.score}</span>`;
      const centerBallHtml = `<span class="placar-ball ${isCenterSpinning ? 'spinning-ball' : ''}" style="width:22px; height:22px; display:inline-flex; align-items:center; justify-content:center; vertical-align:middle; margin:0 4px;"><img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png" alt="⚽" style="width:20px; height:20px; object-fit:contain; filter:drop-shadow(0 2px 5px rgba(0,0,0,0.28));" /></span>`;
      placar = `${scH} ${centerBallHtml} ${scA}`;
      if (tipo === 'encerrado') {
        if (evento.isAdiado) {
          centralBadge = `<div style="display:flex; flex-direction:column; align-items:center; gap:3px;"><span class="jogo-status encerrado" style="background:#ff1744; color:#fff; font-weight:900; padding:4px 10px; border-radius:6px; font-size:11px;">ENCERRADO</span><span style="color:#ff1744; font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.5px;">ADIADO</span></div>`;
        } else {
          centralBadge = `<div style="display:flex; flex-direction:column; align-items:center; gap:3px;"><span class="jogo-status encerrado" style="background:#ff1744; color:#fff; font-weight:900; padding:4px 10px; border-radius:6px; font-size:11px;">ENCERRADO</span></div>`;
        }
      } else if (tipo === 'intervalo') {
        centralBadge = renderIntervaloBadgeHtml(evento.id);
      }
    }

    let countdownBadge = '';
    if (evento.status.type.state === 'pre') {
      const diffRemaining = getRemainingMs(evento);
      const textRemaining = diffRemaining > 0 ? formatCountdownRemaining(evento) : 'Começando em breve';
      countdownBadge = `<div class="match-countdown-live" data-match-id="${evento.id}" style="display:inline-flex; align-items:center; gap:6px; font-size:11px; font-weight:800; color:#0369a1; margin-top:6px; background:rgba(3,105,161,0.08); padding:4px 10px; border-radius:8px; border:1px solid rgba(3,105,161,0.25);"><span class="countdown-text">${textRemaining}</span></div>`;
    }

    const glowHome = lastGoalTeamId === mandante.team.id && tipo === 'aovivo' ? 'glow-escudo' : '';
    const glowAway = lastGoalTeamId === visitante.team.id && tipo === 'aovivo' ? 'glow-escudo' : '';
    const escM = gerarEscudoHtml(mandante.team, 56, glowHome, evento.id, true);
    const escV = gerarEscudoHtml(visitante.team, 56, glowAway, evento.id, false);

    let tituloLiga = mapLigasNomes[evento.ligaOrigem] || mapSlugToLeagueName[evento.ligaOrigem] || evento.leagueName || '';
    if (!tituloLiga || tituloLiga.trim() === '' || tituloLiga === 'Futebol') {
      if (evento.ligaOrigem && evento.ligaOrigem !== 'jogos_de_hoje') {
        tituloLiga = evento.ligaOrigem.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      } else {
        tituloLiga = 'Campeonato Oficial';
      }
    }
    const ondeAssistirHtml = '';

    // Regra 10: Placar azul de homens e rosa de mulheres SEM o texto "♂ MASCULINO" ou "♀ FEMININO"
    const isWomensMatch = Boolean(
      evento.isWomens ||
      isWomensCompetition(tituloLiga) ||
      isWomensCompetition(evento.leagueName) ||
      isWomensCompetition(mandante.team?.displayName) ||
      isWomensCompetition(visitante.team?.displayName)
    );
    const genderThemeColor = isWomensMatch ? '#ff2d95' : '#0088e8';
    const genderBorderColor = isWomensMatch ? 'rgba(255, 45, 149, 0.45)' : 'rgba(0, 136, 232, 0.45)';
    const genderShadow = isWomensMatch ? '0 4px 20px rgba(255, 45, 149, 0.16)' : '0 4px 20px rgba(0, 136, 232, 0.16)';

    const cardClass = `jogo-card ${isWomensMatch ? 'placar-womens' : 'placar-mens'}`;
    const detailsCount = (compDetails || []).length;

    const generatedHtml = `
      <div class="${cardClass}" data-match-id="${evento.id}" data-details-count="${detailsCount}" style="display: flex; flex-direction: column; align-items: stretch; padding: 12px 16px; border: 1.5px solid ${genderBorderColor}; box-shadow: ${genderShadow};">
        <div class="jogo-card-header ${isWomensMatch ? 'womens' : 'mens'}" style="font-size: 11.5px; color: ${genderThemeColor}; text-transform: uppercase; letter-spacing: 1px; text-align: center; margin-bottom: 12px; font-weight: 800; border-bottom: 2px solid ${genderThemeColor}; padding-bottom: 8px; display:flex; align-items:center; justify-content:center; gap:6px; flex-wrap:wrap;">
          <span>🏆</span> <span class="league-title-highlight">${tituloLiga}${labelJogoPrincipal}</span>
        </div>
        <div class="jogo-grid-placar">
          <div class="time-col">
            <span class="time-nome" style="color:${colorMandante}">${mandante.team.displayName}</span>
            <div class="time-info-vert">
              ${escM}
            </div>
            ${(golsMandanteAgrupados.length > 0 || cartoesMandante.length > 0) ? `
              <div class="time-gols-embaixo" style="margin-top:6px; display:flex; flex-direction:column; align-items:center; gap:3px; width:100%;">
                ${golsMandanteAgrupados.map(g => g.isAnulado
                  ? `<span style="font-size:11px; font-weight:800; color:#dc2626; background:rgba(220,38,38,0.08); padding:3px 8px; border-radius:6px; border:1px solid rgba(220,38,38,0.28); text-align:center; max-width:100%; word-break:break-word;"><span style="color:#ff1744; font-weight:900;">✖</span> ${g.text}</span>`
                  : (g.baseName.toLowerCase().includes('analisando') || g.baseName.toLowerCase().includes('checando')
                    ? `<span style="font-size:11px; font-weight:900; color:#b45309; background:rgba(245,158,11,0.12); padding:3px 8px; border-radius:6px; border:1px solid rgba(245,158,11,0.35); text-align:center; max-width:100%; word-break:normal; text-transform:uppercase;"><span style="margin-right:4px;">⚽</span> Checando</span>`
                    : `<span style="font-size:11px; font-weight:800; color:${g.isOwnGoal ? '#dc2626' : 'var(--blue-deep)'}; background:${g.isOwnGoal ? 'rgba(220,38,38,0.08)' : 'rgba(0,156,59,0.08)'}; padding:3px 8px; border-radius:6px; border:1px solid ${g.isOwnGoal ? 'rgba(220,38,38,0.28)' : 'rgba(0,156,59,0.2)'}; text-align:center; max-width:100%; word-break:normal;">${g.icon} ${formatGoalTextRedContra(g.text, g.isOwnGoal)}</span>`)
                ).join('')}
                ${cartoesMandante.map(c => `<span style="font-size:11px; font-weight:800; color:var(--blue-deep); background:rgba(234,179,8,0.08); padding:3px 8px; border-radius:6px; border:1px solid rgba(234,179,8,0.25); text-align:center; max-width:100%; word-break:normal;">${c.icon} ${c.text}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div class="jogo-centro" style="padding-top:16px;">
            <div class="jogo-placar" style="color:#000000 !important; margin-bottom:6px;">${placar}</div>
            ${tipo === 'intervalo' ? centralBadge : (isMainCard ? (cronometroHtml !== '' ? cronometroHtml : (centralBadge !== '' ? centralBadge : `<span class="jogo-status ${tipo}">${statusText}</span>`)) : (centralBadge !== '' ? centralBadge : (cronometroHtml !== '' ? cronometroHtml : `<span class="jogo-status ${tipo}">${statusText}</span>`)))}
            ${countdownBadge}
          </div>
          <div class="time-col">
            <span class="time-nome" style="color:${colorVisitante}">${visitante.team.displayName}</span>
            <div class="time-info-vert">
              ${escV}
            </div>
            ${(golsVisitanteAgrupados.length > 0 || cartoesVisitante.length > 0) ? `
              <div class="time-gols-embaixo" style="margin-top:6px; display:flex; flex-direction:column; align-items:center; gap:3px; width:100%;">
                ${golsVisitanteAgrupados.map(g => g.isAnulado
                  ? `<span style="font-size:11px; font-weight:800; color:#dc2626; background:rgba(220,38,38,0.08); padding:3px 8px; border-radius:6px; border:1px solid rgba(220,38,38,0.28); text-align:center; max-width:100%; word-break:normal;"><span style="color:#ff1744; font-weight:900;">✖</span> ${g.text}</span>`
                  : (g.baseName.toLowerCase().includes('analisando') || g.baseName.toLowerCase().includes('checando')
                    ? `<span style="font-size:11px; font-weight:900; color:#b45309; background:rgba(245,158,11,0.12); padding:3px 8px; border-radius:6px; border:1px solid rgba(245,158,11,0.35); text-align:center; max-width:100%; word-break:normal; text-transform:uppercase;"><span style="margin-right:4px;">⚽</span> Checando</span>`
                    : `<span style="font-size:11px; font-weight:800; color:${g.isOwnGoal ? '#dc2626' : 'var(--blue-deep)'}; background:${g.isOwnGoal ? 'rgba(220,38,38,0.08)' : 'rgba(0,156,59,0.08)'}; padding:3px 8px; border-radius:6px; border:1px solid ${g.isOwnGoal ? 'rgba(220,38,38,0.28)' : 'rgba(0,156,59,0.2)'}; text-align:center; max-width:100%; word-break:normal;">${g.icon} ${formatGoalTextRedContra(g.text, g.isOwnGoal)}</span>`)
                ).join('')}
                ${cartoesVisitante.map(c => `<span style="font-size:11px; font-weight:800; color:var(--blue-deep); background:rgba(234,179,8,0.08); padding:3px 8px; border-radius:6px; border:1px solid rgba(234,179,8,0.25); text-align:center; max-width:100%; word-break:break-word;">${c.icon} ${c.text}</span>`).join('')}
              </div>
            ` : ''}
          </div>
        </div>
        ${ondeAssistirHtml}
      </div>
    `;
    return generatedHtml;
  }

  function gerarPontosPaginacao(total: number, atual: number, fnName: string) {
    if (total <= 1) return '';
    let html = '<div class="placar-dots">';
    for (let i = 0; i < total; i++) {
      html += `<div class="placar-dot ${i === atual ? 'active' : ''}" onclick="window.${fnName}(${i}, event)">${i + 1}</div>`;
    }
    html += '</div>';
    return html;
  }

  let indexAndamento = 0;
  let indexIntervalo = 0;
  let indexEncerrados = 0;
  let indexAgendados = 0;

  let userPinnedAndamentoIndex: number | null = null;
  let userPinnedIntervaloIndex: number | null = null;
  let userPinnedEncerradosIndex: number | null = null;
  let userPinnedAgendadosIndex: number | null = null;

  let pinnedAndamentoMatchId: string | null = null;
  let pinnedIntervaloMatchId: string | null = null;
  let pinnedEncerradosMatchId: string | null = null;
  let pinnedAgendadosMatchId: string | null = null;

  // Regra 8: Quando clica na bolinha verde (ex: 2), fixa a seleção permanentemente sem pular 2,1 2,1 2,1
  window.setIndexAndamento = (i: number, ev?: any) => {
    if (ev && ev.stopPropagation) {
      ev.stopPropagation();
      ev.preventDefault();
    }
    if (i < 0) return;
    userPinnedAndamentoIndex = i;
    indexAndamento = i;
    if (placarAndamento[i]) pinnedAndamentoMatchId = placarAndamento[i].id;
    renderPlacares();
  };
  window.setIndexIntervalo = (i: number, ev?: any) => {
    if (ev && ev.stopPropagation) {
      ev.stopPropagation();
      ev.preventDefault();
    }
    if (i < 0) return;
    userPinnedIntervaloIndex = i;
    indexIntervalo = i;
    if (placarIntervalo[i]) pinnedIntervaloMatchId = placarIntervalo[i].id;
    renderPlacares();
  };
  window.setIndexEncerrados = (i: number, ev?: any) => {
    if (ev && ev.stopPropagation) {
      ev.stopPropagation();
      ev.preventDefault();
    }
    if (i < 0) return;
    userPinnedEncerradosIndex = i;
    indexEncerrados = i;
    if (placarEncerrados[i]) pinnedEncerradosMatchId = placarEncerrados[i].id;
    renderPlacares();
  };
  window.setIndexAgendados = (i: number, ev?: any) => {
    if (ev && ev.stopPropagation) {
      ev.stopPropagation();
      ev.preventDefault();
    }
    if (i < 0) return;
    userPinnedAgendadosIndex = i;
    indexAgendados = i;
    if (placarAgendados[i]) pinnedAgendadosMatchId = placarAgendados[i].id;
    renderPlacares();
  };

  let matchAtualEventosModal: any = null;
  let abaEventosAtiva: 'todos' | 'gols' | 'cartoes' = 'todos';

  function renderizarListaEventosModal(events: any[]) {
    const listEl = $('matchEventsList');
    if (!listEl) return;
    let filtered = events || [];
    if (abaEventosAtiva === 'gols') {
      filtered = filtered.filter(e => e.type === 'Goal' || e.isGoal);
    } else if (abaEventosAtiva === 'cartoes') {
      filtered = filtered.filter(e => e.type === 'Card' || e.isCard || e.isYellow || e.isRed);
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center; padding:32px 16px; color:#94a3b8; font-size:13px; font-weight:700;">
          Nenhum evento registrado nesta categoria até o momento.
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered.map(ev => {
      const timeStr = ev.timeStr || (ev.minute ? ev.minute.replace("'", "") : '0');
      return `
        <div class="timeline-event-card" style="display:flex; gap:14px; padding:12px 16px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; align-items:flex-start;">
          <div style="display:flex; flex-direction:column; align-items:center; min-width:65px; border-right:1px solid rgba(255,255,255,0.1); padding-right:12px;">
            <span style="font-size:11px; font-weight:700; color:#94a3b8;">${timeStr} minutos</span>
            <span style="background:rgba(0,156,59,0.2); color:#4ade80; font-size:11px; font-weight:900; padding:1px 6px; border-radius:4px; margin-top:2px;">${timeStr}'</span>
          </div>
          <div style="flex:1;">
            ${ev.type === 'Substitution' ? `
              <div style="font-weight:900; color:#38bdf8; font-size:12px; text-transform:uppercase; margin-bottom:4px;">Substituição:</div>
              <div style="font-weight:700; color:#4ade80; font-size:13.5px; display:flex; align-items:center; gap:6px;">
                <i class="fa-solid fa-arrow-up" style="font-size:11px;"></i> ${ev.playerIn} Ativado.
              </div>
              <div style="font-weight:700; color:#f87171; font-size:13.5px; display:flex; align-items:center; gap:6px; margin-top:3px;">
                <i class="fa-solid fa-arrow-down" style="font-size:11px;"></i> ${ev.playerOut} Desativado.
              </div>
            ` : (ev.type === 'Goal' || ev.isGoal) ? `
              <div style="font-weight:900; color:var(--yellow); font-size:12px; text-transform:uppercase; margin-bottom:4px;">⚽ Gol.</div>
              <div style="font-weight:800; color:#ffffff; font-size:14px;">${ev.playerName || ev.player} <span style="color:var(--yellow); font-weight:900;">${ev.scoreStr || ''}</span></div>
            ` : (ev.type === 'Card' || ev.isCard || ev.isYellow || ev.isRed) ? `
              <div style="font-weight:900; color:${ev.isRed || ev.cardType === 'red' ? '#ff1744' : '#eab308'}; font-size:12px; text-transform:uppercase; margin-bottom:4px;">
                ${ev.isRed || ev.cardType === 'red' ? '🟥 Cartão Vermelho.' : '🟨 Cartão Amarelo.'}
              </div>
              <div style="font-weight:800; color:#ffffff; font-size:13px;">${ev.playerName || ev.player}</div>
            ` : (ev.type === 'Half') ? `
              <div style="font-weight:900; color:#38bdf8; font-size:12px; text-transform:uppercase; margin-bottom:4px;">Intervalo</div>
              <div style="font-weight:800; color:#ffffff; font-size:13px;">${ev.score || 'INT 0 - 0'}</div>
            ` : `
              <div style="font-weight:700; color:#ffffff; font-size:13px;">${ev.text}</div>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  window.abrirEventosPartida = (eventId: string, ev?: any) => {
    if (ev && ev.stopPropagation) {
      ev.stopPropagation();
      ev.preventDefault();
    }
    const modal = $('matchEventsModal');
    const headerEl = $('matchEventsHeader');
    if (!modal) return;

    const allMatches = [
      ...placarAndamento,
      ...placarIntervalo,
      ...placarEncerrados,
      ...placarAgendados,
      ...(window.todasAsPartidasParaBusca || [])
    ];
    const match = allMatches.find(m => m.id === eventId) || placarAndamento[0];
    if (!match) return;
    matchAtualEventosModal = match;

    const mandante = match.competitions[0].competitors.find((c: any) => c.homeAway === 'home');
    const visitante = match.competitions[0].competitors.find((c: any) => c.homeAway === 'away');
    const mName = mandante?.team?.displayName || 'Casa';
    const vName = visitante?.team?.displayName || 'Fora';
    const mLogo = resolveTeamLogo(mName, mandante?.team?.logo);
    const vLogo = resolveTeamLogo(vName, visitante?.team?.logo);
    const hScore = mandante?.score || '0';
    const aScore = visitante?.score || '0';
    const stDetail = match.status?.type?.detail || (match.status?.type?.state === 'in' ? 'Ao Vivo' : (match.status?.type?.state === 'post' ? 'Encerrado' : 'Agendado'));

    if (headerEl) {
      headerEl.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:16px; width:100%;">
          <div style="display:flex; align-items:center; gap:10px; flex:1; justify-content:flex-end;">
            <span style="font-size:14px; font-weight:800; color:#fff; text-align:right;">${mName}</span>
            <img src="${mLogo}" alt="${mName}" style="width:38px; height:38px; object-fit:contain; border-radius:50%; flex-shrink:0;" onerror="this.src='https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/default-team-logo-500.png&w=48&h=48'" />
          </div>
          <div style="display:flex; flex-direction:column; align-items:center; min-width:85px; flex-shrink:0;">
            <div style="font-size:22px; font-weight:900; color:#fff; font-family:'Sora',sans-serif; letter-spacing:1px;">
              ${match.status.type.state !== 'pre' ? `${hScore} - ${aScore}` : 'vs'}
            </div>
            <span style="font-size:11px; font-weight:800; color:var(--green); text-transform:uppercase; margin-top:2px;">${stDetail}</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex:1; justify-content:flex-start;">
            <img src="${vLogo}" alt="${vName}" style="width:38px; height:38px; object-fit:contain; border-radius:50%; flex-shrink:0;" onerror="this.src='https://a.espncdn.com/combiner/i?img=/i/teamlogos/soccer/500/default-team-logo-500.png&w=48&h=48'" />
            <span style="font-size:14px; font-weight:800; color:#fff; text-align:left;">${vName}</span>
          </div>
        </div>
      `;
    }

    abaEventosAtiva = 'todos';
    document.querySelectorAll('.tab-evento').forEach(b => {
      b.classList.remove('active');
      (b as HTMLElement).style.background = 'transparent';
      (b as HTMLElement).style.color = '#cbd5e1';
      (b as HTMLElement).style.border = '1px solid rgba(255,255,255,0.15)';
    });
    const tabTodos = $('tabEventosTodos');
    if (tabTodos) {
      tabTodos.classList.add('active');
      tabTodos.style.background = 'var(--green)';
      tabTodos.style.color = '#ffffff';
      tabTodos.style.border = 'none';
    }

    const cachedTimeline = (window as any).matchFullTimelineCache?.[match.id] || (window as any).matchFullTimelineCache?.[match.rawId];
    if (cachedTimeline && cachedTimeline.length > 0) {
      renderizarListaEventosModal(cachedTimeline);
    } else {
      const details = match.competitions[0]?.details || window.matchDetailsCache?.[match.id]?.details || [];
      renderizarListaEventosModal(details);
      if (match.rawId || match.id.startsWith('fotmob_')) {
        const rawGid = match.rawId || match.id.replace('fotmob_', '');
        fetchFotmobMatchDetails(rawGid, match.id);
      }
    }

    modal.style.display = 'flex';
  };

  window.fecharEventosPartida = () => {
    const modal = $('matchEventsModal');
    if (modal) modal.style.display = 'none';
  };

  window.filtrarEventosAba = (aba: 'todos' | 'gols' | 'cartoes') => {
    abaEventosAtiva = aba;
    document.querySelectorAll('.tab-evento').forEach(b => {
      b.classList.remove('active');
      (b as HTMLElement).style.background = 'transparent';
      (b as HTMLElement).style.color = '#cbd5e1';
      (b as HTMLElement).style.border = '1px solid rgba(255,255,255,0.15)';
    });
    const activeBtn = $('tabEventos' + aba.charAt(0).toUpperCase() + aba.slice(1));
    if (activeBtn) {
      activeBtn.classList.add('active');
      activeBtn.style.background = 'var(--green)';
      activeBtn.style.color = '#ffffff';
      activeBtn.style.border = 'none';
    }
    const cachedTimeline = (window as any).matchFullTimelineCache?.[matchAtualEventosModal?.id] || (matchAtualEventosModal?.competitions?.[0]?.details) || [];
    renderizarListaEventosModal(cachedTimeline);
  };

  window.testGoalPopup = (isWomens = false, isSecondGoal = true) => {
    dispararNotificacaoGol({
      isTest: true,
      matchKeyCanonical: 'test_' + Date.now(),
      evento: {
        id: 'test_demo_' + Date.now(),
        status: { type: { state: 'in', detail: isSecondGoal ? "68'" : "39'" }, displayClock: isSecondGoal ? '68' : '39', addedClock: '2' },
        competitions: [{
          details: [
            { teamSide: 'home', isYellow: true, yellowCard: true, player: 'Alison', minute: "14'" },
            { teamSide: 'home', isGoal: true, player: 'Matheus Costa', minute: "1° T 39'" },
            ...(isSecondGoal ? [
              { teamSide: 'away', isYellow: true, yellowCard: true, player: 'Fagner', minute: "2° T 52'" },
              { teamSide: 'home', isGoal: true, player: 'Gustavo', minute: "2° T 68'" },
              { teamSide: 'away', isRed: true, redCard: true, player: 'Romero', minute: "2° T 74'" }
            ] : [])
          ]
        }]
      },
      logoH: 'https://a.espncdn.com/i/teamlogos/soccer/500/1043.png',
      logoA: 'https://a.espncdn.com/i/teamlogos/soccer/500/2022.png',
      homeName: 'Santos',
      awayName: 'Corinthians',
      homeScore: isSecondGoal ? 2 : 1,
      awayScore: 0,
      oldHomeScore: isSecondGoal ? 1 : 0,
      oldAwayScore: 0,
      isHomeGoal: true,
      scorer: isSecondGoal ? "Gustavo 2° T 68'" : "Matheus Costa 1° T 39'",
      liga: isWomens ? 'LIGA MX FEMENIL APERTURA PLAYOFF' : 'BRASILEIRÃO SÉRIE A',
      isWomens
    });
  };

  window.testVarPopup = (teamName = 'ELDENSE') => {
    dispararAlertaVarAnulado({
      timeNome: teamName,
      homeName: teamName,
      awayName: 'Hércules',
      homeScore: 2,
      awayScore: 1,
      oldHomeScore: 3,
      oldAwayScore: 1,
      isHomeVar: true,
      jogadorAnulado: "Iván Chapela 54'",
      logoH: 'https://a.espncdn.com/i/teamlogos/soccer/500/17498.png',
      logoA: 'https://a.espncdn.com/i/teamlogos/soccer/500/2674.png',
      liga: 'LALIGA HYPERMOTION',
      isWomens: false
    });
  };

  window.testIntervaloMatch = () => {
    const demoInt = {
      id: 'demo_intervalo',
      date: new Date().toISOString(),
      horaInicio: '10:00',
      leagueName: 'Brasileirão Série B',
      ligaOrigem: 'bra.2',
      isWomens: false,
      status: {
        type: { id: '2', state: 'in', detail: 'Intervalo', shortDetail: 'HT', description: 'Halftime' }
      },
      competitions: [{
        competitors: [
          { homeAway: 'home', team: { displayName: 'Santos', logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/2674.png' }, score: '1' },
          { homeAway: 'away', team: { displayName: 'Novorizontino', logo: 'https://a.espncdn.com/i/teamlogos/soccer/500/17498.png' }, score: '0' }
        ],
        details: [
          { teamSide: 'home', isGoal: true, player: 'Guilherme 32\'', minute: "32'" },
          { teamSide: 'away', isYellow: true, player: 'Marlon 41\'', minute: "41'" }
        ]
      }]
    };
    placarIntervalo = [demoInt, ...placarIntervalo.filter(e => e.id !== 'demo_intervalo')];
    renderPlacares();
  };

  const getElapsedMatchSeconds = (ev: any): number => {
    if (!ev) return 0;
    const clock = window.liveMatchClocks[ev.id];
    if (clock && typeof clock.baseSecs === 'number') {
      return clock.baseSecs;
    }
    if (ev.status?.displayClock) {
      const raw = String(ev.status.displayClock).split('+')[0].replace("'", "").trim();
      const parts = raw.split(':');
      let m = parseInt(parts[0], 10) || 0;
      if (ev.status?.period === 2 && m <= 45 && m > 0) m += 45;
      return m * 60 + (parts[1] ? (parseInt(parts[1], 10) || 0) : 0);
    }
    if (ev.status?.type?.detail) {
      const mMatch = ev.status.type.detail.match(/(\d+)/);
      if (mMatch) {
        let m = parseInt(mMatch[1], 10);
        if (ev.status?.period === 2 && m <= 45 && m > 0) m += 45;
        return m * 60;
      }
    }
    if (ev.horaInicioMinutos !== undefined) {
      return (24 * 60 - ev.horaInicioMinutos) * 60;
    }
    const t = new Date(ev.date).getTime();
    if (!isNaN(t)) {
      return Math.floor((Date.now() - t) / 1000);
    }
    return 0;
  };

  const isOver100Minutes = (ev: any): boolean => {
    if (!ev) return false;
    const elapsedSecs = getElapsedMatchSeconds(ev);
    return elapsedSecs >= 100 * 60;
  };

  // Regra do Usuário: "o placar fixo no inicio ficar ate 92 do segundo tempo depois disso pode passar para o proximo sempre."
  const isMatchPassadoDe92Minutos = (ev: any): boolean => {
    if (!ev) return false;
    if (ev.isFinished || ev.status === 'ENCERRADO' || ev.status === 'FIM DE JOGO' || ev.status?.type?.state === 'post') {
      return true;
    }
    const rawClock = String(ev.liveClock || ev.statusText || ev.status?.type?.detail || ev.status?.displayClock || ev.time || '').toLowerCase();
    const minNum = parseMinuteNumber(rawClock);
    const isSecondHalf = rawClock.includes('2°t') || rawClock.includes('2t') || rawClock.includes('2º') || ev.status?.period === 2 || (minNum > 45 && !rawClock.includes('1°t'));
    if (isSecondHalf && minNum >= 92) return true;
    if (minNum > 92) return true;
    return false;
  };

  function normalizeTeamKey(name: string): string {
    return (name || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .trim();
  }

  // Converte um item da Programação de Futebol na TV (cachedTvGuideList) em objeto de partida completo para espelhar no Placar do Início (#mainMatchCard)
  function converterItemTvGuideParaPlacarInicio(g: any): any {
    if (!g) return null;
    const matchId = g.id || `fotmob_${g.rawId || (g.homeName + '_' + g.awayName)}`;
    const existingList = [...placarAndamento, ...placarIntervalo, ...placarAgendados];
    const baseMatch = existingList.find((m: any) =>
      m.id === matchId ||
      (g.rawId && String(m.rawId) === String(g.rawId)) ||
      (normalizeTeamKey(m.competitions?.[0]?.competitors?.[0]?.team?.displayName || '') === normalizeTeamKey(g.homeName) &&
       normalizeTeamKey(m.competitions?.[0]?.competitors?.[1]?.team?.displayName || '') === normalizeTeamKey(g.awayName))
    );

    const combinedDetails: any[] = [];
    if (Array.isArray(g.goals)) {
      g.goals.forEach((gl: any) => {
        combinedDetails.push({
          teamSide: gl.teamSide || 'home',
          isGoal: true,
          player: gl.player || 'Gol',
          minute: gl.minute || ''
        });
      });
    }
    if (Array.isArray(g.yellowCards)) {
      g.yellowCards.forEach((yc: any) => {
        combinedDetails.push({
          teamSide: yc.teamSide || 'home',
          isYellow: true,
          yellowCard: true,
          player: yc.player || 'Cartão Amarelo',
          minute: yc.minute || ''
        });
      });
    }
    if (Array.isArray(g.redCards)) {
      g.redCards.forEach((rc: any) => {
        combinedDetails.push({
          teamSide: rc.teamSide || 'home',
          isRed: true,
          redCard: true,
          player: rc.player || 'Cartão Vermelho',
          minute: rc.minute || ''
        });
      });
    }

    const cachedDet =
      window.matchDetailsCache?.[matchId]?.details ||
      window.matchDetailsCache?.[g.id]?.details ||
      window.matchDetailsCache?.[`fotmob_${g.id}`]?.details ||
      (baseMatch?.id ? window.matchDetailsCache?.[baseMatch.id]?.details : null) ||
      baseMatch?.competitions?.[0]?.details ||
      g.details ||
      [];
    const finalDetails = combinedDetails.length > cachedDet.length ? combinedDetails : cachedDet;

    const isInt = Boolean(g.isIntervalo || g.status === 'INTERVALO');
    const isLv = Boolean(g.isLive || g.status === 'AO VIVO' || isInt);
    const isFin = Boolean(g.isFinished || g.status === 'ENCERRADO' || g.status === 'FIM DE JOGO');
    const stateStr = isFin ? 'post' : (isLv ? 'in' : 'pre');
    const detailStr = isInt ? 'Intervalo' : (isLv ? (g.statusText || 'Ao Vivo') : (isFin ? 'Fim de Jogo' : (g.time || 'Agendado')));

    const hScoreStr = g.homeScore !== null && g.homeScore !== undefined && g.homeScore !== ''
      ? String(g.homeScore)
      : (baseMatch?.competitions?.[0]?.competitors?.[0]?.score ?? '0');
    const aScoreStr = g.awayScore !== null && g.awayScore !== undefined && g.awayScore !== ''
      ? String(g.awayScore)
      : (baseMatch?.competitions?.[0]?.competitors?.[1]?.score ?? '0');

    return {
      ...(baseMatch || {}),
      id: matchId,
      rawId: g.rawId || g.id || baseMatch?.rawId,
      date: g.utcTime || baseMatch?.date || new Date().toISOString(),
      horaInicio: g.time || baseMatch?.horaInicio || '',
      leagueName: g.league || baseMatch?.leagueName || 'Futebol na TV',
      broadcast: g.broadcast || baseMatch?.broadcast || '',
      isWomens: Boolean(g.isWomens ?? baseMatch?.isWomens),
      aggregateStr: g.aggregatedStr || g.aggregateStr || baseMatch?.aggregatedStr || baseMatch?.aggregateStr || '',
      aggregatedStr: g.aggregatedStr || g.aggregateStr || baseMatch?.aggregatedStr || baseMatch?.aggregateStr || '',
      isPenalties: Boolean(g.isPenalties ?? baseMatch?.isPenalties),
      penHomeScore: g.penHomeScore ?? baseMatch?.competitions?.[0]?.shootoutScore?.home ?? null,
      penAwayScore: g.penAwayScore ?? baseMatch?.competitions?.[0]?.shootoutScore?.away ?? null,
      penaltyStr: g.penaltyStr || baseMatch?.penaltyStr || '',
      isFinished: isFin,
      status: {
        ...(baseMatch?.status || {}),
        displayClock: isLv && !isInt ? (g.statusText || baseMatch?.status?.displayClock || '') : '',
        type: {
          id: isInt ? '2' : (isLv ? '1' : '0'),
          state: stateStr,
          detail: detailStr,
          shortDetail: isInt ? 'HT' : detailStr,
          description: isInt ? 'Halftime' : detailStr
        }
      },
      competitions: [{
        competitors: [
          {
            homeAway: 'home',
            team: {
              displayName: g.homeName,
              logo: resolveTeamLogo(g.homeName, g.homeLogo) || getFallbackShieldSvg(g.homeName)
            },
            score: hScoreStr
          },
          {
            homeAway: 'away',
            team: {
              displayName: g.awayName,
              logo: resolveTeamLogo(g.awayName, g.awayLogo) || getFallbackShieldSvg(g.awayName)
            },
            score: aScoreStr
          }
        ],
        details: finalDetails,
        shootoutScore: (g.isPenalties || baseMatch?.isPenalties) ? {
          home: g.penHomeScore ?? baseMatch?.competitions?.[0]?.shootoutScore?.home ?? 0,
          away: g.penAwayScore ?? baseMatch?.competitions?.[0]?.shootoutScore?.away ?? 0
        } : undefined
      }]
    };
  }

  // Prioridade na página inicial e cards: 1º Corinthians, 2º Palmeiras, 3º São Paulo, 4º Santos, depois demais clubes
  function getClubDisplayPriority(matchOrItem: any): number {
    if (!matchOrItem) return 4;
    const comp = matchOrItem.competitions?.[0];
    const hName = comp?.competitors?.find((c: any) => c.homeAway === 'home')?.team?.displayName || matchOrItem.homeName || '';
    const aName = comp?.competitors?.find((c: any) => c.homeAway === 'away')?.team?.displayName || matchOrItem.awayName || '';
    const norm = (s: string) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const h = norm(hName);
    const a = norm(aName);
    const hasClub = (fn: (t: string) => boolean) => fn(h) || fn(a);
    if (hasClub(t => t.includes('corinthians'))) return 0;
    if (hasClub(t => t.includes('palmeiras'))) return 1;
    if (hasClub(t => t === 'sao paulo' || t === 'sao paulo fc' || t.startsWith('sao paulo '))) return 2;
    if (hasClub(t => t === 'santos' || t === 'santos fc' || t === 'santos futebol clube')) return 3;
    return 4;
  }

  // Regra do Usuário: "O PLACAR NO INICIO TEM QUE SER PUXADO DO Programação de Futebol na TV PARA ESPELHAR O QUE ESTA ACONTECENDO LÁ PASSA NO PLACAR DE INICIO FIXO LÁ SE TERMINAR PASSA PARA O PROXIMO. SE FIZER GOL POR O NOME SE FIZER CARTÃO POR."
  function getJogosAtivosHoje(): any[] {
    if (cachedTvGuideList && cachedTvGuideList.length > 0) {
      const parseMins = (it: any): number => {
        if (it.utcTime) {
          try {
            const dt = new Date(it.utcTime);
            if (!isNaN(dt.getTime())) {
              const parts = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(dt).split(':');
              const m = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
              if (!isNaN(m)) return m;
            }
          } catch {}
        }
        const t = it.time || '';
        if (!t || t === 'AO VIVO') return -1;
        const cl = t.replace(/[^0-9:]/g, '').split(':');
        return cl.length === 2 ? parseInt(cl[0], 10) * 60 + parseInt(cl[1], 10) : 9999;
      };

      const nowForCheck = new Date();
      const spTimeStr = nowForCheck.toLocaleTimeString('en-GB', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false });
      const [spH, spM] = spTimeStr.split(':').map(Number);
      const spNowMins = spH * 60 + spM;

      const ativosTv = cachedTvGuideList.filter((g: any) => {
        if (g.isFinished || g.status === 'ENCERRADO' || g.status === 'FIM DE JOGO') return false;
        const isLive = Boolean(g.isLive || g.status === 'AO VIVO' || g.isIntervalo || g.status === 'INTERVALO');
        if (!isLive) {
          const itMins = parseMins(g);
          if (itMins >= 0 && itMins < 9999) {
            let diff = spNowMins - itMins;
            if (diff < -720) diff += 1440;
            if (diff > 115) return false;
          }
        }
        return true;
      });

      if (ativosTv.length > 0) {
        const sortedTv = [...ativosTv].sort((a: any, b: any) => {
          const aLive = a.isLive || a.isIntervalo || a.status === 'AO VIVO' || a.status === 'INTERVALO' ? 0 : 1;
          const bLive = b.isLive || b.isIntervalo || b.status === 'AO VIVO' || b.status === 'INTERVALO' ? 0 : 1;
          if (aLive !== bLive) return aLive - bLive;
          const aPrio = getClubDisplayPriority(a);
          const bPrio = getClubDisplayPriority(b);
          if (aPrio !== bPrio) return aPrio - bPrio;
          const tDiff = parseMins(a) - parseMins(b);
          if (tDiff !== 0) return tDiff;
          const hDiff = String(a.homeName || '').localeCompare(String(b.homeName || ''));
          if (hDiff !== 0) return hDiff;
          return String(a.id || '').localeCompare(String(b.id || ''));
        });
        return sortedTv.map(converterItemTvGuideParaPlacarInicio).filter(Boolean);
      }
    }

    const list = [...placarAndamento, ...placarIntervalo, ...placarAgendados];
    return list.filter(e => {
      if (!isJogoDoDiaAtual(e)) return false;
      if (e.status?.type?.state === 'post' || e.isFinished) return false;
      if (isOver100Minutes(e)) return false;
      return true;
    }).sort((a, b) => {
      const pDiff = getClubDisplayPriority(a) - getClubDisplayPriority(b);
      if (pDiff !== 0) return pDiff;
      return String(a.id || '').localeCompare(String(b.id || ''));
    });
  }

  function atualizarJogoPrincipal(): any {
    const jogosHoje = getJogosAtivosHoje();
    if (jogosHoje.length === 0) {
      window.fixedMainMatchId = null;
      return null;
    }

    const melhorPrioridadeAtivo = jogosHoje.find(m => !isMatchPassadoDe92Minutos(m));

    if (window.fixedMainMatchId) {
      const matchAtual = jogosHoje.find(m => m.id === window.fixedMainMatchId);
      if (matchAtual && !isMatchPassadoDe92Minutos(matchAtual)) {
        // Se existir jogo com prioridade superior (Corinthians -> Palmeiras -> São Paulo -> Santos) no mesmo estado ou ao vivo, prioriza imediatamente
        if (melhorPrioridadeAtivo && melhorPrioridadeAtivo.id !== matchAtual.id) {
          const curPrio = getClubDisplayPriority(matchAtual);
          const bestPrio = getClubDisplayPriority(melhorPrioridadeAtivo);
          if (bestPrio < curPrio || (matchAtual.status?.type?.state === 'pre' && melhorPrioridadeAtivo.status?.type?.state === 'in')) {
            window.fixedMainMatchId = melhorPrioridadeAtivo.id;
            return melhorPrioridadeAtivo;
          }
        }
        return matchAtual;
      }
      window.fixedMainMatchId = null;
    }

    const proximo = melhorPrioridadeAtivo || jogosHoje[0];
    if (proximo) {
      window.fixedMainMatchId = proximo.id;
    }
    return proximo;
  }

  function renderPlacares() {
    const c1 = $('placarAndamento'), cInt = $('placarIntervalo'), c2 = $('placarEncerrados'), c3 = $('placarAgendados');
    const d1 = $('dotsAndamento'), dInt = $('dotsIntervalo'), d2 = $('dotsEncerrados'), d3 = $('dotsAgendados');

    // Regra 8: Fixação estável sem re-ordenar durante cliques para não pular 2,1 2,1 2,1
    if (pinnedAndamentoMatchId && placarAndamento.length > 0) {
      const idx = placarAndamento.findIndex(m => m.id === pinnedAndamentoMatchId);
      if (idx !== -1) {
        indexAndamento = idx;
      } else if (userPinnedAndamentoIndex !== null) {
        indexAndamento = Math.max(0, Math.min(userPinnedAndamentoIndex, placarAndamento.length - 1));
      } else {
        indexAndamento = Math.max(0, Math.min(indexAndamento, placarAndamento.length - 1));
      }
    } else if (userPinnedAndamentoIndex !== null && placarAndamento.length > 0) {
      indexAndamento = Math.max(0, Math.min(userPinnedAndamentoIndex, placarAndamento.length - 1));
    } else if (placarAndamento.length > 0) {
      indexAndamento = Math.max(0, Math.min(indexAndamento, placarAndamento.length - 1));
    }

    if (pinnedIntervaloMatchId && placarIntervalo.length > 0) {
      const idx = placarIntervalo.findIndex(m => m.id === pinnedIntervaloMatchId);
      if (idx !== -1) {
        indexIntervalo = idx;
      } else if (userPinnedIntervaloIndex !== null) {
        indexIntervalo = Math.max(0, Math.min(userPinnedIntervaloIndex, placarIntervalo.length - 1));
      } else {
        indexIntervalo = Math.max(0, Math.min(indexIntervalo, placarIntervalo.length - 1));
      }
    } else if (userPinnedIntervaloIndex !== null && placarIntervalo.length > 0) {
      indexIntervalo = Math.max(0, Math.min(userPinnedIntervaloIndex, placarIntervalo.length - 1));
    } else if (placarIntervalo.length > 0) {
      indexIntervalo = Math.max(0, Math.min(indexIntervalo, placarIntervalo.length - 1));
    }

    if (pinnedAgendadosMatchId && placarAgendados.length > 0) {
      const idx = placarAgendados.findIndex(m => m.id === pinnedAgendadosMatchId);
      if (idx !== -1) {
        indexAgendados = idx;
      } else if (userPinnedAgendadosIndex !== null) {
        indexAgendados = Math.max(0, Math.min(userPinnedAgendadosIndex, placarAgendados.length - 1));
      } else {
        indexAgendados = Math.max(0, Math.min(indexAgendados, placarAgendados.length - 1));
      }
    } else if (userPinnedAgendadosIndex !== null && placarAgendados.length > 0) {
      indexAgendados = Math.max(0, Math.min(userPinnedAgendadosIndex, placarAgendados.length - 1));
    } else if (placarAgendados.length > 0) {
      indexAgendados = Math.max(0, Math.min(indexAgendados, placarAgendados.length - 1));
    }

    if (pinnedEncerradosMatchId && placarEncerrados.length > 0) {
      const idx = placarEncerrados.findIndex(m => m.id === pinnedEncerradosMatchId);
      if (idx !== -1) {
        indexEncerrados = idx;
      } else if (userPinnedEncerradosIndex !== null) {
        indexEncerrados = Math.max(0, Math.min(userPinnedEncerradosIndex, placarEncerrados.length - 1));
      } else {
        indexEncerrados = Math.max(0, Math.min(indexEncerrados, placarEncerrados.length - 1));
      }
    } else if (userPinnedEncerradosIndex !== null && placarEncerrados.length > 0) {
      indexEncerrados = Math.max(0, Math.min(userPinnedEncerradosIndex, placarEncerrados.length - 1));
    } else if (placarEncerrados.length > 0) {
      indexEncerrados = Math.max(0, Math.min(indexEncerrados, placarEncerrados.length - 1));
    }

    // Função de renderização inteligente sem reconstruir DOM desnecessariamente (elimina piscar do cronômetro)
    const renderCardContainer = (container: HTMLElement | null, dotsContainer: HTMLElement | null, list: any[], currentIndex: number, fnName: string, emptyMsg: string, isLiveSection: boolean) => {
      if (!container) return;
      if (list.length === 0) {
        container.innerHTML = `<div style="text-align:center;font-size:12px;color:var(--text-3);padding:10px;">${emptyMsg}</div>`;
        if (dotsContainer) dotsContainer.innerHTML = '';
        return;
      }
      const validIndex = (currentIndex >= 0 && currentIndex < list.length) ? currentIndex : (currentIndex % list.length);
      const match = list[validIndex];
      const existingCard = container.querySelector('.jogo-card') as HTMLElement;
      const currentMatchId = existingCard?.getAttribute('data-match-id');
      const detailsList = match.competitions?.[0]?.details || window.matchDetailsCache?.[match.id]?.details || [];
      const detailsSig = detailsList.map((d: any) => `${d.teamSide}_${d.player}_${d.minute}_${d.isGoal ? 'G' : (d.isRed ? 'R' : 'Y')}`).join('|');
      const isGoalHActive = Boolean((window as any).activeGoalTeamMatches?.[`${match.id}_home`] && (Date.now() - (window as any).activeGoalTeamMatches[`${match.id}_home`] < 10000));
      const isGoalAActive = Boolean((window as any).activeGoalTeamMatches?.[`${match.id}_away`] && (Date.now() - (window as any).activeGoalTeamMatches[`${match.id}_away`] < 10000));
      const stateSig = `${match.id}_${match.status?.type?.state}_${match.competitions?.[0]?.competitors?.[0]?.score}_${match.competitions?.[0]?.competitors?.[1]?.score}_${detailsSig}_${isGoalHActive ? 'GH1' : 'GH0'}_${isGoalAActive ? 'GA1' : 'GA0'}`;
      const currentSig = existingCard?.getAttribute('data-state-sig');

      if (!existingCard || currentMatchId !== match.id || currentSig !== stateSig) {
        container.innerHTML = gerarHtmlDoJogo(match, isLiveSection && validIndex === 0);
        const newCard = container.querySelector('.jogo-card') as HTMLElement;
        if (newCard) newCard.setAttribute('data-state-sig', stateSig);
      } else {
        const placarEl = container.querySelector('.jogo-placar');
        const mandante = match.competitions[0].competitors.find((c: any) => c.homeAway === 'home');
        const visitante = match.competitions[0].competitors.find((c: any) => c.homeAway === 'away');
        if (placarEl && match.status.type.state !== 'pre') {
          const isHFlash = Boolean(
            ((window as any).goalScoreFlashingTimestamps?.[match.id + '_home'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[match.id + '_home'] < 5000)) ||
            ((window as any).goalScoreFlashingTimestamps?.[match.rawId + '_home'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[match.rawId + '_home'] < 5000))
          );
          const isAFlash = Boolean(
            ((window as any).goalScoreFlashingTimestamps?.[match.id + '_away'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[match.id + '_away'] < 5000)) ||
            ((window as any).goalScoreFlashingTimestamps?.[match.rawId + '_away'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[match.rawId + '_away'] < 5000))
          );
          const isSpin = isGoalHActive || isGoalAActive || isHFlash || isAFlash;
          const ballCenter = `<span class="placar-ball ${isSpin ? 'spinning-ball' : ''}" style="width:22px; height:22px; display:inline-flex; align-items:center; justify-content:center; vertical-align:middle; margin:0 4px;"><img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png" alt="⚽" style="width:20px; height:20px; object-fit:contain; filter:drop-shadow(0 2px 5px rgba(0,0,0,0.28));" /></span>`;
          placarEl.innerHTML = `<span class="${isHFlash ? 'score-goal-flashing' : ''}" style="color:${isHFlash ? '#ff1744' : '#000000'} !important;">${mandante.score}</span> ${ballCenter} <span class="${isAFlash ? 'score-goal-flashing' : ''}" style="color:${isAFlash ? '#ff1744' : '#000000'} !important;">${visitante.score}</span>`;
        }
      }

      if (dotsContainer) {
        const dotsHtml = gerarPontosPaginacao(list.length, validIndex, fnName);
        if (dotsContainer.innerHTML !== dotsHtml) {
          dotsContainer.innerHTML = dotsHtml;
        }
      }
    };

    renderCardContainer(c1, d1, placarAndamento, indexAndamento, 'setIndexAndamento', 'Nenhum jogo em andamento.', true);
    renderCardContainer(cInt, dInt, placarIntervalo, indexIntervalo, 'setIndexIntervalo', 'Nenhum jogo no intervalo.', false);
    renderCardContainer(c3, d3, placarAgendados, indexAgendados, 'setIndexAgendados', 'Sem próximos jogos agendados para hoje.', false);
    renderCardContainer(c2, d2, placarEncerrados, indexEncerrados, 'setIndexEncerrados', 'Sem jogos encerrados hoje.', false);

    const card = $('mainMatchCard');
    if (card) {
      if (cachedTvGuideList && cachedTvGuideList.length > 0) {
        renderTvGuideCards(cachedTvGuideList);
      } else {
        const match = atualizarJogoPrincipal();
        if (match) {
          const hScore = parseInt(match.competitions?.[0]?.competitors?.[0]?.score || '0', 10);
          const aScore = parseInt(match.competitions?.[0]?.competitors?.[1]?.score || '0', 10);
          const rawGid = match.rawId || match.id.replace('fotmob_', '').replace('365_', '');
          const cachedEntry = window.matchDetailsCache?.[match.id];
          const recentlyChecked = cachedEntry?.timestamp && (Date.now() - cachedEntry.timestamp < 25000);
          if ((hScore > 0 || aScore > 0 || match.status?.type?.state === 'in') && !recentlyChecked && rawGid && /^\d+$/.test(String(rawGid))) {
            fetchFotmobMatchDetails(rawGid, match.id);
          }
          card.innerHTML = gerarHtmlDoJogo(match, true);
        }
      }
    }
  }

  function getBroadcastChannelForLeague(league: string, home: string, away: string): string {
    const l = (league || '').toLowerCase();
    const h = (home || '').toLowerCase();
    const a = (away || '').toLowerCase();

    if ((h.includes('all boys') && a.includes('godoy')) || (h.includes('godoy') && a.includes('all boys'))) {
      return '';
    }
    if ((h.includes('novorizontino') && a.includes('ponte preta')) || (h.includes('ponte preta') && a.includes('novorizontino'))) {
      return '';
    }
    if ((h.includes('flamengo') && a.includes('fluminense')) || (h.includes('palmeiras') && a.includes('corinthians'))) {
      return 'Premiere • Rede Globo';
    }
    if (h.includes('grêmio') && a.includes('internacional')) {
      return 'Premiere • Rede Globo';
    }
    if (h.includes('bahia') && a.includes('mirassol')) {
      return 'Premiere';
    }
    if (l.includes('brasileir') && (l.includes('série a') || !l.includes('série'))) {
      return 'Premiere • SporTV • Rede Globo';
    }
    if (l.includes('libertadores') || l.includes('sul-americana')) {
      return 'ESPN • Disney+ • Paramount+';
    }
    if (l.includes('champions')) {
      return 'TNT • Max';
    }
    if (l.includes('premier league') || l.includes('laliga') || (l.includes('serie a') && l.includes('itália'))) {
      return 'ESPN • Disney+';
    }
    // Quando não houver canal oficial confirmado para a partida, retorna vazio para omitir "Onde Assistir"
    return '';
  }

  function atualizarCardPrincipalUnico() {
    if (cachedTvGuideList && cachedTvGuideList.length > 0) {
      renderTvGuideCards(cachedTvGuideList);
    } else {
      renderPlacares();
    }
  }

  function renderFotmobTvGuide(tvGuide: any[]) {
    const container = $('fotmobTvGuideContainer');
    if (!container || !Array.isArray(tvGuide)) return;
    cachedTvGuideList = tvGuide;
    verificarFutebolNaTvAlertaLetreiro();

    const rawSearch = (($('searchFutebol') as HTMLInputElement)?.value || '').trim();
    if (rawSearch) {
      atualizarCardPrincipalUnico();
      window.filterFutebol();
      return;
    }

    renderTvGuideCards(tvGuide);
  }

  (window as any).activeCommentaryMatchId = null;

  window.toggleAudioComentario = (matchId: string, homeName: string, awayName: string, ev?: Event) => {
    if (ev) {
      ev.stopPropagation();
      ev.preventDefault();
    }
    const cAudio = $('futebolComentarioAudio') as HTMLAudioElement;
    const bar = $('futebolComentarioPlayerBar');
    const title = $('comentarioMatchTitle');
    const icon = $('iconToggleComentario');
    if (!cAudio) return;

    if ((window as any).activeCommentaryMatchId === String(matchId) && !cAudio.paused) {
      cAudio.pause();
      (window as any).activeCommentaryMatchId = null;
      if (bar) bar.style.display = 'none';
      if (cachedTvGuideList) renderTvGuideCards(cachedTvGuideList);
      return;
    }

    // Pausa a rádio principal para o áudio de narração/comentários sair com clareza
    const rAudio = getActiveAudio();
    if (rAudio && !rAudio.paused) {
      rAudio.pause();
      const rPlayIcon = $('playerIcon');
      if (rPlayIcon) rPlayIcon.className = 'fa-solid fa-play';
    }

    (window as any).activeCommentaryMatchId = String(matchId);
    // Transmissão oficial de narração e comentários em áudio
    cAudio.src = 'https://files.catbox.moe/1qe4w3.mp3';
    cAudio.currentTime = 0;
    cAudio.volume = 1.0;
    cAudio.play().catch(() => {});

    if (title) title.innerText = `${homeName} x ${awayName}`;
    if (icon) icon.className = 'fa-solid fa-pause';
    if (bar) bar.style.display = 'flex';

    if (cachedTvGuideList) renderTvGuideCards(cachedTvGuideList);
    // IMPORTANTE: NÃO dispara nenhuma notificação! Apenas reproduz o áudio na barra dedicada.
  };

  window.togglePlayPauseComentarioAudio = () => {
    const cAudio = $('futebolComentarioAudio') as HTMLAudioElement;
    const icon = $('iconToggleComentario');
    if (!cAudio) return;
    if (cAudio.paused) {
      cAudio.play().catch(() => {});
      if (icon) icon.className = 'fa-solid fa-pause';
    } else {
      cAudio.pause();
      if (icon) icon.className = 'fa-solid fa-play';
    }
    if (cachedTvGuideList) renderTvGuideCards(cachedTvGuideList);
  };

  window.fecharComentariosAudio = () => {
    const cAudio = $('futebolComentarioAudio') as HTMLAudioElement;
    const bar = $('futebolComentarioPlayerBar');
    if (cAudio) {
      cAudio.pause();
      cAudio.currentTime = 0;
    }
    (window as any).activeCommentaryMatchId = null;
    if (bar) bar.style.display = 'none';
    if (cachedTvGuideList) renderTvGuideCards(cachedTvGuideList);
  };

  (window as any).testarGolTvScoreboard = () => {
    const tvMatch = (cachedTvGuideList && cachedTvGuideList.length > 0) ? cachedTvGuideList[0] : null;
    const homeName = tvMatch ? tvMatch.homeName : 'Flamengo';
    const awayName = tvMatch ? tvMatch.awayName : 'Corinthians';
    const hLogo = tvMatch ? wrapCrestUrl(tvMatch.homeLogo) : resolveTeamLogo('Flamengo');
    const aLogo = tvMatch ? wrapCrestUrl(tvMatch.awayLogo) : resolveTeamLogo('Corinthians');
    const homeScore = tvMatch && tvMatch.homeScore !== null ? tvMatch.homeScore + 1 : 1;
    const awayScore = tvMatch && tvMatch.awayScore !== null ? tvMatch.awayScore : 0;
    const league = tvMatch ? tvMatch.league : 'Brasileirão Série A';

    dispararNotificacaoGol({
      isTest: true,
      homeName,
      awayName,
      logoH: hLogo,
      logoA: aLogo,
      homeScore,
      awayScore,
      oldHomeScore: homeScore - 1,
      oldAwayScore: awayScore,
      isHomeGoal: true,
      scorer: 'Pedro',
      minute: "1°T 34'",
      liga: league,
      isWomens: false
    });
  };

  // Regra do Usuário: "no placar do inicio o time que fizer gol o numero do time que fez gol fica piscando 5 segundos e depois para."
  (window as any).testarPiscarGolPlacar = (isHome: boolean = true) => {
    const mainMatch = atualizarJogoPrincipal() || (placarAndamento[0] || placarAgendados[0] || (cachedTvGuideList && cachedTvGuideList[0]));
    if (!mainMatch) return;
    const side = isHome ? 'home' : 'away';
    if (!(window as any).goalScoreFlashingTimestamps) (window as any).goalScoreFlashingTimestamps = {};
    const nowTime = Date.now();
    const mId = String(mainMatch.id || 'main');
    (window as any).goalScoreFlashingTimestamps[`${mId}_${side}`] = nowTime;
    if (mainMatch.rawId) (window as any).goalScoreFlashingTimestamps[`${mainMatch.rawId}_${side}`] = nowTime;
    renderPlacares();
    setTimeout(() => {
      if ((window as any).goalScoreFlashingTimestamps) {
        delete (window as any).goalScoreFlashingTimestamps[`${mId}_${side}`];
        if (mainMatch.rawId) delete (window as any).goalScoreFlashingTimestamps[`${mainMatch.rawId}_${side}`];
      }
      renderPlacares();
    }, 5000);
  };

  function renderTvGuideCards(items: any[]) {
    const container = $('fotmobTvGuideContainer');
    const mainCardInicio = $('mainMatchCard');
    if (!container && !mainCardInicio) return;

    const badgeData = $('futebolTvBadgeData');
    if (badgeData) {
      try {
        const d = new Date();
        const dateStr = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
        badgeData.innerText = `JOGOS DE HOJE • ${dateStr}`;
      } catch {}
    }

    const parseMinutes = (it: any): number => {
      if (it.utcTime) {
        try {
          const dt = new Date(it.utcTime);
          if (!isNaN(dt.getTime())) {
            const parts = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(dt).split(':');
            const m = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
            if (!isNaN(m)) return m;
          }
        } catch {}
      }
      const t = it.time || '';
      if (!t || t === 'AO VIVO') return -1;
      const clean = t.replace(/[^0-9:]/g, '');
      const p = clean.split(':');
      if (p.length === 2) {
        const h = parseInt(p[0], 10);
        const m = parseInt(p[1], 10);
        if (!isNaN(h) && !isNaN(m)) return h * 60 + m;
      }
      return 9999;
    };

    // Regra do Usuário: "no menu futebol na tv ponha jogos que estao em andamento e jogo que vai começar daqui a 2 horas sempre duas hora nao quero mais tudo isso que tem Programação de Futebol na TV"
    const nowForCheck = new Date();
    const spTimeStr = nowForCheck.toLocaleTimeString('en-GB', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false });
    const [spH, spM] = spTimeStr.split(':').map(Number);
    const spNowMins = spH * 60 + spM;

    const isIrMatchEntry = (it: any): boolean => {
      if (!it) return false;
      if (it.isCancelled || it.status?.cancelled) return true;
      const fields = [
        it.liveClock,
        it.status,
        it.statusText,
        it.status?.liveTime?.short,
        it.status?.liveTime?.long,
        it.status?.reason?.short,
        it.status?.type?.shortDetail,
        it.status?.type?.detail,
        it.status?.displayClock
      ].map((v) => String(v || '').trim()).filter(Boolean);
      return fields.some((f) =>
        /^ir$/i.test(f) ||
        /\bir\b/i.test(f) ||
        /interrompid|interrupted|abandonad|abandoned|cancelad|cancelled|adiad|postponed|suspens/i.test(f)
      );
    };

    const activeItems = (items || []).filter(it => {
      if (isIrMatchEntry(it)) return false;
      if (it.isFinished || it.status === 'ENCERRADO' || it.status === 'FIM DE JOGO') return false;
      const isLive = Boolean(it.isLive || it.status === 'AO VIVO' || it.isIntervalo || it.status === 'in');
      if (isLive) return true;

      const itMins = parseMinutes(it);
      if (itMins >= 0 && itMins < 9999) {
        let diffToStart = itMins - spNowMins;
        if (diffToStart < -720) diffToStart += 1440;
        if (diffToStart > 720) diffToStart -= 1440;

        // Jogo que vai começar daqui a até 2 horas (sempre até 120 minutos):
        if (diffToStart > 0 && diffToStart <= 120) {
          return true;
        }

        // Jogo que começou recentemente e está em andamento (até 115 min):
        if (diffToStart <= 0 && diffToStart >= -115) {
          return true;
        }
      }
      return false;
    });

    // Se não houver partidas ao vivo ou nas próximas 2 horas, busca o próximo jogo do dia para o card informativo
    let proximoJogoDoDia: any = null;
    let minutosAteProximo = Infinity;
    for (const it of (items || [])) {
      if (isIrMatchEntry(it)) continue;
      if (it.isFinished || it.status === 'ENCERRADO' || it.status === 'FIM DE JOGO') continue;
      const itMins = parseMinutes(it);
      if (itMins >= 0 && itMins < 9999) {
        let diff = itMins - spNowMins;
        if (diff < -720) diff += 1440;
        if (diff > 0 && diff < minutosAteProximo) {
          minutosAteProximo = diff;
          proximoJogoDoDia = it;
        }
      }
    }

    const emptyHtml = proximoJogoDoDia ? `
      <div style="grid-column: 1 / -1; max-width: 680px; margin: 0 auto; width: 100%; background: rgba(0,39,118,0.04); border: 1.5px solid rgba(0,39,118,0.18); border-radius: 20px; padding: 28px 20px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.04);">
        <div style="display: inline-flex; align-items: center; gap: 8px; background: rgba(0,156,59,0.12); color: var(--green); font-size: 11px; font-weight: 900; padding: 4px 14px; border-radius: 99px; text-transform: uppercase; margin-bottom: 12px; letter-spacing: 0.5px;">
          <span>⚽ PRÓXIMO JOGO PROGRAMADO</span>
        </div>
        <h4 style="font-size: 20px; font-weight: 900; color: var(--blue-deep); margin: 0 0 8px 0;">
          ${proximoJogoDoDia.homeName} vs ${proximoJogoDoDia.awayName}
        </h4>
        <div style="font-size: 15px; font-weight: 800; color: var(--green); margin-bottom: 6px;">
          Horário: ${proximoJogoDoDia.time || 'Em breve'} ${minutosAteProximo < 1440 ? `(começa em aprox. ${Math.floor(minutosAteProximo / 60)}h ${minutosAteProximo % 60}min)` : ''}
        </div>
        ${proximoJogoDoDia.channels ? `<div style="font-size: 12.5px; font-weight: 700; color: var(--text-2); margin-top: 4px;">Onde Assistir: <strong>${proximoJogoDoDia.channels}</strong></div>` : ''}
        <p style="font-size: 12.5px; font-weight: 600; color: var(--text-3); margin: 14px auto 0 auto; max-width: 480px; line-height: 1.5;">
          No momento não há partidas em andamento ou iniciando nas próximas 2 horas. A lista atualizará automaticamente assim que a próxima partida entrar na janela de 2 horas.
        </p>
      </div>
    ` : `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-2); background: rgba(0,39,118,0.03); border-radius: 18px; border: 1.5px dashed rgba(0,39,118,0.15);">
        <i class="fa-solid fa-futbol" style="font-size: 38px; margin-bottom: 14px; color: var(--blue); opacity: 0.7;"></i>
        <h4 style="font-size: 17px; font-weight: 800; color: var(--blue-deep); margin-bottom: 6px;">Nenhum Jogo ao Vivo ou nas Próximas 2 Horas</h4>
        <p style="font-size: 14px; font-weight: 600; color: var(--text-3); margin: 0; max-width: 500px; margin: 0 auto; line-height: 1.5;">Não há jogos em andamento ou agendados para as próximas 2 horas. Fique conectado na transmissão!</p>
      </div>
    `;

    if (!activeItems || activeItems.length === 0) {
      if (container) container.innerHTML = emptyHtml;
      if (mainCardInicio && (!items || items === cachedTvGuideList)) {
        mainCardInicio.innerHTML = emptyHtml;
      }
      return;
    }

    // Ao vivo no topo; prioridade de clubes e ordem determinística estável para nenhum time ficar pulando
    const sortedItems = [...activeItems].sort((a, b) => {
      const aLive = Boolean(a.isLive || a.status === 'AO VIVO' || a.isIntervalo);
      const bLive = Boolean(b.isLive || b.status === 'AO VIVO' || b.isIntervalo);
      if (aLive && !bLive) return -1;
      if (!aLive && bLive) return 1;

      const aPrio = getClubDisplayPriority(a);
      const bPrio = getClubDisplayPriority(b);
      if (aPrio !== bPrio) return aPrio - bPrio;

      const tDiff = parseMinutes(a) - parseMinutes(b);
      if (tDiff !== 0) return tDiff;

      const hDiff = String(a.homeName || '').localeCompare(String(b.homeName || ''));
      if (hDiff !== 0) return hDiff;

      return String(a.id || '').localeCompare(String(b.id || ''));
    });

    // Deduplicação estrita: "se tiver jogo repetido pode excluir e deixar apenas um"
    const seenMatchKeys = new Set<string>();
    const deduplicatedItems: any[] = [];
    for (const it of sortedItems) {
      if (it.utcTime) {
        try {
          const dt = new Date(it.utcTime);
          if (!isNaN(dt.getTime())) {
            it.time = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(dt);
          }
        } catch {}
      }
      const normTeamKeyStr = (name: string) => normalizeTeamName(String(name || ''))
        .replace(/[’‘`ʼ]/g, "'")
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, '');
      const normH = normTeamKeyStr(it.homeName || '');
      const normA = normTeamKeyStr(it.awayName || '');
      const keyPair = [normH, normA].sort().join('_vs_');
      const rawId = String(it.id || it.rawId || '');

      if (rawId && seenMatchKeys.has(`id_${rawId}`)) continue;
      if (keyPair && seenMatchKeys.has(`teams_${keyPair}`)) continue;

      if (rawId) seenMatchKeys.add(`id_${rawId}`);
      if (keyPair) seenMatchKeys.add(`teams_${keyPair}`);
      deduplicatedItems.push(it);
    }

    const cardsHtmlList = deduplicatedItems.map((item, idx) => {
      const normKeyItem = (name: string) => normalizeTeamName(String(name || ''))
        .replace(/[’‘`ʼ]/g, "'")
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]/g, '');
      const normItemH = normKeyItem(item.homeName || '');
      const normItemA = normKeyItem(item.awayName || '');

      // Busca partida correspondente nos arrays gerais (por ID ou nomes dos times) para sincronizar placar, agregado, pênaltis e detalhes
      const allKnownMatches = [
        placarAndamento,
        placarIntervalo,
        placarEncerrados,
        placarAgendados,
        (window as any).todasAsPartidasParaBusca || []
      ].flat();

      const matchFound = allKnownMatches.find((m: any) => {
        if (!m) return false;
        if (m.id === item.id || m.rawId === item.id || m.id === `fotmob_${item.id}`) return true;
        const comp = m.competitions?.[0];
        const cH = comp?.competitors?.find((c: any) => c.homeAway === 'home');
        const cA = comp?.competitors?.find((c: any) => c.homeAway === 'away');
        if (cH && cA) {
          const nH = normKeyItem(cH.team?.displayName || '');
          const nA = normKeyItem(cA.team?.displayName || '');
          const exactPair = nH === normItemH && nA === normItemA;
          const longMatchPair = Math.min(nH.length, normItemH.length) >= 6 && Math.min(nA.length, normItemA.length) >= 6 &&
            (nH.includes(normItemH) || normItemH.includes(nH)) &&
            (nA.includes(normItemA) || normItemA.includes(nA));
          if (nH && nA && (exactPair || longMatchPair)) return true;
        }
        return false;
      });

      const cacheEntry = window.matchDetailsCache?.[item.id] || window.matchDetailsCache?.[`fotmob_${item.id}`] || (matchFound?.id ? window.matchDetailsCache?.[matchFound.id] : null);
      const rawMatchDets = matchFound?.competitions?.[0]?.details || cacheEntry?.details || item.details || [];
      const normVarH = (item.homeName || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const normVarA = (item.awayName || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      const runtimeVarDets = [
        ...((window as any).varCancelledGoalsByMatch?.[item.id] || []),
        ...((window as any).varCancelledGoalsByMatch?.[`fotmob_${item.id}`] || []),
        ...((window as any).varCancelledGoalsByMatch?.[`${normVarH}_vs_${normVarA}`] || [])
      ];
      const matchDets = [...rawMatchDets, ...runtimeVarDets];

      const rawHomeGoals = matchDets.filter((d: any) => d.isGoal && !d.isAnulado && d.teamSide === 'home');
      const rawAwayGoals = matchDets.filter((d: any) => d.isGoal && !d.isAnulado && d.teamSide === 'away');
      const rawHomeAnulados = matchDets.filter((d: any) => d.isAnulado && d.teamSide === 'home');
      const rawAwayAnulados = matchDets.filter((d: any) => d.isAnulado && d.teamSide === 'away');
      const rawHomeCards = matchDets.filter((d: any) => (d.isYellow || d.isRed) && d.teamSide === 'home');
      const rawAwayCards = matchDets.filter((d: any) => (d.isYellow || d.isRed) && d.teamSide === 'away');

      const homeEvents: any[] = [];
      const awayEvents: any[] = [];

      rawHomeGoals.forEach((g: any) => {
        const isOwn = Boolean(g.isOwnGoal || g.ownGoal || /\((?:og|gc|c|contra|own\s*goal)\)/i.test(String(g.player || '')));
        const pName = formatarNomeJogadorComContra(cleanScorerPlayerNameOnly(g.player), isOwn);
        if (isValidPlayerName(pName)) {
          const rawM = String(g.minute || '').replace(/'/g, '').trim();
          const mText = rawM ? formatarMinutosComPeriodo(rawM) : '';
          const existingGoal = homeEvents.find(ev => ev.isGoal && !ev.isAnulado && ev.playerName.toLowerCase() === pName.toLowerCase());
          if (existingGoal) {
            existingGoal.count = (existingGoal.count || 1) + 1;
            existingGoal.icon = '⚽'.repeat(existingGoal.count);
            if (mText) {
              existingGoal.minute = existingGoal.minute ? `${existingGoal.minute}, ${mText}` : mText;
            }
          } else {
            homeEvents.push({
              playerName: pName,
              minute: mText,
              isGoal: true,
              isOwnGoal: isOwn,
              count: 1,
              icon: '⚽'
            });
          }
        }
      });

      rawHomeAnulados.forEach((v: any) => {
        const pName = formatarNomeJogadorComContra(cleanScorerPlayerNameOnly(v.player || 'Jogador'), false) || 'Jogador';
        const rawM = String(v.minute || '').replace(/'/g, '').trim();
        const fmtMin = rawM ? formatarMinutosComPeriodo(rawM) : '';
        if (!homeEvents.some(ev => ev.isAnulado && ev.playerName.toLowerCase() === pName.toLowerCase() && ev.minute === fmtMin)) {
          homeEvents.push({
            playerName: pName,
            minute: fmtMin,
            isAnulado: true,
            icon: '✖'
          });
        }
      });

      rawHomeCards.forEach((c: any) => {
        const pName = formatarNomeJogadorComContra(cleanScorerPlayerNameOnly(c.player), false);
        if (isValidPlayerName(pName)) {
          const rawM = String(c.minute || '').replace(/'/g, '').trim();
          const mText = rawM ? formatarMinutosComPeriodo(rawM) : '';
          homeEvents.push({
            playerName: pName,
            minute: mText,
            isCard: true,
            isRed: Boolean(c.isRed),
            icon: c.isRed ? '🟥' : '🟨'
          });
        }
      });

      rawAwayGoals.forEach((g: any) => {
        const isOwn = Boolean(g.isOwnGoal || g.ownGoal || /\((?:og|gc|c|contra|own\s*goal)\)/i.test(String(g.player || '')));
        const pName = formatarNomeJogadorComContra(cleanScorerPlayerNameOnly(g.player), isOwn);
        if (isValidPlayerName(pName)) {
          const rawM = String(g.minute || '').replace(/'/g, '').trim();
          const mText = rawM ? formatarMinutosComPeriodo(rawM) : '';
          const existingGoal = awayEvents.find(ev => ev.isGoal && !ev.isAnulado && ev.playerName.toLowerCase() === pName.toLowerCase());
          if (existingGoal) {
            existingGoal.count = (existingGoal.count || 1) + 1;
            existingGoal.icon = '⚽'.repeat(existingGoal.count);
            if (mText) {
              existingGoal.minute = existingGoal.minute ? `${existingGoal.minute}, ${mText}` : mText;
            }
          } else {
            awayEvents.push({
              playerName: pName,
              minute: mText,
              isGoal: true,
              isOwnGoal: isOwn,
              count: 1,
              icon: '⚽'
            });
          }
        }
      });

      rawAwayAnulados.forEach((v: any) => {
        const pName = formatarNomeJogadorComContra(cleanScorerPlayerNameOnly(v.player || 'Jogador'), false) || 'Jogador';
        const rawM = String(v.minute || '').replace(/'/g, '').trim();
        const fmtMin = rawM ? formatarMinutosComPeriodo(rawM) : '';
        if (!awayEvents.some(ev => ev.isAnulado && ev.playerName.toLowerCase() === pName.toLowerCase() && ev.minute === fmtMin)) {
          awayEvents.push({
            playerName: pName,
            minute: fmtMin,
            isAnulado: true,
            icon: '✖'
          });
        }
      });

      rawAwayCards.forEach((c: any) => {
        const pName = formatarNomeJogadorComContra(cleanScorerPlayerNameOnly(c.player), false);
        if (isValidPlayerName(pName)) {
          const rawM = String(c.minute || '').replace(/'/g, '').trim();
          const mText = rawM ? formatarMinutosComPeriodo(rawM) : '';
          awayEvents.push({
            playerName: pName,
            minute: mText,
            isCard: true,
            isRed: Boolean(c.isRed),
            icon: c.isRed ? '🟥' : '🟨'
          });
        }
      });

      const anyCacheEntry = cacheEntry as any;
      const rawClockProbe = String(item.liveClock || matchFound?.status?.displayClock || anyCacheEntry?.liveClock || '').trim().toLowerCase();
      const clockSaysFinished = Boolean(
        rawClockProbe && /(encerrad|fim de jogo|^fim$|^ft$|^aet$|^ap$|finalizad)/i.test(rawClockProbe)
      );
      const isFinished = Boolean(
        item.isFinished ||
        item.status === 'ENCERRADO' ||
        matchFound?.status?.type?.state === 'post' ||
        anyCacheEntry?.isFinished ||
        clockSaysFinished
      );
      const isIntervalo = !isFinished && Boolean(item.isIntervalo || (item.liveClock && item.liveClock.toLowerCase().includes('int')) || matchFound?.status?.type?.detail?.toLowerCase()?.includes('intervalo'));
      const isLive = !isFinished && Boolean(item.isLive || item.status === 'AO VIVO' || matchFound?.status?.type?.state === 'in' || anyCacheEntry?.isLive || item.isPenalties || (matchFound && isShootoutMatch(matchFound)));

      const compH = matchFound?.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'home');
      const compA = matchFound?.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'away');

      const parsedMatchH = compH?.score !== undefined && compH?.score !== null && compH?.score !== '' ? parseInt(String(compH.score), 10) : null;
      const parsedMatchA = compA?.score !== undefined && compA?.score !== null && compA?.score !== '' ? parseInt(String(compA.score), 10) : null;
      const cachedScoreH = anyCacheEntry?.homeScore !== undefined && anyCacheEntry?.homeScore !== null ? parseInt(String(anyCacheEntry.homeScore), 10) : null;
      const cachedScoreA = anyCacheEntry?.awayScore !== undefined && anyCacheEntry?.awayScore !== null ? parseInt(String(anyCacheEntry.awayScore), 10) : null;

      const bestMatchH = parsedMatchH !== null && !isNaN(parsedMatchH) ? parsedMatchH : (cachedScoreH !== null && !isNaN(cachedScoreH) ? cachedScoreH : null);
      const bestMatchA = parsedMatchA !== null && !isNaN(parsedMatchA) ? parsedMatchA : (cachedScoreA !== null && !isNaN(cachedScoreA) ? cachedScoreA : null);

      const hScore = (bestMatchH !== null && (item.homeScore === null || item.homeScore === undefined || (Number(item.homeScore) === 0 && bestMatchH > 0)))
        ? bestMatchH
        : (item.homeScore !== null && item.homeScore !== undefined
          ? item.homeScore
          : (bestMatchH !== null ? bestMatchH : (isLive || isFinished || isIntervalo ? 0 : null)));
      const aScore = (bestMatchA !== null && (item.awayScore === null || item.awayScore === undefined || (Number(item.awayScore) === 0 && bestMatchA > 0)))
        ? bestMatchA
        : (item.awayScore !== null && item.awayScore !== undefined
          ? item.awayScore
          : (bestMatchA !== null ? bestMatchA : (isLive || isFinished || isIntervalo ? 0 : null)));

      const countHomeEventsGoalsNow = homeEvents.reduce((sum, ev) => sum + (ev.isGoal && !ev.isAnulado && !ev.isAnalisando ? (ev.count || 1) : 0), 0);
      const countAwayEventsGoalsNow = awayEvents.reduce((sum, ev) => sum + (ev.isGoal && !ev.isAnulado && !ev.isAnalisando ? (ev.count || 1) : 0), 0);
      const totalGoalsInMatch = (Number(hScore) || 0) + (Number(aScore) || 0);
      const missingScorersInCard = totalGoalsInMatch > (countHomeEventsGoalsNow + countAwayEventsGoalsNow);

      // Prioridade máxima para buscar os nomes dos jogadores quando há gol ou partida ao vivo/encerrada
      if ((isLive || isIntervalo || isFinished || totalGoalsInMatch > 0) && (missingScorersInCard || rawMatchDets.length === 0) && (item.id || matchFound?.rawId)) {
        const rId = item.id || matchFound?.rawId;
        const evId = matchFound?.id || `fotmob_${rId}`;
        fetchFotmobMatchDetails(rId, evId, missingScorersInCard, {
          home: item.homeName || '',
          away: item.awayName || ''
        });
      }

      // Regra do Usuário: "nos placares de jogos da tv nao pedi para por checando em gol que ainda nao saiu apenas quando o time fizer gol e ainda nao tiver o nome do jogador ai sim voce poe checando quando souber o nome do jogador que fez o gol ai voce tira checando e poe o nome dele."
      const countHomeEventsGoals = homeEvents.reduce((sum, ev) => sum + (ev.isGoal && !ev.isAnulado && !ev.isAnalisando ? (ev.count || 1) : 0), 0);
      const countAwayEventsGoals = awayEvents.reduce((sum, ev) => sum + (ev.isGoal && !ev.isAnulado && !ev.isAnalisando ? (ev.count || 1) : 0), 0);
      const numHScore = typeof hScore === 'number' ? hScore : parseInt(String(hScore || 0), 10);
      const numAScore = typeof aScore === 'number' ? aScore : parseInt(String(aScore || 0), 10);

      const hasRecentTvGoalH = Boolean(
        ((window as any).goalTeamTimestamps?.[`${item.id}_home`] && (Date.now() - (window as any).goalTeamTimestamps[`${item.id}_home`] < 35000)) ||
        ((window as any).goalTeamTimestamps?.[`fotmob_${item.id}_home`] && (Date.now() - (window as any).goalTeamTimestamps[`fotmob_${item.id}_home`] < 35000))
      );
      const hasRecentTvGoalA = Boolean(
        ((window as any).goalTeamTimestamps?.[`${item.id}_away`] && (Date.now() - (window as any).goalTeamTimestamps[`${item.id}_away`] < 35000)) ||
        ((window as any).goalTeamTimestamps?.[`fotmob_${item.id}_away`] && (Date.now() - (window as any).goalTeamTimestamps[`fotmob_${item.id}_away`] < 35000))
      );

      // Apenas exibe 'Checando' durante a checagem imediata de um gol recém-marcado ao vivo
      if (isLive && hasRecentTvGoalH && !isNaN(numHScore) && numHScore > countHomeEventsGoals) {
        for (let i = 0; i < (numHScore - countHomeEventsGoals); i++) {
          homeEvents.push({
            playerName: 'Checando',
            minute: '',
            isGoal: true,
            isAnalisando: true,
            count: 1,
            icon: '⚽'
          });
        }
      }

      if (isLive && hasRecentTvGoalA && !isNaN(numAScore) && numAScore > countAwayEventsGoals) {
        for (let i = 0; i < (numAScore - countAwayEventsGoals); i++) {
          awayEvents.push({
            playerName: 'Checando',
            minute: '',
            isGoal: true,
            isAnalisando: true,
            count: 1,
            icon: '⚽'
          });
        }
      }

      // Resultado Agregado (em pequeno)
      const aggregatedStr = item.aggregatedStr || matchFound?.aggregatedStr || anyCacheEntry?.aggregatedStr || '';

      // Disputa de Pênaltis (vai acrescentando sem notificar no Placar da TV)
      const isPenalties = Boolean(
        item.isPenalties ||
        (matchFound && isShootoutMatch(matchFound)) ||
        anyCacheEntry?.isPenalties ||
        (item.penHomeScore !== null && item.penHomeScore !== undefined) ||
        (anyCacheEntry?.penHomeScore !== null && anyCacheEntry?.penHomeScore !== undefined)
      );
      const penH = anyCacheEntry?.penHomeScore ?? item.penHomeScore ?? compH?.shootoutScore ?? matchFound?.competitions?.[0]?.shootoutScore?.home ?? null;
      const penA = anyCacheEntry?.penAwayScore ?? item.penAwayScore ?? compA?.shootoutScore ?? matchFound?.competitions?.[0]?.shootoutScore?.away ?? null;

      // Regra: Hora faltando 15 minutos e faltando 5 minutos
      let tempoRestanteTexto = '';
      let isFaltando5 = false;
      let isFaltando15 = false;

      if (!isLive && !isFinished && !isIntervalo && item.time) {
        const cleanT = item.time.replace(/[^0-9:]/g, '');
        const p = cleanT.split(':');
        if (p.length === 2) {
          const matchMins = parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
          const nowMins = getSaoPauloNowMinutes();
          let diff = matchMins - nowMins;
          if (diff < -720) diff += 1440;

          if (diff > 0 && diff <= 15) {
            if (diff === 1) {
              isFaltando5 = true;
              tempoRestanteTexto = 'Faltando 1 minuto';
            } else if (diff <= 5) {
              isFaltando5 = true;
              tempoRestanteTexto = `Faltando ${diff} minutos`;
            } else {
              isFaltando15 = true;
              tempoRestanteTexto = `Faltando ${diff} minutos`;
            }
          } else if (diff === 0) {
            isFaltando5 = true;
            tempoRestanteTexto = 'Começa agora!';
          }
        }
      }

      // Sempre exibe o placar numérico quando disponível ou em andamento (nunca esconde placar de time!)
      const hasNumericScore = hScore !== null && aScore !== null && !isNaN(Number(hScore)) && !isNaN(Number(aScore));

      const isHomeGoalRecent = Boolean(
        ((window as any).activeGoalTeamMatches?.[item.id + '_home'] && (Date.now() - (window as any).activeGoalTeamMatches[item.id + '_home'] < 10000)) ||
        ((window as any).activeGoalTeamMatches?.['fotmob_' + item.id + '_home'] && (Date.now() - (window as any).activeGoalTeamMatches['fotmob_' + item.id + '_home'] < 10000)) ||
        ((window as any).goalTeamTimestamps?.[item.id + '_home'] && (Date.now() - (window as any).goalTeamTimestamps[item.id + '_home'] < 10000))
      );
      const isAwayGoalRecent = Boolean(
        ((window as any).activeGoalTeamMatches?.[item.id + '_away'] && (Date.now() - (window as any).activeGoalTeamMatches[item.id + '_away'] < 10000)) ||
        ((window as any).activeGoalTeamMatches?.['fotmob_' + item.id + '_away'] && (Date.now() - (window as any).activeGoalTeamMatches['fotmob_' + item.id + '_away'] < 10000)) ||
        ((window as any).goalTeamTimestamps?.[item.id + '_away'] && (Date.now() - (window as any).goalTeamTimestamps[item.id + '_away'] < 10000))
      );
      const isHomeScoreFlashing = Boolean(
        ((window as any).goalScoreFlashingTimestamps?.[item.id + '_home'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[item.id + '_home'] < 5000)) ||
        ((window as any).goalScoreFlashingTimestamps?.['fotmob_' + item.id + '_home'] && (Date.now() - (window as any).goalScoreFlashingTimestamps['fotmob_' + item.id + '_home'] < 5000)) ||
        ((window as any).goalScoreFlashingTimestamps?.[item.rawId + '_home'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[item.rawId + '_home'] < 5000))
      );
      const isAwayScoreFlashing = Boolean(
        ((window as any).goalScoreFlashingTimestamps?.[item.id + '_away'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[item.id + '_away'] < 5000)) ||
        ((window as any).goalScoreFlashingTimestamps?.['fotmob_' + item.id + '_away'] && (Date.now() - (window as any).goalScoreFlashingTimestamps['fotmob_' + item.id + '_away'] < 5000)) ||
        ((window as any).goalScoreFlashingTimestamps?.[item.rawId + '_away'] && (Date.now() - (window as any).goalScoreFlashingTimestamps[item.rawId + '_away'] < 5000))
      );
      const isSpinningBall = Boolean(isHomeGoalRecent || isAwayGoalRecent || item.isSpinningBall || (isLive && ((hScore || 0) > 0 || (aScore || 0) > 0) && item.lastGoalTimestamp && (Date.now() - item.lastGoalTimestamp < 45000)) || window.goalTimeout);

      const hLogoCard = resolveTeamLogo(item.homeName, item.homeLogo) || getFallbackShieldSvg(item.homeName);
      const aLogoCard = resolveTeamLogo(item.awayName, item.awayLogo) || getFallbackShieldSvg(item.awayName);
      const hNameEsc = escapeDailyHtml(item.homeName || '');
      const aNameEsc = escapeDailyHtml(item.awayName || '');

      return `
        <div class="tv-guide-card" data-match-id="${item.id}" style="background:#ffffff; border:1.5px solid rgba(0,39,118,0.1); border-radius:20px; padding:22px 18px; box-shadow:0 6px 22px rgba(0,0,0,0.06); display:flex; flex-direction:column; gap:16px; position:relative; overflow:hidden; min-height:260px; width:100%; transition:transform 0.2s, box-shadow 0.2s;">
          
          <!-- TOPO CENTRALIZADO: apenas hora que vai começar e campeonato acima dos escudos -->
          <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; border-bottom:1px solid rgba(0,39,118,0.08); padding-bottom:10px; gap:4px; width:100%;">
            <span style="font-size:12px; font-weight:900; background:${isFaltando5 ? 'rgba(239,68,68,0.15)' : (isFaltando15 ? 'rgba(245,158,11,0.15)' : 'rgba(0,156,59,0.1)')}; color:${isFaltando5 ? '#dc2626' : (isFaltando15 ? '#b45309' : 'var(--green)')}; padding:3px 14px; border-radius:99px; letter-spacing:0.5px; display:inline-block;">
              ÀS ${item.time}${tempoRestanteTexto ? ` • ${tempoRestanteTexto}` : ''}
            </span>
            <span class="league-title-highlight" style="margin-top:2px;">
              ${item.league}
            </span>
          </div>

          <!-- CENTRO: Escudos e nomes adaptados responsivamente, placar no centro -->
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:10px; width:100%;">
            
            <!-- TIME MANDANTE (Escudo com nome centralizado embaixo, adaptado para caber nomes longos sem cortar) -->
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:flex-start; text-align:center; flex:1 1 0; min-width:80px;">
              <div style="width:52px; height:52px; display:flex; align-items:center; justify-content:center; margin-bottom:8px; border-radius:12px; background:rgba(0,0,0,0.02); padding:4px;">
                ${isHomeGoalRecent ? `
                  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png" alt="Gol!" class="spinning-3d-ball" style="width:44px; height:44px; object-fit:contain; filter:drop-shadow(0 0 10px #ffd700) drop-shadow(0 4px 10px rgba(0,0,0,0.5));" />
                ` : `
                  <img src="${hLogoCard}" alt="${hNameEsc}" data-team="${hNameEsc}" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')" style="max-width:46px; max-height:46px; object-fit:contain;" />
                `}
              </div>
              <span style="font-size:clamp(12px, 3.4vw, 14px); font-weight:800; color:var(--blue-deep); line-height:1.25; white-space:normal; overflow-wrap:normal; word-break:normal; hyphens:none; width:100%; display:block; text-align:center;">
                ${item.homeName}
              </span>
            </div>

            <!-- NO CENTRO O PLACAR (com a bolinha 3D no meio onde fica o - do placar, girando quando for sair gol) -->
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; flex:1; padding-top:6px;">
              <div style="display:flex; align-items:center; justify-content:center; gap:8px;">
                <span class="${isHomeScoreFlashing ? 'score-goal-flashing' : ''}" style="font-size:27px; font-weight:900; color:${isHomeScoreFlashing ? '#ff1744' : 'var(--blue-deep)'}; min-width:24px; text-align:center; font-family:'Sora',sans-serif;">
                  ${hasNumericScore ? hScore : (isLive || isIntervalo || isFinished ? '0' : '0')}
                </span>
                <span class="placar-ball ${isSpinningBall ? 'spinning-ball' : ''}" style="width:24px; height:24px; display:inline-flex; align-items:center; justify-content:center; user-select:none;">
                  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png" alt="⚽" style="width:22px; height:22px; object-fit:contain; filter:drop-shadow(0 2px 5px rgba(0,0,0,0.28));" />
                </span>
                <span class="${isAwayScoreFlashing ? 'score-goal-flashing' : ''}" style="font-size:27px; font-weight:900; color:${isAwayScoreFlashing ? '#ff1744' : 'var(--blue-deep)'}; min-width:24px; text-align:center; font-family:'Sora',sans-serif;">
                  ${hasNumericScore ? aScore : (isLive || isIntervalo || isFinished ? '0' : '0')}
                </span>
              </div>

              ${aggregatedStr ? `
                <div style="font-size:10px; font-weight:800; color:var(--text-3); margin-top:2px; letter-spacing:0.3px; background:rgba(0,39,118,0.05); padding:1px 8px; border-radius:6px;">
                  Agr: ${aggregatedStr}
                </div>
              ` : ''}

              ${isPenalties ? `
                <div style="font-size:11px; font-weight:900; color:#7c3aed; margin-top:3px; letter-spacing:0.4px; background:rgba(124,58,237,0.1); padding:2px 9px; border-radius:6px;">
                  Pên: ${penH ?? 0} - ${penA ?? 0}
                </div>
              ` : ''}

              <!-- STATUS -->
              <div style="margin-top:6px;">
                ${isPenalties ? `
                  <span style="background:#7c3aed; color:#ffffff; font-size:10.5px; font-weight:900; padding:3px 12px; border-radius:99px; text-transform:uppercase; letter-spacing:0.6px; display:inline-block;">
                    PÊNALTIS
                  </span>
                ` : isIntervalo ? `
                  <span style="background:#ff8f00; color:#ffffff; font-size:11px; font-weight:900; padding:3px 14px; border-radius:99px; text-transform:uppercase; letter-spacing:0.8px; display:inline-block; box-shadow:0 2px 6px rgba(255,143,0,0.3);">
                    INTERVALO
                  </span>
                ` : isFinished ? `
                  <span style="background:#dc2626; color:#ffffff; font-size:10.5px; font-weight:900; padding:3px 12px; border-radius:99px; text-transform:uppercase; letter-spacing:0.6px; display:inline-block;">
                    ENCERRADO
                  </span>
                ` : (isLive ? (() => {
                  const rawClock = String(item.liveClock || matchFound?.status?.displayClock || anyCacheEntry?.liveClock || '').trim();
                  let displayPeriodClock = '1°T • Ao Vivo';
                  if (rawClock) {
                    const cleanClock = rawClock.replace(/[()]/g, '').trim();
                    const lcClock = cleanClock.toLowerCase();
                    if (lcClock.includes('intervalo') || lcClock === 'int' || lcClock === 'ht') {
                      displayPeriodClock = 'INTERVALO';
                    } else if (lcClock.includes('pênalt') || lcClock.includes('penalt')) {
                      displayPeriodClock = 'PÊNALTIS';
                    } else if (lcClock.includes('encerrad') || lcClock === 'fim' || lcClock === 'ft') {
                      displayPeriodClock = 'ENCERRADO';
                    } else if (lcClock.includes('1°t') || lcClock.includes('2°t') || lcClock.includes('prorr')) {
                      displayPeriodClock = cleanClock;
                    } else {
                      const numMatch = cleanClock.match(/(\d+)['\s]?/);
                      if (numMatch) {
                        const minVal = parseInt(numMatch[1], 10);
                        if (minVal <= 45) {
                          displayPeriodClock = `1°T • ${minVal}'`;
                        } else {
                          displayPeriodClock = `2°T • ${minVal}'`;
                        }
                      } else {
                        displayPeriodClock = cleanClock;
                      }
                    }
                  }
                  return `
                    <span style="background:rgba(0,156,59,0.12); color:var(--green); font-size:10px; font-weight:900; padding:2px 10px; border-radius:99px; text-transform:uppercase; letter-spacing:0.5px; display:inline-flex; align-items:center; gap:4px;">
                      <span style="width:6px; height:6px; border-radius:50%; background:var(--green); display:inline-block;"></span> ${displayPeriodClock}
                    </span>
                  `;
                })() : (tempoRestanteTexto ? `
                  <span style="background:${isFaltando5 ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)'}; color:${isFaltando5 ? '#dc2626' : '#b45309'}; font-size:10.5px; font-weight:900; padding:2px 10px; border-radius:99px; text-transform:uppercase; letter-spacing:0.5px; display:inline-flex; align-items:center; gap:4px;">
                    <span style="width:6px; height:6px; border-radius:50%; background:${isFaltando5 ? '#dc2626' : '#b45309'}; display:inline-block;"></span> ${tempoRestanteTexto}
                  </span>
                ` : `
                  <span style="background:rgba(0,39,118,0.06); color:var(--blue-deep); font-size:10.5px; font-weight:800; padding:2px 10px; border-radius:99px;">
                    A Começar
                  </span>
                `))}
              </div>
            </div>

            <!-- TIME VISITANTE (Escudo com nome centralizado embaixo, adaptado para caber nomes longos) -->
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:flex-start; text-align:center; flex:1 1 0; min-width:80px;">
              <div style="width:52px; height:52px; display:flex; align-items:center; justify-content:center; margin-bottom:8px; border-radius:12px; background:rgba(0,0,0,0.02); padding:4px;">
                ${isAwayGoalRecent ? `
                  <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png" alt="Gol!" class="spinning-3d-ball" style="width:44px; height:44px; object-fit:contain; filter:drop-shadow(0 0 10px #ffd700) drop-shadow(0 4px 10px rgba(0,0,0,0.5));" />
                ` : `
                  <img src="${aLogoCard}" alt="${aNameEsc}" data-team="${aNameEsc}" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')" style="max-width:46px; max-height:46px; object-fit:contain;" />
                `}
              </div>
              <span style="font-size:clamp(12px, 3.4vw, 14px); font-weight:800; color:var(--blue-deep); line-height:1.25; white-space:normal; overflow-wrap:normal; word-break:normal; hyphens:none; width:100%; display:block; text-align:center;">
                ${item.awayName}
              </span>
            </div>

          </div>

          <!-- EMBAIXO: Gols (⚽), Cartões (🟨/🟥) e Gol Anulado pelo VAR (✖ VAR anulou) com nomes reduzidos e compactos -->
          ${(homeEvents.length > 0 || awayEvents.length > 0) ? `
            <div style="display:flex; justify-content:space-between; gap:12px; border-top:1px solid rgba(0,39,118,0.06); padding-top:10px; font-size:9.5px; line-height:1.25;">
              <!-- Mandante -->
              <div style="display:flex; flex-direction:column; gap:3px; flex:1; align-items:flex-start; min-width:0;">
                ${homeEvents.map(ev => ev.isAnulado ? `
                  <div style="display:inline-flex; align-items:center; gap:3px; font-weight:800; color:#dc2626; background:rgba(220,38,38,0.08); padding:1.5px 6px; border-radius:5px; border:1px solid rgba(220,38,38,0.25); font-size:9px; max-width:100%;">
                    <span style="color:#ff1744; font-weight:900; font-size:10px; flex-shrink:0;">✖</span>
                    <span style="color:#ff1744; font-weight:900;">VAR anulou</span>${ev.minute ? ` <strong style="color:#dc2626; font-weight:900; margin-left:2px;">${ev.minute}</strong>` : ''}
                  </div>
                ` : (ev.isAnalisando || ev.playerName.toLowerCase().includes('analisando') || ev.playerName.toLowerCase().includes('checando') ? `
                  <div style="display:inline-flex; align-items:center; gap:3px; font-weight:900; color:#b45309; background:rgba(245,158,11,0.12); padding:1.5px 6px; border-radius:5px; border:1px solid rgba(245,158,11,0.35); text-transform:uppercase; font-size:9px;">
                    <span style="font-size:10px; flex-shrink:0;">⚽</span>
                    <span>Checando</span>
                  </div>
                ` : `
                  <div style="display:inline-flex; align-items:center; gap:3px; font-weight:700; color:${ev.isCard ? (ev.isRed ? '#dc2626' : '#d97706') : (ev.isOwnGoal ? '#dc2626' : 'var(--green)')}; font-size:9.5px; max-width:100%; text-align:left;">
                    <span style="font-size:10px; flex-shrink:0;">${ev.icon}</span>
                    <span style="font-size:9.5px;">${formatarNomeJogadorComContra(ev.playerName, ev.isOwnGoal).replace(/(\(contra\))/gi, '<span class="own-goal-red">$1</span>')}${ev.minute ? ` <strong style="font-size:9px; font-weight:900; color:var(--blue-deep); margin-left:2.5px;">${formatarMinutosComPeriodo(ev.minute)}</strong>` : ''}</span>
                  </div>
                `)).join('')}
              </div>

              <!-- Visitante -->
              <div style="display:flex; flex-direction:column; gap:3px; flex:1; align-items:flex-end; text-align:right; min-width:0;">
                ${awayEvents.map(ev => ev.isAnulado ? `
                  <div style="display:inline-flex; align-items:center; justify-content:flex-end; gap:3px; font-weight:800; color:#dc2626; background:rgba(220,38,38,0.08); padding:1.5px 6px; border-radius:5px; border:1px solid rgba(220,38,38,0.25); font-size:9px; max-width:100%;">
                    <span style="color:#ff1744; font-weight:900; font-size:10px; flex-shrink:0;">✖</span>
                    <span style="color:#ff1744; font-weight:900;">VAR anulou</span>${ev.minute ? ` <strong style="color:#dc2626; font-weight:900; margin-left:2px;">${formatarMinutosComPeriodo(ev.minute)}</strong>` : ''}
                  </div>
                ` : (ev.isAnalisando || ev.playerName.toLowerCase().includes('analisando') || ev.playerName.toLowerCase().includes('checando') ? `
                  <div style="display:inline-flex; align-items:center; justify-content:flex-end; gap:3px; font-weight:900; color:#b45309; background:rgba(245,158,11,0.12); padding:1.5px 6px; border-radius:5px; border:1px solid rgba(245,158,11,0.35); text-transform:uppercase; font-size:9px;">
                    <span>Checando</span>
                    <span style="font-size:10px; flex-shrink:0;">⚽</span>
                  </div>
                ` : `
                  <div style="display:inline-flex; align-items:center; justify-content:flex-end; gap:3px; font-weight:700; color:${ev.isCard ? (ev.isRed ? '#dc2626' : '#d97706') : (ev.isOwnGoal ? '#dc2626' : 'var(--green)')}; font-size:9.5px; max-width:100%; text-align:right;">
                    <span style="font-size:10px; flex-shrink:0;">${ev.icon}</span>
                    <span style="font-size:9.5px;">${formatarNomeJogadorComContra(ev.playerName, ev.isOwnGoal).replace(/(\(contra\))/gi, '<span class="own-goal-red">$1</span>')}${ev.minute ? ` <strong style="font-size:9px; font-weight:900; color:var(--blue-deep); margin-left:2.5px;">${formatarMinutosComPeriodo(ev.minute)}</strong>` : ''}</span>
                  </div>
                `)).join('')}
              </div>
            </div>
          ` : ''}

        </div>
      `;
    });

    if (container) {
      const nextGridHtml = cardsHtmlList.join('');
      const gridSig = deduplicatedItems.map((it) => `${it.id}:${it.homeScore ?? ''}:${it.awayScore ?? ''}:${it.liveClock || ''}:${it.status || ''}:${(window.matchDetailsCache?.[it.id]?.details?.length || 0)}`).join('|');
      if (container.getAttribute('data-tv-sig') !== gridSig) {
        container.setAttribute('data-tv-sig', gridSig);
        container.innerHTML = nextGridHtml;
      }
    }

    // Regra do Usuário: trava o jogo principal (#mainMatchCard) no ID atual até encerrar ou passar de 92', sem pular de um time para outro
    if (cardsHtmlList.length > 0 && (!items || items === cachedTvGuideList)) {
      let chosenCardIdx = -1;
      const fixedIdRaw = window.fixedMainMatchId ? String(window.fixedMainMatchId).replace(/^fotmob_/, '') : '';

      const firstEligibleIdx = deduplicatedItems.findIndex((it) => !isMatchPassadoDe92Minutos(it) && !it.isFinished && it.status !== 'ENCERRADO');

      if (fixedIdRaw) {
        const lockedIdx = deduplicatedItems.findIndex((it) => String(it.id || '').replace(/^fotmob_/, '') === fixedIdRaw);
        if (lockedIdx >= 0 && !isMatchPassadoDe92Minutos(deduplicatedItems[lockedIdx]) && !deduplicatedItems[lockedIdx].isFinished && deduplicatedItems[lockedIdx].status !== 'ENCERRADO') {
          chosenCardIdx = lockedIdx;
          if (firstEligibleIdx >= 0 && firstEligibleIdx !== lockedIdx) {
            const curPrio = getClubDisplayPriority(deduplicatedItems[lockedIdx]);
            const bestPrio = getClubDisplayPriority(deduplicatedItems[firstEligibleIdx]);
            if (bestPrio < curPrio && bestPrio < 4) {
              chosenCardIdx = firstEligibleIdx;
            }
          }
        }
      }

      if (chosenCardIdx < 0) {
        chosenCardIdx = firstEligibleIdx >= 0 ? firstEligibleIdx : 0;
      }

      const activeMatchItem = deduplicatedItems[chosenCardIdx] || deduplicatedItems[0];
      const activeCardHtml = cardsHtmlList[chosenCardIdx] || cardsHtmlList[0];

      if (activeMatchItem) {
        window.fixedMainMatchId = `fotmob_${String(activeMatchItem.id || '').replace(/^fotmob_/, '')}`;
        const rawGid = String(activeMatchItem.rawId || activeMatchItem.id || '').replace('fotmob_', '').replace('365_', '');
        const evId = `fotmob_${rawGid}`;
        const cachedEntry = window.matchDetailsCache?.[evId] || window.matchDetailsCache?.[rawGid];
        const hasZeroDetails = !cachedEntry?.details || cachedEntry.details.length === 0;
        const ttlWindow = hasZeroDetails ? 7000 : 22000;
        const recentlyChecked = cachedEntry?.timestamp && (Date.now() - cachedEntry.timestamp < ttlWindow);
        if ((activeMatchItem.isLive || activeMatchItem.status === 'AO VIVO' || (activeMatchItem.homeScore || 0) > 0 || (activeMatchItem.awayScore || 0) > 0) && !recentlyChecked && rawGid && /^\d+$/.test(rawGid)) {
          fetchFotmobMatchDetails(rawGid, evId, hasZeroDetails, {
            home: activeMatchItem.homeName || '',
            away: activeMatchItem.awayName || ''
          });
        }
      }
      if (mainCardInicio && activeMatchItem) {
        const mainSig = `${activeMatchItem.id}:${activeMatchItem.homeScore ?? ''}:${activeMatchItem.awayScore ?? ''}:${activeMatchItem.liveClock || ''}:${activeMatchItem.status || ''}:${(window.matchDetailsCache?.[activeMatchItem.id]?.details?.length || 0)}`;
        if (mainCardInicio.getAttribute('data-main-tv-sig') !== mainSig) {
          mainCardInicio.setAttribute('data-main-tv-sig', mainSig);
          mainCardInicio.innerHTML = activeCardHtml;
        }
      }
      try {
        localStorage.setItem('last_known_tv_main_card_html', activeCardHtml);
      } catch {}
    }
  }

  const inFlightMatchDetails = new Set<string>();
  let renderPlacaresDebounceTimer: any = null;

  function scheduleRenderPlacares() {
    if (renderPlacaresDebounceTimer) return;
    renderPlacaresDebounceTimer = setTimeout(() => {
      renderPlacaresDebounceTimer = null;
      renderPlacares();
    }, 180);
  }

  async function fetchFotmobMatchDetails(
    rawId: any,
    eventId: string,
    forceRefresh: boolean = false,
    teamHint?: { home?: string; away?: string }
  ) {
    if (!rawId || !eventId) return;
    if (!forceRefresh && inFlightMatchDetails.has(eventId)) return;

    if (!window.matchDetailsCache) window.matchDetailsCache = {};
    const existingCache = window.matchDetailsCache[eventId];
    const existingEmpty = !existingCache?.details || existingCache.details.length === 0;
    const minCooldown = existingEmpty ? 8000 : 15000;
    if (existingCache?.timestamp && Date.now() - existingCache.timestamp < minCooldown && !forceRefresh) {
      return;
    }
    if (forceRefresh && existingCache?.timestamp && Date.now() - existingCache.timestamp < 5000) {
      return;
    }

    inFlightMatchDetails.add(eventId);
    window.matchDetailsCache[eventId] = {
      ...(existingCache || {}),
      details: existingCache?.details || [],
      timestamp: Date.now()
    };

    try {
      const hintQuery = (teamHint?.home && teamHint?.away)
        ? `&home=${encodeURIComponent(teamHint.home)}&away=${encodeURIComponent(teamHint.away)}`
        : '';
      let data: any = null;
      try {
        const res = await fetch(`/api/fotmob/matchDetails?matchId=${rawId}${forceRefresh ? '&force=1' : ''}${hintQuery}`);
        if (res.ok && (res.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
          data = await res.json();
        }
      } catch {}

      if (!data && /^\d+$/.test(String(rawId))) {
        try {
          const r365 = await fetch(`https://webws.365scores.com/web/game/?appTypeId=5&langId=31&gameId=${encodeURIComponent(String(rawId))}`);
          if (r365.ok) {
            const gJson: any = await r365.json();
            const g = gJson?.game || gJson;
            if (g && Array.isArray(g.events)) {
              const mappedEvents = g.events.map((ev: any) => {
                const isHome = Number(ev.competitorId) === Number(g.homeCompetitor?.id);
                const tId = Number(ev.eventType?.id || 0);
                const tName = String(ev.eventType?.name || '').toLowerCase();
                const isGoal = tId === 1 || tName.includes('gol') || tName.includes('goal');
                const isYellow = tId === 2 || tName.includes('amarelo') || tName.includes('yellow');
                const isRed = tId === 3 || tName.includes('vermelho') || tName.includes('red');
                const isOwn = tName.includes('contra') || tName.includes('own');
                if (!isGoal && !isYellow && !isRed) return null;
                return {
                  type: isGoal ? (isOwn ? 'OwnGoal' : 'Goal') : 'Card',
                  cardType: isRed ? 'red' : 'yellow',
                  timeStr: String(ev.gameTimeDisplay || ev.gameTime || 1),
                  nameStr: String(ev.playerName || 'Jogador'),
                  isHome,
                  ownGoal: isOwn
                };
              }).filter(Boolean);
              data = {
                header: {
                  teams: [
                    { score: g.homeCompetitor?.score, penScore: g.homeCompetitor?.penaltyScore },
                    { score: g.awayCompetitor?.score, penScore: g.awayCompetitor?.penaltyScore }
                  ],
                  status: {
                    finished: g.statusGroup === 4,
                    ongoing: g.statusGroup === 3,
                    liveTime: { short: g.gameTimeDisplay ? `${g.gameTimeDisplay}'` : '' }
                  }
                },
                content: { matchFacts: { events: { events: mappedEvents } } }
              };
            }
          }
        } catch {}
      }

      if (!data) return;
      const details: any[] = [];
      const timelineEvents: any[] = [];

      const rawEvents = data.content?.matchFacts?.events?.events;
      const hasTimelineEvents = Array.isArray(rawEvents) && rawEvents.length > 0;

      if (hasTimelineEvents) {
        rawEvents.forEach((ev: any) => {
          const timeStr = String(ev.timeStr || ev.time || 1);
          const minNum = parseMinuteNumber(timeStr);
          const evTypeLower = String(ev.type || '').toLowerCase();
          const varTextLower = String(ev.varDecision || ev.text || ev.type || '').toLowerCase();
          const isDisallowedVar = Boolean(
            ev.isDisallowed ||
            ev.disallowed ||
            evTypeLower === 'var' ||
            evTypeLower.includes('disallow') ||
            varTextLower.includes('disallow') ||
            varTextLower.includes('anulado') ||
            varTextLower.includes('no goal') ||
            varTextLower.includes('cancelled')
          );

          if (isDisallowedVar) {
            const rawPlayerName = ev.nameStr || ev.player?.name || 'Jogador';
            const basePlayerName = String(rawPlayerName).replace(/\s*\((?:og|gc|c|contra|own\s*goal)\)/gi, '').trim();
            timelineEvents.push({
              type: 'Var',
              timeStr,
              minNum,
              playerName: basePlayerName,
              isAnulado: true,
              isHome: Boolean(ev.isHome),
              teamSide: ev.isHome ? 'home' : 'away',
              text: `✖ VAR anulou: ${basePlayerName} (${timeStr}')`
            });
            details.push({
              teamSide: ev.isHome ? 'home' : 'away',
              isAnulado: true,
              player: basePlayerName,
              minute: `${timeStr}'`,
              minNum
            });
          } else if (ev.type === 'Goal' || ev.type === 'OwnGoal' || ev.ownGoal) {
            const rawPlayerName = ev.nameStr || ev.player?.name || 'Jogador';
            const isOwnGoal = Boolean(
              ev.ownGoal ||
              ev.isOwnGoal ||
              ev.type === 'OwnGoal' ||
              /\((?:og|gc|c|contra|own\s*goal)\)/i.test(String(rawPlayerName)) ||
              /\((?:og|gc|c|contra|own\s*goal)\)/i.test(String(ev.overloadTimeStr || ''))
            );
            const basePlayerName = String(rawPlayerName).replace(/\s*\((?:og|gc|c|contra|own\s*goal)\)/gi, '').trim();
            const playerName = isOwnGoal ? `${basePlayerName} (contra)` : basePlayerName;
            const scoreStr = Array.isArray(ev.newScore) ? `(${ev.newScore[0]} - ${ev.newScore[1]})` : '';
            timelineEvents.push({
              type: 'Goal',
              timeStr,
              minNum,
              playerName,
              isOwnGoal,
              scoreStr,
              isHome: Boolean(ev.isHome),
              teamSide: ev.isHome ? 'home' : 'away',
              text: `Gol. ${playerName} ${scoreStr}`
            });
            details.push({
              teamSide: ev.isHome ? 'home' : 'away',
              isGoal: true,
              isOwnGoal,
              ownGoal: isOwnGoal,
              player: playerName,
              minute: `${timeStr}'`,
              minNum
            });
          } else if (ev.type === 'Substitution') {
            const playerIn = ev.swap?.[0]?.name || ev.newPlayer || 'Jogador';
            const playerOut = ev.swap?.[1]?.name || ev.oldPlayer || 'Jogador';
            timelineEvents.push({
              type: 'Substitution',
              timeStr,
              minNum,
              playerIn,
              playerOut,
              isHome: Boolean(ev.isHome),
              teamSide: ev.isHome ? 'home' : 'away',
              text: `Substituição: ${playerIn} Ativado. / ${playerOut} Desativado.`
            });
          } else if (ev.type === 'Card') {
            const isRed = ev.card === 'Red' || ev.cardType === 'red';
            const playerName = ev.nameStr || ev.player?.name || 'Jogador';
            timelineEvents.push({
              type: 'Card',
              cardType: isRed ? 'red' : 'yellow',
              timeStr,
              minNum,
              playerName,
              isHome: Boolean(ev.isHome),
              teamSide: ev.isHome ? 'home' : 'away',
              text: `${isRed ? 'Cartão Vermelho' : 'Cartão Amarelo'}: ${playerName}`
            });
            details.push({
              teamSide: ev.isHome ? 'home' : 'away',
              [isRed ? 'isRed' : 'isYellow']: true,
              player: playerName,
              minute: `${timeStr}'`,
              minNum
            });
          } else if (ev.type === 'Half') {
            const hScore = ev.homeScore ?? 0;
            const aScore = ev.awayScore ?? 0;
            timelineEvents.push({
              type: 'Half',
              timeStr,
              minNum,
              score: `INT ${hScore} - ${aScore}`,
              text: `INT ${hScore} - ${aScore}`
            });
          }
        });
      } else {
        // Fallback apenas se não houver matchFacts.events
        const homeGoals = data.header?.events?.homeTeamGoals || {};
        const awayGoals = data.header?.events?.awayTeamGoals || {};
        Object.values(homeGoals).forEach((arr: any) => {
          if (Array.isArray(arr)) {
            arr.forEach(g => {
              const minStr = `${g.timeStr || g.time || 1}'`;
              const rawName = g.nameStr || g.player?.name || 'Gol';
              const isOwnGoal = Boolean(
                g.ownGoal ||
                g.isOwnGoal ||
                /\((?:og|gc|c|contra|own\s*goal)\)/i.test(String(rawName))
              );
              const baseName = String(rawName).replace(/\s*\((?:og|gc|c|contra|own\s*goal)\)/gi, '').trim();
              details.push({
                teamSide: 'home',
                isGoal: true,
                isOwnGoal,
                ownGoal: isOwnGoal,
                player: isOwnGoal ? `${baseName} (contra)` : baseName,
                minute: minStr,
                minNum: parseMinuteNumber(minStr)
              });
            });
          }
        });
        Object.values(awayGoals).forEach((arr: any) => {
          if (Array.isArray(arr)) {
            arr.forEach(g => {
              const minStr = `${g.timeStr || g.time || 1}'`;
              const rawName = g.nameStr || g.player?.name || 'Gol';
              const isOwnGoal = Boolean(
                g.ownGoal ||
                g.isOwnGoal ||
                /\((?:og|gc|c|contra|own\s*goal)\)/i.test(String(rawName))
              );
              const baseName = String(rawName).replace(/\s*\((?:og|gc|c|contra|own\s*goal)\)/gi, '').trim();
              details.push({
                teamSide: 'away',
                isGoal: true,
                isOwnGoal,
                ownGoal: isOwnGoal,
                player: isOwnGoal ? `${baseName} (contra)` : baseName,
                minute: minStr,
                minNum: parseMinuteNumber(minStr)
              });
            });
          }
        });
      }

      // Deduplicação estrita para garantir 0 gols ou eventos duplicados
      const seenDetails = new Set<string>();
      const uniqueDetails: any[] = [];
      for (const d of details) {
        const key = `${d.teamSide}_${(d.player || '').trim().toLowerCase()}_${d.minNum || 0}_${d.isGoal ? 'G' : (d.isRed ? 'R' : 'Y')}`;
        if (!seenDetails.has(key)) {
          seenDetails.add(key);
          uniqueDetails.push(d);
        }
      }

      const seenTimeline = new Set<string>();
      const uniqueTimeline: any[] = [];
      for (const te of timelineEvents) {
        const key = `${te.type}_${te.teamSide}_${(te.playerName || te.text || '').trim().toLowerCase()}_${te.minNum || te.timeStr}`;
        if (!seenTimeline.has(key)) {
          seenTimeline.add(key);
          uniqueTimeline.push(te);
        }
      }

      // Ordem cronológica decrescente dos eventos
      uniqueTimeline.sort((a, b) => (b.minNum || 0) - (a.minNum || 0));
      uniqueDetails.sort((a, b) => (a.minNum || 0) - (b.minNum || 0));

      if (!(window as any).matchFullTimelineCache) (window as any).matchFullTimelineCache = {};
      (window as any).matchFullTimelineCache[eventId] = uniqueTimeline;
      if (rawId) (window as any).matchFullTimelineCache[String(rawId)] = uniqueTimeline;

      // Extrai placar agregado e disputa de pênaltis em tempo real dos detalhes da partida
      const aggFromHeader = data.header?.status?.aggregatedStr || '';
      const penEvents = data.content?.matchFacts?.events?.penaltyShootoutEvents || [];
      let penHomeScore: number | null = data.header?.teams?.[0]?.penScore ?? null;
      let penAwayScore: number | null = data.header?.teams?.[1]?.penScore ?? null;
      if (Array.isArray(penEvents) && penEvents.length > 0 && (penHomeScore === null || penAwayScore === null)) {
        let pH = 0;
        let pA = 0;
        penEvents.forEach((pe: any) => {
          const scored = pe.type === 'Goal' || pe.isGoal || pe.outcome === 'Scored' || pe.shotOutcome === 'Goal';
          if (scored) {
            if (pe.isHome) pH++;
            else pA++;
          }
        });
        penHomeScore = pH;
        penAwayScore = pA;
      }
      const isPen = Boolean(
        (penHomeScore !== null && penAwayScore !== null) ||
        (Array.isArray(penEvents) && penEvents.length > 0) ||
        String(data.header?.status?.reason?.short || data.header?.status?.liveTime?.short || '').toLowerCase().includes('pen')
      );

      const hdrTeams = Array.isArray(data.header?.teams) ? data.header.teams : [];
      const hdrHomeScore = hdrTeams[0]?.score !== undefined && hdrTeams[0]?.score !== null ? Number(hdrTeams[0].score) : null;
      const hdrAwayScore = hdrTeams[1]?.score !== undefined && hdrTeams[1]?.score !== null ? Number(hdrTeams[1].score) : null;
      const hdrFinished = Boolean(data.header?.status?.finished);
      const hdrOngoing = Boolean(data.header?.status?.ongoing);
      const hdrClock = String(data.header?.status?.liveTime?.short || '').trim();

      const cachePayload = {
        details: uniqueDetails,
        aggregatedStr: aggFromHeader || undefined,
        isPenalties: isPen,
        penHomeScore,
        penAwayScore,
        homeScore: hdrHomeScore !== null && !isNaN(hdrHomeScore) ? hdrHomeScore : undefined,
        awayScore: hdrAwayScore !== null && !isNaN(hdrAwayScore) ? hdrAwayScore : undefined,
        isFinished: hdrFinished || undefined,
        isLive: (!hdrFinished && hdrOngoing) ? true : undefined,
        liveClock: hdrClock || undefined,
        timestamp: Date.now()
      };
      window.matchDetailsCache[eventId] = cachePayload;
      if (rawId) window.matchDetailsCache[String(rawId)] = cachePayload;

      if (cachedTvGuideList && Array.isArray(cachedTvGuideList)) {
        const tvItem = cachedTvGuideList.find((t: any) => String(t.id) === String(rawId) || String(t.id) === String(eventId));
        if (tvItem) {
          if (aggFromHeader) tvItem.aggregatedStr = aggFromHeader;
          if (cachePayload.homeScore !== undefined) tvItem.homeScore = cachePayload.homeScore;
          if (cachePayload.awayScore !== undefined) tvItem.awayScore = cachePayload.awayScore;
          if (hdrFinished) {
            tvItem.isFinished = true;
            tvItem.isLive = false;
            tvItem.status = 'ENCERRADO';
          } else if (hdrOngoing) {
            tvItem.isLive = true;
            if (hdrClock) tvItem.liveClock = hdrClock;
          }
          if (isPen) {
            tvItem.isPenalties = true;
            if (penHomeScore !== null) tvItem.penHomeScore = penHomeScore;
            if (penAwayScore !== null) tvItem.penAwayScore = penAwayScore;
          }
        }
      }

      [placarAndamento, placarIntervalo, placarEncerrados, placarAgendados].forEach(list => {
        const found = list.find(m => m.id === eventId);
        if (found && found.competitions && found.competitions[0]) {
          found.competitions[0].details = uniqueDetails;
          if (aggFromHeader) found.aggregatedStr = aggFromHeader;
          if (isPen) {
            found.isPenalties = true;
            found.competitions[0].shootoutScore = { home: penHomeScore ?? 0, away: penAwayScore ?? 0 };
          }
        }
      });

      scheduleRenderPlacares();
      if (cachedTvGuideList && cachedTvGuideList.length > 0) {
        const rawSearch = (($('searchFutebol') as HTMLInputElement)?.value || '').trim();
        if (rawSearch) window.filterFutebol();
        else renderTvGuideCards(cachedTvGuideList);
      }
    } catch {} finally {
      inFlightMatchDetails.delete(eventId);
    }
  }

  async function fetchFotmobGames(): Promise<{ matches: any[], tvGuide: any[] }> {
    const matches: any[] = [];
    const tvGuide: any[] = [];
    try {
      const hojeBR = formatBRSafeDate(new Date());
      const todayYMD = hojeBR.replace(/-/g, '');

      // Regra 3: Jogos em andamento vem daqui https://www.fotmob.com/pt-BR?show=ongoing
      const [resDaily, resOngoing] = await Promise.allSettled([
        fetch(`/api/fotmob/matches?date=${todayYMD}`),
        fetch(`/api/fotmob/matches?date=${todayYMD}&show=ongoing`)
      ]);

      let allLeagues: any[] = [];
      if (resDaily.status === 'fulfilled' && resDaily.value.ok && (resDaily.value.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
        try {
          const d = await resDaily.value.json();
          if (d && Array.isArray(d.leagues)) allLeagues.push(...d.leagues);
        } catch {}
      }
      if (resOngoing.status === 'fulfilled' && resOngoing.value.ok && (resOngoing.value.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
        try {
          const d = await resOngoing.value.json();
          if (d && Array.isArray(d.leagues)) {
            d.leagues.forEach((lg: any) => {
              const existing = allLeagues.find((l: any) => l.id === lg.id || l.name === lg.name);
              if (!existing) {
                allLeagues.unshift(lg);
              } else if (Array.isArray(lg.matches)) {
                lg.matches.forEach((om: any) => {
                  const mIdx = (existing.matches || []).findIndex((em: any) => em.id === om.id);
                  if (mIdx >= 0) existing.matches[mIdx] = om;
                  else existing.matches.unshift(om);
                });
              }
            });
          }
        } catch {}
      }

      // Fallback CORS direto em tempo real para 365scores + ESPN Soccer (funciona em Vercel estático e se /api/fotmob estiver indisponível)
      if (allLeagues.length === 0) {
        try {
          const brParts = hojeBR.split('-');
          const brDateSlash = brParts.length === 3 ? `${brParts[2]}/${brParts[1]}/${brParts[0]}` : '';
          const url365 = `https://webws.365scores.com/web/games/allscores/?appTypeId=5&langId=31&timezoneName=America/Sao_Paulo&userCountryId=21&sports=1&startDate=${encodeURIComponent(brDateSlash)}&endDate=${encodeURIComponent(brDateSlash)}`;
          const [r365, rEspn] = await Promise.allSettled([
            fetch(url365),
            fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/all/scoreboard?dates=${todayYMD}`)
          ]);
          const lgMap = new Map<string, any>();
          if (r365.status === 'fulfilled' && r365.value.ok) {
            const d365: any = await r365.value.json();
            const rawGames: any[] = Array.isArray(d365?.games) ? d365.games.filter((g: any) => g && g.sportId === 1) : [];
            for (const g of rawGames) {
              const stRaw = String(g.statusText || '').trim();
              const shortRaw = String(g.shortStatusText || '').trim();
              const isCancelled = g.statusGroup === 5 || g.statusGroup === 6 ||
                /^ir$/i.test(stRaw) || /^ir$/i.test(shortRaw) ||
                /adiado|cancelado|suspenso|interrompido|interrupted|abandonado|abandoned/i.test(`${stRaw} ${shortRaw}`);
              if (isCancelled) continue;
              const isOngoing = g.statusGroup === 3;
              const isFinished = g.statusGroup === 4;
              const compId = String(g.competitionId || g.competitionDisplayName || '0');
              const compName = String(g.competitionDisplayName || 'Futebol').trim();
              if (!lgMap.has(compId)) {
                lgMap.set(compId, { id: Number(g.competitionId) || 0, name: compName, matches: [] });
              }
              const hComp = g.homeCompetitor || {};
              const aComp = g.awayCompetitor || {};
              const isIntervalo = /intervalo|int\b|ht\b/i.test(stRaw);
              const gTimeDisp = String(g.gameTimeDisplay || '').trim();
              const liveShort = isIntervalo ? 'INT' : (gTimeDisp ? (gTimeDisp.includes("'") ? gTimeDisp : `${gTimeDisp}'`) : (stRaw || 'AO VIVO'));
              const channelsList = Array.isArray(g.tvNetworks) ? g.tvNetworks.map((t: any) => ({ name: String(t?.name || '').trim() })).filter((t: any) => t.name) : [];
              lgMap.get(compId).matches.push({
                id: g.id,
                time: g.startTime,
                timeTS: g.startTime ? new Date(g.startTime).getTime() : Date.now(),
                channels: channelsList,
                home: {
                  id: hComp.id || 0,
                  name: String(hComp.name || 'Mandante').trim(),
                  score: hComp.score !== undefined && hComp.score !== null && Number(hComp.score) >= 0 ? Number(hComp.score) : 0,
                  logo: hComp.id ? `https://imagecache.365scores.com/image/upload/f_png,w_64,h_64,c_limit,q_auto:eco,dpr_2,d_Competitors:default1.png/v1/Competitors/${hComp.id}` : ''
                },
                away: {
                  id: aComp.id || 0,
                  name: String(aComp.name || 'Visitante').trim(),
                  score: aComp.score !== undefined && aComp.score !== null && Number(aComp.score) >= 0 ? Number(aComp.score) : 0,
                  logo: aComp.id ? `https://imagecache.365scores.com/image/upload/f_png,w_64,h_64,c_limit,q_auto:eco,dpr_2,d_Competitors:default1.png/v1/Competitors/${aComp.id}` : ''
                },
                status: {
                  utcTime: g.startTime,
                  started: isOngoing || isFinished,
                  finished: isFinished,
                  ongoing: isOngoing,
                  cancelled: false,
                  liveTime: { short: isOngoing ? liveShort : (isFinished ? 'FIM' : ''), long: isOngoing ? (stRaw || liveShort) : '' },
                  reason: { short: isFinished ? 'FT' : '' }
                }
              });
            }
          }
          if (lgMap.size === 0 && rEspn.status === 'fulfilled' && rEspn.value.ok) {
            const dEspn: any = await rEspn.value.json();
            const evs: any[] = Array.isArray(dEspn?.events) ? dEspn.events : [];
            for (const ev of evs) {
              const comp = ev.competitions?.[0];
              const h = comp?.competitors?.find((c: any) => c.homeAway === 'home');
              const a = comp?.competitors?.find((c: any) => c.homeAway === 'away');
              if (!h || !a) continue;
              const lgName = ev.league?.name || ev.season?.slug || 'Futebol';
              const st = ev.status?.type?.state || 'pre';
              if (!lgMap.has(lgName)) lgMap.set(lgName, { id: ev.league?.id || lgName, name: lgName, matches: [] });
              lgMap.get(lgName).matches.push({
                id: ev.id,
                time: ev.date,
                timeTS: ev.date ? new Date(ev.date).getTime() : Date.now(),
                home: { id: h.id, name: h.team?.displayName || 'Mandante', score: Number(h.score || 0), logo: h.team?.logo || '' },
                away: { id: a.id, name: a.team?.displayName || 'Visitante', score: Number(a.score || 0), logo: a.team?.logo || '' },
                status: {
                  utcTime: ev.date,
                  started: st !== 'pre',
                  finished: st === 'post',
                  ongoing: st === 'in',
                  cancelled: false,
                  liveTime: { short: ev.status?.displayClock || ev.status?.type?.shortDetail || '', long: ev.status?.type?.detail || '' }
                }
              });
            }
          }
          allLeagues.push(...Array.from(lgMap.values()));
        } catch {}
      }

      // Puxa diretamente a Programação de Futebol na TV oficial exclusivamente via FotMob (FotMob TV Guide BR: https://www.fotmob.com/pt-BR/tv-guide/br?sort=time)
      let fotmobTvData: any = null;
      try {
        const tvRes = await fetch('/api/fotmob/tvguide');
        if (tvRes.ok && (tvRes.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
          fotmobTvData = await tvRes.json();
        }
      } catch {}

      const resolveTbdName = (name: string, _opponentName?: string): string => {
        const n = (name || '').trim();
        if (!n || n.toLowerCase().includes('tbd') || n.toLowerCase().includes('definir') || n.toLowerCase().includes('por definir')) {
          return 'A Definir';
        }
        return normalizeTeamName(n);
      };

      if (allLeagues.length === 0 && !fotmobTvData) return { matches, tvGuide };

      for (const lg of allLeagues) {
        const lgName = lg.name || 'Futebol';

        for (const m of (lg.matches || [])) {
          if (!m.home || !m.away) continue;
          const isWomens = isWomensCompetition(lgName) || isWomensCompetition(m.home.name) || isWomensCompetition(m.away.name);

          // Regra 3: Na programação de futebol na TV em Brasil ponha apenas de hoje e NÃO de ontem!
          let matchDateBR = hojeBR;
          if (m.status?.utcTime) {
            try {
              matchDateBR = formatBRSafeDate(new Date(m.status.utcTime));
            } catch {}
          } else if (m.timeTS) {
            try {
              matchDateBR = formatBRSafeDate(new Date(m.timeTS));
            } catch {}
          }
          const isOngoing = Boolean(m.status?.ongoing || (m.status?.started && !m.status?.finished && !m.status?.cancelled));
          const isFinished = Boolean(m.status?.finished);
          const isCancelled = Boolean(m.status?.cancelled);
          const irTokens = [
            m.status?.liveTime?.short,
            m.status?.liveTime?.long,
            m.status?.reason?.short,
            m.status?.reason?.long,
            m.status?.type?.shortDetail,
            m.status?.type?.detail
          ].map((v) => String(v || '').trim()).filter(Boolean);
          const isInterruptedIr = irTokens.some((tok) =>
            /^ir$/i.test(tok) ||
            /\bir\b/i.test(tok) ||
            /interrompid|interrupted|abandonad|abandoned|cancelad|cancelled|adiad|postponed|suspens/i.test(tok)
          );
          if (isCancelled || isInterruptedIr) continue;

          if (matchDateBR !== hojeBR && !isOngoing) {
            continue; // Pula jogos encerrados/agendados que não sejam de hoje, mantendo os que estão ao vivo!
          }

          const rawHome = m.home.name || 'Mandante';
          const rawAway = m.away.name || 'Visitante';
          const homeName = resolveTbdName(rawHome, rawAway);
          const awayName = resolveTbdName(rawAway, rawHome);
          const homeScore = parseInt(m.home.score ?? '0', 10) || 0;
          const awayScore = parseInt(m.away.score ?? '0', 10) || 0;

          let state = isOngoing ? 'in' : (isFinished ? 'post' : 'pre');
          let detail = isOngoing ? (m.status?.liveTime?.short || 'Ao Vivo') : (isFinished ? 'Encerrado' : 'Agendado');

          let timeStr = '';
          const utcRaw = m.status?.utcTime || m.timeTS;
          if (utcRaw) {
            try {
              const dt = new Date(utcRaw);
              if (!isNaN(dt.getTime())) {
                timeStr = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(dt);
              }
            } catch {}
          }
          if (!timeStr && m.time) {
            let rawT = m.time;
            if (rawT.includes('.')) {
              const parts = rawT.split(' ');
              if (parts.length > 1) rawT = parts[1];
            }
            timeStr = rawT;
          }
          if (!timeStr || !timeStr.includes(':')) {
            timeStr = '15:00';
          }

          const aggregatedStr = m.status?.aggregatedStr || '';
          const shortReason = String(m.status?.reason?.short || m.status?.liveTime?.short || '').toLowerCase();
          const isPenalties = shortReason.includes('pen') || shortReason.includes('pên') || (m.home?.penScore !== undefined && m.home?.penScore !== null);
          const penHomeScore = m.home?.penScore !== undefined ? parseInt(String(m.home.penScore), 10) : null;
          const penAwayScore = m.away?.penScore !== undefined ? parseInt(String(m.away.penScore), 10) : null;

          const mObj: any = {
            id: `fotmob_${m.id}`,
            rawId: m.id,
            date: utcRaw || new Date().toISOString(),
            utcTime: utcRaw || undefined,
            horaInicio: timeStr,
            leagueName: lgName,
            ligaOrigem: 'fotmob',
            isWomens,
            aggregatedStr: aggregatedStr || undefined,
            isPenalties,
            status: {
              type: {
                id: isOngoing ? '2' : (isFinished ? '3' : '1'),
                state,
                detail: isPenalties ? 'Pênaltis' : detail,
                shortDetail: m.status?.liveTime?.short || (isFinished ? 'FT' : 'Pre')
              },
              displayClock: m.status?.liveTime?.long || m.status?.liveTime?.short || '',
              period: isPenalties ? 5 : ((m.status?.liveTime?.basePeriod && m.status.liveTime.basePeriod > 45) ? 2 : 1)
            },
            competitions: [{
              shootoutScore: isPenalties ? { home: penHomeScore ?? 0, away: penAwayScore ?? 0 } : undefined,
              competitors: [
                {
                  homeAway: 'home',
                  id: m.home.id,
                  shootoutScore: penHomeScore !== null && !isNaN(penHomeScore) ? penHomeScore : undefined,
                  team: {
                    id: m.home.id,
                    displayName: homeName,
                    logo: m.home.logo || `https://images.fotmob.com/image_resources/logo/teamlogo/${m.home.id}_small.png`
                  },
                  score: String(homeScore)
                },
                {
                  homeAway: 'away',
                  id: m.away.id,
                  shootoutScore: penAwayScore !== null && !isNaN(penAwayScore) ? penAwayScore : undefined,
                  team: {
                    id: m.away.id,
                    displayName: awayName,
                    logo: m.away.logo || `https://images.fotmob.com/image_resources/logo/teamlogo/${m.away.id}_small.png`
                  },
                  score: String(awayScore)
                }
              ],
              details: []
            }]
          };

          if (window.matchDetailsCache?.[mObj.id]?.details) {
            mObj.competitions[0].details = window.matchDetailsCache[mObj.id].details;
          }

          matches.push(mObj);

          const mChannels = Array.isArray(m.channels) && m.channels.length > 0
            ? m.channels.map((c: any) => c.name).filter(Boolean).join(' • ')
            : getBroadcastChannelForLeague(lgName, homeName, awayName);

          tvGuide.push({
            id: m.id,
            time: timeStr,
            utcTime: utcRaw || undefined,
            league: lgName,
            homeName,
            awayName,
            homeScore: isOngoing || isFinished ? homeScore : 0,
            awayScore: isOngoing || isFinished ? awayScore : 0,
            aggregatedStr: aggregatedStr || undefined,
            isPenalties,
            penHomeScore: penHomeScore !== null && !isNaN(penHomeScore) ? penHomeScore : null,
            penAwayScore: penAwayScore !== null && !isNaN(penAwayScore) ? penAwayScore : null,
            homeLogo: m.home.logo || `https://images.fotmob.com/image_resources/logo/teamlogo/${m.home.id}_small.png`,
            awayLogo: m.away.logo || `https://images.fotmob.com/image_resources/logo/teamlogo/${m.away.id}_small.png`,
            status: isOngoing ? 'AO VIVO' : (isFinished ? 'ENCERRADO' : 'HOJE'),
            isLive: isOngoing,
            isFinished,
            isWomens,
            isIntervalo: Boolean(detail && (detail.toLowerCase().includes('intervalo') || detail === 'INT')),
            liveClock: m.status?.liveTime?.short || '',
            scoreStr: isOngoing || isFinished ? `${homeScore} - ${awayScore}` : '0 - 0',
            broadcast: mChannels,
            hasAudio: false
          });
        }
      }

      // Se obtivemos dados do TV Guide oficial do FotMob, enriquece a lista com os jogos e canais de transmissão oficiais
      if (fotmobTvData && typeof fotmobTvData === 'object') {
        const dateKeys = Object.keys(fotmobTvData);
        if (dateKeys.length > 0) {
          const targetKey = fotmobTvData[todayYMD] ? todayYMD : dateKeys[0];
          const officialGroups = fotmobTvData[targetKey] || [];
          if (Array.isArray(officialGroups) && officialGroups.length > 0) {
            officialGroups.forEach((grp: any) => {
              const grpLeague = grp.leagueName || 'Futebol';
              (grp.matches || []).forEach((tvm: any) => {
                if (!tvm.home || !tvm.away) return;
                if (tvm.status?.cancelled) return;
                const tvIrTokens = [
                  tvm.status?.liveTime?.short,
                  tvm.status?.liveTime?.long,
                  tvm.status?.reason?.short,
                  tvm.status?.type?.shortDetail
                ].map((v) => String(v || '').trim()).filter(Boolean);
                if (tvIrTokens.some((tok) => /^ir$/i.test(tok) || /\bir\b/i.test(tok) || /interrompid|interrupted|abandonad|abandoned|cancelad|adiad|suspens/i.test(tok))) {
                  return;
                }
                const hName = resolveTbdName(tvm.home.name, tvm.away.name);
                const aName = resolveTbdName(tvm.away.name, tvm.home.name);

                let formattedTime = '';
                if (tvm.utcTime) {
                  try {
                    const dt = new Date(tvm.utcTime);
                    if (!isNaN(dt.getTime())) {
                      formattedTime = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(dt);
                    }
                  } catch {}
                }
                if (!formattedTime && tvm.time) {
                  formattedTime = tvm.time;
                }
                if (!formattedTime || !formattedTime.includes(':')) {
                  formattedTime = '16:00';
                }

                const normTvPair = (name: string) => String(name || '')
                  .replace(/[’‘`ʼ]/g, "'")
                  .normalize('NFD')
                  .replace(/[\u0300-\u036f]/g, '')
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, '');
                const nTvH = normTvPair(hName);
                const nTvA = normTvPair(aName);

                // Verifica se já está em tvGuide pelo ID ou nomes dos times (unificando apóstrofos e acentos)
                const existingIdx = tvGuide.findIndex(t => {
                  if (String(t.id) === String(tvm.id)) return true;
                  const tH = normTvPair(t.homeName);
                  const tA = normTvPair(t.awayName);
                  const exactPair = tH === nTvH && tA === nTvA;
                  const longPair = Math.min(tH.length, nTvH.length) >= 6 && Math.min(tA.length, nTvA.length) >= 6 &&
                    (tH.includes(nTvH) || nTvH.includes(tH)) && (tA.includes(nTvA) || nTvA.includes(tA));
                  return Boolean(tH && tA && nTvH && nTvA && (exactPair || longPair));
                });

                const channelsStr = (tvm.channels || []).map((c: any) => c.name).filter(Boolean).join(' • ') || getBroadcastChannelForLeague(grpLeague, hName, aName);

                if (existingIdx >= 0) {
                  if (channelsStr && channelsStr !== 'SporTV • Premiere • CazéTV') {
                    tvGuide[existingIdx].broadcast = channelsStr;
                  }
                  if (formattedTime) tvGuide[existingIdx].time = formattedTime;
                  if (tvm.utcTime) tvGuide[existingIdx].utcTime = tvm.utcTime;
                  if (grpLeague) tvGuide[existingIdx].league = grpLeague;
                } else {
                  // Procura se o jogo está nos matches gerais para pegar placar, agregado, pênaltis e status
                  const matchRef = matches.find(m => {
                    if (m.id === `fotmob_${tvm.id}` || m.rawId === tvm.id) return true;
                    const mH = normTvPair(m.competitions?.[0]?.competitors?.[0]?.team?.displayName || '');
                    const mA = normTvPair(m.competitions?.[0]?.competitors?.[1]?.team?.displayName || '');
                    const exactPair = mH === nTvH && mA === nTvA;
                    const longPair = Math.min(mH.length, nTvH.length) >= 6 && Math.min(mA.length, nTvA.length) >= 6 &&
                      (mH.includes(nTvH) || nTvH.includes(mH)) && (mA.includes(nTvA) || nTvA.includes(mA));
                    return Boolean(mH && mA && nTvH && nTvA && (exactPair || longPair));
                  });
                  const tvmHScore = tvm.home?.score !== undefined && tvm.home?.score !== null ? parseInt(String(tvm.home.score), 10) : null;
                  const tvmAScore = tvm.away?.score !== undefined && tvm.away?.score !== null ? parseInt(String(tvm.away.score), 10) : null;
                  const hScore = matchRef ? parseInt(matchRef.competitions[0].competitors[0].score || '0', 10) : (tvmHScore !== null && !isNaN(tvmHScore) ? tvmHScore : null);
                  const aScore = matchRef ? parseInt(matchRef.competitions[0].competitors[1].score || '0', 10) : (tvmAScore !== null && !isNaN(tvmAScore) ? tvmAScore : null);
                  const isFinished = Boolean(matchRef?.status?.type?.state === 'post');
                  const isOngoing = !isFinished && Boolean(tvm.isLive || matchRef?.status?.type?.state === 'in');

                  tvGuide.push({
                    id: tvm.id,
                    time: formattedTime,
                    utcTime: tvm.utcTime || undefined,
                    league: grpLeague,
                    homeName: hName,
                    awayName: aName,
                    homeScore: hScore,
                    awayScore: aScore,
                    aggregatedStr: matchRef?.aggregatedStr || tvm.status?.aggregatedStr || undefined,
                    isPenalties: Boolean(matchRef?.isPenalties),
                    penHomeScore: matchRef?.competitions?.[0]?.shootoutScore?.home ?? null,
                    penAwayScore: matchRef?.competitions?.[0]?.shootoutScore?.away ?? null,
                    homeLogo: `https://images.fotmob.com/image_resources/logo/teamlogo/${tvm.home.id}_small.png`,
                    awayLogo: `https://images.fotmob.com/image_resources/logo/teamlogo/${tvm.away.id}_small.png`,
                    status: isFinished ? 'ENCERRADO' : (isOngoing ? 'AO VIVO' : 'HOJE'),
                    isLive: isOngoing,
                    isFinished,
                    isWomens: Boolean(matchRef?.isWomens || isWomensCompetition(grpLeague) || isWomensCompetition(hName) || isWomensCompetition(aName)),
                    isIntervalo: !isFinished && Boolean(matchRef?.status?.type?.detail?.toLowerCase()?.includes('intervalo')),
                    liveClock: matchRef?.status?.displayClock || '',
                    scoreStr: `${hScore ?? 0} - ${aScore ?? 0}`,
                    broadcast: channelsStr,
                    hasAudio: false
                  });
                }
              });
            });
          }
        }
      }
    } catch {}
    return { matches, tvGuide };
  }

  // 365scores removido - Apenas FotMob é mantido
  async function fetch365ScoresGames(): Promise<any[]> {
    return [];
  }


  function renderCachedMatch() {
    try {
      const cachedTvCard = localStorage.getItem('last_known_tv_main_card_html');
      if (cachedTvCard && $('mainMatchCard')) {
        $('mainMatchCard')!.innerHTML = cachedTvCard;
      }
    } catch {}
  }

  let isBuscandoPlacarGeral = false;

  async function buscarPlacarGeral() {
    if (isBuscandoPlacarGeral) return;
    isBuscandoPlacarGeral = true;
    try {
      const getNormalizedMatchKey = (homeName: string, awayName: string, _dateStr?: string) => {
        const norm = (s: string) => (s || '')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/\s+(fc|ec|sc|sp|rj|mg|rs|pr|ba|pe|ce|sc|go)$/i, '')
          .replace(/[^a-z0-9]/g, '')
          .slice(0, 8);
        const normH = norm(homeName);
        const normA = norm(awayName);
        return [normH, normA].sort().join('_vs_');
      };

      const isExcludedLeague = (_lName: string, _lSlug: string) => {
        return false;
      };

      let todosEventos: any[] = [];
      const timesProcessados = new Set();

      // 1. FONTE OFICIAL: FotMob (https://www.fotmob.com/pt-BR?show=&filter=time)
      // Jogos em andamento, próximos jogos e programação de futebol na TV
      try {
        const { matches: fotmobMatches, tvGuide } = await fetchFotmobGames();
        if (tvGuide && tvGuide.length > 0) {
          renderFotmobTvGuide(tvGuide);
        }
        fotmobMatches.forEach((ev: any) => {
          const homeCompetitor = ev.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'home');
          const awayCompetitor = ev.competitions?.[0]?.competitors?.find((c: any) => c.homeAway === 'away');
          if (!homeCompetitor || !awayCompetitor) return;

          const keyUnique = getNormalizedMatchKey(homeCompetitor.team?.displayName, awayCompetitor.team?.displayName, ev.date);
          const revKey = getNormalizedMatchKey(awayCompetitor.team?.displayName, homeCompetitor.team?.displayName, ev.date);
          if (timesProcessados.has(keyUnique) || timesProcessados.has(revKey)) return;
          timesProcessados.add(keyUnique);
          timesProcessados.add(revKey);

          todosEventos.push(ev);
        });
      } catch {}

      // Calcula hora de início e minutos para todos os eventos
      todosEventos.forEach(ev => {
        if (!ev.horaInicio && ev.date) {
          try {
            ev.horaInicio = formatarHoraInicio(ev.date);
          } catch {}
        }
        if (ev.horaInicio && ev.horaInicio.includes(':') && ev.horaInicioMinutos === undefined) {
          const p = ev.horaInicio.split(':');
          ev.horaInicioMinutos = parseInt(p[0]) * 60 + parseInt(p[1]);
        }
      });

      todosEventos.forEach(ev => {
        // Regra: "SE FOR PARA OS PENALTIS VAI ACRECENTENDO MAIS NAO PRECISA NOTIFICAR COM O PLACAR DA TV"
        if (ev.status?.type?.state === 'in' && !isShootoutMatch(ev) && !ev.isPenalties) {
          const homeCompetitor = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'home');
          const awayCompetitor = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'away');
          if (!homeCompetitor || !awayCompetitor) return;
          const tituloLiga = mapLigasNomes[ev.ligaOrigem] || ev.leagueName || 'Futebol';
          const homeScore = parseInt(homeCompetitor.score) || 0;
          const awayScore = parseInt(awayCompetitor.score) || 0;

          const normH = (homeCompetitor.team?.displayName || '').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
          const normA = (awayCompetitor.team?.displayName || '').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
          const matchKeyCanonical = getNormalizedMatchKey(homeCompetitor.team?.displayName, awayCompetitor.team?.displayName);

          if (placarScoresAnteriores[matchKeyCanonical]) {
            const prev = placarScoresAnteriores[matchKeyCanonical];
            let homeScorer: string | undefined = undefined;
            let awayScorer: string | undefined = undefined;
            const matchDetails = ev.competitions[0].details || window.matchDetailsCache?.[ev.id]?.details;
            if (matchDetails) {
              const autorH = extrairAutorDoGol(matchDetails, true);
              if (autorH) homeScorer = autorH;
              const autorA = extrairAutorDoGol(matchDetails, false);
              if (autorA) awayScorer = autorA;
            }

            const prevH = prev.homeScore !== undefined ? prev.homeScore : prev[normH];
            const prevA = prev.awayScore !== undefined ? prev.awayScore : prev[normA];

            // Regra: "no placar o resultado de alguns jogos estao pulando mostra 1x1 ai quando vai mudar 1x3 arruma isso quero real se fizer gol ja mostrar no placar nao ficar segurando placar"
            // Dispara cada gol individualmente na sequência correta sem pular resultados
            if (prevH !== undefined && homeScore > prevH) {
              const diffH = homeScore - prevH;
              for (let step = 1; step <= diffH; step++) {
                const stepScore = prevH + step;
                dispararNotificacaoGol({
                  matchKeyCanonical,
                  evento: ev,
                  logoH: homeCompetitor.team?.logo || '', logoA: awayCompetitor.team?.logo || '',
                  homeName: homeCompetitor.team?.displayName || 'CASA', awayName: awayCompetitor.team?.displayName || 'FORA',
                  homeScore: stepScore, awayScore, oldHomeScore: stepScore - 1, oldAwayScore: awayScore,
                  isHomeGoal: true, scorer: homeScorer, liga: tituloLiga, isWomens: Boolean(ev.isWomens || isWomensCompetition(tituloLiga) || isWomensCompetition(ev.leagueName) || isWomensCompetition(homeCompetitor.team?.displayName) || isWomensCompetition(awayCompetitor.team?.displayName))
                });
              }
            } else if (prevA !== undefined && awayScore > prevA) {
              const diffA = awayScore - prevA;
              for (let step = 1; step <= diffA; step++) {
                const stepScore = prevA + step;
                dispararNotificacaoGol({
                  matchKeyCanonical,
                  evento: ev,
                  logoH: homeCompetitor.team?.logo || '', logoA: awayCompetitor.team?.logo || '',
                  homeName: homeCompetitor.team?.displayName || 'CASA', awayName: awayCompetitor.team?.displayName || 'FORA',
                  homeScore, awayScore: stepScore, oldHomeScore: homeScore, oldAwayScore: stepScore - 1,
                  isHomeGoal: false, scorer: awayScorer, liga: tituloLiga, isWomens: Boolean(ev.isWomens || isWomensCompetition(tituloLiga) || isWomensCompetition(ev.leagueName) || isWomensCompetition(homeCompetitor.team?.displayName) || isWomensCompetition(awayCompetitor.team?.displayName))
                });
              }
            }
            if ((prevH !== undefined && homeScore < prevH) || (prevA !== undefined && awayScore < prevA)) {
              const isHomeVar = (prevH !== undefined && homeScore < prevH);
              const nmTeam = isHomeVar ? (homeCompetitor.team.displayName || 'MANDANTE') : (awayCompetitor.team.displayName || 'VISITANTE');
              const varSideStr = isHomeVar ? 'home' : 'away';
              const matchDetailsList = Array.isArray(matchDetails) ? matchDetails : [];
              const varEvMatch = [...matchDetailsList].reverse().find((d: any) => d?.isAnulado && d?.teamSide === varSideStr)
                || [...matchDetailsList].reverse().find((d: any) => d?.isAnulado);
              const varPlayerCandidate = varEvMatch?.player || (isHomeVar ? homeScorer : awayScorer);
              const varClockCandidate = varEvMatch?.minute || (ev.status?.displayClock ? String(ev.status.displayClock) : '');
              dispararAlertaVarAnulado({
                timeNome: nmTeam,
                evento: ev,
                homeScore,
                awayScore,
                oldHomeScore: prevH,
                oldAwayScore: prevA,
                isHomeVar,
                logoH: homeCompetitor.team?.logo || '',
                logoA: awayCompetitor.team?.logo || '',
                homeName: homeCompetitor.team?.displayName || 'CASA',
                awayName: awayCompetitor.team?.displayName || 'FORA',
                liga: tituloLiga,
                isWomens: Boolean(ev.isWomens || isWomensCompetition(tituloLiga) || isWomensCompetition(ev.leagueName) || isWomensCompetition(homeCompetitor.team?.displayName) || isWomensCompetition(awayCompetitor.team?.displayName)),
                jogadorAnulado: varPlayerCandidate,
                cronometroAnulado: varClockCandidate
              });
            }
          }
          placarScoresAnteriores[matchKeyCanonical] = { homeScore, awayScore, [normH]: homeScore, [normA]: awayScore };
        }
      });

      // Filtra partidas com escudos quebrados, status IR/interrompido e regra 8: Placar de Futebol apenas feminino
      todosEventos = todosEventos.filter(ev => {
        if (brokenMatchesSet.has(ev.id)) return false;
        const evIrTokens = [
          ev.status?.displayClock,
          ev.status?.type?.shortDetail,
          ev.status?.type?.detail,
          ev.statusText
        ].map((v) => String(v || '').trim()).filter(Boolean);
        if (evIrTokens.some((tok) => /^ir$/i.test(tok) || /\bir\b/i.test(tok) || /interrompid|interrupted|abandonad|abandoned|cancelad|cancelled|adiad|postponed|suspens/i.test(tok))) {
          return false;
        }

        // Regra 8: "pode excluir Placar de Futebol qualquer jogo vindo daqui menos futebol feminino e woman."
        const isFromPlacar = ev.id?.startsWith('placar_') || ev.ligaOrigem?.includes('placar') || (ev.leagueName || '').toLowerCase().includes('placar de futebol');
        if (isFromPlacar) {
          const isWomens = ev.isWomens === true || isWomensCompetition(ev.leagueName) || isWomensCompetition(ev.tournament);
          if (!isWomens) return false;
        }

        const comp = ev.competitions?.[0];
        const m = comp?.competitors?.find((c: any) => c.homeAway === 'home');
        const v = comp?.competitors?.find((c: any) => c.homeAway === 'away');
        if (!m || !v) return false;
        const mName = (m.team?.displayName || '').toLowerCase();
        const vName = (v.team?.displayName || '').toLowerCase();
        if (brokenLogosSet.has(mName) || brokenLogosSet.has(vName)) return false;
        return true;
      });

      window.todasAsPartidasParaBusca = todosEventos;

      // Item 9: Merge estável que preserva as posições exatas dos jogos nos arrays
      const mergePreservandoOrdem = (existentes: any[], novos: any[]) => {
        const resultado: any[] = [];
        const processados = new Set<string>();

        // 1. Mantém jogos já existentes em sua ordem original e atualiza os dados
        existentes.forEach(antigo => {
          const atualizado = novos.find(n => n.id === antigo.id);
          if (atualizado) {
            resultado.push(atualizado);
            processados.add(atualizado.id);
          } else {
            resultado.push(antigo);
            processados.add(antigo.id);
          }
        });

        // 2. Adiciona novos jogos descobertos ao final da lista
        novos.forEach(novo => {
          if (!processados.has(novo.id)) {
            resultado.push(novo);
            processados.add(novo.id);
          }
        });

        return resultado;
      };

      const getSaoPauloDateYMD = (d: Date) => {
        try {
          return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
        } catch {
          return d.toISOString().split('T')[0];
        }
      };
      const nowSP = new Date();
      const todayYMD = getSaoPauloDateYMD(nowSP);

      const isJogoDoDiaAtual = (ev: any) => {
        if (!ev) return false;
        if (ev.dateYMD) return ev.dateYMD === todayYMD;
        if (ev.date) {
          try {
            const evYMD = getSaoPauloDateYMD(new Date(ev.date));
            return evYMD === todayYMD;
          } catch {
            return false;
          }
        }
        return false;
      };

      // Regra 1: Não ponha jogos adiados!
      // Regra 2: Apenas dois painéis: Jogos em Andamento e Próximos Jogos. Quando for para o intervalo escreve INTERVALO no centro dos escudos no painel Jogos em Andamento.
      const novosAoVivo = todosEventos.filter(ev => 
        (ev.status?.type?.state === 'in' || isIntervalo(ev)) && 
        ev.status?.type?.state !== 'post' && 
        !isShootoutMatch(ev) && 
        !ev.isAdiado && 
        !(ev.statusText && ev.statusText.toLowerCase().includes('adiado'))
      );
      const novosEncerrados = todosEventos.filter(ev => 
        (ev.status?.type?.state === 'post' || ev.status?.type?.completed === true) && 
        !isIntervalo(ev) && 
        isJogoDoDiaAtual(ev) && 
        !ev.isAdiado && 
        !(ev.statusText && ev.statusText.toLowerCase().includes('adiado')) && 
        !isShootoutMatch(ev)
      );
      const novosAgendados = todosEventos.filter(ev => 
        ev.status?.type?.state === 'pre' && 
        !isIntervalo(ev) && 
        !isMatchInPast(ev) && 
        isJogoDoDiaAtual(ev) && 
        !ev.isAdiado && 
        !(ev.statusText && ev.statusText.toLowerCase().includes('adiado')) && 
        !isShootoutMatch(ev)
      );

      const encerradosIds = new Set(novosEncerrados.map(e => e.id));

      // Mantém a ordem estável dos jogos ao vivo sem re-ordenar a cada 12 segundos para não bugar nem pular as bolinhas
      placarAndamento = mergePreservandoOrdem(placarAndamento, novosAoVivo).filter(e => 
        (isJogoDoDiaAtual(e) || e.status?.type?.state === 'in' || isIntervalo(e)) &&
        !encerradosIds.has(e.id) && 
        !isShootoutMatch(e) && 
        !e.isAdiado && 
        !(e.statusText && e.statusText.toLowerCase().includes('adiado'))
      );
      placarIntervalo = novosAoVivo.filter(ev => (isJogoDoDiaAtual(ev) || ev.status?.type?.state === 'in' || isIntervalo(ev)) && isIntervalo(ev));
      // Regra 9: "EM FUTEBOL OS JOGOS FIM DE JOGO PODE EXCLUIR SÓ PERMANECE OS AO VIVO E QUE VÃO COMEÇAR, APENAS OS JOGOS DE HOJE E NAO DE ONTEM"
      placarEncerrados = [];
      placarAgendados = mergePreservandoOrdem(placarAgendados, novosAgendados).filter(e => 
        !encerradosIds.has(e.id) && 
        isJogoDoDiaAtual(e) && 
        !e.isAdiado && 
        !(e.statusText && e.statusText.toLowerCase().includes('adiado')) && 
        !isShootoutMatch(e)
      );

      // Regra 1: "Próximos Jogos quero os jogos em ordem crescente de horario."
      placarAgendados.sort((a, b) => {
        const getFullTimestamp = (ev: any) => {
          if (ev.date) {
            const t = new Date(ev.date).getTime();
            if (!isNaN(t)) return t;
          }
          if (typeof ev.horaInicioMinutos === 'number' && !isNaN(ev.horaInicioMinutos)) {
            return Date.now() + ev.horaInicioMinutos * 60000;
          }
          if (ev.horaInicio && ev.horaInicio.includes(':')) {
            const p = ev.horaInicio.split(':');
            const h = parseInt(p[0], 10);
            const m = parseInt(p[1], 10);
            if (!isNaN(h) && !isNaN(m)) return Date.now() + (h * 60 + m) * 60000;
          }
          return 9999999999999;
        };
        const diff = getFullTimestamp(a) - getFullTimestamp(b);
        if (diff !== 0) return diff;
        return (a.id || '').localeCompare(b.id || '');
      });

      // Atualiza a seleção do jogo principal seguindo a regra solicitada:
      atualizarJogoPrincipal();

      endedMatchesQueue = [];
      placarEncerrados.slice(0, 15).forEach(ev => {
        const mandante = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'home');
        const visitante = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'away');
        const msg = formatTickerMatchScore(mandante, visitante);
        endedMatchesQueue.push(`<div class="ticker-item" style="display:flex;align-items:center;">${msg}</div>`);
      });

      // Regra 1: Não ponha jogos adiados (limpo completamente)
      adiadosQueue = [];

      // Regra 3: "nos penaltis no letreiro ponha o resultado dos penaltis exemplo o resultado que levou ao penalti e o resultado do lado quem ganhou nos penaltis um fica em cinza que perdeu o outro em branco."
      penaltisQueue = [];
      const jogosPenaltis = todosEventos.filter(ev => isShootoutMatch(ev) && !ev.isAdiado);
      jogosPenaltis.forEach(ev => {
        const comp = ev.competitions?.[0];
        const mandante = comp?.competitors?.find((c: any) => c.homeAway === 'home');
        const visitante = comp?.competitors?.find((c: any) => c.homeAway === 'away');
        if (!mandante || !visitante) return;
        const mName = mandante.team?.displayName || 'Casa';
        const vName = visitante.team?.displayName || 'Fora';
        const mEsc = escapeTickerText(mName);
        const vEsc = escapeTickerText(vName);
        const mLogoSrc = resolveTeamLogo(mName, mandante.team?.logo) || getFallbackShieldSvg(mName);
        const vLogoSrc = resolveTeamLogo(vName, visitante.team?.logo) || getFallbackShieldSvg(vName);
        const mLogo = `<img src="${mLogoSrc}" class="ticker-team-logo" data-team="${mEsc}" alt="" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')"/>`;
        const vLogo = `<img src="${vLogoSrc}" class="ticker-team-logo" data-team="${vEsc}" alt="" onerror="window.handleBrokenShield && window.handleBrokenShield(this, this.getAttribute('data-team') || '')"/>`;
        const hScore = mandante.score ?? '1';
        const aScore = visitante.score ?? '1';

        const penHRaw = mandante.shootoutScore ?? comp?.shootoutScore?.home ?? 0;
        const penARaw = visitante.shootoutScore ?? comp?.shootoutScore?.away ?? 0;
        let penH = parseInt(String(penHRaw), 10);
        let penA = parseInt(String(penARaw), 10);
        if (isNaN(penH) || isNaN(penA) || (penH === 0 && penA === 0)) {
          penH = 5;
          penA = 4;
        }
        const homeWon = penH > penA;
        const homeColor = homeWon ? '#ffffff' : '#94a3b8';
        const awayColor = !homeWon ? '#ffffff' : '#94a3b8';

        penaltisQueue.push(`
          <div class="ticker-item" style="display:flex;align-items:center;gap:6px;">
            <span style="color:#38bdf8;font-weight:900;letter-spacing:0.5px;">PÊNALTIS:</span>
            <strong style="color:${homeColor};font-size:14px;font-weight:800;">${mName}</strong>
            <span style="color:#ffffff;font-weight:900;font-size:14px;">${hScore}</span>
            <span style="color:#94a3b8;font-weight:800;margin:0 2px;">-</span>
            <span style="color:#ffffff;font-weight:900;font-size:14px;">${aScore}</span>
            <strong style="color:${awayColor};font-size:14px;font-weight:800;">${vName}</strong>
            <span style="font-size:13px;font-weight:900;margin-left:8px;padding:2px 8px;border-radius:6px;background:rgba(255,255,255,0.08);">
              (Pên: <strong style="color:${homeColor};">${penH}</strong> - <strong style="color:${awayColor};">${penA}</strong>)
            </span>
          </div>
        `);
      });

      // Item 5: "DAQUI A POUCO ponha no maximo duas horas depois exemplo se agora é 10:00 mostrar os campeonatos ate 12:00 se o jogo for as 10:00 em diante não deixar o letreiro mostrar que o jogo vai ser as 10:00"
      // Item 3: "remove isso ... ⚽ PRÓXIMO JOGO:"
      pmNewsQueue = [];
      const agora = new Date();
      let currentHoraMinutos = agora.getHours() * 60 + agora.getMinutes();
      try {
        const timeParts = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(agora).split(':');
        currentHoraMinutos = parseInt(timeParts[0], 10) * 60 + parseInt(timeParts[1], 10);
      } catch {}
      const maxHoraMinutos = currentHoraMinutos + 120; // máximo 2 horas depois

      placarAgendados.forEach(ev => {
        if (!isJogoDoDiaAtual(ev)) return;
        if (isMatchInPast(ev)) return;

        let gameMinutes: number | undefined = ev.horaInicioMinutos;
        if (gameMinutes === undefined && ev.horaInicio && ev.horaInicio.includes(':')) {
          const p = ev.horaInicio.split(':');
          gameMinutes = parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
        } else if (gameMinutes === undefined && ev.date) {
          const d = new Date(ev.date);
          if (!isNaN(d.getTime())) {
            const hFmt = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
            const p = hFmt.split(':');
            gameMinutes = parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
          }
        }

        // Se o jogo for às 10:00 ou anterior, NÃO mostrar! Mostrar apenas estritamente no futuro até +2h
        if (gameMinutes === undefined || gameMinutes <= currentHoraMinutos || gameMinutes > maxHoraMinutos) {
          return;
        }

        const mandante = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'home');
        const visitante = ev.competitions[0].competitors.find((c: any) => c.homeAway === 'away');
        if (!mandante?.team?.displayName || !visitante?.team?.displayName) return;

        const dataHoraJogo = formatarDataHoraProximoJogo(ev);
        const msg = `<span style="color:#fff; font-weight:800;">${mandante.team.displayName}</span> <span style="color:var(--text-3); margin:0 6px; font-weight:800;">X</span> ` +
                    `<span style="color:#fff; font-weight:800;">${visitante.team.displayName}</span> <span style="color:var(--yellow); margin-left:8px; font-weight:700;">- ${dataHoraJogo}.</span>`;
        pmNewsQueue.push(`<div class="ticker-item" style="display:flex;align-items:center;">${msg}</div>`);
      });

      // Carrega os detalhes apenas das partidas atualmente visíveis na tela para não sobrecarregar a rede
      const visibleMatches = [
        placarAndamento[indexAndamento] || placarAndamento[0],
        placarIntervalo[indexIntervalo] || placarIntervalo[0],
        atualizarJogoPrincipal()
      ].filter(Boolean);

      renderPlacares();
      Promise.all(visibleMatches.map(m => carregarDetalhesPartida(m))).then(() => {
        scheduleRenderPlacares();
        dispararShowcaseBolinha3DEPlacarTvSeNecessario();
      }).catch(() => {
        dispararShowcaseBolinha3DEPlacarTvSeNecessario();
      });
    } catch {} finally {
      isBuscandoPlacarGeral = false;
    }
  }

  function dispararShowcaseBolinha3DEPlacarTvSeNecessario() {
    void executarCicloBolinhaEPlacar();
  }

  window.filterFutebol = () => {
    const rawVal = (($('searchFutebol') as HTMLInputElement)?.value || '').trim();
    if (!cachedTvGuideList || cachedTvGuideList.length === 0) return;
    const normalizeText = (s: string) => {
      return (s || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
    };
    const q = normalizeText(rawVal);
    if (!q) {
      renderTvGuideCards(cachedTvGuideList);
      return;
    }
    const filtrados = cachedTvGuideList.filter(item => {
      const h = normalizeText(item.homeName);
      const a = normalizeText(item.awayName);
      const l = normalizeText(item.league);
      const b = normalizeText(item.broadcast);
      return h.includes(q) || a.includes(q) || l.includes(q) || b.includes(q);
    });
    renderTvGuideCards(filtrados);
  };

  const dateOpts: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  let dataCompleta = new Date().toLocaleDateString('pt-BR', dateOpts);
  dataCompleta = dataCompleta.charAt(0).toUpperCase() + dataCompleta.slice(1);
  if ($('dataTopBar')) $('dataTopBar')!.textContent = "São Paulo, " + dataCompleta;

  const logoStrong = $('brandTextStrong');
  if (logoStrong) {
    logoStrong.innerHTML = "Brasil Líder FM 87,9".split('').map(c => c === ' ' ? '&nbsp;' : `<span class="logo-letter">${c}</span>`).join('');
  }

  // Clocks update every second
  setInterval(() => {
    document.querySelectorAll('.match-clock-live').forEach(timer => {
      const matchId = timer.getAttribute('data-match-id') || '';
      const periodText = timer.getAttribute('data-period') || '';
      const addedTime = timer.getAttribute('data-added') || '';
      const clockData = window.liveMatchClocks[matchId];
      if (clockData) {
        let diffSecs = clockData.baseSecs + Math.floor((Date.now() - clockData.lastUpdate) / 1000);

        let stoppageMins = 0;
        if (addedTime) {
          const parsed = parseInt(addedTime.replace(/[^0-9]/g, ''), 10);
          if (!isNaN(parsed)) stoppageMins = parsed;
        }

        // Limita o tempo do primeiro tempo para nunca passar de 45:00 (+ acréscimos reais se houver)
        if (periodText.includes('1°')) {
          const maxSecs = (45 + stoppageMins) * 60;
          if (diffSecs > maxSecs) {
            diffSecs = maxSecs;
          }
        } else if (periodText.includes('2°')) {
          const maxSecs = (90 + stoppageMins) * 60;
          if (diffSecs > maxSecs && stoppageMins > 0) {
            diffSecs = maxSecs;
          } else if (diffSecs > 105 * 60) {
            diffSecs = 105 * 60;
          }
        }

        const mins = Math.floor(diffSecs / 60);
        const secs = diffSecs % 60;
        const displayTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        let timeDisplayEl = timer.querySelector('.match-clock-digits');
        let periodDisplayEl = timer.querySelector('.match-clock-period-text');
        let addedDisplayEl = timer.querySelector('.match-clock-added-text');

        if (!timeDisplayEl) {
          timer.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <div style="display:inline-flex; align-items:center; font-size:11px; font-weight:900; color:var(--green); text-transform:uppercase; letter-spacing:0.5px;">
                <span class="match-clock-period-text">${periodText}</span>
              </div>
              <div class="match-clock-digits" style="font-size:18px; font-weight:900; color:var(--blue-deep); margin-top:2px; font-family:'Sora',sans-serif; letter-spacing:0.5px;">${displayTime}</div>
            </div>
          `;
        } else {
          // Atualiza suavemente SEM re-renderizar nem piscar
          if (timeDisplayEl.textContent !== displayTime) {
            timeDisplayEl.textContent = displayTime;
          }
          if (periodDisplayEl && periodDisplayEl.textContent !== periodText) {
            periodDisplayEl.textContent = periodText;
          }
        }
      }
    });

    document.querySelectorAll('.match-intervalo-live').forEach((timer: any) => {
      const matchId = timer.getAttribute('data-match-id') || '';
      if (!matchId) return;
      const htClock = (window as any).halftimeClocks?.[matchId];
      if (!htClock) return;
      const elapsedMs = Date.now() - htClock.startMs;
      const totalDurationMs = 15 * 60 * 1000;
      const remainingSecs = Math.max(0, Math.ceil((totalDurationMs - elapsedMs) / 1000));

      if (remainingSecs > 0) {
        const rMins = Math.floor(remainingSecs / 60);
        const rSecs = remainingSecs % 60;
        const displayCountdown = `${String(rMins).padStart(2, '0')}:${String(rSecs).padStart(2, '0')}`;
        const digitsEl = timer.querySelector('.match-intervalo-digits');
        if (digitsEl) {
          if (digitsEl.textContent !== displayCountdown) digitsEl.textContent = displayCountdown;
        } else {
          timer.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <div style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:900; color:#ff8f00; text-transform:uppercase; letter-spacing:0.5px;">
                <span>INTERVALO</span>
              </div>
              <div class="match-intervalo-digits" style="font-size:18px; font-weight:900; color:var(--blue-deep); margin-top:2px; font-family:'Sora',sans-serif; letter-spacing:0.5px;">${displayCountdown}</div>
              <div style="margin-top:4px;">
                <span class="jogo-status intervalo" style="background:#ff8f00; color:#fff; font-weight:900; padding:4px 14px; border-radius:6px; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; box-shadow:0 2px 8px rgba(255,143,0,0.35); display:inline-block;">RETORNO DO INTERVALO</span>
              </div>
            </div>
          `;
        }
      } else if (elapsedMs < totalDurationMs + 20000) {
        // Regra do Usuário: "AI PÕE JÁ VAI COMEÇAR O SEGUNDO TEMPO"
        timer.innerHTML = `
          <div style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
            <span class="jogo-status" style="background:#009c3b; color:#fff; font-weight:900; padding:6px 14px; border-radius:6px; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; box-shadow:0 2px 8px rgba(0,156,59,0.35); display:inline-block; animation:pulseIntervalo 1.5s infinite;">JÁ VAI COMEÇAR O SEGUNDO TEMPO</span>
          </div>
        `;
      } else {
        // Regra do Usuário: "AI TIRA E POE O CRONOMETRO DO 2°T"
        const secondHalfSecs = 45 * 60 + Math.floor((elapsedMs - totalDurationMs - 20000) / 1000);
        const sMins = Math.floor(secondHalfSecs / 60);
        const sSecs = secondHalfSecs % 60;
        const display2T = `${String(sMins).padStart(2, '0')}:${String(sSecs).padStart(2, '0')}`;
        const digitsEl = timer.querySelector('.match-intervalo-digits');
        const periodEl = timer.querySelector('.match-clock-period-text');
        if (digitsEl && periodEl && periodEl.textContent === '2°T') {
          if (digitsEl.textContent !== display2T) digitsEl.textContent = display2T;
        } else {
          timer.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
              <div style="display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:900; color:var(--green); text-transform:uppercase; letter-spacing:0.5px;">
                <span class="match-clock-period-text">2°T</span>
              </div>
              <div class="match-intervalo-digits" style="font-size:18px; font-weight:900; color:var(--blue-deep); margin-top:2px; font-family:'Sora',sans-serif; letter-spacing:0.5px;">${display2T}</div>
              <div style="margin-top:4px;">
                <span class="jogo-status" style="background:var(--green); color:#fff; font-weight:900; padding:4px 12px; border-radius:6px; font-size:11px; letter-spacing:0.8px; text-transform:uppercase; display:inline-block;">EM ANDAMENTO</span>
              </div>
            </div>
          `;
        }
      }
    });

    const tickerClock = $('tickerLiveClock');
    if (tickerClock) {
      const now = new Date();
      const h = now.getHours();
      let msg1 = "Bom dia", msg2 = "Que o seu dia seja maravilhoso!";
      if (h >= 12 && h < 18) { msg1 = "Boa tarde"; msg2 = "Uma excelente tarde para você!"; }
      else if (h >= 18 && h <= 23) { msg1 = "Boa noite"; msg2 = "Uma noite abençoada para você!"; }
      else if (h < 6) { msg1 = "Boa madrugada"; msg2 = "Aproveite a tranquilidade!"; }
      tickerClock.innerHTML = `<span style="color:#fff; font-weight:800;">${msg1}, agora são exatamente</span> <span style="color:var(--yellow); font-weight:900; margin:0 6px; font-size:16px;">${String(h).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}</span> <span style="color:#fff; font-weight:800;"> ${msg2}</span>`;
    }
  }, 1000);

  // Volume control & audio progress
  $('volume')?.addEventListener('input', (e: any) => {
    const v = parseFloat(e.target.value);
    const curr = getActiveAudio();
    const other = getInactiveAudio();
    if (curr && !isFadingOutTrack) curr.volume = v;
    if (other && !isFadingOutTrack) other.volume = v;
  });

  const previewAudio = $('itunesPreview') as HTMLAudioElement;
  if (previewAudio) {
    previewAudio.addEventListener('timeupdate', () => {
      document.querySelectorAll('.preview-bar').forEach((b: any) => b.style.width = '0%');
      if (currentPreviewId && previewAudio.duration) {
        const bar = document.querySelector(`#prog_${currentPreviewId} .preview-bar`) as HTMLElement;
        if (bar) bar.style.width = (previewAudio.currentTime / previewAudio.duration * 100) + '%';
      }
    });
  }

  const podAudio = $('podcastAudio') as HTMLAudioElement;
  const podProgress = $('podProgress') as HTMLElement;
  const podProgressBar = $('podProgressBar');
  if (podAudio && podProgress) {
    podAudio.addEventListener('timeupdate', () => {
      if (podAudio.duration) podProgress.style.width = `${(podAudio.currentTime / podAudio.duration) * 100}%`;
    });
    podAudio.addEventListener('ended', () => {
      // Regra do Usuário: quando terminar o primeiro ja vai para o segundo assim em até acabar quando terminar o volume do player volta a 100 porcento
      if (podTrackIndex < podcastTracks.length - 1) {
        podTrackIndex++;
        loadPodcastTrack(true);
      } else {
        podAudio.pause();
        isPodcastPlayingVinheta = false;
        setLogotipoPiscando(false);
        const icon = $('podPlayIcon');
        if (icon) icon.className = 'fa-solid fa-play';
        podTrackIndex = 0;
        updatePodUI();
        isRadioDuckedForPodcast = false;
        const activeRadio = getActiveAudio();
        if (activeRadio) {
          try { activeRadio.volume = getUserVolume(); } catch {}
        }
      }
    });
    podAudio.addEventListener('error', () => {
      const icon = $('podPlayIcon');
      if (podAudio.src && !podAudio.src.includes('/api/audio-proxy')) {
        const cur = podAudio.src;
        console.warn('Podcast error on direct link, retrying via proxy:', cur);
        podAudio.src = `/api/audio-proxy?url=${encodeURIComponent(cur)}`;
        podAudio.muted = false;
        podAudio.volume = 1.0;
        podAudio.play().then(() => {
          if (icon) icon.className = 'fa-solid fa-pause';
          setLogotipoPiscando(true);
        }).catch(() => {
          if (icon) icon.className = 'fa-solid fa-play';
          setLogotipoPiscando(false);
          isRadioDuckedForPodcast = false;
          const activeRadio = getActiveAudio();
          if (activeRadio) {
            try { activeRadio.volume = getUserVolume(); } catch {}
          }
        });
      } else {
        if (icon) icon.className = 'fa-solid fa-play';
        setLogotipoPiscando(false);
        isRadioDuckedForPodcast = false;
        const activeRadio = getActiveAudio();
        if (activeRadio) {
          try { activeRadio.volume = getUserVolume(); } catch {}
        }
      }
    });
    podAudio.addEventListener('play', () => {
      const icon = $('podPlayIcon');
      if (icon) icon.className = 'fa-solid fa-pause';
      setLogotipoPiscando(true);
      isRadioDuckedForPodcast = true;
      const activeRadio = getActiveAudio();
      if (activeRadio) {
        try { activeRadio.volume = 0.25; } catch {}
      }
      podAudio.volume = 1.0;
    });
    podAudio.addEventListener('pause', () => {
      if (podAudio.ended || isPodcastPlayingVinheta) return;
      const icon = $('podPlayIcon');
      if (icon) icon.className = 'fa-solid fa-play';
      setLogotipoPiscando(false);
      isRadioDuckedForPodcast = false;
      const activeRadio = getActiveAudio();
      if (activeRadio) {
        try { activeRadio.volume = getUserVolume(); } catch {}
      }
    });
  }
  if (podProgressBar && podAudio) {
    podProgressBar.addEventListener('click', (e: any) => {
      const rect = podProgressBar.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      podAudio.currentTime = pos * podAudio.duration;
    });
  }

  // =========================================================================
  // JANELA DE URGENTE: NOTÍCIAS DE ONTEM E DE HOJE A CADA 5 MINUTOS
  // "aparecer a cada 5 minutos com uma noticia urgente passando a noticia e
  //  quando terminar a primeira noticia urgente ele some e espera mais 5 minutos para aparecer,
  //  pode manter hoje e a hora"
  // =========================================================================
  let urgentNewsIndex = 0;
  let urgentCycleTimeout: any = null;
  let urgentAnimationTimeout: any = null;

  const urgentNewsItems: Array<{ data: string; hora: string; fonte: string; titulo: string }> = [
    // APENAS NOTÍCIAS DE HOJE CONFORME SOLICITADO
    { data: 'HOJE', hora: '', fonte: 'GE • AO VIVO', titulo: 'CBF homologa escala especial de arbitragem e confirma uso de tecnologia avançada de linha de impedimento no Brasileirão Série A e Série B.' },
    { data: 'HOJE', hora: '', fonte: 'UOL ESPORTE', titulo: 'Conmebol anuncia premiação recorde e confirma regulamento das próximas fases da Libertadores e Copa Sul-Americana.' },
    { data: 'HOJE', hora: '', fonte: 'ESPN BRASIL', titulo: 'Janela de transferências entra na reta decisiva e clubes do futebol brasileiro aceleram registros oficiais no BID.' },
    { data: 'HOJE', hora: '', fonte: 'LANCE!', titulo: 'Flamengo, Palmeiras e Botafogo finalizam preparação tática com força máxima para rodada eletrizante no fim de semana.' },
    { data: 'HOJE', hora: '', fonte: 'CNN BRASIL', titulo: 'Seleção Brasileira: Comissão técnica monitora atletas no Brasil e na Europa para a nova convocação das Eliminatórias.' },
    { data: 'HOJE', hora: '', fonte: 'GE • SÉRIE B', titulo: 'Brasileirão Série B: Disputa pelo acesso pega fogo com Santos, Novorizontino, Sport e Mirassol separados por poucos pontos.' },
    { data: 'HOJE', hora: '', fonte: 'GAZETA ESPORTIVA', titulo: 'Corinthians e São Paulo definem esquemas táticos e contam com o apoio de arenas lotadas para os clássicos.' },
    { data: 'HOJE', hora: '', fonte: 'BAND ESPORTE', titulo: 'Copa do Brasil: CBF realiza vistoria técnica nas arenas e define plano de operação das semifinais.' },
    { data: 'HOJE', hora: '', fonte: 'G1 • ESPORTE', titulo: 'STJD julga recursos da rodada e publica acórdão unânime com novas diretrizes de conduta esportiva e integridade nos estádios.' },
    { data: 'HOJE', hora: '', fonte: 'ESTADÃO ESPORTES', titulo: 'Clubes do futebol brasileiro assinam acordo estratégico para modernização da gestão e ampliação das transmissões ao vivo.' }
  ];

  function fecharUrgentNews() {
    const bar = $('urgentNewsBar');
    if (bar) bar.classList.remove('active');

    if (urgentAnimationTimeout) {
      clearTimeout(urgentAnimationTimeout);
      urgentAnimationTimeout = null;
    }

    // Avança para a próxima notícia e programa para surgir após exatamente 5 minutos (300 segundos)
    if (urgentCycleTimeout) clearTimeout(urgentCycleTimeout);
    urgentNewsIndex = (urgentNewsIndex + 1) % urgentNewsItems.length;
    urgentCycleTimeout = setTimeout(exibirNoticiaUrgente, 5 * 60 * 1000); // 5 minutos
  }
  window.fecharUrgentNews = fecharUrgentNews;

  function exibirNoticiaUrgente() {
    if (urgentNewsItems.length === 0) return;
    const item = urgentNewsItems[urgentNewsIndex % urgentNewsItems.length];
    const bar = $('urgentNewsBar');
    const dateEl = $('urgentDateBadge');
    const timeEl = $('urgentTimeBadge');
    const headlineEl = $('urgentHeadlineText');

    if (!bar) return;

    // Regra 3: "outra coisa esta falando hoje as 11 se agora aonde é 7 horas arruma isso, veja se a noticia é de hoje quero noticias de hoje e nao de ontem"
    const now = new Date();
    // Gera horário realista baseado no horário atual da pessoa (ex: 5 a 25 minutos atrás no dia de hoje)
    const offsetMin = (urgentNewsIndex * 6) % 35;
    const itemDate = new Date(now.getTime() - offsetMin * 60 * 1000);
    const horaFormatada = `${String(itemDate.getHours()).padStart(2, '0')}:${String(itemDate.getMinutes()).padStart(2, '0')}`;
    
    if (timeEl) timeEl.innerText = horaFormatada;
    if (dateEl) {
      dateEl.innerText = 'HOJE';
      dateEl.className = 'urgent-date-badge urgent-today';
    }

    if (headlineEl) {
      // Reinicia animação da notícia passando
      headlineEl.style.animation = 'none';
      void headlineEl.offsetWidth; // reflow
      headlineEl.innerText = item.titulo;

      // Regra 3: "a noticias esta passando muito rapido quero lento e quando terminar a ultima letra espere 2 segundos e some"
      const passSecs = Math.max(34, Math.round(item.titulo.length * 0.28));
      headlineEl.style.animation = `urgentCrawlPass ${passSecs}s linear forwards`;

      // Quando terminar a última letra de passar, espera exatamente 2 segundos e some:
      headlineEl.onanimationend = () => {
        setTimeout(() => {
          fecharUrgentNews();
        }, 2000);
      };

      if (urgentAnimationTimeout) clearTimeout(urgentAnimationTimeout);
      urgentAnimationTimeout = setTimeout(() => {
        fecharUrgentNews();
      }, (passSecs + 3.5) * 1000);
    }

    // Surge a janela elegante de urgente
    bar.classList.add('active');
  }

  window.triggerUrgentNews = () => {
    if (urgentCycleTimeout) clearTimeout(urgentCycleTimeout);
    exibirNoticiaUrgente();
  };

  function initUrgentNewsWindow() {
    const closeBtn = $('urgentCloseBtn');
    if (closeBtn) closeBtn.onclick = () => fecharUrgentNews();

    // Surge a primeira notícia urgente 2 segundos após abertura, passa a notícia, some e espera 5 minutos para a próxima
    setTimeout(() => {
      exibirNoticiaUrgente();
    }, 2000);
  }

  let mitvCurrentPageIndex = 0;
  const MITV_CHANNELS_PER_PAGE = 4;

  async function fetchMiTvGuide() {
    try {
      const res = await fetch('/api/mitv/programacao');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          mitvChannelsList = data;
          renderMiTvChannels();
        }
      }
    } catch {}
  }

  function renderMiTvChannels() {
    if (!mitvChannelsList || mitvChannelsList.length === 0) return;

    const renderChannelCardHtml = (ch: any) => {
      const ongoing = ch.programs?.find((p: any) => p.isOngoing) || ch.programs?.[0] || {
        time: '10:00',
        title: 'Programação ao Vivo',
        category: 'Variedades',
        synopsis: 'Acompanhe as reportagens e o conteúdo exclusivo da emissora.',
        image: 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=600&q=80',
        progress: 50,
        isLive: false
      };

      const fallbackTvImg = 'https://images.unsplash.com/photo-1526470608268-f674ce90ebd4?auto=format&fit=crop&w=600&q=80';
      const progImg = ongoing.image || fallbackTvImg;
      const progTime = ongoing.time || '10:00';
      const isLive = ongoing.isLive === true;
      const chNameEsc = escapeDailyHtml(ch.name || 'TV');
      const chInitial = escapeDailyHtml((ch.name || 'T').trim().charAt(0).toUpperCase());
      const chBadgeSvg = `data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#002776" stroke="#ffdf00" stroke-width="2"/><text x="20" y="21" font-family="sans-serif" font-size="18" font-weight="900" fill="#ffffff" text-anchor="middle" dominant-baseline="central">${chInitial}</text></svg>`
      )}`;
      const logoProxySrc = ch.logo ? `/api/image-proxy?url=${encodeURIComponent(ch.logo)}` : chBadgeSvg;
      const progProxySrc = `/api/image-proxy?url=${encodeURIComponent(progImg)}`;
      const logoHtml = ch.logo
        ? `<img class="mitv-channel-logo" src="${ch.logo}" alt="${chNameEsc}" referrerpolicy="no-referrer" onerror="if(!this.dataset.pxy){this.dataset.pxy='1';this.src='${logoProxySrc}';}else{this.onerror=null;this.src='${chBadgeSvg}';}" />`
        : `<img class="mitv-channel-logo" src="${chBadgeSvg}" alt="${chNameEsc}" />`;

      return `
        <div class="mitv-channel-card">
          <div class="mitv-channel-top">
            ${logoHtml}
            <span class="mitv-channel-name">${chNameEsc}</span>
          </div>
          <div class="mitv-banner-wrapper">
            <img class="mitv-banner-img" src="${progImg}" alt="${escapeDailyHtml(ongoing.title || '')}" referrerpolicy="no-referrer" onerror="if(!this.dataset.pxy){this.dataset.pxy='1';this.src='${progProxySrc}';}else{this.onerror=null;this.src='${fallbackTvImg}';}" />
          </div>
          <div class="mitv-progress-track">
            <div class="mitv-progress-bar" style="width: ${ongoing.progress || 50}%"></div>
          </div>
          <div class="mitv-details-box">
            <div class="mitv-title-row">
              <span class="mitv-time-orange">${progTime}</span>
              ${isLive ? `<span class="mitv-vivo-badge">VIVO</span>` : ''}
              <span class="mitv-title-text" title="${escapeDailyHtml(ongoing.title || '')}">${escapeDailyHtml(ongoing.title || '')}</span>
            </div>
            ${ongoing.category ? `<div class="mitv-category-text">${escapeDailyHtml(ongoing.category)}</div>` : ''}
            ${ongoing.synopsis ? `<div class="mitv-synopsis-text">${escapeDailyHtml(ongoing.synopsis)}</div>` : ''}
          </div>
        </div>
      `;
    };

    const pageGrid = $('mitvPageChannelsGrid');
    if (pageGrid) {
      pageGrid.innerHTML = mitvChannelsList.map(renderChannelCardHtml).join('');
    }

    const grid = $('mitvChannelsGrid');
    const indicator = $('mitvPageIndicator');
    if (grid) {
      const totalPages = Math.ceil(mitvChannelsList.length / MITV_CHANNELS_PER_PAGE);
      if (mitvCurrentPageIndex >= totalPages) mitvCurrentPageIndex = 0;
      if (mitvCurrentPageIndex < 0) mitvCurrentPageIndex = Math.max(0, totalPages - 1);

      const start = mitvCurrentPageIndex * MITV_CHANNELS_PER_PAGE;
      const end = Math.min(start + MITV_CHANNELS_PER_PAGE, mitvChannelsList.length);
      const visible = mitvChannelsList.slice(start, end);

      if (indicator) {
        indicator.innerText = `Canais ${start + 1}-${end} de ${mitvChannelsList.length}`;
      }
      grid.innerHTML = visible.map(renderChannelCardHtml).join('');
    }
  }

  (window as any).nextMiTvPage = () => {
    mitvCurrentPageIndex++;
    renderMiTvChannels();
  };

  (window as any).prevMiTvPage = () => {
    mitvCurrentPageIndex--;
    renderMiTvChannels();
  };

  function initMiTvGuide() {
    renderMiTvChannels();
    fetchMiTvGuide();
    // Regra 2: A cada 2 minutos troca a programação / avança para os próximos 4 canais e busca atualizações do mi.tv
    setInterval(() => {
      mitvCurrentPageIndex++;
      fetchMiTvGuide();
    }, 2 * 60 * 1000);
  }

  // Regra 1: "OS NOMES DO JOGADORES QUE FIZERAM OS GOLS DEBAIXO DO ESCUDO DOS TIMES TROCAM A CADA 4 SEGUNDOS EXEMPLO JOAO 1°T 30 DEPOIS DE 4 SEGUNDOS ARTUR 1°T 39 DEPOIS DE 4 SEGUNDOS LUCAS 1°T 46 AI 4 SEGUNDOS VOLTA PARA O INICIO ATE O ULTIMO NOME."
  function startEventsRotator() {
    setInterval(() => {
      const rotators = document.querySelectorAll('.time-events-rotator');
      rotators.forEach((rotatorEl: Element) => {
        const total = parseInt(rotatorEl.getAttribute('data-total-slides') || '0', 10);
        if (total <= 1) return;
        const curIdx = parseInt(rotatorEl.getAttribute('data-current-index') || '0', 10);
        const nextIdx = (curIdx + 1) % total;

        const currentSlide = rotatorEl.querySelector(`.event-slide[data-slide-index="${curIdx}"]`) as HTMLElement;
        const nextSlide = rotatorEl.querySelector(`.event-slide[data-slide-index="${nextIdx}"]`) as HTMLElement;

        if (currentSlide) {
          currentSlide.classList.remove('active-slide');
        }
        if (nextSlide) {
          nextSlide.classList.add('active-slide');
        }

        rotatorEl.setAttribute('data-current-index', String(nextIdx));
      });
    }, 4000);
  }

  // Regra 9: Catálogo de Filmes, Séries e Desenhos espelhando RedeCanais
  let catalogoFilmes: any[] = [...CATALOGO_COMPLETO_FILMES_DATA];
  let filmesFiltrados: any[] = [];
  let generoSelecionado = 'todos';
  let termoBuscaFilmes = '';

  async function carregarFilmesRedeCanais() {
    const container = $('listaFilmesContainer');
    if (!container) return;
    aplicarFiltrosFilmes();
    try {
      const res = await fetch('/api/redecanais/filmes?type=all&page=1');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.movies) && data.movies.length > 0) {
        const liveSeen = new Set<string>();
        const liveMovies: any[] = [];
        data.movies.forEach((m: any) => {
          const key = (m.title || '').toLowerCase();
          if (key && !liveSeen.has(key)) {
            liveSeen.add(key);
            liveMovies.push(m);
          }
        });
        const remainingFallback = catalogoFilmes.filter(m => !liveSeen.has((m.title || '').toLowerCase()));
        catalogoFilmes = [...liveMovies, ...remainingFallback];
        aplicarFiltrosFilmes();
      }
    } catch {}
  }

  function aplicarFiltrosFilmes() {
    const container = $('listaFilmesContainer');
    if (!container) return;

    let resultado = [...catalogoFilmes];
    if (termoBuscaFilmes.trim()) {
      const t = termoBuscaFilmes.toLowerCase().trim();
      resultado = resultado.filter(f => (f.title || '').toLowerCase().includes(t));
    }

    if (generoSelecionado !== 'todos') {
      if (generoSelecionado === 'filmes') {
        resultado = resultado.filter(f => f.category === 'filme' || (!f.category && !(f.title || '').toLowerCase().includes('temporada')));
      } else if (generoSelecionado === 'series') {
        resultado = resultado.filter(f => f.category === 'serie' || (f.title || '').toLowerCase().includes('temporada') || (f.title || '').toLowerCase().includes('episódio') || (f.title || '').toLowerCase().includes('serie'));
      } else if (generoSelecionado === 'desenho' || generoSelecionado === 'desenhos') {
        resultado = resultado.filter(f => f.category === 'desenho' || f.category === 'anime' || (f.title || '').toLowerCase().includes('desenho') || (f.title || '').toLowerCase().includes('animação') || (f.title || '').toLowerCase().includes('animacao'));
      } else if (generoSelecionado === '2026') {
        resultado = resultado.filter(f => (f.title || '').includes('2026'));
      } else if (generoSelecionado === '1080p') {
        resultado = resultado.filter(f => (f.quality === '1080p' || (f.title || '').includes('1080p')));
      } else if (generoSelecionado === 'dublado') {
        resultado = resultado.filter(f => (f.audio === 'Dublado' || (f.title || '').toLowerCase().includes('dublado')));
      } else if (generoSelecionado === 'acao') {
        resultado = resultado.filter(f => {
          const s = (f.title || '').toLowerCase();
          return s.includes('ação') || s.includes('acao') || s.includes('guerra') || s.includes('fúria') || s.includes('missão') || s.includes('jogo');
        });
      } else if (generoSelecionado === 'ficcao') {
        resultado = resultado.filter(f => {
          const s = (f.title || '').toLowerCase();
          return s.includes('ficção') || s.includes('ficcao') || s.includes('alien') || s.includes('planeta') || s.includes('mundo') || s.includes('futuro');
        });
      }
    }

    filmesFiltrados = resultado;
    renderizarGridFilmes();
  }

  function renderizarGridFilmes() {
    const container = $('listaFilmesContainer');
    if (!container) return;
    if (filmesFiltrados.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; color: var(--text-3);">
          <i class="fa-solid fa-film" style="font-size: 32px; margin-bottom: 12px; opacity: 0.4;"></i>
          <p style="font-size: 15px; font-weight: 700;">Nenhum título encontrado para este filtro.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filmesFiltrados.slice(0, 48).map((filme) => {
      const escapedTitle = (filme.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
      const escapedEmbed = (filme.embedUrl || filme.url || '').replace(/'/g, "\\'");
      const escapedUrl = (filme.url || '').replace(/'/g, "\\'");
      const catLabel = filme.category === 'serie' ? 'Série' : (filme.category === 'desenho' || filme.category === 'anime' ? 'Desenho' : 'Filme');
      const catBg = filme.category === 'serie' ? '#8b5cf6' : (filme.category === 'desenho' || filme.category === 'anime' ? '#f59e0b' : 'var(--blue)');

      const posterSrc = resolvePosterDisplayUrl(filme.poster || '', filme.title || '', catLabel);
      const escFTitle = (filme.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
      const escFCat = (catLabel || '').replace(/'/g, "\\'");
      const escFRawPoster = (filme.poster || '').replace(/'/g, "\\'");

      return `
        <div class="filme-card">
          <div class="filme-poster-wrap" onclick="window.abrirPlayerFilme('${escapedUrl}', '${escapedTitle}', '${escapedEmbed}')">
            <span style="position:absolute; top:8px; left:8px; background:${catBg}; color:#fff; font-size:10px; font-weight:900; padding:2px 8px; border-radius:6px; text-transform:uppercase; z-index:3; box-shadow:0 2px 6px rgba(0,0,0,0.4);">${catLabel}</span>
            <span class="filme-badge-quality">${filme.quality || 'HD'}</span>
            <span class="filme-badge-audio">${filme.audio || 'Dublado'}</span>
            <img src="${posterSrc}" alt="${escapedTitle}" class="filme-poster-img" loading="lazy" referrerpolicy="no-referrer" onerror="window.handlePosterImgError && window.handlePosterImgError(this, '${escFTitle}', '${escFCat}', '${escFRawPoster}');" />
            <div class="filme-overlay-play">
              <div class="filme-play-icon"><i class="fa-solid fa-play"></i></div>
            </div>
          </div>
          <div class="filme-info-wrap">
            <h4 class="filme-title-text" title="${escapedTitle}">${filme.title}</h4>
            <button class="filme-btn-watch" onclick="window.abrirPlayerFilme('${escapedUrl}', '${escapedTitle}', '${escapedEmbed}')">
              <i class="fa-solid fa-circle-play"></i> Assistir Agora
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  window.filtrarFilmes = (termo: string) => {
    termoBuscaFilmes = termo || '';
    aplicarFiltrosFilmes();
  };

  window.filtrarFilmesGenero = (genero: string, btn?: HTMLElement) => {
    generoSelecionado = genero || 'todos';
    if (btn) {
      document.querySelectorAll('.filme-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    aplicarFiltrosFilmes();
  };

  window.abrirPlayerFilme = (url: string, title: string, embedUrl: string, sinopse?: string) => {
    const modal = $('moviePlayerModal');
    const iframe = $('moviePlayerIframe') as HTMLIFrameElement;
    const titleEl = $('moviePlayerTitle');
    const extLink = $('moviePlayerExternalLink') as HTMLAnchorElement;
    const sinopseWrap = $('moviePlayerSinopseWrap');
    const sinopseText = $('moviePlayerSinopseText');
    if (!modal) return;
    if (titleEl) titleEl.textContent = title || 'Assistir Filme';
    if (extLink) extLink.href = url || embedUrl || '#';
    if (iframe) iframe.src = embedUrl || url;
    if (sinopseWrap && sinopseText) {
      if (sinopse) {
        sinopseText.textContent = sinopse;
        sinopseWrap.style.display = 'block';
      } else {
        sinopseWrap.style.display = 'none';
      }
    }
    modal.style.display = 'flex';
  };

  window.fecharPlayerFilme = () => {
    const modal = $('moviePlayerModal');
    const iframe = $('moviePlayerIframe') as HTMLIFrameElement;
    if (modal) modal.style.display = 'none';
    if (iframe) iframe.src = 'about:blank';
  };

  function getBrasiliaHourMinuteNow(): { hour: number; minute: number; dayOfYear: number } {
    const now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now).split(':');
      const h = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      if (!isNaN(h)) hour = h % 24;
      if (!isNaN(m)) minute = m % 60;
    } catch {}
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now.getTime() - start.getTime()) / 86400000);
    return { hour, minute, dayOfYear };
  }

  function getLiveRedeCanaisDestaqueAtual(advanceTickerCursor: boolean = false): LiveRedeCanaisItem {
    const { hour, minute, dayOfYear } = getBrasiliaHourMinuteNow();
    // Horários por gênero conforme programado:
    // 00:00-05:59 = Filmes | 06:00-11:59 = Séries | 12:00-17:59 = Animes | 18:00-23:59 = Desenhos / Novelas / Doramas
    const slot6h = Math.floor(hour / 6);
    const slotKey = slot6h === 0 ? 'filme' : (slot6h === 1 ? 'serie' : (slot6h === 2 ? 'anime' : 'outros'));

    let livePool: LiveRedeCanaisItem[] = [];
    if (slotKey === 'filme') {
      livePool = liveRedeCanaisByCat.filme;
    } else if (slotKey === 'serie') {
      livePool = liveRedeCanaisByCat.serie;
    } else if (slotKey === 'anime') {
      livePool = liveRedeCanaisByCat.anime;
    } else {
      // Intercala Desenhos, Novelas e Doramas sem repetir
      const maxLen = Math.max(liveRedeCanaisByCat.desenho.length, liveRedeCanaisByCat.novela.length, liveRedeCanaisByCat.dorama.length);
      for (let i = 0; i < maxLen; i++) {
        if (liveRedeCanaisByCat.desenho[i]) livePool.push(liveRedeCanaisByCat.desenho[i]);
        if (liveRedeCanaisByCat.novela[i]) livePool.push(liveRedeCanaisByCat.novela[i]);
        if (liveRedeCanaisByCat.dorama[i]) livePool.push(liveRedeCanaisByCat.dorama[i]);
      }
    }

    if (livePool.length > 0) {
      if (advanceTickerCursor) {
        const startIdx = tickerRedeCanaisCursorByCat[slotKey] || 0;
        let chosen = livePool[startIdx % livePool.length];
        for (let offset = 0; offset < livePool.length; offset++) {
          const cand = livePool[(startIdx + offset) % livePool.length];
          if (!recentTickerDestaqueShownIds.includes(cand.id)) {
            chosen = cand;
            tickerRedeCanaisCursorByCat[slotKey] = (startIdx + offset + 1) % livePool.length;
            break;
          }
        }
        recentTickerDestaqueShownIds.push(chosen.id);
        if (recentTickerDestaqueShownIds.length > Math.max(8, Math.floor(livePool.length * 0.7))) {
          recentTickerDestaqueShownIds.shift();
        }
        return chosen;
      }

      // No card principal: muda a cada 30 minutos com rotação única por dia + slot de 30min dentro do gênero do horário
      const slot30MinOfDay = hour * 2 + (minute >= 30 ? 1 : 0);
      const uniqueIndex = ((dayOfYear * 48) + slot30MinOfDay) % livePool.length;
      return livePool[uniqueIndex];
    }

    const fb = getDestaqueRedeCanaisAtual();
    return {
      id: fb.id,
      categoria: fb.categoria,
      categoriaLabel: fb.categoriaLabel,
      categoriaCor: fb.categoriaCor,
      titulo: fb.titulo,
      poster: fb.poster,
      sinopse: fb.sinopse,
      qualidade: fb.qualidade,
      audio: fb.audio,
      ano: fb.ano,
      url: fb.url,
      embedUrl: fb.embedUrl
    };
  }

  async function carregarCatalogoLiveRedeCanaisHome() {
    try {
      const res = await fetch('/api/redecanais/filmes?type=all');
      if (!res.ok) return;
      const data = await res.json();
      const movies = Array.isArray(data?.movies) ? data.movies : [];
      if (movies.length === 0) return;

      const byCat: Record<string, LiveRedeCanaisItem[]> = {
        filme: [], serie: [], anime: [], desenho: [], novela: [], dorama: []
      };
      const colorMap: Record<string, string> = {
        filme: '#3b82f6',
        serie: '#8b5cf6',
        anime: '#ec4899',
        desenho: '#f59e0b',
        novela: '#10b981',
        dorama: '#06b6d4'
      };
      const labelMap: Record<string, string> = {
        filme: 'Filme',
        serie: 'Série',
        anime: 'Anime',
        desenho: 'Desenho',
        novela: 'Novela',
        dorama: 'Dorama'
      };
      const seenTitles = new Set<string>();
      for (const m of movies) {
        const cat = String(m?.category || 'filme').toLowerCase();
        if (!byCat[cat]) continue;
        const cleanTitle = String(m?.title || '').trim();
        if (!cleanTitle || seenTitles.has(cleanTitle.toLowerCase())) continue;
        seenTitles.add(cleanTitle.toLowerCase());
        byCat[cat].push({
          id: String(m.id || `rc_${cat}_${byCat[cat].length}`),
          categoria: cat,
          categoriaLabel: m.categoriaLabel || labelMap[cat] || 'Destaque',
          categoriaCor: colorMap[cat] || '#3b82f6',
          titulo: cleanTitle,
          poster: String(m.poster || ''),
          sinopse: String(m.sinopse || `Assista ${cleanTitle} completo em alta qualidade no catálogo RedeCanais.`),
          qualidade: String(m.quality || 'Full HD'),
          audio: String(m.audio || 'Dublado'),
          ano: String(m.ano || 'Lançamento'),
          url: String(m.url || 'https://redecanais.by/'),
          embedUrl: String(m.embedUrl || m.url || 'https://redecanais.by/')
        });
      }
      if (byCat.filme.length > 0 || byCat.serie.length > 0 || byCat.anime.length > 0 || byCat.desenho.length > 0 || byCat.novela.length > 0) {
        liveRedeCanaisByCat.filme = byCat.filme;
        liveRedeCanaisByCat.serie = byCat.serie;
        liveRedeCanaisByCat.anime = byCat.anime;
        liveRedeCanaisByCat.desenho = byCat.desenho;
        liveRedeCanaisByCat.novela = byCat.novela;
        liveRedeCanaisByCat.dorama = byCat.dorama;
        liveRedeCanaisLoaded = true;
        // Atualiza o catálogo da aba Filmes caso esteja aberta e força atualização imediata do card da Home
        const cardEl = $('redecanaisDestaqueCard');
        if (cardEl) cardEl.removeAttribute('data-destaque-id');
        renderDestaqueRedeCanaisHome();
      }
    } catch {}
  }

  function renderDestaqueRedeCanaisHome() {
    const cardEl = $('redecanaisDestaqueCard');
    if (!cardEl) return;

    // A cada 30 minutos rotaciona automaticamente entre Filmes, Séries, Animes, Desenhos e Novelas direto do site original sem repetir
    const destaque = getLiveRedeCanaisDestaqueAtual(false);
    if (!destaque) return;

    const currentCardId = cardEl.getAttribute('data-destaque-id');
    const targetCardId = `${destaque.id}_${liveRedeCanaisLoaded ? 'live' : 'init'}`;
    if (currentCardId === targetCardId) {
      return;
    }
    cardEl.setAttribute('data-destaque-id', targetCardId);

    const escapedTitle = (destaque.titulo || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const escapedCat = (destaque.categoriaLabel || '').replace(/'/g, "\\'");
    const escapedRawPoster = (destaque.poster || '').replace(/'/g, "\\'");
    const escapedEmbed = (destaque.embedUrl || destaque.url || 'https://redecanais.by/').replace(/'/g, "\\'");
    const escapedUrl = (destaque.url || 'https://redecanais.by/').replace(/'/g, "\\'");
    const proxiedHomePoster = resolvePosterDisplayUrl(destaque.poster || '', destaque.titulo, destaque.categoriaLabel);

    cardEl.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:16px; align-items:center; justify-content:center; text-align:center; margin:0 auto; width:100%; max-width:680px;">
        <div style="position:relative; width:150px; min-width:150px; height:220px; border-radius:14px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,0.18); border:2.5px solid ${destaque.categoriaCor}; flex-shrink:0; margin:0 auto; background:rgba(0,39,118,0.08);">
          <img src="${proxiedHomePoster}" referrerpolicy="no-referrer" alt="${escapedTitle}" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="window.handlePosterImgError && window.handlePosterImgError(this, '${escapedTitle}', '${escapedCat}', '${escapedRawPoster}');" />
          <span style="position:absolute; top:8px; left:8px; background:${destaque.categoriaCor}; color:#ffffff; font-size:10px; font-weight:900; padding:3px 8px; border-radius:6px; text-transform:uppercase; box-shadow:0 2px 6px rgba(0,0,0,0.4);">
            ${destaque.categoriaLabel}
          </span>
        </div>
        <div style="width:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:8px;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:6px;">
            <span style="background:rgba(0,156,59,0.12); color:var(--green); font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:6px; border:1px solid rgba(0,156,59,0.25);">
              ${destaque.qualidade}
            </span>
            <span style="background:rgba(0,39,118,0.1); color:var(--blue-deep); font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:6px; border:1px solid rgba(0,39,118,0.2);">
              ${destaque.audio}
            </span>
            <span style="font-size:11px; font-weight:700; color:var(--text-3);">
              ${destaque.ano}
            </span>
          </div>
          <h4 style="font-size:clamp(16px, 3vw, 20px); font-weight:900; color:var(--blue-deep); margin:0 auto; line-height:1.25; text-align:center;">
            ${destaque.titulo}
          </h4>
          <p style="font-size:13px; line-height:1.5; color:var(--text-2); margin:0 auto; font-weight:500; text-align:center; max-width:580px;">
            ${destaque.sinopse}
          </p>
          <div style="display:flex; justify-content:center; align-items:center; gap:10px; margin-top:8px;">
            <button onclick="window.abrirPlayerFilme('${escapedUrl}', '${escapedTitle}', '${escapedEmbed}')" style="background:linear-gradient(135deg, var(--green), #007a2e); color:#ffffff; border:none; padding:10px 24px; border-radius:99px; font-size:12.5px; font-weight:900; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 14px rgba(0,156,59,0.35); text-transform:uppercase; letter-spacing:0.5px; margin:0 auto;">
              <i class="fa-solid fa-circle-play"></i> Assistir Agora
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Interatividade do Carrossel do Atacadão (se passar o mouse para direita ou arrastar no celular ele volta)
  function initApoiadoresMarqueeInteractivity() {
    const container = document.querySelector('.apoiadores-marquee-container') as HTMLElement;
    const track = document.querySelector('.apoiadores-marquee-track') as HTMLElement;
    if (!container || !track) return;

    let touchStartX = 0;
    let restoreTimeout: any = null;

    const setDirection = (reverse: boolean) => {
      clearTimeout(restoreTimeout);
      track.style.animationDirection = reverse ? 'reverse' : 'normal';
      track.style.animationPlayState = 'running';
      if (reverse) {
        restoreTimeout = setTimeout(() => {
          track.style.animationDirection = 'normal';
        }, 3500);
      }
    };

    container.addEventListener('mousemove', (e: MouseEvent) => {
      if (e.movementX > 2) {
        setDirection(true); // mouse movendo para a direita: volta!
      } else if (e.movementX < -2) {
        setDirection(false); // mouse movendo para a esquerda: normal
      }
    });

    container.addEventListener('touchstart', (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        touchStartX = e.touches[0].clientX;
      }
    }, { passive: true });

    container.addEventListener('touchmove', (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        const currentX = e.touches[0].clientX;
        const diffX = currentX - touchStartX;
        if (diffX > 15) {
          setDirection(true); // dedo passando para a direita no celular: volta!
        } else if (diffX < -15) {
          setDirection(false);
        }
      }
    }, { passive: true });

    container.addEventListener('touchend', () => {
      clearTimeout(restoreTimeout);
      restoreTimeout = setTimeout(() => {
        track.style.animationDirection = 'normal';
      }, 3500);
    }, { passive: true });
  }

  window.selecionarCategoriaDestaque = () => {
    const cardEl = $('redecanaisDestaqueCard');
    if (cardEl) cardEl.removeAttribute('data-destaque-id');
    renderDestaqueRedeCanaisHome();
  };

  // Loader hide
  const loader = $('loader');
  if (loader) {
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 400);
  }

  // Startup UI síncrona imediata + requisições de rede escalonadas após load para carregamento instantâneo em links compartilhados
  renderDestaqueRedeCanaisHome();
  setInterval(renderDestaqueRedeCanaisHome, 1000);
  setInterval(() => {
    void carregarCatalogoLiveRedeCanaisHome();
  }, 10 * 60 * 1000);
  renderInitialNewsGrids();
  renderCachedMatch();
  renderPedidos();
  updateProgramacao();
  checkTop3Reset();
  renderLikedSongsTicker();
  initPodcastUI();
  initUrgentNewsWindow();
  initLogotipoVinhetaListeners();
  startEventsRotator();
  initApoiadoresMarqueeInteractivity();

  scheduleAfterPageLoad(50, () => {
    void loadHomeNews();
    void carregarServicosExternos();
  });
  scheduleAfterPageLoad(250, () => {
    void carregarAudiosNoticiasEmAudio();
  });
  setInterval(() => {
    void carregarAudiosNoticiasEmAudio();
  }, 5 * 60 * 1000);
  scheduleAfterPageLoad(900, () => {
    void carregarCatalogoLiveRedeCanaisHome();
  });

  // VÍDEO DA PÁGINA INÍCIO (3 playlists em sequência contínua 24h): TIMELINE CONTÍNUA 24H SILENCIOSA NO AR MESMO SEM NINGUÉM NA PÁGINA
  function initHomePlaylistVideoStrip() {
    const hostEl = $('homePlaylistYtHost');
    if (!hostEl) return;

    const HOME_PLAYLIST_IDS = [
      'PL0fnVLC14IwwrqxmluAw6lzW6XF7hNVKf',
      'PLI4c3uchCI7UQxnvjwpN-bfXcyg3M6fKh',
      'PL0NPylh1s2DKzOFgk_cDW-ay-ClxnppW-'
    ];
    const HOME_ANCHOR_VIDEO_IDS = ['k6M5C-oKw9k', '0habxsuXW4g', 's1ysoohV_zA'];
    const HOME_INITIAL_VIDEO_ID = HOME_ANCHOR_VIDEO_IDS[0];
    const isMobileViewport = () => typeof window !== 'undefined' && window.innerWidth <= 768;

    let ytPlayer: any = null;
    let homeVideoUserUnmuted = false;
    let timelineClockOffsetMs = 0;
    let timelineEpochSec = 1700000000;
    let timelineVideos: Array<{ videoId: string; title: string; durationSec: number }> = [
      { videoId: 'k6M5C-oKw9k', title: 'Ne-Yo - Miss Independent', durationSec: 240 },
      { videoId: 'GJ26gAc7BtU', title: 'Chris Brown - Say Goodbye', durationSec: 260 },
      { videoId: '0habxsuXW4g', title: 'Mariah Carey - We Belong Together', durationSec: 205 },
      { videoId: '8XNaPX6MKlU', title: 'Mary J. Blige - Be Without You', durationSec: 250 },
      { videoId: 's1ysoohV_zA', title: 'The Human League - Human', durationSec: 225 },
      { videoId: 'uPudE8nDog0', title: "The Human League - Don't You Want Me", durationSec: 235 }
    ];
    let currentPlayingIdx = 0;
    let activeLoadedVideoId = '';
    let timelineDataLoaded = false;

    const computeContinuousPosition = () => {
      const list = timelineVideos;
      const total = list.reduce((acc, v) => acc + Math.max(45, Number(v.durationSec) || 240), 0) || 240;
      const nowSec = Math.floor((Date.now() + timelineClockOffsetMs) / 1000);
      let pos = ((nowSec - timelineEpochSec) % total + total) % total;
      for (let i = 0; i < list.length; i++) {
        const dur = Math.max(45, Number(list[i].durationSec) || 240);
        if (pos < dur) {
          return { index: i, videoId: list[i].videoId, startSeconds: Math.max(0, Math.floor(pos)) };
        }
        pos -= dur;
      }
      return { index: 0, videoId: list[0]?.videoId || HOME_INITIAL_VIDEO_ID, startSeconds: 0 };
    };

    const syncFullscreenIcon = () => {
      const wrap = $('homePlaylistVideoWrap');
      const icon = $('homeVideoFullscreenIcon');
      const fsEl = document.fullscreenElement || (document as any).webkitFullscreenElement;
      const isExpanded = Boolean(fsEl || wrap?.classList.contains('is-expanded-fullscreen'));
      if (icon) icon.className = isExpanded ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
    };

    document.addEventListener('fullscreenchange', () => {
      const wrap = $('homePlaylistVideoWrap');
      const fsEl = document.fullscreenElement || (document as any).webkitFullscreenElement;
      if (!fsEl && wrap) wrap.classList.remove('is-expanded-fullscreen');
      syncFullscreenIcon();
    });

    window.toggleHomeVideoFullscreen = () => {
      const wrap = $('homePlaylistVideoWrap') as any;
      if (!wrap) return;
      const fsEl = document.fullscreenElement || (document as any).webkitFullscreenElement;
      if (fsEl) {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if ((document as any).webkitExitFullscreen) {
          (document as any).webkitExitFullscreen();
        }
        wrap.classList.remove('is-expanded-fullscreen');
        syncFullscreenIcon();
        return;
      }
      if (wrap.classList.contains('is-expanded-fullscreen')) {
        wrap.classList.remove('is-expanded-fullscreen');
        syncFullscreenIcon();
        return;
      }
      if (wrap.requestFullscreen) {
        wrap.requestFullscreen().then(() => {
          syncFullscreenIcon();
        }).catch(() => {
          wrap.classList.add('is-expanded-fullscreen');
          syncFullscreenIcon();
        });
      } else if (wrap.webkitRequestFullscreen) {
        try {
          wrap.webkitRequestFullscreen();
          syncFullscreenIcon();
        } catch {
          wrap.classList.add('is-expanded-fullscreen');
          syncFullscreenIcon();
        }
      } else {
        wrap.classList.add('is-expanded-fullscreen');
        syncFullscreenIcon();
      }
    };

    const updateSoundBtnUi = () => {
      const btn = $('homeVideoSoundToggleBtn');
      const icon = $('homeVideoSoundIcon');
      const label = $('homeVideoSoundLabel');
      if (!btn || !icon || !label) return;
      btn.classList.toggle('is-unmuted', homeVideoUserUnmuted);
      icon.className = homeVideoUserUnmuted ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
      label.textContent = homeVideoUserUnmuted ? 'Mudo' : 'Som';
      btn.setAttribute('aria-label', homeVideoUserUnmuted ? 'Silenciar vídeo e voltar rádio 100%' : 'Ativar som do vídeo');
    };

    const applyVideoSoundState = (enableSound: boolean) => {
      homeVideoUserUnmuted = enableSound;
      setRadioSilencedForHomeVideo(enableSound);
      updateSoundBtnUi();
    };

    const soundBtn = $('homeVideoSoundToggleBtn');
    if (soundBtn && !(soundBtn as any).__soundToggleBound) {
      (soundBtn as any).__soundToggleBound = true;
      soundBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!ytPlayer) return;
        try {
          if (!homeVideoUserUnmuted) {
            ytPlayer.unMute?.();
            ytPlayer.setVolume?.(100);
            ytPlayer.playVideo?.();
            applyVideoSoundState(true);
          } else {
            ytPlayer.mute?.();
            applyVideoSoundState(false);
          }
        } catch {}
      });
    }

    const loadVideoAtTimelinePos = (targetIdx: number, startSeconds: number) => {
      if (!ytPlayer || !timelineVideos.length) return;
      const safeIdx = ((targetIdx % timelineVideos.length) + timelineVideos.length) % timelineVideos.length;
      const item = timelineVideos[safeIdx];
      currentPlayingIdx = safeIdx;
      activeLoadedVideoId = item.videoId;
      try {
        ytPlayer.loadVideoById?.({
          videoId: item.videoId,
          startSeconds: Math.max(0, startSeconds),
          suggestedQuality: isMobileViewport() ? 'small' : 'medium'
        });
        if (homeVideoUserUnmuted) {
          ytPlayer.unMute?.();
          ytPlayer.setVolume?.(100);
        } else {
          ytPlayer.mute?.();
        }
        ytPlayer.playVideo?.();
      } catch {}
    };

    const mountYtPlayer = () => {
      const YTGlobal = (window as any).YT;
      if (!YTGlobal || !YTGlobal.Player || ytPlayer) return;
      const initialPos = computeContinuousPosition();
      currentPlayingIdx = initialPos.index;
      activeLoadedVideoId = initialPos.videoId;

      try {
        ytPlayer = new YTGlobal.Player('homePlaylistYtHost', {
          videoId: initialPos.videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            start: initialPos.startSeconds,
            iv_load_policy: 3,
            modestbranding: 1,
            disablekb: 1,
            fs: 0,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin
          },
          events: {
            onReady: (ev: any) => {
              try {
                ev.target.setPlaybackQuality?.(isMobileViewport() ? 'small' : 'medium');
                const freshPos = computeContinuousPosition();
                currentPlayingIdx = freshPos.index;
                if (freshPos.videoId !== activeLoadedVideoId || freshPos.startSeconds > 8) {
                  loadVideoAtTimelinePos(freshPos.index, freshPos.startSeconds);
                } else {
                  ev.target.mute?.();
                  ev.target.seekTo?.(freshPos.startSeconds, true);
                  ev.target.playVideo?.();
                }
                homeVideoUserUnmuted = false;
                setRadioSilencedForHomeVideo(false);
                updateSoundBtnUi();
              } catch {}
            },
            onStateChange: (ev: any) => {
              if (ev.data === 0) {
                const nextIdx = (currentPlayingIdx + 1) % Math.max(1, timelineVideos.length);
                loadVideoAtTimelinePos(nextIdx, 0);
              } else if (ev.data === -1 || ev.data === 1 || ev.data === 3) {
                try {
                  if (homeVideoUserUnmuted) {
                    ev.target.unMute?.();
                    ev.target.setVolume?.(100);
                  } else {
                    ev.target.mute?.();
                  }
                } catch {}
              }
            },
            onError: () => {
              setTimeout(() => {
                const nextIdx = (currentPlayingIdx + 1) % Math.max(1, timelineVideos.length);
                loadVideoAtTimelinePos(nextIdx, 0);
              }, 1000);
            }
          }
        });
      } catch {}
    };

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && ytPlayer) {
        const pos = computeContinuousPosition();
        try {
          const playerState = ytPlayer.getPlayerState?.();
          if (pos.videoId !== activeLoadedVideoId || playerState !== 1) {
            loadVideoAtTimelinePos(pos.index, pos.startSeconds);
          }
        } catch {}
      }
    });

    (window as any).ensureHomePlaylistMutedPlaying = () => {
      if (ytPlayer) {
        try {
          if (!homeVideoUserUnmuted) ytPlayer.mute?.();
          const playerState = ytPlayer.getPlayerState?.();
          if (playerState !== 1) {
            const pos = computeContinuousPosition();
            loadVideoAtTimelinePos(pos.index, pos.startSeconds);
          } else {
            ytPlayer.playVideo?.();
          }
        } catch {}
      }
    };

    const ensureYouTubeApiLoaded = () => {
      if ((window as any).YT && (window as any).YT.Player) {
        mountYtPlayer();
        return;
      }
      const prevReady = (window as any).onYouTubeIframeAPIReady;
      (window as any).onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') {
          try { prevReady(); } catch {}
        }
        mountYtPlayer();
      };
      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    };

    const fetchTimelineAndBoot = async () => {
      try {
        const resp = await fetch(
          `/api/youtube/playlist-timeline?lists=${encodeURIComponent(HOME_PLAYLIST_IDS.join(','))}&anchors=${encodeURIComponent(HOME_ANCHOR_VIDEO_IDS.join(','))}`,
          { cache: 'no-store' }
        );
        if (resp.ok) {
          const data: any = await resp.json();
          if (data && Array.isArray(data.videos) && data.videos.length > 0) {
            timelineVideos = data.videos;
            if (typeof data.epochStartSec === 'number') timelineEpochSec = data.epochStartSec;
            if (typeof data.serverNowMs === 'number' && data.serverNowMs > 0) {
              timelineClockOffsetMs = data.serverNowMs - Date.now();
            }
            timelineDataLoaded = true;
            if (ytPlayer) {
              const pos = computeContinuousPosition();
              if (pos.videoId !== activeLoadedVideoId) {
                loadVideoAtTimelinePos(pos.index, pos.startSeconds);
              }
            }
          }
        }
      } catch {}
      if (!timelineDataLoaded || !ytPlayer) {
        ensureYouTubeApiLoaded();
      }
    };

    updateSoundBtnUi();
    syncFullscreenIcon();
    void fetchTimelineAndBoot();
    ensureYouTubeApiLoaded();
  }

  let oTempoNewsVideosList: Array<{ id: string; title: string; link: string; youtubeId: string; thumbnail: string; embedUrl: string }> = [];
  let activeOTempoVideoIndex: number | null = null;

  function renderOTempoNewsVideos() {
    const grid = $('oTempoNewsVideosGrid');
    if (!grid || oTempoNewsVideosList.length === 0) return;

    const newSignature = oTempoNewsVideosList.map(v => `${v.youtubeId}:${v.title}`).join('|');
    const prevSignature = grid.getAttribute('data-videos-sig') || '';
    if (prevSignature === newSignature) {
      return;
    }
    grid.setAttribute('data-videos-sig', newSignature);
    activeOTempoVideoIndex = null;

    grid.innerHTML = oTempoNewsVideosList.slice(0, 4).map((v, idx) => `
      <div class="otempo-video-card" onclick="window.playOTempoNewsVideo && window.playOTempoNewsVideo(${idx}, event)">
        <div class="otempo-video-thumb-box" id="otempoVideoBox_${idx}">
          <img src="${escapeTickerText(v.thumbnail)}" alt="${escapeTickerText(v.title)}" loading="lazy" />
          <div class="otempo-video-play-overlay">
            <div class="otempo-video-play-circle">
              <i class="fa-solid fa-play"></i>
            </div>
          </div>
        </div>
        <div class="otempo-video-card-body">
          <h4 class="otempo-video-title">${escapeTickerText(v.title)}</h4>
        </div>
      </div>
    `).join('');
  }

  window.playOTempoNewsVideo = (idx: number, ev?: any) => {
    if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
    const v = oTempoNewsVideosList[idx];
    if (!v) return;
    if (activeOTempoVideoIndex === idx) return;

    if (activeOTempoVideoIndex !== null && oTempoNewsVideosList[activeOTempoVideoIndex]) {
      const oldBox = $(`otempoVideoBox_${activeOTempoVideoIndex}`);
      const oldV = oTempoNewsVideosList[activeOTempoVideoIndex];
      if (oldBox && oldV) {
        oldBox.innerHTML = `
          <img src="${escapeTickerText(oldV.thumbnail)}" alt="${escapeTickerText(oldV.title)}" loading="lazy" />
          <div class="otempo-video-play-overlay">
            <div class="otempo-video-play-circle"><i class="fa-solid fa-play"></i></div>
          </div>
        `;
      }
    }

    const box = $(`otempoVideoBox_${idx}`);
    if (!box) return;
    activeOTempoVideoIndex = idx;
    box.innerHTML = `<iframe src="${escapeTickerText(v.embedUrl)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen title="${escapeTickerText(v.title)}"></iframe>`;
  };

  async function carregarOTempoNewsVideos() {
    try {
      const r = await fetch(`/api/otempo/videos?_=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) {
        const list = await r.json();
        if (Array.isArray(list) && list.length > 0) {
          oTempoNewsVideosList = list.slice(0, 4);
          renderOTempoNewsVideos();
        }
      }
    } catch {}
  }

  function initHomeApoiadoresRotator() {
    const stage = $('homeApoiadorRotativoCard');
    if (!stage || !APOIADORES_DATA || APOIADORES_DATA.length === 0) return;
    let homeApoiadorIdx = 0;

    const renderCurrentHomeApoiador = () => {
      const ap = APOIADORES_DATA[homeApoiadorIdx % APOIADORES_DATA.length];
      homeApoiadorIdx = (homeApoiadorIdx + 1) % APOIADORES_DATA.length;
      stage.innerHTML = `
        <div class="home-apoiador-rotativo-card" key="${escapeTickerText(ap.id)}">
          <div class="home-apoiador-logo-wrap">
            <img src="${escapeTickerText(ap.logo)}" alt="${escapeTickerText(ap.nome)}" />
          </div>
          ${ap.badge ? `<span style="background: rgba(0,156,59,0.1); color: var(--green); font-size: 10px; font-weight: 900; padding: 3px 10px; border-radius: 99px; text-transform: uppercase;">${escapeTickerText(ap.badge)}</span>` : ''}
          <div style="font-size: 11px; font-weight: 800; color: var(--green); text-transform: uppercase;">
            ${escapeTickerText(ap.categoria)}
          </div>
          <strong style="font-family: 'Sora', sans-serif; font-size: 17px; color: var(--blue-deep); line-height: 1.25;">
            ${escapeTickerText(ap.nome)}
          </strong>
          <p style="font-size: 13px; color: var(--text-2); line-height: 1.5; max-width: 560px; margin: 0 0 6px 0;">
            ${escapeTickerText(ap.descricao)}
          </p>
          <a
            class="sponsor-zap"
            href="${escapeTickerText(ap.whatsappUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            style="justify-content: center; padding: 9px 22px; font-size: 12.5px;"
          >
            <i class="fa-brands fa-whatsapp"></i> Falar no WhatsApp
          </a>
        </div>
      `;
    };

    renderCurrentHomeApoiador();
    setInterval(renderCurrentHomeApoiador, 5000);
  }

  renderDailyPlayedSongsPanel();
  initHomeApoiadoresRotator();

  scheduleAfterPageLoad(150, () => {
    pollVoxHDStreamMetadata();
    initHomePlaylistVideoStrip();
  });
  scheduleAfterPageLoad(450, () => {
    buscarPlacarGeral();
    pollAudioRecognitionNowPlaying();
  });
  scheduleAfterPageLoad(1000, () => {
    void syncDailyPlayedSongsFromServer();
    void ensureNotifServiceWorker();
  });
  scheduleAfterPageLoad(1500, () => {
    void carregarOTempoNewsVideos();
    void carregarEspnNbaResultados();
  });

  setInterval(checkDailySongsRollover, 30000);
  setInterval(() => {
    void syncDailyPlayedSongsFromServer();
  }, 15000);
  setInterval(() => {
    void carregarOTempoNewsVideos();
  }, 20 * 1000);
  window.addEventListener('focus', () => {
    void carregarOTempoNewsVideos();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      checkDailySongsRollover();
      void syncDailyPlayedSongsFromServer();
      void carregarOTempoNewsVideos();
    }
  });

  setInterval(buscarPlacarGeral, 25000);

  setInterval(() => {
    const countdownEls = document.querySelectorAll('.match-countdown-live');
    if (countdownEls.length === 0) return;
    countdownEls.forEach(el => {
      const matchId = el.getAttribute('data-match-id');
      if (!matchId) return;
      const match = placarAgendados.find(m => m.id === matchId) || 
                    placarAndamento.find(m => m.id === matchId) || 
                    placarIntervalo.find(m => m.id === matchId);
      if (match) {
        const textSpan = el.querySelector('.countdown-text');
        if (textSpan) {
          textSpan.textContent = formatCountdownRemaining(match);
        }
      }
    });
  }, 1000);

  setInterval(carregarAudiosNoticiasEmAudio, 10 * 60 * 1000); // Verifica e alterna Notícias em Áudio (rotação a cada 2 horas)
  setInterval(carregarOfertasAtacadao, 30 * 60 * 1000);

  // O placar da TV e a Bolinha 3D aparecem exclusivamente quando houver gol real (dispararNotificacaoGol)

  scheduleAfterPageLoad(80, () => {
    if (noticiasHojeList.length === 0) void loadHomeNews();
  });

  scheduleAfterPageLoad(1200, () => {
    initMiTvGuide();
    carregarPresenteDiarioTransMundial();
  });

  scheduleAfterPageLoad(3200, () => {
    loadFutebolNews();
    loadEntretenimentoNews();
    loadPoliticaNews();
    loadPodcastImagesNews();
  });

  scheduleAfterPageLoad(4200, () => {
    carregarOfertasAtacadao();
    carregarNoticiasAmoMeuPet();
    carregarAudiosNoticiasEmAudio();
    fetchAllStatesWeather().then(w => { weatherDataByRegion = w; });
    verificarFutebolNaTvAlertaLetreiro();
  });

  // Regra do Usuário: "no letreiro noticias e informações e tudo a cada 1 hora é para atualizar tudo."
  let ultimoHourSeedLetreiro = getHourlyTickerSeed();
  function atualizarTudoDoLetreiroACadaUmaHora() {
    const novoSeed = getHourlyTickerSeed();
    ultimoHourSeedLetreiro = novoSeed;
    recentTickerFingerprints.length = 0;

    // Avança e atualiza todas as seções horárias (OFERTA ATACADÃO, CLICKBUS, BOA CONVIVÊNCIA, notícias, clima e dicas)
    currentAtacadaoIndex = (currentAtacadaoIndex + 1) % Math.max(1, ATACADAO_PROMOCOES_DATA.length);
    currentClickbusIndex = (currentClickbusIndex + 1) % Math.max(1, clickbusPromosList.length || CLICKBUS_PROMOCOES_DATA.length);
    currentEtiquetaIndex = (currentEtiquetaIndex + 1) % Math.max(1, ETIQUETA_SOCIAL_DATA.length);
    currentSaudeIndex = (currentSaudeIndex + 1) % Math.max(1, SAUDE_PREVENCAO_EXERCICIOS.length);
    currentVendasIndex = (currentVendasIndex + 1) % Math.max(1, PRODUTOS_VENDAS_DATA.length);
    currentViagensIndex = (currentViagensIndex + 1) % Math.max(1, viagensPromocoesList.length || 1);
    currentModaIndex = (getDayOfYear() + 1) % Math.max(1, ESTILO_E_MODA.length);

    loadHomeNews();
    loadFutebolNews();
    loadEntretenimentoNews();
    loadPoliticaNews();
    carregarServicosExternos();
    carregarOfertasAtacadao();
    carregarNoticiasAmoMeuPet();
    carregarAudiosNoticiasEmAudio();
    carregarPresenteDiarioTransMundial();
    carregarEfemeridesEAniversariantes();
    carregarTodasAsNovasNoticias();
    carregarOTempoNewsVideos();
    updateProgramacao();
    fetchAllStatesWeather().then(w => { weatherDataByRegion = w; });
  }

  // Verifica a virada de cada hora e também executa a atualização completa a cada 1 hora
  setInterval(() => {
    const seedAgora = getHourlyTickerSeed();
    if (seedAgora !== ultimoHourSeedLetreiro) {
      atualizarTudoDoLetreiroACadaUmaHora();
    }
  }, 60 * 1000);

  setInterval(carregarOfertasAtacadao, 15 * 60 * 1000);
  setInterval(carregarServicosExternos, 90000);
  setInterval(() => {
    void carregarTodasAsNovasNoticias();
    void loadHomeNews();
  }, 3 * 60 * 1000);
  setInterval(carregarEspnNbaResultados, 45 * 1000);
  setInterval(carregarOTempoNewsVideos, 5 * 60 * 1000);
  setInterval(carregarPresenteDiarioTransMundial, 60 * 60 * 1000);
  setInterval(carregarNoticiasAmoMeuPet, 15 * 60 * 1000);
  setInterval(verificarFutebolNaTvAlertaLetreiro, 30 * 1000);

  function fecharPopupApoiador() {
    const modal = $('apoiadorPopupModal');
    if (modal) modal.style.display = 'none';
  }

  function exibirPopupApoiador() {
    // Pop-ups na tela removidos a pedido do usuário
  }

  window.fecharPopupApoiador = fecharPopupApoiador;
  window.exibirPopupApoiador = exibirPopupApoiador;

  updatePlayerLed('Brasil Líder FM 87,9', 'Ao Vivo 24h');
  updateListeners();

  syncVolumeUI();
  renderPedidoMusicalTicker();

  // Session handling — nunca voltar à tela de abertura depois de entrar e manter a rádio tocando
  if (hasPreviouslyEnteredSite()) {
    persistSiteEnteredMarkers();
    const overlay = $('siteAberturaOverlay');
    if (overlay) {
      overlay.classList.add('fade-out');
      overlay.style.display = 'none';
      overlay.style.pointerEvents = 'none';
    }
    iniciarSite();
    hasSessionStartedStream = true;
    userManuallyPaused = false;
    setTimeout(() => {
      if (!userManuallyPaused && hasSessionStartedStream) {
        startStreamingVoxHD();
      }
    }, 150);
  } else {
    siteJaIniciado = false;
  }

  // Proteção para bloqueio de tela (Lock Screen / Background Audio) no celular
  document.addEventListener('visibilitychange', () => {
    const ra = getActiveAudio();
    if (document.visibilityState === 'hidden') {
      // 1. Pausa o vídeo de desenhos para o iOS/Android não suspender a aba por causa do vídeo
      const vid = $('retroCartoonVideo') as HTMLVideoElement;
      if (vid && !vid.paused) {
        vid.pause();
      }
      // 2. Se a rádio estava tocando, garante que o volume esteja correto e continue sem interrupção
      if (ra && (isPlaying || hasSessionStartedStream) && !userManuallyPaused && !isStartingVoxhdStream) {
        clearRadioFade();
        try { ra.volume = getUserVolume(); } catch {}
        if (ra.paused) {
          ra.play().catch(() => {});
        }
      }
      configMediaSession();
    } else if (document.visibilityState === 'visible') {
      // Tela destravada pelo usuário
      if (hasPreviouslyEnteredSite()) {
        persistSiteEnteredMarkers();
      }
      const overlay = $('siteAberturaOverlay');
      if (siteJaIniciado && overlay) {
        overlay.classList.add('fade-out');
        overlay.style.display = 'none';
        overlay.style.pointerEvents = 'none';
      }
      if (hasSessionStartedStream && !userManuallyPaused && !isStartingVoxhdStream && (!ra || ra.paused || ra.ended)) {
        startStreamingVoxHD({ forceReload: Boolean(ra?.ended) });
      }
      const curPage = sessionStorage.getItem('radio_active_page');
      if (curPage === 'page-desenhos') {
        const vid = $('retroCartoonVideo') as HTMLVideoElement;
        if (vid && vid.paused) {
          vid.play().catch(() => {});
        }
      }
      configMediaSession();
    }
  });

  window.addEventListener('pageshow', () => {
    if (hasPreviouslyEnteredSite()) {
      persistSiteEnteredMarkers();
    }
    if (siteJaIniciado) {
      document.body.classList.add('site-iniciado');
      const overlay = $('siteAberturaOverlay');
      if (overlay) {
        overlay.classList.add('fade-out');
        overlay.style.display = 'none';
        overlay.style.pointerEvents = 'none';
      }
    }
    const ra = getActiveAudio();
    if (hasSessionStartedStream && !userManuallyPaused && !isStartingVoxhdStream && (!ra || ra.paused || ra.ended)) {
      startStreamingVoxHD({ forceReload: Boolean(ra?.ended) });
    }
  });
}
