import { useEffect, useState } from 'react';
import { initRadioRuntime } from './radio-runtime.ts';
import { APOIADORES_DATA, PRODUTOS_VENDAS_DATA, ATACADAO_PROMOCOES_DATA, ESTADOS_BRASIL_ALFABETICO } from './radio-data.ts';
import As100MaisSection from './As100MaisSection.tsx';

function hasSiteEnteredBefore(): boolean {
  try {
    if ((window as any).__radioSiteIniciado === true) return true;
    if (localStorage.getItem('radio_site_iniciado') === 'true') return true;
    if (sessionStorage.getItem('radio_site_iniciado') === 'true') return true;
    if (document.cookie && document.cookie.includes('radio_site_iniciado=true')) return true;
    if (typeof window.name === 'string' && window.name.includes('__BRASIL_LIDER_INICIADO__')) return true;
  } catch {}
  return false;
}

function markSiteEnteredPersistently() {
  try {
    (window as any).__radioSiteIniciado = true;
    document.body.classList.add('site-iniciado');
  } catch {}
  try { localStorage.setItem('radio_site_iniciado', 'true'); } catch {}
  try { sessionStorage.setItem('radio_site_iniciado', 'true'); } catch {}
  try { document.cookie = 'radio_site_iniciado=true; path=/; max-age=31536000; SameSite=Lax'; } catch {}
  try {
    if (typeof window.name === 'string' && !window.name.includes('__BRASIL_LIDER_INICIADO__')) {
      window.name = `${window.name} __BRASIL_LIDER_INICIADO__`.trim();
    }
  } catch {}
}

export default function App() {
  const [siteJaIniciadoSync] = useState<boolean>(() => hasSiteEnteredBefore());

  const entrarNoSite = () => {
    markSiteEnteredPersistently();
    const ov = document.getElementById('siteAberturaOverlay');
    if (ov) {
      ov.classList.add('fade-out');
      ov.style.pointerEvents = 'none';
      setTimeout(() => {
        try { ov.style.display = 'none'; } catch {}
      }, 150);
    }
    window.iniciarSiteComAbertura?.();
  };

  useEffect(() => {
    (window as any).__marcarSiteIniciado = () => {
      markSiteEnteredPersistently();
      const ov = document.getElementById('siteAberturaOverlay');
      if (ov) {
        ov.classList.add('fade-out');
        ov.style.pointerEvents = 'none';
        setTimeout(() => {
          try { ov.style.display = 'none'; } catch {}
        }, 150);
      }
    };
    if (hasSiteEnteredBefore()) {
      (window as any).__marcarSiteIniciado();
    }
    try {
      initRadioRuntime();
    } catch (err) {
      console.error('Erro ao inicializar rádio:', err);
    }
  }, []);

  return (
    <>
      {/* AUDIO ELEMENTS */}
      <audio id="introAudio" playsInline preload="none" src="/vinheta.mp3" />
      <audio id="vinheta10Audio" playsInline preload="none" src="/vinheta.mp3" />
      <audio id="vinhetaTransicaoAudio" playsInline preload="none" src="/vinheta.mp3" />
      <audio id="podcastVinhetaAudio" playsInline preload="none" src="/vinheta.mp3" />
      <audio id="top3IntroAudio" playsInline preload="none" />
      <audio id="radioAudio" playsInline preload="none" style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }} />
      <audio id="radioAudioNext" playsInline preload="none" style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }} />
      <audio id="itunesPreview" playsInline preload="none" style={{ display: 'none' }} />
      <audio id="tickerSpecialAudio" playsInline preload="none" style={{ display: 'none' }} />
      <audio id="podcastAudio" playsInline preload="none" />

      {/* TELA DE ABERTURA OFICIAL PARA ENTRAR NO SITE E FORÇAR PLAYER IMEDIATO */}
      <div
        id="siteAberturaOverlay"
        className={siteJaIniciadoSync ? 'site-abertura-overlay fade-out' : 'site-abertura-overlay'}
        style={siteJaIniciadoSync ? { display: 'none', pointerEvents: 'none' } : undefined}
      >
        <div className="abertura-card">
          <div className="abertura-logo-wrap">
            <img
              src="https://image.singular.live/ac460c37840392a53fe5eb678e5f993d/images/6bfuHHblscTbvXLTnnB369_w1920h2025.png"
              alt="Brasil Líder"
              className="abertura-logo-img"
            />
          </div>
          <h1 className="abertura-title" id="aberturaTitleLetters" aria-label="Rádio Brasil Líder FM 87,9">
            {'Rádio Brasil Líder FM 87,9'.split('').map((ch, idx) => (
              <span
                key={idx}
                className={`abertura-letter${ch === ' ' ? ' abertura-letter-space' : ''}`}
                data-letter-idx={idx}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>
          <button
            id="btnEntrarSite"
            className="btn-entrar-site"
            onClick={entrarNoSite}
          >
            <i className="fa-solid fa-play" style={{ marginRight: '10px' }} />
            OUVIR AGORA
          </button>
        </div>
      </div>

      <div id="loader" style={{ display: 'none' }} />
      <div id="goal3DBall" className="goal-3d-ball" aria-hidden="true">
        <img
          src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Activities/Soccer%20Ball.png"
          alt="Gol ao vivo"
          referrerPolicy="no-referrer"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              'data:image/svg+xml;utf8,' +
              encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#ffffff" stroke="#1e293b" stroke-width="3"/><polygon points="32,14 43,22 39,36 25,36 21,22" fill="#0f172a"/><polygon points="32,2 40,8 32,14 24,8" fill="#0f172a"/><polygon points="58,24 52,32 43,22 50,13" fill="#0f172a"/><polygon points="6,24 14,13 21,22 12,32" fill="#0f172a"/><polygon points="18,54 14,43 25,36 30,48" fill="#0f172a"/><polygon points="46,54 34,48 39,36 50,43" fill="#0f172a"/></svg>'
              );
          }}
        />
      </div>

      {/* PLACAR DA TV BROADCAST (RESTAURADO JUNTO À BOLINHA 3D) */}
      <div className="tv-scoreboard-container" id="goalPopupCard" aria-live="polite">
        <button
          type="button"
          className="tv-close-btn"
          aria-label="Fechar placar da TV"
          onClick={() => window.closeGoalPopup?.()}
        >
          <i className="fa-solid fa-xmark" />
        </button>
        <div className="tv-championship" id="tvChamps">AO VIVO</div>
        <div className="tv-scoreboard-wrapper">
          <div className="tv-scoreboard" id="tvScoreboard">
            <div className="tv-side tv-side-home">
              <div className="tv-team">
                <div className="tv-logo-box">
                  <img id="tvLogoHome" alt="" referrerPolicy="no-referrer" style={{ display: 'none' }} />
                  <div id="tvFallbackHome" className="tv-fallback-shield" style={{ display: 'none' }} />
                </div>
                <div className="tv-shield-events-list" id="tvEventsHome" />
              </div>
              <div className="tv-team-row">
                <span className="tv-team-abbr" id="tvNameHome">CAS</span>
              </div>
              <div className="tv-color-bar" id="tvColorHome" />
            </div>

            <div className="tv-score-center">
              <span id="tvScoreHome">0</span>
              <span className="tv-score-divider">x</span>
              <span id="tvScoreAway">0</span>
            </div>

            <div className="tv-side tv-side-away">
              <div className="tv-color-bar" id="tvColorAway" />
              <div className="tv-team-row">
                <span className="tv-team-abbr" id="tvNameAway">FOR</span>
              </div>
              <div className="tv-team">
                <div className="tv-logo-box">
                  <img id="tvLogoAway" alt="" referrerPolicy="no-referrer" style={{ display: 'none' }} />
                  <div id="tvFallbackAway" className="tv-fallback-shield" style={{ display: 'none' }} />
                </div>
                <div className="tv-shield-events-list" id="tvEventsAway" />
              </div>
            </div>
          </div>
          <div className="tv-var-sub-bar" id="tvVarSubBar" style={{ display: 'none' }}>
            <div className="tv-var-sub-digits" id="tvVarSubDigits">0 0</div>
            <div className="tv-var-sub-label">GOL ANULADO PELO VAR</div>
          </div>
          <div className="tv-bottom-meta-row">
            <div className="tv-time-bar" id="tvTime">AO VIVO</div>
            <div className="tv-goals-bottom-bar" id="tvGoalsBottomBar" />
          </div>
        </div>
      </div>

      {/* TICKER COM BOTÃO PAUSE */}
      <div className="ticker-bar">
        <div className="ticker-label lbl-clima">
          <span id="tickerLabelText">CLIMA TEMPO</span>
        </div>
        <div className="ticker-track-container">
          <div className="ticker-track" id="ticker-track">
            <div className="ticker-item ticker-weather-item" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="ticker-weather-regiao-badge" style={{ background: 'rgba(2,136,209,0.35)', border: '1px solid #0288d1', color: '#fff', fontSize: '11px', fontWeight: 900, padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SUDESTE</span>
              <span className="weather-3d-icon-wrap" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="32" height="32" style={{ display: 'block' }}>
                  <defs>
                    <radialGradient id="sunGradInit" cx="35%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#fff3b0"/>
                      <stop offset="40%" stopColor="#ffd23f"/>
                      <stop offset="100%" stopColor="#ee9b00"/>
                    </radialGradient>
                  </defs>
                  <circle cx="32" cy="32" r="14" fill="url(#sunGradInit)"/>
                </svg>
              </span>
              <strong style={{ color: 'var(--yellow)', fontWeight: 800, fontSize: '14px' }}>São Paulo</strong>
              <span style={{ color: '#fff', fontWeight: 900, fontSize: '14px' }}>23°C</span>
              <span style={{ color: 'rgba(255,255,255,0.35)', margin: '0 14px', fontWeight: 700 }}>•</span>
              <span className="ticker-weather-regiao-badge" style={{ background: 'rgba(2,136,209,0.35)', border: '1px solid #0288d1', color: '#fff', fontSize: '11px', fontWeight: 900, padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SUDESTE</span>
              <span className="weather-3d-icon-wrap" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="32" height="32" style={{ display: 'block' }}>
                  <circle cx="32" cy="32" r="14" fill="url(#sunGradInit)"/>
                </svg>
              </span>
              <strong style={{ color: 'var(--yellow)', fontWeight: 800, fontSize: '14px' }}>Rio de Janeiro</strong>
              <span style={{ color: '#fff', fontWeight: 900, fontSize: '14px' }}>28°C</span>
              <span style={{ color: 'rgba(255,255,255,0.35)', margin: '0 14px', fontWeight: 700 }}>•</span>
              <span className="ticker-weather-regiao-badge" style={{ background: 'rgba(2,136,209,0.35)', border: '1px solid #0288d1', color: '#fff', fontSize: '11px', fontWeight: 900, padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>SUDESTE</span>
              <span className="weather-3d-icon-wrap" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="32" height="32" style={{ display: 'block' }}>
                  <circle cx="32" cy="32" r="14" fill="url(#sunGradInit)"/>
                </svg>
              </span>
              <strong style={{ color: 'var(--yellow)', fontWeight: 800, fontSize: '14px' }}>Minas Gerais</strong>
              <span style={{ color: '#fff', fontWeight: 900, fontSize: '14px' }}>26°C</span>
            </div>
          </div>
        </div>
      </div>

      {/* BARRA DE PONTOS VERDES DE FILTRO DO LETREIRO (PRINCIPAL FIXO PISCANDO + ASSUNTOS PASSANDO POR DENTRO) */}
      <div className="ticker-filter-dots-bar" id="tickerFilterDotsBar" aria-label="Filtrar assunto do letreiro">
        <button
          type="button"
          className="ticker-filter-dot-btn ticker-filter-pinned-btn is-active"
          data-topic="all"
          title="Voltar ao letreiro principal"
          onClick={() => (window as any).setTickerTopicFilter?.('all')}
        >
          <span className="ticker-filter-green-dot" />
          <span>Principal</span>
        </button>
        <div className="ticker-filter-dots-scroll-viewport">
          <div className="ticker-filter-dots-track" id="tickerFilterDotsTrack">
            {[0, 1].map((dupIdx) => (
              <div className="ticker-filter-dots-group" key={dupIdx}>
                {[
                  { topic: 'clima', label: 'Clima Tempo' },
                  { topic: 'estacao_ano', label: 'Estação do Ano' },
                  { topic: 'espn', label: 'ESPN Futebol' },
                  { topic: 'espn_nba', label: 'NBA Resultados' },
                  { topic: 'lance', label: 'Lance!' },
                  { topic: 'dazn', label: 'DAZN News' },
                  { topic: 'onefootball', label: 'OneFootball' },
                  { topic: 'ogol_noticias', label: 'oGol Notícias' },
                  { topic: 'ogol_transfers', label: 'oGol Transferências' },
                  { topic: 'sbt_sports', label: 'SBT Sports' },
                  { topic: 'natgeo_mundo_animal', label: 'Mundo Animal' },
                  { topic: 'snb_turismo', label: 'Só Notícia Boa: Turismo' },
                  { topic: 'snb_kids', label: 'Só Notícia Boa: Kids' },
                  { topic: 'snb_boas_acoes', label: 'Só Notícia Boa: Boas Ações' },
                  { topic: 'brasil_paralelo', label: 'Brasil Paralelo' },
                  { topic: 'canal_rural_noticias', label: 'Canal Rural Notícias' },
                  { topic: 'canal_rural_cotacoes', label: 'Canal Rural Cotações' },
                  { topic: 'noticias_tv', label: 'Notícias da TV' },
                  { topic: 'noticias_tv_series', label: 'Séries' },
                  { topic: 'noticias_tv_celebridades', label: 'Celebridades' },
                  { topic: 'noticias_tv_televisao', label: 'Televisão' },
                  { topic: 'oplanetatv_noticias', label: 'O Planeta TV' },
                  { topic: 'oplanetatv_bastidores', label: 'Bastidores TV' },
                  { topic: 'otempo_ultimas', label: 'O Tempo' },
                  { topic: 'otempo_sports', label: 'O Tempo Sports' },
                  { topic: 'bbc_brasil', label: 'BBC Brasil' },
                  { topic: 'camara_noticias', label: 'Câmara Notícias' },
                  { topic: 'poder360', label: 'Poder360' },
                  { topic: 'educamais_biologia', label: 'Educa+ Biologia' },
                  { topic: 'todamateria_biologia', label: 'Toda Matéria Biologia' },
                  { topic: 'gov_saude', label: 'Ministério da Saúde' },
                  { topic: 'exame', label: 'Exame' },
                  { topic: 'gazeta_povo', label: 'Gazeta do Povo' },
                  { topic: 'agencia_brasil', label: 'Agência Brasil' },
                  { topic: 'radiogov', label: 'Rádio Gov EBC' },
                  { topic: 'brasil61', label: 'Brasil 61' },
                  { topic: 'agenciasp', label: 'Agência SP' },
                  { topic: 'soledade', label: 'Soledade Notícias' },
                  { topic: 'correio24h', label: 'Correio 24 Horas' },
                  { topic: 'radio2', label: 'Rádio 2 Notícias' },
                  { topic: 'cetsp', label: 'CET-SP Trânsito' },
                  { topic: 'artesp', label: 'ARTESP Rodovias' },
                  { topic: 'ecovias', label: 'Ecovias Imigrantes' },
                  { topic: 'brasil_caminhoneiro', label: 'Brasil Caminhoneiro' },
                  { topic: 'penaestrada', label: 'Pé na Estrada' },
                  { topic: 'mobilidade_sampa', label: 'Mobilidade Sampa' },
                  { topic: 'petlove_noticias', label: 'Petlove Notícias' },
                  { topic: 'podcast', label: 'Podcast' },
                  { topic: 'palcomp3_gospel', label: 'Top Gospel' },
                  { topic: 'suno_hits', label: 'Sucessos Suno' },
                  { topic: 'wgospel_oracao', label: 'Oro Por Você' },
                  { topic: 'presente_diario', label: 'Presente Diário' },
                  { topic: 'biblioteca_pregador', label: 'Pregações' },
                  { topic: 'wgospel', label: 'WGospel' },
                  { topic: 'vigaristas', label: 'Os Vigaristas' },
                  { topic: 'curiosos', label: 'Guia dos Curiosos' },
                  { topic: 'desenhos', label: 'Desenhos Antigos' },
                  { topic: 'receitas', label: 'Receita TudoGostoso' },
                  { topic: 'perdigao_receitas', label: 'Perdigão Receitas' },
                  { topic: 'sadia_receitas', label: 'Sadia Receitas' },
                  { topic: 'sadia_produtos', label: 'Sadia Produtos' },
                  { topic: 'perdigao_produtos', label: 'Perdigão Produtos' },
                  { topic: 'friboi_mais', label: 'Friboi+' },
                  { topic: 'vagalume_news', label: 'Vagalume News' },
                  { topic: 'carros', label: 'Webmotors & iCarros' },
                  { topic: 'tv_agora', label: 'Na TV Agora' },
                  { topic: 'saimo_tv', label: 'Saimo TV' },
                  { topic: 'ofertas', label: 'Ofertas' }
                ].map((item) => (
                  <button
                    key={`${dupIdx}_${item.topic}`}
                    type="button"
                    className="ticker-filter-dot-btn"
                    data-topic={item.topic}
                    title={`Filtrar letreiro: ${item.label}`}
                    onClick={() => (window as any).setTickerTopicFilter?.(item.topic)}
                  >
                    <span className="ticker-filter-green-dot" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LETREIRO FIXO CENTRALIZADO DE 8 SEGUNDOS PARA VAR ANULOU E FUTEBOL NA TV (EMBAIXO DO PRINCIPAL) */}
      <div
        id="fixedCenterAlertBanner"
        className="fixed-center-alert-banner"
        aria-live="polite"
        role="status"
      />

      {/* NAVBAR */}
      <nav className="navbar" id="navbar">
        <div className="app nav-inner">
          <a
            className="brand"
            href="#page-inicio"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-inicio');
            }}
          >
            <div className="brand-logo">
              <img alt="Brasil Líder FM 87,9" src="https://image.singular.live/ac460c37840392a53fe5eb678e5f993d/images/6bfuHHblscTbvXLTnnB369_w1920h2025.png" />
            </div>
            <div className="brand-text" id="brandTextContainer">
              <strong id="brandTextStrong">Brasil Líder FM 87,9</strong>
              <small id="listenersCount">AO VIVO 24H</small>
              <div id="dataTopBar" style={{ fontSize: '9px', color: 'var(--text-3)', fontWeight: 700, marginTop: '3px', letterSpacing: '0.5px' }} />
            </div>
          </a>
          <div className="nav-menu">
            <a
              className="nav-link active"
              data-page="page-inicio"
              href="#page-inicio"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-inicio');
              }}
            >
              Início
            </a>
            <a
              className="nav-link"
              data-page="page-futebol"
              href="#page-futebol"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-futebol');
              }}
            >
              Futebol na TV
            </a>
            <a
              className="nav-link"
              data-page="page-vendas"
              href="#page-vendas"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-vendas');
              }}
            >
              Vendas
            </a>
            <a
              className="nav-link"
              data-page="page-desenhos"
              href="#page-desenhos"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-desenhos');
              }}
            >
              Desenhos
            </a>
            <a
              className="nav-link"
              data-page="page-podcast"
              href="#page-podcast"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-podcast');
              }}
            >
              Podcast
            </a>
            <a
              className="nav-link"
              data-page="page-tv-aovivo"
              href="#page-tv-aovivo"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-tv-aovivo');
              }}
            >
              Programação na TV
            </a>
            <a
              className="nav-link"
              data-page="page-as-100-mais"
              href="#page-as-100-mais"
              onClick={(e) => {
                e.preventDefault();
                window.goTo?.('page-as-100-mais');
              }}
            >
              As 100+
            </a>
          </div>
          <div className="nav-actions">
            <button aria-label="Menu" className="menu-toggle" onClick={() => window.openDrawer?.()}>
              <i className="fa-solid fa-bars" />
            </button>
          </div>
        </div>
      </nav>

      {/* DRAWER */}
      <div className="drawer" id="drawer" onClick={() => window.closeDrawer?.()}>
        <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-head">
            <strong>Menu</strong>
            <button aria-label="Fechar" className="drawer-close" onClick={() => window.closeDrawer?.()}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <a
            className="drawer-link"
            href="#page-inicio"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-inicio');
            }}
          >
            Início <i className="fa-solid fa-chevron-right" />
          </a>
          <a
            className="drawer-link"
            href="#page-as-100-mais"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-as-100-mais');
            }}
          >
            As 100+ <i className="fa-solid fa-chevron-right" />
          </a>
          <a
            className="drawer-link"
            href="#page-tv-aovivo"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-tv-aovivo');
            }}
          >
            Programação na TV <i className="fa-solid fa-chevron-right" />
          </a>
          <a
            className="drawer-link"
            href="#page-futebol"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-futebol');
            }}
          >
            Futebol na TV <i className="fa-solid fa-chevron-right" />
          </a>
          <a
            className="drawer-link"
            href="#page-vendas"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-vendas');
            }}
          >
            Vendas <i className="fa-solid fa-chevron-right" />
          </a>
          <a
            className="drawer-link"
            href="#page-desenhos"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-desenhos');
            }}
          >
            Desenhos Retrô <i className="fa-solid fa-chevron-right" />
          </a>
          <a
            className="drawer-link"
            href="#page-podcast"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-podcast');
            }}
          >
            Podcast <i className="fa-solid fa-chevron-right" />
          </a>
        </div>
      </div>

      {/* PÁGINA INÍCIO */}
      <div className="page-section active-page" id="page-inicio">
        <section className="hero">
          <div className="hero-bg">
            <div className="hero-orb hero-orb-1" />
            <div className="hero-orb hero-orb-2" />
            <div className="hero-orb hero-orb-3" />
          </div>
          <div className="app hero-inner">
            <div id="futebol-home-container" style={{ width: '100%', maxWidth: '100%', marginTop: '6px' }}>
              <div className="live-card" id="mainMatchCard" style={{ maxWidth: '680px', width: '100%', margin: '0 auto', background: 'transparent', padding: 0 }} />
            </div>

            {/* VÍDEO NO SILENCIOSO COM VOLUME CLICÁVEL, LOOP E TELA CHEIA */}
            <div id="homePlaylistVideoWrap" className="home-playlist-video-strip">
              <div id="homePlaylistYtHost" className="home-playlist-yt-host" />
              <button
                type="button"
                id="homeVideoFullscreenBtn"
                className="home-video-fullscreen-btn"
                title="Tela cheia"
                aria-label="Abrir vídeo em tela cheia"
                onClick={() => (window as any).toggleHomeVideoFullscreen?.()}
              >
                <i className="fa-solid fa-expand" id="homeVideoFullscreenIcon" />
              </button>
              <button
                type="button"
                id="homeVideoSoundToggleBtn"
                className="home-video-sound-toggle-btn"
                title="Som do vídeo"
                aria-label="Som do vídeo"
              >
                <i className="fa-solid fa-volume-xmark" id="homeVideoSoundIcon" />
                <span id="homeVideoSoundLabel">Som</span>
              </button>
            </div>

            {/* TOP 3 PLAYER - LADO A LADO ABAIXO DO PLACAR */}
            <div id="home-top3-section" style={{ width: '100%', maxWidth: '1100px', margin: '8px auto 0 auto' }}>
              <div className="top3-side-by-side-grid" id="chartsList" />

              {/* LETREIRO DE PEDIDO MUSICAL */}
              <div className="top3-liked-ticker-bar pedido-musical-ticker-bar" id="pedidoMusicalTickerBar" style={{ marginTop: '20px', display: 'flex' }}>
                <div className="top3-liked-ticker-tag pedido-musical-tag">
                  <i className="fa-solid fa-microphone-lines" style={{ color: '#00ff88' }} /> PEDIDO MUSICAL:
                </div>
                <div className="top3-liked-ticker-viewport">
                  <div className="top3-liked-ticker-track pedido-musical-track" id="pedidoMusicalTickerTrack" />
                </div>
              </div>
            </div>

            {/* PAINEL DIÁRIO: MÚSICAS QUE TOCAM NA RÁDIO NO DIA */}
            <div className="daily-played-section" id="dailyPlayedSongsSection">
              <div className="daily-played-panel" id="dailyPlayedSongsPanel">
                <div className="daily-played-header">
                  <div className="daily-played-date" id="dailyPlayedDateHeader" />
                  <h3 className="daily-played-title">Músicas Tocadas Hoje na Rádio</h3>
                </div>
                <div className="daily-played-interval-banner" id="dailyPlayedIntervalBanner" />
                <div className="daily-played-list" id="dailyPlayedSongsList">
                  <div className="daily-played-empty">Aguardando a próxima música tocar na programação ao vivo...</div>
                </div>
              </div>
            </div>

            {/* DESTAQUE REDECANAIS A CADA 30 MINUTOS (SUBSTITUI ENQUETE) */}
            <div id="home-destaque-redecanais" style={{ width: '100%', maxWidth: '680px', margin: '36px auto 0 auto' }}>
              <div className="hero-stat redecanais-box" style={{ width: '100%', margin: '0 auto', padding: '24px 20px', textAlign: 'center', boxShadow: '0 12px 35px rgba(0,0,0,0.08)', borderRadius: '24px', boxSizing: 'border-box', border: '1.5px solid rgba(0, 156, 59, 0.25)', background: 'var(--surface, #ffffff)' }}>
                {/* Cabeçalho Oficial do Destaque */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: 'clamp(15px, 3.5vw, 19px)', fontWeight: 900, color: 'var(--blue-deep, #002776)', margin: '4px 0 0 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Para hoje indicamos esse grande sucesso:
                  </h3>
                </div>

                {/* Card de Destaque Dinâmico */}
                <div id="redecanaisDestaqueCard" style={{ width: '100%', borderRadius: '18px', overflow: 'hidden', border: '1.5px solid rgba(0,39,118,0.15)', background: 'linear-gradient(180deg, rgba(0,39,118,0.03) 0%, rgba(0,156,59,0.05) 100%)', padding: '16px', boxSizing: 'border-box' }}>
                  {/* Renderizado dinamicamente pelo runtime */}
                </div>
              </div>
            </div>

            {/* 4 VÍDEOS LADO A LADO ABAIXO DE "PARA HOJE INDICAMOS ESSE GRANDE SUCESSO" E ACIMA DO ATACADÃO */}
            <div id="home-otempo-news-videos" className="home-otempo-videos-section">
              <div id="oTempoNewsVideosGrid" className="otempo-videos-grid">
                {/* 4 cards renderizados dinamicamente pelo runtime */}
              </div>
            </div>

            {/* PARCEIROS OFICIAIS — VITRINE ROTATIVA A CADA 5 SEGUNDOS NA PÁGINA INICIAL */}
            <div id="home-parceiros-rotativo" className="home-parceiros-section">
              <div className="home-parceiros-head">
                <span className="home-section-kicker home-section-kicker-yellow">
                  <i className="fa-solid fa-handshake" /> Parceiros Oficiais
                </span>
                <h3>Nossos Apoiadores Oficiais</h3>
              </div>
              <div id="homeApoiadorRotativoCard" className="home-apoiador-rotativo-stage">
                {/* Rotaciona imagem e informações de cada apoiador a cada 5 segundos */}
              </div>
            </div>

            {/* CANAIS DE ATENDIMENTO + ÍCONES SOCIAIS FIXOS + CTA COMERCIAL NA PÁGINA INICIAL */}
            <div id="home-canais-atendimento" className="home-canais-section">
              <div className="home-canais-head">
                <h2>Canais de Atendimento da Brasil Líder FM</h2>
                <p>Fale com nossos locutores, peça sua música ao vivo ou acompanhe nossas redes sociais.</p>
              </div>

              <div className="contact-grid">
                <a className="contact-card" href="https://wa.me/5511964773750" rel="noopener noreferrer" target="_blank" style={{ ['--accent' as any]: '#25D366', ['--accent-2' as any]: '#1ea952' }}>
                  <div className="contact-icon"><i className="fa-brands fa-whatsapp" /></div>
                  <h3>WhatsApp do Ouvinte</h3>
                  <p>Peça sua música favorita, envie recado ou participe ao vivo.</p>
                  <span className="contact-link">Enviar mensagem no WhatsApp &#8594;</span>
                </a>
                <a className="contact-card" href="https://instagram.com" rel="noopener noreferrer" target="_blank" style={{ ['--accent' as any]: '#e1306c', ['--accent-2' as any]: '#c13584' }}>
                  <div className="contact-icon"><i className="fa-brands fa-instagram" /></div>
                  <h3>Instagram Oficial</h3>
                  <p>Bastidores dos programas, lives, vídeos e novidades exclusivas.</p>
                  <span className="contact-link">Seguir perfil no Instagram &#8594;</span>
                </a>
                <a className="contact-card" href="https://facebook.com" rel="noopener noreferrer" target="_blank" style={{ ['--accent' as any]: '#1877f2', ['--accent-2' as any]: '#0d65d9' }}>
                  <div className="contact-icon"><i className="fa-brands fa-facebook-f" /></div>
                  <h3>Facebook</h3>
                  <p>Curta a página da Brasil Líder FM e conecte-se com outros ouvintes.</p>
                  <span className="contact-link">Acessar página no Facebook &#8594;</span>
                </a>
              </div>

              <div className="home-social-icons-bar" aria-label="Redes Sociais da Brasil Líder FM">
                <a className="home-social-icon-btn social-zap" href="https://wa.me/5511964773750" target="_blank" rel="noopener noreferrer" title="WhatsApp do Ouvinte">
                  <i className="fa-brands fa-whatsapp" />
                </a>
                <a className="home-social-icon-btn social-ig" href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram Oficial">
                  <i className="fa-brands fa-instagram" />
                </a>
                <a className="home-social-icon-btn social-fb" href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">
                  <i className="fa-brands fa-facebook-f" />
                </a>
              </div>

              <div className="home-comercial-cta">
                <h3>Quer ver a sua marca anunciada na Brasil Líder FM?</h3>
                <p>Anuncie na rádio que conecta milhares de ouvintes diariamente. Temos planos sob medida para a sua empresa crescer e vender mais.</p>
                <a
                  href="https://wa.me/5511964773750?text=Ol%C3%A1%2C+tenho+interesse+em+ser+um+apoiador+e+anunciar+na+R%C3%A1dio+Brasil+L%C3%ADder+FM%21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-comercial-cta-btn"
                >
                  <i className="fa-brands fa-whatsapp" /> Falar com o Comercial
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* PÁGINA FUTEBOL */}
      <div className="page-section" id="page-futebol">
        <section className="section live-section">
          <div className="app">
            {/* PROGRAMAÇÃO DE FUTEBOL NA TV EXCLUSIVA NO MENU FUTEBOL */}
            <div id="futebol-tv-section-wrap" style={{ marginTop: '10px', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(0,156,59,0.1)', color: 'var(--green)', fontSize: '11px', fontWeight: 900, padding: '5px 14px', borderRadius: '99px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                  <span id="futebolTvBadgeData">JOGOS AO VIVO</span>
                </div>
              </div>
              <div id="fotmobTvGuideContainer" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px', width: '100%' }}>
                {/* Preenchido dinamicamente */}
              </div>
            </div>

            {/* CALENDÁRIO NBA (ESPN) */}
            <div id="espn-nba-calendar-wrap" style={{ marginTop: '34px', width: '100%' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(29,66,138,0.12)', color: '#1d428a', fontSize: '11px', fontWeight: 900, padding: '5px 14px', borderRadius: '99px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                  <span id="espnNbaBadgeData">CALENDÁRIO NBA • ESPN</span>
                </div>
                <h3 style={{ fontSize: 'clamp(16px, 3.6vw, 21px)', fontWeight: 900, color: 'var(--blue-deep)', margin: 0 }}>
                  Jogos, Horários e Escudos da NBA
                </h3>
              </div>
              <div id="espnNbaCalendarContainer" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px', width: '100%' }}>
                {/* Preenchido dinamicamente */}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* PÁGINA TV - PROGRAMAÇÃO DE CANAIS */}
      <div className="page-section" id="page-tv-aovivo">
        <section className="section">
          <div className="app">
            <div id="mitvTvPageSection" className="mitv-guide-section" style={{ width: '100%', marginTop: '10px' }}>
              <div className="mitv-grid-4" id="mitvPageChannelsGrid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '18px', width: '100%' }}>
                {/* Canais renderizados pelo runtime */}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* PÁGINA DESENHOS CLÁSSICOS & RETRO CARTOON */}
      <div className="page-section" id="page-desenhos">
        <section className="section">
          <div className="app">
            <div
              id="retroCartoonVideoWrap"
              className="home-playlist-video-strip retro-cartoon-video-box"
              onClick={() => (window as any).toggleRetroCartoonFullscreen?.()}
              title="Clique para expandir o vídeo em tela cheia"
            >
              <video
                id="retroCartoonVideo"
                playsInline
                muted
                loop
                preload="none"
                style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#000', cursor: 'pointer', display: 'block' }}
              />
              <button
                type="button"
                id="btnRetroCartoonMuteToggle"
                className="home-video-sound-toggle-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  window.toggleRetroCartoonSound?.();
                }}
                aria-label="Ativar ou silenciar som dos desenhos"
              >
                <i id="retroCartoonMuteIcon" className="fa-solid fa-volume-xmark" />
                <span id="retroCartoonMuteText">Som</span>
              </button>
              <button
                type="button"
                id="btnRetroCartoonExpand"
                className="retro-cartoon-expand-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  (window as any).toggleRetroCartoonFullscreen?.();
                }}
                aria-label="Expandir desenho em tela cheia"
                title="Tela Cheia"
              >
                <i id="retroCartoonExpandIcon" className="fa-solid fa-expand" />
              </button>
            </div>
          </div>
        </section>
      </div>



      {/* EVENTOS DA PARTIDA EXIBIDOS DIRETAMENTE NO PLACAR */}

      {/* MODAL PLAYER DE FILME */}
      <div className="movie-player-overlay" id="moviePlayerModal" style={{ display: 'none', position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(8px)', zIndex: 99999, alignItems: 'center', justifyContent: 'center', padding: '16px' }} onClick={() => window.fecharPlayerFilme?.()}>
        <div style={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '16px', maxWidth: '920px', width: '100%', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.8)', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.1)', background: '#1e293b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
              <i className="fa-solid fa-play" style={{ color: '#ff1744', fontSize: '16px', flexShrink: 0 }} />
              <h3 id="moviePlayerTitle" style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Assistir Filme</h3>
            </div>
            <button style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '20px', cursor: 'pointer', padding: '4px 8px' }} onClick={() => window.fecharPlayerFilme?.()}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#000000' }}>
            <iframe
              id="moviePlayerIframe"
              sandbox="allow-scripts allow-same-origin allow-presentation allow-forms"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              src="about:blank"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
              title="Player de Vídeo"
            />
          </div>
          <div id="moviePlayerSinopseWrap" style={{ padding: '14px 20px', background: '#0b1120', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'none' }}>
            <strong style={{ color: 'var(--yellow)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '4px' }}>Sinopse Oficial:</strong>
          </div>
        </div>
      </div>

      {/* PÁGINA PROGRAMAÇÃO */}
      <div className="page-section" id="page-programacao">
        <section className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(0, 39, 118, 0.03), transparent)' }}>
          <div className="app">
            <div className="prog-grid" id="gradeProgramacao">
              <div className="prog-card" data-hour="06">
                <div className="prog-time"><span className="prog-time-text">06h às 08h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Flash Dance</h3>
                <div className="prog-host"><div className="avatar-mini">JR</div>Júnior Rocha</div>
                <p className="prog-desc">O melhor do flashback com os maiores clássicos dos anos 70, 80 e 90 para começar o dia com muita energia, nostalgia e as melhores lembranças musicais.</p>
              </div>
              <div className="prog-card" data-hour="08">
                <div className="prog-time"><span className="prog-time-text">08h às 10h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Manhã de Sucessos</h3>
                <div className="prog-host"><div className="avatar-mini">MS</div>Maria Silva</div>
                <p className="prog-desc">Os maiores hits do momento para animar o seu trajeto.</p>
              </div>
              <div className="prog-card" data-hour="10">
                <div className="prog-time"><span className="prog-time-text">10h às 12h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Bom Dia Brasil Líder</h3>
                <div className="prog-host"><div className="avatar-mini">PL</div>Pedro Lima</div>
                <p className="prog-desc">Notícias atualizadas, prestação de serviço e muita música boa.</p>
              </div>
              <div className="prog-card" data-hour="12">
                <div className="prog-time"><span className="prog-time-text">12h às 14h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Brasil Líder Hits</h3>
                <div className="prog-host"><div className="avatar-mini">RC</div>Rafael Costa</div>
                <p className="prog-desc">As músicas mais pedidas pelos ouvintes na nossa central.</p>
              </div>
              <div className="prog-card" data-hour="14">
                <div className="prog-time"><span className="prog-time-text">14h às 16h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Tarde Show</h3>
                <div className="prog-host"><div className="avatar-mini">CA</div>Carla Andrade</div>
                <p className="prog-desc">Mistura perfeita de ritmos, do pop ao sertanejo.</p>
              </div>
              <div className="prog-card" data-hour="16">
                <div className="prog-time"><span className="prog-time-text">16h às 18h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Tarde Esportiva</h3>
                <div className="prog-host"><div className="avatar-mini">TM</div>Tiago Mendes</div>
                <p className="prog-desc">Futebol ao vivo, Campeonatos Mundiais e Brasileirão.</p>
              </div>
              <div className="prog-card" data-hour="18">
                <div className="prog-time"><span className="prog-time-text">18h às 20h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Flashback Líder</h3>
                <div className="prog-host"><div className="avatar-mini">DJ</div>DJ Noturno</div>
                <p className="prog-desc">Os clássicos nacionais e internacionais que marcaram época.</p>
              </div>
              <div className="prog-card" data-hour="20">
                <div className="prog-time"><span className="prog-time-text">20h às 22h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Noite em Foco</h3>
                <div className="prog-host"><div className="avatar-mini">LF</div>Lucas Ferreira</div>
                <p className="prog-desc">O resumo do dia com opinião e muita interatividade.</p>
              </div>
              <div className="prog-card" data-hour="22">
                <div className="prog-time"><span className="prog-time-text">22h às 00h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Love Songs</h3>
                <div className="prog-host"><div className="avatar-mini">MS</div>Maria Silva</div>
                <p className="prog-desc">Canções românticas para fechar a noite com emoção.</p>
              </div>
              <div className="prog-card" data-hour="00">
                <div className="prog-time"><span className="prog-time-text">00h às 02h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Madrugada Líder</h3>
                <div className="prog-host"><div className="avatar-mini">DJ</div>DJ Noturno</div>
                <p className="prog-desc">Programação especial sem intervalos comerciais para quem segue ligado.</p>
              </div>
              <div className="prog-card" data-hour="02">
                <div className="prog-time"><span className="prog-time-text">02h às 04h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Clube da Insônia</h3>
                <div className="prog-host"><div className="avatar-mini">PL</div>Pedro Lima</div>
                <p className="prog-desc">Para quem trabalha ou estuda de madrugada, a melhor trilha sonora.</p>
              </div>
              <div className="prog-card" data-hour="04">
                <div className="prog-time"><span className="prog-time-text">04h às 06h</span> <div className="prog-progress-container"><div className="prog-progress-bar" /></div></div>
                <h3 className="prog-name">Sertanejo Raiz</h3>
                <div className="prog-host"><div className="avatar-mini">LF</div>Lucas Ferreira</div>
                <p className="prog-desc">O melhor do sertanejo raiz e universitário para ver o sol nascer.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* PÁGINA PODCAST */}
      <div className="page-section" id="page-podcast">
        <section className="section app-section">
          <div className="app app-grid">
            <div className="app-content">
              <div className="section-kicker">Multiplataforma 24 Horas</div>
              <h2>OUÇA NOSSA RÁDIO PELO CELULAR, TABLET, TV SMART E PC</h2>
              <p>Tenha a rádio sempre com você. Ouça ao vivo, peça músicas, interaja e receba notificações em primeira mão onde quer que você esteja.</p>
              <div className="app-features">
                <div className="app-feature">
                  <div className="app-feature-icon"><i className="fa-solid fa-bolt" /></div>
                  <div>
                    <h4>Streaming em alta definição</h4>
                    <p>Áudio estéreo cristalino, sem travamentos, com tecnologia adaptativa.</p>
                  </div>
                </div>
                <div className="app-feature">
                  <div className="app-feature-icon"><i className="fa-solid fa-tower-broadcast" /></div>
                  <div>
                    <h4>Conectividade Total</h4>
                    <p>Compatível com sistemas veiculares, assistentes de voz e smart TVs.</p>
                  </div>
                </div>
                <div className="app-feature">
                  <div className="app-feature-icon"><i className="fa-solid fa-comments" /></div>
                  <div>
                    <h4>Interatividade Instantânea</h4>
                    <p>Conexão direta com os locutores no estúdio central e promoções exclusivas.</p>
                  </div>
                </div>
              </div>
              <div className="app-buttons">
                <a aria-label="Baixar na App Store" className="app-btn" href="#">
                  <i className="fa-brands fa-apple" />
                  <div className="app-btn-text"><small>Baixar na</small><strong style={{ color: '#ffffff' }}>App Store</strong></div>
                </a>
                <a aria-label="Disponível no Google Play" className="app-btn" href="#">
                  <i className="fa-brands fa-google-play" />
                  <div className="app-btn-text"><small>Disponível no</small><strong style={{ color: '#ffffff' }}>Google Play</strong></div>
                </a>
              </div>
            </div>
            <div className="app-mockup">
              <div className="phone">
                <div className="phone-screen">
                  <div className="phone-content">
                    <div className="phone-cover">
                      <img alt="Logo Rádio Brasil Líder FM" src="https://image.singular.live/ac460c37840392a53fe5eb678e5f993d/images/6bfuHHblscTbvXLTnnB369_w1920h2025.png" />
                    </div>
                    <div className="phone-now">
                      <h4>Notícias em áudio</h4>
                    </div>
                    <div className="pod-playlist" id="podPlaylistDOM">
                      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: '20px' }}>Carregando notícias em áudio...</div>
                    </div>
                    <div className="phone-bar" id="podProgressBar" style={{ cursor: 'pointer' }}>
                      <div className="phone-bar-progress" id="podProgress" />
                    </div>
                    <div className="phone-controls">
                      <div className="phone-btn" onClick={() => window.prevPodcast?.()}><i className="fa-solid fa-backward-step" /></div>
                      <div className="phone-btn play" onClick={() => window.togglePodcast?.()}><i className="fa-solid fa-play" id="podPlayIcon" /></div>
                      <div className="phone-btn" onClick={() => window.nextPodcast?.()}><i className="fa-solid fa-forward-step" /></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>
      </div>

      {/* PÁGINA APOIADORES */}
      <div className="page-section" id="page-apoiadores">
        <section className="section" style={{ background: 'linear-gradient(180deg, rgba(0,156,59,0.03), transparent)' }}>
          <div className="app">
            <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 36px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--yellow)', color: 'var(--blue-deep)', fontSize: '11.5px', fontWeight: 900, padding: '5px 14px', borderRadius: '99px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                Apoiadores Oficiais
              </span>
              <h2 style={{ fontFamily: 'Sora, sans-serif', fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 900, color: 'var(--blue-deep)', lineHeight: 1.2, marginBottom: '10px' }}>
                Nossos Apoiadores
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-2)', lineHeight: 1.6 }}>
                Conheça as empresas e marcas que acreditam e fortalecem a nossa programação 24 horas por dia. Apoie quem apoia a sua rádio favorita!
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '22px', width: '100%' }}>
              {APOIADORES_DATA.map((ap) => (
                <div key={ap.id} className="sponsor-card" style={{ padding: '20px 16px' }}>
                  <div className="sponsor-logo" style={{ maxHeight: '110px' }}>
                    <img src={ap.logo || undefined} alt={ap.nome} />
                  </div>
                  {ap.badge && (
                    <span style={{ background: 'rgba(0,156,59,0.1)', color: 'var(--green)', fontSize: '10px', fontWeight: 900, padding: '3px 8px', borderRadius: '99px', textTransform: 'uppercase', marginBottom: '8px' }}>
                      {ap.badge}
                    </span>
                  )}
                  <div style={{ fontSize: '10.5px', fontWeight: 800, color: 'var(--green)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {ap.categoria}
                  </div>
                  <strong style={{ fontSize: '15px', color: 'var(--blue-deep)', marginBottom: '8px', lineHeight: 1.25 }}>
                    {ap.nome}
                  </strong>
                  <p style={{ fontSize: '12px', color: 'var(--text-2)', lineHeight: 1.45, marginBottom: '16px', flexGrow: 1 }}>
                    {ap.descricao}
                  </p>
                  <a
                    className="sponsor-zap"
                    href={ap.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ width: '100%', justifyContent: 'center', padding: '8px 16px', fontSize: '12px' }}
                  >
                    <i className="fa-brands fa-whatsapp" /> Falar no WhatsApp
                  </a>
                </div>
              ))}
            </div>

            {/* CTA SEJA UM APOIADOR */}
            <div style={{ background: 'linear-gradient(135deg, var(--blue-deep) 0%, var(--blue) 100%)', borderRadius: '24px', padding: '36px 24px', color: '#fff', textAlign: 'center', marginTop: '48px', boxShadow: '0 16px 40px rgba(0,39,118,0.2)' }}>
              <h3 style={{ fontFamily: 'Sora, sans-serif', fontSize: '24px', fontWeight: 900, marginBottom: '10px' }}>
                Quer ver a sua marca anunciada na Brasil Líder FM?
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.85)', maxWidth: '600px', margin: '0 auto 20px', lineHeight: 1.5 }}>
                Anuncie na rádio que conecta milhares de ouvintes diariamente. Temos planos sob medida para a sua empresa crescer e vender mais.
              </p>
              <a
                href="https://wa.me/5511964773750?text=Ol%C3%A1%2C+tenho+interesse+em+ser+um+apoiador+e+anunciar+na+R%C3%A1dio+Brasil+L%C3%ADder+FM%21"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#25D366', color: '#fff', padding: '12px 28px', borderRadius: '99px', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', boxShadow: '0 6px 16px rgba(37,211,102,0.4)' }}
              >
                <i className="fa-brands fa-whatsapp" style={{ fontSize: '16px' }} /> Falar com o Comercial
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* PÁGINA VENDAS */}
      <div className="page-section" id="page-vendas">
        <section className="section">
          <div className="app">
            <div className="loja-compact-grid">
              {PRODUTOS_VENDAS_DATA.map((prod) => (
                <div key={prod.id} className="loja-compact-card">
                  <div className="loja-thumb-box" style={{ position: 'relative', height: '180px', overflow: 'hidden', borderRadius: '14px', background: '#0a101f' }}>
                    <span className="loja-badge-tag" style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 3, background: 'var(--yellow)', color: 'var(--blue-deep)', fontWeight: 900, fontSize: '10px', padding: '3px 8px', borderRadius: '6px', letterSpacing: '0.5px', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                      PARCEIROS OFICIAIS
                    </span>
                    <span className="loja-off-badge" style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 3, background: '#ff1744', color: '#fff', fontWeight: 900, fontSize: '10px', padding: '3px 8px', borderRadius: '6px' }}>
                      {prod.descontoBadge}
                    </span>
                    <img
                      src={prod.imagem || undefined}
                      alt={prod.nome}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      loading="lazy"
                    />
                  </div>
                  <div className="loja-compact-details">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="loja-cat-label">{prod.categoria}</span>
                      <small style={{ fontSize: '10px', color: 'var(--text-3)', fontWeight: 700 }}>
                        {prod.apoiador}
                      </small>
                    </div>
                    <h3 className="loja-compact-name">{prod.nome}</h3>
                    <p className="loja-compact-snippet">{prod.descricao}</p>
                    <div className="loja-compact-pricing">
                      <div className="loja-compact-prices">
                        <span className="loja-old">{prod.precoDe}</span>
                        <span className="loja-cur">{prod.precoPor}</span>
                      </div>
                    </div>
                    <div className="loja-parcelas">{prod.parcelas}</div>
                    <a
                      className="loja-action-btn"
                      href={prod.whatsappUrl || `https://wa.me/5511964773750?text=${prod.whatsappMensagem}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fa-brands fa-whatsapp" /> Comprar pelo WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* BANNER CTA PARA NOVOS ANUNCIANTES NA VITRINE */}
            <div style={{ background: 'rgba(0,156,59,0.06)', border: '1.5px solid rgba(0,156,59,0.25)', borderRadius: '24px', padding: '32px 24px', textAlign: 'center', marginTop: '40px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--blue-deep)', marginBottom: '8px' }}>
                Quer vender seus produtos ou serviços na Vitrine Líder?
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-2)', maxWidth: '580px', margin: '0 auto 18px', lineHeight: 1.5 }}>
                Exponha suas ofertas com destaque para a audiência da Brasil Líder FM e receba pedidos diretamente no seu WhatsApp!
              </p>
              <a
                href="https://wa.me/5511964773750?text=Ol%C3%A1%2C+quero+cadastrar+meus+produtos+na+Vitrine+de+Vendas+da+Brasil+L%C3%ADder+FM%21"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green)', color: '#fff', padding: '10px 22px', borderRadius: '99px', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', boxShadow: '0 4px 12px rgba(0,156,59,0.3)' }}
              >
                <i className="fa-brands fa-whatsapp" /> Cadastrar Meu Produto
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* PÁGINA AS 100+ MAIS PEDIDAS (ANTENA 1) */}
      <As100MaisSection />

      {/* ANÚNCIOS E OFERTAS DO ATACADÃO NO RODAPÉ */}
      <div id="rodape-atacadao-section" style={{ width: '100%', maxWidth: '1240px', margin: '44px auto 20px auto', padding: '0 16px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', marginBottom: '14px', background: 'transparent', border: 'none', padding: 0 }}>
          <h3 style={{ fontSize: '18px', fontWeight: 900, color: 'var(--blue-deep)', margin: 0, letterSpacing: '-0.3px' }}>
            Promoções Atacadão, Sadia & Perdigão
          </h3>
        </div>
        <div className="apoiadores-marquee-container" style={{ padding: '4px 0 16px 0' }}>
          <div className="apoiadores-marquee-track">
            {[...ATACADAO_PROMOCOES_DATA, ...ATACADAO_PROMOCOES_DATA].map((promo, i) => (
              <div key={`rodape-atc-${promo.id}-${i}`} className="sponsor-card" style={{ width: '250px', flexShrink: 0, padding: '16px 12px' }}>
                <div className="sponsor-logo" style={{ background: '#ffffff', borderRadius: '12px', padding: '8px', height: '115px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={promo.imagem || undefined}
                    alt={promo.nome}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80';
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </div>
                <span style={{ background: '#ff1744', color: '#ffffff', fontSize: '9.5px', fontWeight: 900, padding: '3px 12px', borderRadius: '99px', textTransform: 'uppercase', marginBottom: '6px', alignSelf: 'center', margin: '0 auto 6px auto', textAlign: 'center', boxShadow: '0 2px 6px rgba(255, 23, 68, 0.25)' }}>
                  {promo.descontoBadge}
                </span>
                <div style={{ fontSize: '10.5px', fontWeight: 800, color: 'var(--green)', textTransform: 'uppercase', marginBottom: '3px' }}>
                  {promo.categoria} • Atacadão
                </div>
                <strong style={{ fontSize: '13px', color: 'var(--blue-deep)', marginBottom: '6px', lineHeight: 1.25, height: '32px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {promo.nome}
                </strong>
                <div style={{ fontSize: '16px', fontWeight: 900, color: 'var(--blue-deep)', marginBottom: '10px' }}>
                  {promo.precoPor}
                </div>
                <a
                  className="sponsor-zap"
                  href={promo.linkCatalogo}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: 'var(--green)', color: '#ffffff', width: '100%', justifyContent: 'center', boxSizing: 'border-box' }}
                >
                  <i className="fa-solid fa-bag-shopping" /> Ver no Catálogo
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* FOOTER GERAL COM APOIADORES & CONTATOS */}
      <div className="footer-divider" />
      <div className="footer-text">
        &#169; 2026 Rádio Brasil Líder FM 87,9
        <div className="footer-links">
          <a
            href="#page-apoiadores"
            onClick={(e) => {
              e.preventDefault();
              window.goTo?.('page-apoiadores');
            }}
          >
            Apoiadores
          </a>
          <span className="sep">|</span>
          <a href="https://wa.me/5511964773750" target="_blank" rel="noopener noreferrer">Anuncie</a>
        </div>
      </div>

      {/* STICKY BOTTOM PLAYER BAR - COMPACT MODERN BROADCAST STREAMING PLAYER */}
      <div className="player-bar" id="radioPlayerBar">
        <div className="app player-inner">
          {/* Left: Play/Pause with Circular Progress Ring */}
          <div className="player-left-cluster">
            <button
              aria-label="Reproduzir ou Pausar Rádio Ao Vivo"
              className="player-play"
              id="playerPlay"
              onClick={() => window.toggleRadio?.()}
            >
              <svg className="player-play-progress-svg" viewBox="0 0 48 48" aria-hidden="true">
                <circle className="player-play-progress-bg" cx="24" cy="24" r="21" />
                <circle
                  className="player-play-progress-ring"
                  id="playerPlayProgressCircle"
                  cx="24"
                  cy="24"
                  r="21"
                />
              </svg>
              <div className="player-play-icon-wrap">
                <i className="fa-solid fa-play" id="playerIcon" />
              </div>
            </button>
          </div>

          {/* Center: Digital LED Screen with NO AR badge and scrolling RDS track */}
          <div className="player-info">
            <div className="player-led-wrapper">
              <div className="player-led-screen" id="playerLedScreen">
                <div className="led-no-ar-badge" title="Transmissão Digital Ao Vivo">
                  <span className="led-status-dot" id="ledStatusDot" />
                  <span className="led-no-ar-label">NO AR</span>
                </div>
                <div className="led-text-track" id="playerLedTrack">
                  <span className="led-text" id="playerLedText">
                    <span id="playerTrackInfo">BRASIL LÍDER FM 87,9 • AO VIVO</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Horizontal Volume with '-' and '+' buttons */}
          <div className="player-right-cluster">
            <div className="player-vol-horizontal" id="playerVolHorizontal">
              <button
                type="button"
                id="volDownBtn"
                className="vol-step-btn"
                aria-label="Diminuir volume"
                onClick={() => window.adjustRadioVolume?.(-0.1)}
                title="Diminuir volume"
              >
                <i className="fa-solid fa-minus" />
              </button>
              <div
                className="vol-bar-track"
                id="volBarTrack"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const ratio = Math.max(0, Math.min(1, clickX / rect.width));
                  window.setRadioUserVolume?.(ratio);
                }}
                title="Ajustar volume"
              >
                <div className="vol-bar-fill" id="volBarFill" style={{ width: '85%' }} />
              </div>
              <button
                type="button"
                id="volUpBtn"
                className="vol-step-btn"
                aria-label="Aumentar volume"
                onClick={() => window.adjustRadioVolume?.(0.1)}
                title="Aumentar volume"
              >
                <i className="fa-solid fa-plus" />
              </button>
              <span className="vol-pct-label" id="volPctLabel">85%</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
