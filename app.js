const lastRace = [
  { pos: 1, name: "Kimi Antonelli",  team: "Mercedes",     teamColor: "#27F4D2", time: "Race Winner", flag: "🇮🇹" },
  { pos: 2, name: "Lewis Hamilton",  team: "Ferrari",      teamColor: "#E8002D", time: "+6.271s",     flag: "🇬🇧" },
  { pos: 3, name: "Isack Hadjar",    team: "Red Bull",     teamColor: "#3671C6", time: "+18.442s",    flag: "🇫🇷" },
  { pos: 4, name: "Oscar Piastri",   team: "McLaren",      teamColor: "#FF8000", time: "+27.890s",    flag: "🇦🇺" },
  { pos: 5, name: "Liam Lawson",     team: "Racing Bulls", teamColor: "#6692FF", time: "+35.114s",    flag: "🇳🇿" },
];

const drivers = [
  { pos: 1,  name: "Kimi Antonelli",  team: "Mercedes",      pts: 156, flag: "🇮🇹", nat: "Italiano",    age: 19, wins: 5, poles: 5 },
  { pos: 2,  name: "Lewis Hamilton",  team: "Ferrari",       pts: 90,  flag: "🇬🇧", nat: "Britânico",   age: 40, wins: 0, poles: 0 },
  { pos: 3,  name: "George Russell",  team: "Mercedes",      pts: 88,  flag: "🇬🇧", nat: "Britânico",   age: 27, wins: 1, poles: 1 },
  { pos: 4,  name: "Charles Leclerc", team: "Ferrari",       pts: 75,  flag: "🇲🇨", nat: "Monegasco",   age: 28, wins: 0, poles: 0 },
  { pos: 5,  name: "Oscar Piastri",   team: "McLaren",       pts: 60,  flag: "🇦🇺", nat: "Australiano", age: 24, wins: 0, poles: 0 },
  { pos: 6,  name: "Lando Norris",    team: "McLaren",       pts: 58,  flag: "🇬🇧", nat: "Britânico",   age: 25, wins: 0, poles: 0 },
  { pos: 7,  name: "Max Verstappen",  team: "Red Bull",      pts: 43,  flag: "🇳🇱", nat: "Holandês",    age: 28, wins: 0, poles: 0 },
  { pos: 8,  name: "Isack Hadjar",    team: "Red Bull",      pts: 29,  flag: "🇫🇷", nat: "Francês",     age: 20, wins: 0, poles: 0 },
  { pos: 9,  name: "Liam Lawson",     team: "Racing Bulls",  pts: 26,  flag: "🇳🇿", nat: "Neozelandês", age: 22, wins: 0, poles: 0 },
  { pos: 10, name: "Pierre Gasly",    team: "Alpine",        pts: 26,  flag: "🇫🇷", nat: "Francês",     age: 30, wins: 0, poles: 0 },
];

const teams = [
  { pos: 1,  name: "Mercedes",     pts: 244, color: "#27F4D2" },
  { pos: 2,  name: "Ferrari",      pts: 165, color: "#E8002D" },
  { pos: 3,  name: "McLaren",      pts: 118, color: "#FF8000" },
  { pos: 4,  name: "Red Bull",     pts: 72,  color: "#3671C6" },
  { pos: 5,  name: "Alpine",       pts: 41,  color: "#FF87BC" },
  { pos: 6,  name: "Racing Bulls", pts: 39,  color: "#6692FF" },
  { pos: 7,  name: "Haas",         pts: 18,  color: "#B6BABD" },
  { pos: 8,  name: "Williams",     pts: 11,  color: "#64C4FF" },
  { pos: 9,  name: "Aston Martin", pts: 1,   color: "#229971" },
  { pos: 10, name: "Cadillac",     pts: 0,   color: "#C0392B" },
];

const calendar = [
  { r: 1,   name: "Grande Prêmio da Austrália",      loc: "Melbourne",         date: "8 Mar",  status: "done"      },
  { r: 2,   name: "Grande Prêmio da China",          loc: "Xangai",            date: "15 Mar", status: "done"      },
  { r: 3,   name: "Grande Prêmio do Japão",          loc: "Suzuka",            date: "29 Mar", status: "done"      },
  { r: "—", name: "Grande Prêmio do Bahrein",        loc: "Sakhir",            date: "12 Abr", status: "cancelled" },
  { r: "—", name: "Grande Prêmio da Arábia Saudita", loc: "Jeddah",            date: "19 Abr", status: "cancelled" },
  { r: 4,   name: "Grande Prêmio de Miami",          loc: "Miami Gardens",     date: "3 Mai",  status: "done"      },
  { r: 5,   name: "Grande Prêmio do Canadá",         loc: "Montreal",          date: "24 Mai", status: "done"      },
  { r: 6,   name: "Grande Prêmio de Mônaco",         loc: "Monte Carlo",       date: "7 Jun",  status: "done"      },
  { r: 7,   name: "GP Barcelona-Catalunya",          loc: "Barcelona",         date: "14 Jun", status: "next"      },
  { r: 8,   name: "Grande Prêmio da Áustria",        loc: "Spielberg",         date: "28 Jun", status: "soon"      },
  { r: 9,   name: "Grande Prêmio da Grã-Bretanha",   loc: "Silverstone",       date: "5 Jul",  status: "soon"      },
  { r: 10,  name: "Grande Prêmio da Bélgica",        loc: "Spa-Francorchamps", date: "19 Jul", status: "soon"      },
  { r: 11,  name: "Grande Prêmio da Hungria",        loc: "Budapeste",         date: "26 Jul", status: "soon"      },
  { r: 12,  name: "Grande Prêmio da Holanda",        loc: "Zandvoort",         date: "23 Ago", status: "soon"      },
  { r: 13,  name: "Grande Prêmio da Itália",         loc: "Monza",             date: "6 Set",  status: "soon"      },
  { r: 14,  name: "Grande Prêmio de Madrid",         loc: "Madrid",            date: "13 Set", status: "soon"      },
  { r: 15,  name: "Grande Prêmio do Azerbaijão",     loc: "Baku",              date: "26 Set", status: "soon"      },
  { r: 16,  name: "Grande Prêmio de Singapura",      loc: "Singapura",         date: "11 Out", status: "soon"      },
  { r: 17,  name: "Grande Prêmio dos EUA",           loc: "Austin",            date: "25 Out", status: "soon"      },
  { r: 18,  name: "Grande Prêmio do México",         loc: "Cidade do México",  date: "1 Nov",  status: "soon"      },
  { r: 19,  name: "Grande Prêmio do Brasil",         loc: "São Paulo",         date: "8 Nov",  status: "soon"      },
  { r: 20,  name: "Grande Prêmio de Las Vegas",      loc: "Las Vegas",         date: "21 Nov", status: "soon"      },
  { r: 21,  name: "Grande Prêmio do Qatar",          loc: "Lusail",            date: "29 Nov", status: "soon"      },
  { r: 22,  name: "Grande Prêmio de Abu Dhabi",      loc: "Yas Marina",        date: "6 Dez",  status: "soon"      },
];

const teamColors = {
  "Mercedes":     "#27F4D2",
  "Ferrari":      "#E8002D",
  "McLaren":      "#FF8000",
  "Red Bull":     "#3671C6",
  "Racing Bulls": "#6692FF",
  "Alpine":       "#FF87BC",
  "Haas":         "#B6BABD",
  "Williams":     "#64C4FF",
  "Aston Martin": "#229971",
  "Cadillac":     "#C0392B",
};

/*RENDER: ÚLTIMO RESULTADO*/

const posClasses = ["pos-1", "pos-2", "pos-3"];

document.getElementById('last-results').innerHTML = lastRace.map(r => `
  <div class="result-card" onclick="openDriverByName('${r.name}')">
    <div class="result-pos ${posClasses[r.pos - 1] || 'pos-other'}">${r.pos}</div>
    <div class="result-team-bar" style="background:${r.teamColor}"></div>
    <div class="result-info">
      <div class="result-name">${r.flag} ${r.name}</div>
      <div class="result-team">${r.team}</div>
    </div>
    <div class="result-time">${r.time}</div>
  </div>
`).join('');

/*RENDER: CLASSIFICAÇÃO*/

let standMode = 'drivers';

function renderStandings() {
  const list = document.getElementById('standings-list');
  const maxPts = standMode === 'drivers' ? drivers[0].pts : teams[0].pts;

  if (standMode === 'drivers') {
    list.innerHTML = drivers.map(d => `
      <div class="standing-row" onclick="openDriver(${d.pos - 1})">
        <div class="st-rank ${d.pos <= 3 ? 'top' : ''}">${d.pos}</div>
        <div class="st-flag">${d.flag}</div>
        <div class="st-name">
          <div>${d.name}</div>
          <div class="st-team">${d.team}</div>
        </div>
        <div>
          <div class="pts-bar-wrap">
            <div class="pts-bar" style="width:${Math.round(d.pts / maxPts * 100)}%"></div>
          </div>
          <div class="pts-value">${d.pts}</div>
        </div>
      </div>
    `).join('');
  } else {
    list.innerHTML = teams.map(t => `
      <div class="standing-row">
        <div class="st-rank ${t.pos <= 3 ? 'top' : ''}">${t.pos}</div>
        <div class="team-dot" style="background:${t.color};width:12px;height:12px;border-radius:2px;flex-shrink:0"></div>
        <div class="st-name"><div>${t.name}</div></div>
        <div>
          <div class="pts-bar-wrap">
            <div class="pts-bar" style="width:${Math.round(t.pts / maxPts * 100)}%;background:${t.color}"></div>
          </div>
          <div class="pts-value" style="color:${t.color}">${t.pts}</div>
        </div>
      </div>
    `).join('');
  }
}

function switchTab(mode, btn) {
  standMode = mode;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderStandings();
}

renderStandings();

/*RENDER: CALENDÁRIO*/

document.getElementById('cal-list').innerHTML = calendar.map(c => `
  <div class="cal-card ${c.status}">
    <div class="cal-header">
      <div class="cal-round">${typeof c.r === 'number' ? 'R' + c.r : '✕'}</div>
      <div class="cal-info">
        <div class="cal-name">${c.name}</div>
        <div class="cal-loc">${c.loc}</div>
      </div>
      <div>
        <div class="cal-date">${c.date}</div>
        <div style="text-align:right;margin-top:4px">
          ${c.status === 'done'      ? '<span class="cal-status status-done">Concluído</span>'        :
            c.status === 'next'      ? '<span class="cal-status status-next">PRÓXIMA</span>'          :
            c.status === 'cancelled' ? '<span class="cal-status status-cancelled">Cancelado</span>'   :
            '<span class="cal-status status-soon">Em breve</span>'}
        </div>
      </div>
    </div>
  </div>
`).join('');

/*DRIVER DETAIL (OVERLAY) */

function openDriver(idx) {
  const d = drivers[idx];
  if (!d) return;

  const tc = teamColors[d.team] || '#888';

  document.getElementById('driver-detail').innerHTML = `
    <div class="driver-hero">
      <div class="driver-num">${d.pts}</div>
      <div class="driver-flag2">${d.flag}</div>
      <div class="driver-dname">${d.name}</div>
      <div class="driver-team2">
        <span class="team-dot" style="background:${tc}"></span>
        ${d.team}
      </div>
    </div>
    <div class="driver-stats">
      <div class="stat-box">
        <div class="stat-val">${d.pts}</div>
        <div class="stat-lbl">Pontos 2026</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${d.wins}</div>
        <div class="stat-lbl">Vitórias</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${d.poles}</div>
        <div class="stat-lbl">Poles</div>
      </div>
      <div class="stat-box">
        <div class="stat-val">${d.age}</div>
        <div class="stat-lbl">Idade</div>
      </div>
      <div class="stat-box" style="grid-column:1/-1">
        <div class="stat-val" style="font-size:15px">${d.nat}</div>
        <div class="stat-lbl">Nacionalidade · P${d.pos} no mundial</div>
      </div>
    </div>
  `;

  document.getElementById('driver-overlay').classList.add('open');
}

function openDriverByName(name) {
  const idx = drivers.findIndex(d => d.name === name);
  if (idx >= 0) openDriver(idx);
}

function closeDriver() {
  document.getElementById('driver-overlay').classList.remove('open');
}

/*NAVEGAÇÃO*/

function nav(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  btn.classList.add('active');
}

/*CONTAGEM REGRESSIVA */

function updateCountdown() {
  const target = new Date('2026-06-14T14:00:00+02:00');
  const diff = target - new Date();

  if (diff <= 0) {
    ['cd-d', 'cd-h', 'cd-m', 'cd-s'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  document.getElementById('cd-d').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-h').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-m').textContent = String(minutes).padStart(2, '0');
  document.getElementById('cd-s').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);
