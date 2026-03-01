  const pad = n => String(n).padStart(2, '0');

  // Generate horizontal lines
  const hLines = document.getElementById('h-lines');
  for (let i = 0; i < 8; i++) {
    const l = document.createElement('div');
    l.className = 'h-line';
    l.style.top = (12.5 * i) + '%';
    hLines.appendChild(l);
  }

  const quotes = [
    { text: '"Time flies over us, but leaves its shadow behind."', author: 'Nathaniel Hawthorne' },
    { text: '"The two most powerful warriors are patience and time."', author: 'Leo Tolstoy' },
    { text: '"Time is the most valuable thing a man can spend."', author: 'Theophrastus' },
    { text: '"Lost time is never found again."', author: 'Benjamin Franklin' },
  ];

  let quoteIdx = 0;
  document.getElementById('quote-text').textContent = quotes[0].text;
  document.querySelector('.quote-author').textContent = '— ' + quotes[0].author;
  setInterval(() => {
    quoteIdx = (quoteIdx + 1) % quotes.length;
    const el = document.getElementById('quote-text');
    el.style.opacity = 0;
    el.style.transition = 'opacity 0.5s';
    setTimeout(() => {
      el.textContent = quotes[quoteIdx].text;
      document.querySelector('.quote-author').textContent = '— ' + quotes[quoteIdx].author;
      el.style.opacity = 0.6;
    }, 500);
  }, 12000);

  // ── TIMEZONE DATA ──────────────────────────────────────────────
  const ALL_CITIES = [
    { name: 'São Paulo',      tz: 'America/Sao_Paulo' },
    { name: 'New York',       tz: 'America/New_York' },
    { name: 'Los Angeles',    tz: 'America/Los_Angeles' },
    { name: 'Chicago',        tz: 'America/Chicago' },
    { name: 'Toronto',        tz: 'America/Toronto' },
    { name: 'Buenos Aires',   tz: 'America/Argentina/Buenos_Aires' },
    { name: 'Bogotá',         tz: 'America/Bogota' },
    { name: 'Lima',           tz: 'America/Lima' },
    { name: 'Santiago',       tz: 'America/Santiago' },
    { name: 'Mexico City',    tz: 'America/Mexico_City' },
    { name: 'London',         tz: 'Europe/London' },
    { name: 'Paris',          tz: 'Europe/Paris' },
    { name: 'Berlin',         tz: 'Europe/Berlin' },
    { name: 'Madrid',         tz: 'Europe/Madrid' },
    { name: 'Rome',           tz: 'Europe/Rome' },
    { name: 'Amsterdam',      tz: 'Europe/Amsterdam' },
    { name: 'Zurich',         tz: 'Europe/Zurich' },
    { name: 'Stockholm',      tz: 'Europe/Stockholm' },
    { name: 'Warsaw',         tz: 'Europe/Warsaw' },
    { name: 'Athens',         tz: 'Europe/Athens' },
    { name: 'Istanbul',       tz: 'Europe/Istanbul' },
    { name: 'Moscow',         tz: 'Europe/Moscow' },
    { name: 'Cairo',          tz: 'Africa/Cairo' },
    { name: 'Lagos',          tz: 'Africa/Lagos' },
    { name: 'Nairobi',        tz: 'Africa/Nairobi' },
    { name: 'Johannesburg',   tz: 'Africa/Johannesburg' },
    { name: 'Dubai',          tz: 'Asia/Dubai' },
    { name: 'Mumbai',         tz: 'Asia/Kolkata' },
    { name: 'Delhi',          tz: 'Asia/Kolkata' },
    { name: 'Dhaka',          tz: 'Asia/Dhaka' },
    { name: 'Bangkok',        tz: 'Asia/Bangkok' },
    { name: 'Singapore',      tz: 'Asia/Singapore' },
    { name: 'Kuala Lumpur',   tz: 'Asia/Kuala_Lumpur' },
    { name: 'Hong Kong',      tz: 'Asia/Hong_Kong' },
    { name: 'Shanghai',       tz: 'Asia/Shanghai' },
    { name: 'Beijing',        tz: 'Asia/Shanghai' },
    { name: 'Seoul',          tz: 'Asia/Seoul' },
    { name: 'Tokyo',          tz: 'Asia/Tokyo' },
    { name: 'Osaka',          tz: 'Asia/Tokyo' },
    { name: 'Sydney',         tz: 'Australia/Sydney' },
    { name: 'Melbourne',      tz: 'Australia/Melbourne' },
    { name: 'Auckland',       tz: 'Pacific/Auckland' },
    { name: 'Honolulu',       tz: 'Pacific/Honolulu' },
  ];

  // Current slot config
  let slots = [
    { name: 'New York',  tz: 'America/New_York' },
    { name: 'London',    tz: 'Europe/London' },
    { name: 'Tokyo',     tz: 'Asia/Tokyo' },
  ];

  let activeSlot = null;
  let filteredCities = [...ALL_CITIES];

  // ── PICKER ────────────────────────────────────────────────────
  function openPicker(slotIdx) {
    activeSlot = slotIdx;
    document.getElementById('picker-title').textContent = `SLOT ${slotIdx + 1} — CHOOSE CITY`;
    document.getElementById('picker-search').value = '';
    filteredCities = [...ALL_CITIES];
    renderPickerGrid();
    const overlay = document.getElementById('picker-overlay');
    overlay.classList.add('visible');
    document.getElementById('picker-search').focus();
  }

  function closePicker(e) {
    if (e === null || e.target === document.getElementById('picker-overlay')) {
      document.getElementById('picker-overlay').classList.remove('visible');
      activeSlot = null;
    }
  }

  function filterCities(q) {
    const lower = q.toLowerCase().trim();
    filteredCities = lower ? ALL_CITIES.filter(c => c.name.toLowerCase().includes(lower)) : [...ALL_CITIES];
    renderPickerGrid();
  }

  function renderPickerGrid() {
    const grid = document.getElementById('picker-grid');
    grid.innerHTML = '';
    const now = new Date();
    filteredCities.forEach(city => {
      const btn = document.createElement('button');
      btn.className = 'picker-city';
      if (slots[activeSlot] && slots[activeSlot].tz === city.tz && slots[activeSlot].name === city.name) {
        btn.classList.add('active');
      }
      const t = now.toLocaleTimeString('pt-BR', { timeZone: city.tz, hour: '2-digit', minute: '2-digit', hour12: false });
      btn.innerHTML = `<span class="pc-name">${city.name}</span><span class="pc-time">${t}</span>`;
      btn.onclick = () => selectCity(city);
      grid.appendChild(btn);
    });
  }

  function selectCity(city) {
    if (activeSlot === null) return;
    slots[activeSlot] = { ...city };
    document.getElementById(`tz-name-${activeSlot}`).textContent = city.name;
    document.getElementById('picker-overlay').classList.remove('visible');
    activeSlot = null;
    tick();
  }

  // ── CLOCK ─────────────────────────────────────────────────────
  function getDayOfYear(d) {
    const start = new Date(d.getFullYear(), 0, 0);
    return Math.floor((d - start) / 86400000);
  }

  function getWeekOfYear(d) {
    const onejan = new Date(d.getFullYear(), 0, 1);
    return Math.ceil((((d - onejan) / 86400000) + onejan.getDay() + 1) / 7);
  }

  function formatTZ(date, tz) {
    return date.toLocaleTimeString('pt-BR', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false });
  }

  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const monthNames = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];

  function tick() {
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();

    document.getElementById('hours').textContent = pad(h);
    document.getElementById('minutes').textContent = pad(m);
    document.getElementById('seconds-big').textContent = pad(s) + ' sec';

    document.getElementById('sec-bar').style.width = (s / 59 * 100) + '%';
    document.getElementById('min-bar').style.width = (m / 59 * 100) + '%';
    document.getElementById('hour-bar').style.width = (h / 23 * 100) + '%';

    const doy = getDayOfYear(now);
    const isLeap = (now.getFullYear() % 4 === 0);
    const daysInYear = isLeap ? 366 : 365;
    const daysLeft = daysInYear - doy;

    document.getElementById('day-of-year').textContent = pad(doy);
    document.getElementById('week-of-year').textContent = pad(getWeekOfYear(now));
    document.getElementById('days-left').textContent = daysLeft;

    const dayPct = ((h * 3600 + m * 60 + s) / 86400);
    const yearPct = doy / daysInYear;

    document.getElementById('day-ring').style.strokeDashoffset = 213.6 * (1 - dayPct);
    document.getElementById('year-ring').style.strokeDashoffset = 150.8 * (1 - yearPct);
    document.getElementById('day-pct').textContent = Math.round(dayPct * 100);
    document.getElementById('year-pct').textContent = Math.round(yearPct * 100);

    // TZ slots
    slots.forEach((slot, i) => {
      document.getElementById(`tz-time-${i}`).textContent = formatTZ(now, slot.tz);
    });

    document.getElementById('date-display').textContent =
      `${dayNames[now.getDay()]}, ${monthNames[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    document.getElementById('day-name-full').textContent = dayNames[now.getDay()].toUpperCase();
    document.getElementById('unix-time').textContent = 'UNIX ' + Math.floor(now.getTime() / 1000);

    const offset = -now.getTimezoneOffset() / 60;
    document.getElementById('gmt-offset').textContent = (offset >= 0 ? '+' : '') + offset;
  }

  tick();
  setInterval(tick, 1000);