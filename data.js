// Shared data store & helpers for all 6 distinct PistaYa pilots
const PISTAYA_STORAGE = 'pistaya_pilots_v3';

const PISTAYA_SPORTS = ['Fútbol Sala', 'Fútbol 7', 'Pádel', 'Baloncesto'];
const PISTAYA_WEEKS = [
  [
    { short: 'Lun', num: 4 }, { short: 'Mar', num: 5 }, { short: 'Mié', num: 6 },
    { short: 'Jue', num: 7 }, { short: 'Vie', num: 8 }, { short: 'Sáb', num: 9 }, { short: 'Dom', num: 10 }
  ],
  [
    { short: 'Lun', num: 11 }, { short: 'Mar', num: 12 }, { short: 'Mié', num: 13 },
    { short: 'Jue', num: 14 }, { short: 'Vie', num: 15 }, { short: 'Sáb', num: 16 }, { short: 'Dom', num: 17 }
  ]
];

const PISTAYA_DEFAULTS = {
  'Fútbol Sala': { perTeam: 5, label: '5v5', icon: '⚽' },
  'Fútbol 7': { perTeam: 7, label: '7v7', icon: '🥅' },
  'Pádel': { perTeam: 2, label: '2v2', icon: '🎾' },
  'Baloncesto': { perTeam: 5, label: '5v5', icon: '🏀' }
};

function getSeedMatches() {
  return [
    {
      id: 'm1', sport: 'Fútbol Sala', week: 0, day: 2, time: '19:00',
      title: 'Fútbol Sala 5v5 · Polideportivo Norte',
      venue: 'Polideportivo Norte (Pista 2)', surface: 'Pista cubierta',
      mapX: 28, mapY: 32,
      organizer: 'Carlos M.', isUserOrganizer: false,
      rental: 'Alquiler incluido (4 €/pers.)', bibs: true, level: 'Pachanga',
      rules: '5v5 · 60 min · Sin entradas fuertes · Puntualidad 10 min antes',
      status: 'open', perTeam: 5,
      white: ['Carlos', 'Ana', 'Marcos', 'Iván', 'Raúl'],
      navy: ['Lucía', 'Dani', 'Sergio', 'Elena', 'Hugo'],
      waitlist: ['Pablo'],
      chat: [
        { id: 'c1', sender: 'Carlos M.', isOrg: true, type: 'info', text: 'Pista cubierta reservada y pagada. Recordad traer camiseta blanca o azul oscuro según equipo.', time: '16:10' },
        { id: 'c2', sender: 'Lucía', isOrg: false, text: '¡Perfecto! Llevo azul marino.', time: '16:45' }
      ]
    },
    {
      id: 'm2', sport: 'Fútbol Sala', week: 0, day: 2, time: '20:30',
      title: 'Fútbol Sala 5v5 · Parque Oeste',
      venue: 'Pista Exterior Parque Oeste', surface: 'Aire libre',
      mapX: 56, mapY: 54,
      organizer: 'Carlos M.', isUserOrganizer: true,
      rental: 'Alquiler confirmado (5 €/pers.)', bibs: true, level: 'Pachanga',
      rules: '5v5 · 60 min · Sin entradas fuertes · 10 min antes',
      status: 'rain_risk', perTeam: 5,
      white: ['Carlos', 'Ana', 'Marcos', 'Iván'],
      navy: ['Lucía', 'Dani', 'Sergio', 'Elena'],
      waitlist: [],
      chat: [
        { id: 'c3', sender: 'Carlos M.', isOrg: true, type: 'rain', text: 'Dan llovizna a las 20:30. A las 19:30 aviso aquí si seguimos o cancelamos sin coste.', time: '18:05' },
        { id: 'c4', sender: 'Lucía', isOrg: false, text: '¡Genial Carlos, estoy atenta!', time: '18:12' }
      ]
    },
    {
      id: 'm3', sport: 'Fútbol Sala', week: 0, day: 2, time: '21:30',
      title: 'Fútbol Sala · Pistas Exteriores Sur',
      venue: 'Pistas Exteriores Sur', surface: 'Aire libre',
      mapX: 76, mapY: 74,
      organizer: 'Diego P.', isUserOrganizer: false,
      rental: 'Pista municipal (3 €/pers.)', bibs: true, level: 'Pachanga',
      rules: '5v5 · 60 min · Cambio de portero cada 10 min',
      status: 'canceled', perTeam: 5,
      white: ['Diego', 'Javi', 'Mario', 'Nuria'],
      navy: ['Sofía', 'Adrián', 'Gabi', 'Óscar'],
      waitlist: [],
      chat: [
        { id: 'c5', sender: 'Diego P.', isOrg: true, type: 'cancel', text: 'Partido cancelado por lluvia intensa en la zona sur. La pista está encharcada, nos vemos la próxima semana.', time: '19:40' }
      ]
    },
    {
      id: 'm4', sport: 'Fútbol Sala', week: 0, day: 4, time: '19:30',
      title: 'Fútbol Sala · Pabellón Central',
      venue: 'Pabellón Central Municipal', surface: 'Pista cubierta',
      mapX: 46, mapY: 42,
      organizer: 'Marta V.', isUserOrganizer: false,
      rental: 'Alquiler confirmado (5 €/pers.)', bibs: true, level: 'Medio',
      rules: '5v5 · 60 min · Ritmo alegre · Petos de reserva disponibles',
      status: 'open', perTeam: 5,
      white: ['Marta', 'Jorge', 'Alba'],
      navy: ['Víctor', 'Sara', 'Rubén'],
      waitlist: [],
      chat: [
        { id: 'c6', sender: 'Marta V.', isOrg: true, type: 'info', text: '¡Quedan 4 plazas! Al ser cubierta se juega seguro llueva o no.', time: '12:20' }
      ]
    },
    {
      id: 'm5', sport: 'Fútbol 7', week: 0, day: 2, time: '20:30',
      title: 'Fútbol 7 · Parque del Retiro',
      venue: 'Campo Césped Artificial Retiro', surface: 'Aire libre',
      mapX: 64, mapY: 46,
      organizer: 'Lucía R.', isUserOrganizer: false,
      rental: 'Cancha reservada (6 €/pers.)', bibs: true, level: 'Medio',
      rules: '7v7 · 70 min · Botas multitaco (no aluminio)',
      status: 'rain_risk', perTeam: 7,
      white: ['Lucía', 'Pedro', 'Luis', 'Fran', 'Bea', 'Nico'],
      navy: ['Tomi', 'Inés', 'Rafa', 'Clara', 'Manu'],
      waitlist: [],
      chat: [
        { id: 'c7', sender: 'Lucía R.', isOrg: true, type: 'rain', text: 'El cielo está cubierto. Si cae tormenta aviso 45 min antes.', time: '17:30' }
      ]
    },
    {
      id: 'm6', sport: 'Pádel', week: 0, day: 3, time: '18:30',
      title: 'Pádel 2v2 · Club Río Cristal',
      venue: 'Club Pádel Río (Pista 4)', surface: 'Pista cubierta',
      mapX: 34, mapY: 66,
      organizer: 'Laura G.', isUserOrganizer: false,
      rental: 'Pista reservada (7 €/pers.)', bibs: false, level: 'Pachanga',
      rules: '90 min · Pelotas nuevas incluidas · Buen rollo',
      status: 'open', perTeam: 2,
      white: ['Laura'],
      navy: ['David', 'Paula'],
      waitlist: [],
      chat: [
        { id: 'c8', sender: 'Laura G.', isOrg: true, type: 'info', text: 'Falta 1 persona para cerrar el partido de pádel.', time: '11:05' }
      ]
    },
    {
      id: 'm7', sport: 'Baloncesto', week: 0, day: 5, time: '11:00',
      title: 'Baloncesto 5v5 · Cancha Parque Este',
      venue: 'Cancha Exterior Parque Este', surface: 'Aire libre',
      mapX: 72, mapY: 36,
      organizer: 'Andrés K.', isUserOrganizer: false,
      rental: 'Pista pública gratuita', bibs: true, level: 'Pachanga',
      rules: '5v5 a 21 puntos · Sin contacto brusco',
      status: 'open', perTeam: 5,
      white: ['Andrés', 'Leo', 'Sam'],
      navy: ['César', 'Noa', 'Biel'],
      waitlist: [],
      chat: [
        { id: 'c9', sender: 'Andrés K.', isOrg: true, type: 'info', text: 'Llevo balón y petos por si alguien no tiene azul oscuro.', time: '09:15' }
      ]
    },
    {
      id: 'm8', sport: 'Fútbol Sala', week: 1, day: 1, time: '20:00',
      title: 'Fútbol Sala 5v5 · Polideportivo Norte',
      venue: 'Polideportivo Norte (Pista 1)', surface: 'Pista cubierta',
      mapX: 28, mapY: 32,
      organizer: 'Carlos M.', isUserOrganizer: true,
      rental: 'Alquiler confirmado (5 €/pers.)', bibs: true, level: 'Pachanga',
      rules: '5v5 · 60 min · Sin entradas fuertes · 10 min antes',
      status: 'open', perTeam: 5,
      white: ['Carlos', 'Ana'],
      navy: ['Dani', 'Elena'],
      waitlist: [],
      chat: [
        { id: 'c10', sender: 'Carlos M.', isOrg: true, type: 'info', text: '¡Abierto el partido de la semana que viene! Id eligiendo camiseta.', time: '10:00' }
      ]
    }
  ];
}

window.PistaStore = {
  load() {
    try {
      const raw = localStorage.getItem(PISTAYA_STORAGE);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* fallback */ }
    return {
      userName: 'Álex',
      selectedSport: 'Fútbol Sala',
      selectedWeek: 0,
      selectedDay: 2,
      matches: getSeedMatches()
    };
  },
  save(st) {
    try { localStorage.setItem(PISTAYA_STORAGE, JSON.stringify(st)); } catch (e) { /* ignore */ }
  },
  reset() {
    localStorage.removeItem(PISTAYA_STORAGE);
    return this.load();
  },
  esc(str) {
    return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  },
  now() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  },
  isFull(m) {
    return m.white.length >= m.perTeam && m.navy.length >= m.perTeam;
  },
  userTeam(st, m) {
    if (m.white.includes(st.userName)) return 'white';
    if (m.navy.includes(st.userName)) return 'navy';
    return null;
  },
  jersey(color, size = 20, dark = false) {
    const fill = color === 'navy' ? (dark ? '#1E3A8A' : '#102A43') : '#FFFFFF';
    const stroke = dark ? (color === 'navy' ? '#93C5FD' : '#CBD5E1') : '#102A43';
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3L2 6.5L5 10L7 8.5V20H17V8.5L19 10L22 6.5L18 3H15C14.4 4.4 13.3 5.2 12 5.2C10.7 5.2 9.6 4.4 9 3H6Z"/></svg>`;
  },
  mapsUrl(venue) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
  },
  toggleRain(st, m) {
    if (m.status === 'rain_risk') {
      m.status = 'open';
      m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'info', text: 'Aviso de lluvia retirado. ¡Seguimos adelante!', time: this.now() });
      this.save(st);
      return 'Aviso de lluvia retirado';
    }
    m.status = 'rain_risk';
    m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'rain', text: '⚠ Posible lluvia a la hora del partido. Estad atentos al chat.', time: this.now() });
    this.save(st);
    return 'Aviso de lluvia publicado en el chat';
  },
  cancelRain(st, m) {
    m.status = 'canceled';
    m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'cancel', text: '✕ Partido cancelado por lluvia. Reserva anulada sin coste.', time: this.now() });
    this.save(st);
    return 'Partido cancelado por lluvia';
  },
  restoreMatch(st, m) {
    m.status = 'open';
    m.chat.push({ id: 'c' + Date.now(), sender: m.organizer, isOrg: true, type: 'info', text: '¡Partido reactivado! La pista está lista para jugar.', time: this.now() });
    this.save(st);
    return 'Partido reactivado';
  },
  joinTeam(st, m, team) {
    m.white = m.white.filter(p => p !== st.userName);
    m.navy = m.navy.filter(p => p !== st.userName);
    m.waitlist = m.waitlist.filter(p => p !== st.userName);
    if (team === 'white' && m.white.length < m.perTeam) {
      m.white.push(st.userName);
      this.save(st);
      return 'Te has unido al Equipo Blanco';
    }
    if (team === 'navy' && m.navy.length < m.perTeam) {
      m.navy.push(st.userName);
      this.save(st);
      return 'Te has unido al Equipo Azul Oscuro';
    }
    this.save(st);
    return 'Has salido del partido';
  },
  toggleWaitlist(st, m) {
    if (m.waitlist.includes(st.userName)) {
      m.waitlist = m.waitlist.filter(p => p !== st.userName);
      this.save(st);
      return 'Has salido de la lista de espera';
    }
    m.waitlist.push(st.userName);
    this.save(st);
    return 'Apuntado a la lista de espera';
  },
  renderSwitcher(activeNum, label) {
    return `
      <div style="width:100%;max-width:412px;background:rgba(15,23,42,0.92);color:#F8FAFC;border-radius:14px;padding:6px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;font-family:Roboto,-apple-system,sans-serif;">
        <a href="index.html" style="color:#E2E8F0;text-decoration:none;font-weight:700;padding:4px 8px;border-radius:8px;background:rgba(255,255,255,0.12);white-space:nowrap;">← Hub</a>
        <div style="display:flex;gap:4px;">
          ${[1,2,3,4,5,6].map(n => `<a href="piloto-${n}.html" style="width:26px;height:26px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font-weight:800;${n===activeNum?'background:#FFFFFF;color:#0F172A;':'background:rgba(255,255,255,0.1);color:#CBD5E1;'}">${n}</a>`).join('')}
        </div>
        <span style="font-size:11px;font-weight:600;color:#94A3B8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:96px;">${this.esc(label)}</span>
      </div>
    `;
  }
};
