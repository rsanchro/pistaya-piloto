const STORAGE_KEY = 'pistaya_pilot_v2';

const THEME_META = {
  '1': { name: 'Cancha Luminosa', title: 'Partidos', layout: 'classic' },
  '2': { name: 'Estadio Nocturno', title: 'Partidos', layout: 'night' },
  '3': { name: 'Tierra Batida', title: 'Partidos', layout: 'timeline' },
  '4': { name: 'Pista Pro · Bento', title: 'PISTAYA // PARTIDOS', layout: 'bento' },
  '5': { name: 'Polideportivo Retro', title: 'PARTIDOS', layout: 'retro' },
  '6': { name: 'Césped & Aire', title: 'Partidos', layout: 'outdoor' }
};

const params = new URLSearchParams(window.location.search);
const activeThemeId = THEME_META[params.get('v')] ? params.get('v') : '1';
const activeTheme = THEME_META[activeThemeId];

document.body.dataset.theme = activeThemeId;
document.title = `PistaYa · ${activeTheme.name}`;
document.getElementById('sw-name').textContent = activeTheme.name;
document.getElementById('main-app-title').textContent = activeTheme.title;
document.querySelectorAll('.sw-btn').forEach(a => {
  a.classList.toggle('active', a.dataset.v === activeThemeId);
});

const SPORTS = ['Fútbol Sala', 'Fútbol 7', 'Pádel', 'Baloncesto'];
const WEEKS = [
  [
    { short: 'Lun', num: 4 }, { short: 'Mar', num: 5 }, { short: 'Mié', num: 6 },
    { short: 'Jue', num: 7 }, { short: 'Vie', num: 8 }, { short: 'Sáb', num: 9 }, { short: 'Dom', num: 10 }
  ],
  [
    { short: 'Lun', num: 11 }, { short: 'Mar', num: 12 }, { short: 'Mié', num: 13 },
    { short: 'Jue', num: 14 }, { short: 'Vie', num: 15 }, { short: 'Sáb', num: 16 }, { short: 'Dom', num: 17 }
  ]
];

const SPORT_DEFAULTS = {
  'Fútbol Sala': { perTeam: 5, label: '5v5' },
  'Fútbol 7': { perTeam: 7, label: '7v7' },
  'Pádel': { perTeam: 2, label: '2v2' },
  'Baloncesto': { perTeam: 5, label: '5v5' }
};

function getInitialMatches() {
  return [
    {
      id: 'm1',
      sport: 'Fútbol Sala',
      week: 0,
      day: 2,
      time: '19:00',
      title: 'Fútbol Sala 5v5 · Polideportivo Norte',
      venue: 'Polideportivo Norte (Pista 2)',
      surface: 'Pista cubierta',
      organizer: 'Carlos M.',
      isUserOrganizer: false,
      rental: 'Alquiler incluido (4 €/pers.)',
      bibs: true,
      level: 'Pachanga',
      rules: '5v5 · 60 min · Sin entradas fuertes · Puntualidad 10 min antes',
      status: 'open',
      perTeam: 5,
      white: ['Carlos', 'Ana', 'Marcos', 'Iván', 'Raúl'],
      navy: ['Lucía', 'Dani', 'Sergio', 'Elena', 'Hugo'],
      waitlist: ['Pablo'],
      chat: [
        { id: 'c1', sender: 'Carlos M.', isOrg: true, type: 'info', text: 'Pista cubierta reservada y pagada. Recordad traer camiseta blanca o azul oscuro según equipo.', time: '16:10' },
        { id: 'c2', sender: 'Lucía', isOrg: false, text: '¡Perfecto! Llevo azul marino.', time: '16:45' }
      ]
    },
    {
      id: 'm2',
      sport: 'Fútbol Sala',
      week: 0,
      day: 2,
      time: '20:30',
      title: 'Fútbol Sala 5v5 · Parque Oeste',
      venue: 'Pista Exterior Parque Oeste',
      surface: 'Aire libre',
      organizer: 'Carlos M.',
      isUserOrganizer: true,
      rental: 'Alquiler confirmado (5 €/pers.)',
      bibs: true,
      level: 'Pachanga',
      rules: '5v5 · 60 min · Sin entradas fuertes · 10 min antes',
      status: 'rain_risk',
      perTeam: 5,
      white: ['Carlos', 'Ana', 'Marcos', 'Iván'],
      navy: ['Lucía', 'Dani', 'Sergio', 'Elena'],
      waitlist: [],
      chat: [
        { id: 'c3', sender: 'Carlos M.', isOrg: true, type: 'rain', text: 'Dan llovizna a las 20:30. A las 19:30 aviso aquí si seguimos o cancelamos sin coste.', time: '18:05' },
        { id: 'c4', sender: 'Lucía', isOrg: false, text: '¡Genial Carlos, estoy atenta!', time: '18:12' }
      ]
    },
    {
      id: 'm3',
      sport: 'Fútbol Sala',
      week: 0,
      day: 2,
      time: '21:30',
      title: 'Fútbol Sala · Pistas Exteriores Sur',
      venue: 'Pistas Exteriores Sur',
      surface: 'Aire libre',
      organizer: 'Diego P.',
      isUserOrganizer: false,
      rental: 'Pista municipal (3 €/pers.)',
      bibs: true,
      level: 'Pachanga',
      rules: '5v5 · 60 min · Cambio de portero cada 10 min',
      status: 'canceled',
      perTeam: 5,
      white: ['Diego', 'Javi', 'Mario', 'Nuria'],
      navy: ['Sofía', 'Adrián', 'Gabi', 'Óscar'],
      waitlist: [],
      chat: [
        { id: 'c5', sender: 'Diego P.', isOrg: true, type: 'cancel', text: 'Partido cancelado por lluvia intensa en la zona sur. La pista está encharcada, nos vemos la próxima semana.', time: '19:40' }
      ]
    },
    {
      id: 'm4',
      sport: 'Fútbol Sala',
      week: 0,
      day: 4,
      time: '19:30',
      title: 'Fútbol Sala · Pabellón Central',
      venue: 'Pabellón Central Municipal',
      surface: 'Pista cubierta',
      organizer: 'Marta V.',
      isUserOrganizer: false,
      rental: 'Alquiler confirmado (5 €/pers.)',
      bibs: true,
      level: 'Medio',
      rules: '5v5 · 60 min · Ritmo alegre · Petos de reserva disponibles',
      status: 'open',
      perTeam: 5,
      white: ['Marta', 'Jorge', 'Alba'],
      navy: ['Víctor', 'Sara', 'Rubén'],
      waitlist: [],
      chat: [
        { id: 'c6', sender: 'Marta V.', isOrg: true, type: 'info', text: '¡Quedan 4 plazas! Al ser cubierta se juega seguro llueva o no.', time: '12:20' }
      ]
    },
    {
      id: 'm5',
      sport: 'Fútbol 7',
      week: 0,
      day: 2,
      time: '20:30',
      title: 'Fútbol 7 · Parque del Retiro',
      venue: 'Campo Césped Artificial Retiro',
      surface: 'Aire libre',
      organizer: 'Lucía R.',
      isUserOrganizer: false,
      rental: 'Cancha reservada (6 €/pers.)',
      bibs: true,
      level: 'Medio',
      rules: '7v7 · 70 min · Botas multitaco (no aluminio)',
      status: 'rain_risk',
      perTeam: 7,
      white: ['Lucía', 'Pedro', 'Luis', 'Fran', 'Bea', 'Nico'],
      navy: ['Tomi', 'Inés', 'Rafa', 'Clara', 'Manu'],
      waitlist: [],
      chat: [
        { id: 'c7', sender: 'Lucía R.', isOrg: true, type: 'rain', text: 'El cielo está cubierto. Si cae tormenta aviso 45 min antes.', time: '17:30' }
      ]
    },
    {
      id: 'm6',
      sport: 'Pádel',
      week: 0,
      day: 3,
      time: '18:30',
      title: 'Pádel 2v2 · Club Río Cristal',
      venue: 'Club Pádel Río (Pista 4)',
      surface: 'Pista cubierta',
      organizer: 'Laura G.',
      isUserOrganizer: false,
      rental: 'Pista reservada (7 €/pers.)',
      bibs: false,
      level: 'Pachanga',
      rules: '90 min · Pelotas nuevas incluidas · Buen rollo',
      status: 'open',
      perTeam: 2,
      white: ['Laura'],
      navy: ['David', 'Paula'],
      waitlist: [],
      chat: [
        { id: 'c8', sender: 'Laura G.', isOrg: true, type: 'info', text: 'Falta 1 persona para cerrar el partido de pádel.', time: '11:05' }
      ]
    },
    {
      id: 'm7',
      sport: 'Baloncesto',
      week: 0,
      day: 5,
      time: '11:00',
      title: 'Baloncesto 5v5 · Cancha Parque Este',
      venue: 'Cancha Exterior Parque Este',
      surface: 'Aire libre',
      organizer: 'Andrés K.',
      isUserOrganizer: false,
      rental: 'Pista pública gratuita',
      bibs: true,
      level: 'Pachanga',
      rules: '5v5 a 21 puntos · Sin contacto brusco',
      status: 'open',
      perTeam: 5,
      white: ['Andrés', 'Leo', 'Sam'],
      navy: ['César', 'Noa', 'Biel'],
      waitlist: [],
      chat: [
        { id: 'c9', sender: 'Andrés K.', isOrg: true, type: 'info', text: 'Llevo balón y petos por si alguien no tiene azul oscuro.', time: '09:15' }
      ]
    },
    {
      id: 'm8',
      sport: 'Fútbol Sala',
      week: 1,
      day: 1,
      time: '20:00',
      title: 'Fútbol Sala 5v5 · Polideportivo Norte',
      venue: 'Polideportivo Norte (Pista 1)',
      surface: 'Pista cubierta',
      organizer: 'Carlos M.',
      isUserOrganizer: true,
      rental: 'Alquiler confirmado (5 €/pers.)',
      bibs: true,
      level: 'Pachanga',
      rules: '5v5 · 60 min · Sin entradas fuertes · 10 min antes',
      status: 'open',
      perTeam: 5,
      white: ['Carlos', 'Ana'],
      navy: ['Dani', 'Elena'],
      waitlist: [],
      chat: [
        { id: 'c10', sender: 'Carlos M.', isOrg: true, type: 'info', text: '¡Abierto el partido de la semana que viene! Id eligiendo camiseta.', time: '10:00' }
      ]
    }
  ];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fallback */ }
  return {
    userName: 'Álex',
    selectedSport: 'Fútbol Sala',
    selectedWeek: 0,
    selectedDay: 2,
    searchQuery: '',
    matches: getInitialMatches()
  };
}

let state = loadState();
let currentTab = 'partidos';
let currentMatchId = null;
let mapExpanded = false;
let simulateOrgMode = false;
let createLevel = 'Pachanga';
let createTeam = 'white';

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2300);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function jerseySVG(color, size = 20) {
  const isDark = activeThemeId === '2';
  const fill = color === 'navy' ? (isDark ? '#1E3A8A' : '#102A43') : '#FFFFFF';
  const stroke = isDark ? (color === 'navy' ? '#93C5FD' : '#CBD5E1') : '#102A43';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3L2 6.5L5 10L7 8.5V20H17V8.5L19 10L22 6.5L18 3H15C14.4 4.4 13.3 5.2 12 5.2C10.7 5.2 9.6 4.4 9 3H6Z"/></svg>`;
}

function isMatchFull(m) {
  return m.white.length >= m.perTeam && m.navy.length >= m.perTeam;
}

function getUserTeam(m) {
  if (m.white.includes(state.userName)) return 'white';
  if (m.navy.includes(state.userName)) return 'navy';
  return null;
}

function getNowTime() {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function getStatusBadgeHtml(m) {
  if (m.status === 'canceled') return `<span class="badge badge-cancel">✕ Cancelado por lluvia</span>`;
  if (m.status === 'rain_risk') return `<span class="badge badge-rain">⚠ Posible lluvia</span>`;
  if (isMatchFull(m)) return `<span class="badge badge-full">Completo</span>`;
  return '';
}

/* ========================================
   RENDER TARJETA ADAPTADA A CADA DISEÑO
======================================== */
function renderMatchCard(m) {
  const total = m.white.length + m.navy.length;
  const max = m.perTeam * 2;
  const full = isMatchFull(m);
  const myTeam = getUserTeam(m);
  const inWait = m.waitlist.includes(state.userName);
  const statusBadge = getStatusBadgeHtml(m);
  const statusClass = m.status === 'canceled' ? 'canceled' : (m.status === 'rain_risk' ? 'status-rain' : (full ? 'status-full' : ''));

  // TEMA 3: Timeline vertical + barra visual de equipos
  if (activeTheme.layout === 'timeline') {
    const wPct = Math.round((m.white.length / max) * 100);
    const nPct = Math.round((m.navy.length / max) * 100);
    return `
      <div class="timeline-row" data-id="${m.id}">
        <div class="timeline-col">
          <span class="timeline-hour">${escapeHtml(m.time)}</span>
          <span class="timeline-line"></span>
        </div>
        <article class="match-card ${statusClass}">
          <div class="match-title" style="margin-bottom:4px;">${escapeHtml(m.title)}</div>
          <div class="match-meta" style="margin-bottom:6px;">${escapeHtml(m.surface)} · Org: ${escapeHtml(m.organizer)}</div>
          <div class="split-team-bar" title="Blanco ${m.white.length}/${m.perTeam} vs Azul ${m.navy.length}/${m.perTeam}">
            <div class="split-w" style="width:${wPct}%"></div>
            <div class="split-n" style="width:${nPct}%"></div>
          </div>
          <div class="match-footer">
            <div class="badges-row">
              <span class="badge badge-level">${escapeHtml(m.level)}</span>
              ${statusBadge}
              ${myTeam ? `<span class="badge badge-mine">${myTeam === 'white' ? 'Blanco' : 'Azul'}</span>` : ''}
            </div>
            <span class="slots-info">${total}/${max}${full && m.status !== 'canceled' ? ' · Espera' : ''}</span>
          </div>
        </article>
      </div>
    `;
  }

  // TEMA 4: Bento técnico con cuadrícula de datos
  if (activeTheme.layout === 'bento') {
    return `
      <article class="match-card ${statusClass}" data-id="${m.id}">
        <div class="match-card-top">
          <span class="match-hour">${escapeHtml(m.time)}</span>
          <span class="match-title">${escapeHtml(m.venue)}</span>
        </div>
        <div class="bento-grid-meta">
          <div class="bento-cell"><strong>Pista / Org</strong>${escapeHtml(m.surface)} · ${escapeHtml(m.organizer)}</div>
          <div class="bento-cell"><strong>Equipos</strong>Blanco ${m.white.length}/${m.perTeam} · Azul ${m.navy.length}/${m.perTeam}</div>
        </div>
        <div class="match-footer">
          <div class="badges-row">
            <span class="badge badge-level">${escapeHtml(m.level)}</span>
            ${statusBadge}
            ${myTeam ? `<span class="badge badge-mine">Vas de ${myTeam === 'white' ? 'Blanco' : 'Azul'}</span>` : ''}
          </div>
          <span class="slots-info">${total}/${max}${full && m.status !== 'canceled' ? ' · Lista espera' : ' plazas'}</span>
        </div>
      </article>
    `;
  }

  // TEMAS 1, 2, 5 y 6: Tarjeta clásica (estilizada radicalmente distinto por CSS)
  return `
    <article class="match-card ${statusClass}" data-id="${m.id}">
      <div class="match-card-top">
        <span class="match-hour">${escapeHtml(m.time)}</span>
        <span class="match-title">${escapeHtml(m.title)}</span>
      </div>
      <div class="match-meta">
        ${escapeHtml(m.surface)} · Org: ${escapeHtml(m.organizer)} (${escapeHtml(m.rental)})
      </div>
      <div class="match-footer">
        <div class="badges-row">
          <span class="badge badge-level">${escapeHtml(m.level)}</span>
          ${statusBadge}
          ${myTeam ? `<span class="badge badge-mine">Vas de ${myTeam === 'white' ? 'Blanco' : 'Azul'}</span>` : ''}
          ${inWait ? `<span class="badge badge-mine">En espera</span>` : ''}
        </div>
        <div class="slots-info">
          <span class="mini-jerseys" title="Blanco vs Azul Oscuro">
            ${jerseySVG('white', 16)}${m.white.length}+${m.navy.length}${jerseySVG('navy', 16)}
          </span>
          <span>${total}/${max}${full && m.status !== 'canceled' ? ' · Lista de espera' : ' plazas'}</span>
        </div>
      </div>
    </article>
  `;
}

function renderSportPills() {
  const container = document.getElementById('sport-pills');
  container.innerHTML = SPORTS.map(s => `
    <button class="sport-pill ${state.selectedSport === s ? 'active' : ''}" data-sport="${s}">${s}</button>
  `).join('');
  container.querySelectorAll('.sport-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedSport = btn.dataset.sport;
      const hasCurrent = state.matches.some(m => m.sport === state.selectedSport && m.week === state.selectedWeek && m.day === state.selectedDay);
      if (!hasCurrent) {
        const firstMatch = state.matches.find(m => m.sport === state.selectedSport && m.week === state.selectedWeek);
        if (firstMatch) state.selectedDay = firstMatch.day;
      }
      saveState();
      renderPartidos();
    });
  });
}

function renderDayStrip() {
  const container = document.getElementById('day-strip');
  const days = WEEKS[state.selectedWeek];
  container.innerHTML = days.map((d, idx) => {
    const hasMatches = state.matches.some(m => m.sport === state.selectedSport && m.week === state.selectedWeek && m.day === idx);
    return `
      <button class="day-item ${state.selectedDay === idx ? 'active' : ''} ${hasMatches ? 'has-matches' : ''}" data-day="${idx}">
        <span class="day-name">${d.short}</span>
        <span class="day-num">${d.num}</span>
        <span class="day-dot"></span>
      </button>
    `;
  }).join('');
  container.querySelectorAll('.day-item').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedDay = Number(btn.dataset.day);
      saveState();
      renderPartidos();
    });
  });
}

function renderPartidos() {
  renderSportPills();
  document.querySelectorAll('.week-btn').forEach(b => {
    b.classList.toggle('active', Number(b.dataset.week) === state.selectedWeek);
  });
  renderDayStrip();

  const q = state.searchQuery.trim().toLowerCase();
  const filtered = state.matches
    .filter(m => {
      if (q) {
        return (
          m.title.toLowerCase().includes(q) ||
          m.venue.toLowerCase().includes(q) ||
          m.organizer.toLowerCase().includes(q) ||
          m.sport.toLowerCase().includes(q) ||
          m.level.toLowerCase().includes(q)
        );
      }
      return m.sport === state.selectedSport && m.week === state.selectedWeek && m.day === state.selectedDay;
    })
    .sort((a, b) => a.time.localeCompare(b.time));

  // Resumen outdoor exclusivo del Tema 6
  const summarySlot = document.getElementById('outdoor-summary-slot');
  if (activeTheme.layout === 'outdoor') {
    const rainCount = filtered.filter(m => m.status === 'rain_risk').length;
    const cancelCount = filtered.filter(m => m.status === 'canceled').length;
    const note = cancelCount > 0 ? `${cancelCount} cancelado` : (rainCount > 0 ? `${rainCount} con aviso lluvia` : 'Sin avisos de lluvia');
    summarySlot.innerHTML = `
      <div class="outdoor-banner">
        <span>${filtered.length} partido${filtered.length === 1 ? '' : 's'} de ${escapeHtml(state.selectedSport)}</span>
        <span>${note}</span>
      </div>
    `;
  } else {
    summarySlot.innerHTML = '';
  }

  const listEl = document.getElementById('match-list');
  if (filtered.length === 0) {
    const dayObj = WEEKS[state.selectedWeek][state.selectedDay];
    listEl.innerHTML = `
      <div class="empty-state">
        <strong>Sin partidos de ${escapeHtml(state.selectedSport)} el ${dayObj.short} ${dayObj.num}</strong>
        <p>¿Te animas a alquilar pista y montar una pachanga a tu hora?</p>
        <button class="btn-primary-full" style="max-width:220px;" id="btn-empty-create">+ Crear partido</button>
      </div>
    `;
    document.getElementById('btn-empty-create').addEventListener('click', () => switchTab('crear'));
  } else {
    listEl.innerHTML = filtered.map(renderMatchCard).join('');
    listEl.querySelectorAll('[data-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        const card = e.currentTarget;
        openMatchDetail(card.dataset.id);
      });
    });
  }
  updateMyBadge();
}

/* ========================================
   DETALLE DEL PARTIDO
======================================== */
function openMatchDetail(matchId) {
  currentMatchId = matchId;
  mapExpanded = false;
  const m = state.matches.find(x => x.id === matchId);
  simulateOrgMode = m ? !!m.isUserOrganizer : false;

  renderDetail();
  requestAnimationFrame(() => {
    document.getElementById('screen-detalle').classList.add('open');
  });
}

function closeMatchDetail() {
  document.getElementById('screen-detalle').classList.remove('open');
  currentMatchId = null;
  if (currentTab === 'partidos') renderPartidos();
  if (currentTab === 'mis-partidos') renderMisPartidos();
}

function renderMiniMapSvg(venue) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
  const isDark = activeThemeId === '2';
  const bg = isDark ? '#1E293B' : '#E8EFF5';
  const park = isDark ? '#14532D' : '#DCE8E2';
  const road = isDark ? '#334155' : '#FFFFFF';
  const pin = isDark ? '#38BDF8' : '#102A43';
  return `
    <div class="map-drawer ${mapExpanded ? 'open' : ''}" id="map-drawer">
      <svg class="map-canvas" viewBox="0 0 360 122" xmlns="http://www.w3.org/2000/svg">
        <rect width="360" height="122" fill="${bg}"/>
        <rect x="112" y="18" width="136" height="84" rx="10" fill="${park}"/>
        <path d="M0 32 L360 58" stroke="${road}" stroke-width="10"/>
        <path d="M0 98 L360 76" stroke="${road}" stroke-width="8"/>
        <path d="M92 0 L72 122" stroke="${road}" stroke-width="9"/>
        <path d="M266 0 L286 122" stroke="${road}" stroke-width="9"/>
        <circle cx="180" cy="58" r="18" fill="${pin}" opacity="0.18"/>
        <path d="M180 32C171.7 32 165 38.7 165 47C165 58.2 180 74 180 74C180 74 195 58.2 195 47C195 38.7 188.3 32 180 32ZM180 52.5C177 52.5 174.5 50 174.5 47C174.5 44 177 41.5 180 41.5C183 41.5 185.5 44 185.5 47C185.5 50 183 52.5 180 52.5Z" fill="${pin}"/>
      </svg>
      <span class="map-label-chip">${escapeHtml(venue)}</span>
      <a class="map-open-link" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Abrir en Maps ↗</a>
    </div>
  `;
}

function renderDetail() {
  const m = state.matches.find(x => x.id === currentMatchId);
  if (!m) return;

  const dayObj = WEEKS[m.week][m.day];
  document.getElementById('detail-title').textContent = `${m.sport} · ${dayObj.short} ${m.time}`;
  document.getElementById('detail-status-pill').innerHTML = getStatusBadgeHtml(m);

  const myTeam = getUserTeam(m);
  const full = isMatchFull(m);
  const isCanceled = m.status === 'canceled';
  const inWaitlist = m.waitlist.includes(state.userName);

  const renderPlayers = (arr) => {
    let html = arr.map(p => `<li class="player-item ${p === state.userName ? 'is-me' : ''}">• ${escapeHtml(p)}${p === state.userName ? ' (Tú)' : ''}</li>`).join('');
    for (let i = 0; i < m.perTeam - arr.length; i++) {
      html += `<li class="player-slot-empty">Plaza libre</li>`;
    }
    return html;
  };

  const whiteFull = m.white.length >= m.perTeam;
  const navyFull = m.navy.length >= m.perTeam;

  const orgSectionHtml = simulateOrgMode ? `
    <div class="org-card">
      <div class="org-header">
        <span class="org-title">Acciones de organizador</span>
        <span class="org-hint">Avisa al chat al instante</span>
      </div>
      <div class="org-actions">
        ${isCanceled ? `
          <button type="button" class="btn-org-restore" id="btn-org-restore">↺ Reactivar partido</button>
        ` : `
          <button type="button" class="btn-org-rain" id="btn-org-rain">
            ${m.status === 'rain_risk' ? '✓ Quitar aviso lluvia' : '⚠ Avisar lluvia'}
          </button>
          <button type="button" class="btn-org-cancel" id="btn-org-cancel">✕ Cancelar por lluvia</button>
        `}
      </div>
    </div>
  ` : '';

  const waitlistHtml = (full && !myTeam && !isCanceled) ? `
    <div class="waitlist-box">
      <p><strong>Partido completo (${m.perTeam * 2}/${m.perTeam * 2}).</strong> Si alguien se cae a última hora, te avisamos para entrar enseguida. ${m.waitlist.length > 0 ? `(${m.waitlist.length} en espera)` : ''}</p>
      <button type="button" class="btn-waitlist ${inWaitlist ? 'in-list' : ''}" id="btn-waitlist">
        ${inWaitlist ? '✓ Apuntado en lista de espera (Salir)' : 'Apuntarme a lista de espera'}
      </button>
    </div>
  ` : '';

  const chatHtml = m.chat.map(msg => {
    if (msg.isOrg) {
      return `
        <div class="chat-msg-org ${msg.type === 'cancel' ? 'cancel-style' : ''}">
          <span class="chat-org-tag">ORGANIZADOR · ${escapeHtml(msg.sender)}</span>
          <div class="chat-org-text">${escapeHtml(msg.text)}</div>
          <span class="chat-time">${escapeHtml(msg.time)}</span>
        </div>
      `;
    }
    const mine = msg.sender === state.userName;
    return `
      <div class="chat-bubble-wrap ${mine ? 'mine' : ''}">
        <span class="chat-sender">${escapeHtml(msg.sender)} · ${escapeHtml(msg.time)}</span>
        <div class="chat-bubble">${escapeHtml(msg.text)}</div>
      </div>
    `;
  }).join('');

  const bodyEl = document.getElementById('detail-body');
  bodyEl.innerHTML = `
    <div class="card">
      <div class="location-row">
        <div class="location-text">
          <svg width="18" height="18" style="flex-shrink:0;margin-top:1px;color:var(--primary);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${escapeHtml(m.venue)} · ${escapeHtml(m.surface)}</span>
        </div>
        <button type="button" class="map-toggle-btn ${mapExpanded ? 'open' : ''}" id="btn-toggle-map">
          ${mapExpanded ? 'Ocultar mapa ▴' : 'Ver mapa ▾'}
        </button>
      </div>

      ${renderMiniMapSvg(m.venue)}

      <div class="badges-row" style="margin-bottom:6px;">
        <span class="badge badge-level">Nivel: ${escapeHtml(m.level)}</span>
        ${m.bibs ? `<span class="badge badge-level">Lleva petos</span>` : ''}
      </div>
      <p class="info-line"><strong>Org:</strong> ${escapeHtml(m.organizer)} · ${escapeHtml(m.rental)}</p>
      <p class="info-line"><strong>Reglas:</strong> ${escapeHtml(m.rules)}</p>
    </div>

    <div class="role-switch-bar">
      <span>Modo piloto: <strong>${simulateOrgMode ? 'Organizador' : 'Jugador'}</strong></span>
      <button type="button" class="role-switch-btn" id="btn-toggle-role">
        Cambiar a ${simulateOrgMode ? 'Jugador' : 'Organizador'}
      </button>
    </div>

    ${orgSectionHtml}

    <div class="card">
      <div class="section-heading">
        <span>Elige tu equipación</span>
        <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${m.white.length + m.navy.length}/${m.perTeam * 2} plazas</span>
      </div>

      <div class="teams-grid">
        <div class="team-col ${myTeam === 'white' ? 'joined' : ''}">
          <div class="team-head">
            ${jerseySVG('white', 32)}
            <div>
              <div class="team-name">Equipo Blanco</div>
              <div class="team-count">${m.white.length}/${m.perTeam} plazas</div>
            </div>
          </div>
          <ul class="player-list">${renderPlayers(m.white)}</ul>
          ${myTeam === 'white'
            ? `<button type="button" class="btn-team-leave" data-action="leave" ${isCanceled ? 'disabled' : ''}>Salir del equipo</button>`
            : `<button type="button" class="btn-team-white" data-action="join-white" ${(whiteFull || isCanceled) ? 'disabled' : ''}>${whiteFull ? 'Completo' : 'Unirme de Blanco'}</button>`
          }
        </div>

        <div class="team-col ${myTeam === 'navy' ? 'joined' : ''}">
          <div class="team-head">
            ${jerseySVG('navy', 32)}
            <div>
              <div class="team-name">Equipo Azul Oscuro</div>
              <div class="team-count">${m.navy.length}/${m.perTeam} plazas</div>
            </div>
          </div>
          <ul class="player-list">${renderPlayers(m.navy)}</ul>
          ${myTeam === 'navy'
            ? `<button type="button" class="btn-team-leave" data-action="leave" ${isCanceled ? 'disabled' : ''}>Salir del equipo</button>`
            : `<button type="button" class="btn-team-navy" data-action="join-navy" ${(navyFull || isCanceled) ? 'disabled' : ''}>${navyFull ? 'Completo' : 'Unirme de Azul'}</button>`
          }
        </div>
      </div>

      ${waitlistHtml}
      ${isCanceled ? `<div class="canceled-notice">Partido cancelado por lluvia. Las inscripciones están cerradas.</div>` : ''}
    </div>

    <div class="card">
      <div class="section-heading">Chat del partido</div>
      <div class="chat-list">${chatHtml}</div>
    </div>
  `;

  document.getElementById('btn-toggle-map').addEventListener('click', (e) => {
    mapExpanded = !mapExpanded;
    const btn = e.currentTarget;
    const drawer = document.getElementById('map-drawer');
    btn.classList.toggle('open', mapExpanded);
    btn.textContent = mapExpanded ? 'Ocultar mapa ▴' : 'Ver mapa ▾';
    if (drawer) drawer.classList.toggle('open', mapExpanded);
  });

  document.getElementById('btn-toggle-role').addEventListener('click', () => {
    simulateOrgMode = !simulateOrgMode;
    renderDetail();
  });

  if (simulateOrgMode) {
    const rainBtn = document.getElementById('btn-org-rain');
    const cancelBtn = document.getElementById('btn-org-cancel');
    const restoreBtn = document.getElementById('btn-org-restore');

    if (rainBtn) {
      rainBtn.addEventListener('click', () => {
        if (m.status === 'rain_risk') {
          m.status = 'open';
          m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'info', text: 'Aviso de lluvia retirado. El tiempo ha mejorado, ¡seguimos adelante!', time: getNowTime() });
          showToast('Aviso de lluvia retirado');
        } else {
          m.status = 'rain_risk';
          m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'rain', text: '⚠ Posible lluvia a la hora del partido. Estad atentos al chat por si tenemos que cancelar.', time: getNowTime() });
          showToast('Aviso de posible lluvia publicado');
        }
        saveState();
        renderDetail();
      });
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        m.status = 'canceled';
        m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'cancel', text: '✕ Partido cancelado por lluvia. Se anula la reserva de la cancha sin coste.', time: getNowTime() });
        saveState();
        renderDetail();
        showToast('Partido cancelado por lluvia');
      });
    }

    if (restoreBtn) {
      restoreBtn.addEventListener('click', () => {
        m.status = 'open';
        m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'info', text: '¡Partido reactivado! La pista está en condiciones para jugar.', time: getNowTime() });
        saveState();
        renderDetail();
        showToast('Partido reactivado');
      });
    }
  }

  bodyEl.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      m.white = m.white.filter(p => p !== state.userName);
      m.navy = m.navy.filter(p => p !== state.userName);
      m.waitlist = m.waitlist.filter(p => p !== state.userName);

      if (action === 'join-white') {
        m.white.push(state.userName);
        showToast('Apuntado al Equipo Blanco');
      } else if (action === 'join-navy') {
        m.navy.push(state.userName);
        showToast('Apuntado al Equipo Azul Oscuro');
      } else {
        showToast('Has salido del partido');
      }
      saveState();
      renderDetail();
      updateMyBadge();
    });
  });

  const waitBtn = document.getElementById('btn-waitlist');
  if (waitBtn) {
    waitBtn.addEventListener('click', () => {
      if (m.waitlist.includes(state.userName)) {
        m.waitlist = m.waitlist.filter(p => p !== state.userName);
        showToast('Has salido de la lista de espera');
      } else {
        m.waitlist.push(state.userName);
        showToast('Apuntado a la lista de espera');
      }
      saveState();
      renderDetail();
      updateMyBadge();
    });
  }
}

/* ========================================
   MIS PARTIDOS & NAVEGACIÓN
======================================== */
function getMyMatches() {
  return state.matches.filter(m =>
    getUserTeam(m) !== null || m.waitlist.includes(state.userName) || m.isUserOrganizer
  );
}

function updateMyBadge() {
  const count = getMyMatches().length;
  const badge = document.getElementById('my-count-badge');
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = 'flex';
  } else {
    badge.style.display = 'none';
  }
}

function renderMisPartidos() {
  const list = document.getElementById('my-matches-list');
  const mine = getMyMatches();
  if (mine.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <strong>Todavía no estás apuntado a ningún partido</strong>
        <p>Explora los partidos por horas y elige Equipo Blanco o Azul Oscuro.</p>
        <button class="btn-primary-full" style="max-width:220px;" id="btn-go-explore">Ver partidos</button>
      </div>
    `;
    document.getElementById('btn-go-explore').addEventListener('click', () => switchTab('partidos'));
  } else {
    list.innerHTML = mine.map(m => {
      const dayObj = WEEKS[m.week][m.day];
      const prefix = `<div style="font-size:11.5px;font-weight:700;color:var(--text-muted);margin-bottom:4px;">${m.week === 0 ? 'Esta semana' : 'Próxima semana'} · ${dayObj.short} ${dayObj.num}</div>`;
      return `<div>${prefix}${renderMatchCard(m)}</div>`;
    }).join('');
    list.querySelectorAll('[data-id]').forEach(el => {
      el.addEventListener('click', (e) => openMatchDetail(e.currentTarget.dataset.id));
    });
  }
  updateMyBadge();
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(`screen-${tab}`).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.tab === tab);
  });
  if (tab === 'partidos') renderPartidos();
  if (tab === 'mis-partidos') renderMisPartidos();
  if (tab === 'perfil') document.getElementById('p-name').value = state.userName;
}

document.querySelectorAll('.nav-item').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
document.getElementById('fab-create').addEventListener('click', () => switchTab('crear'));
document.getElementById('btn-back').addEventListener('click', closeMatchDetail);

document.querySelectorAll('.week-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.selectedWeek = Number(btn.dataset.week);
    saveState();
    renderPartidos();
  });
});

document.getElementById('btn-toggle-search').addEventListener('click', () => {
  const wrap = document.getElementById('search-bar-wrap');
  const input = document.getElementById('search-input');
  wrap.classList.toggle('open');
  if (wrap.classList.contains('open')) {
    input.focus();
  } else {
    input.value = '';
    state.searchQuery = '';
    renderPartidos();
  }
});
document.getElementById('search-input').addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  renderPartidos();
});

document.getElementById('chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text || !currentMatchId) return;
  const m = state.matches.find(x => x.id === currentMatchId);
  if (!m) return;
  m.chat.push({
    id: 'c' + Date.now(),
    sender: simulateOrgMode ? m.organizer : state.userName,
    isOrg: simulateOrgMode,
    type: 'info',
    text,
    time: getNowTime()
  });
  input.value = '';
  saveState();
  renderDetail();
  const scroll = document.getElementById('detail-body');
  scroll.scrollTop = scroll.scrollHeight;
});

document.querySelectorAll('#c-level-chips .choice-chip').forEach(ch => {
  ch.addEventListener('click', () => {
    createLevel = ch.dataset.level;
    document.querySelectorAll('#c-level-chips .choice-chip').forEach(x => x.classList.toggle('selected', x === ch));
  });
});
document.querySelectorAll('#c-team-chips .choice-chip').forEach(ch => {
  ch.addEventListener('click', () => {
    createTeam = ch.dataset.team;
    document.querySelectorAll('#c-team-chips .choice-chip').forEach(x => x.classList.toggle('selected', x === ch));
  });
});

document.getElementById('create-match-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const sport = document.getElementById('c-sport').value;
  const week = Number(document.getElementById('c-week').value);
  const day = Number(document.getElementById('c-day').value);
  const time = document.getElementById('c-time').value || '20:00';
  const surface = document.getElementById('c-surface').value;
  const venue = document.getElementById('c-venue').value.trim();
  const rental = document.getElementById('c-rental').value.trim() || 'Alquiler confirmado';
  const rules = document.getElementById('c-rules').value.trim() || 'Buen rollo y puntualidad';
  const bibs = document.getElementById('c-bibs').checked;
  const def = SPORT_DEFAULTS[sport] || { perTeam: 5, label: '5v5' };

  const newMatch = {
    id: 'm' + Date.now(),
    sport,
    week,
    day,
    time,
    title: `${sport} ${def.label} · ${venue}`,
    venue,
    surface,
    organizer: state.userName,
    isUserOrganizer: true,
    rental,
    bibs,
    level: createLevel,
    rules,
    status: 'open',
    perTeam: def.perTeam,
    white: createTeam === 'white' ? [state.userName] : [],
    navy: createTeam === 'navy' ? [state.userName] : [],
    waitlist: [],
    chat: [
      { id: 'c' + Date.now(), sender: state.userName, isOrg: true, type: 'info', text: `¡Partido creado! ${rental}. Elegid Equipo Blanco o Azul Oscuro al entrar.`, time: getNowTime() }
    ]
  };

  state.matches.unshift(newMatch);
  state.selectedSport = sport;
  state.selectedWeek = week;
  state.selectedDay = day;
  saveState();

  document.getElementById('c-venue').value = '';
  showToast('¡Partido publicado!');
  openMatchDetail(newMatch.id);
});

document.getElementById('btn-save-profile').addEventListener('click', () => {
  const val = document.getElementById('p-name').value.trim();
  if (!val) return;
  state.userName = val;
  saveState();
  showToast(`Nombre actualizado a ${val}`);
});

document.getElementById('btn-reset-demo').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  showToast('Datos del piloto reiniciados');
  switchTab('partidos');
});

renderPartidos();
