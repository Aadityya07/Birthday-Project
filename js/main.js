(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const P = name => `assets/photos/${name}.jpg`;
  const V = name => `assets/videos/${name}`;

  /* ------------------------------------------------------------------
     content
  ------------------------------------------------------------------ */
  const memories = [
    { img: 'hill-hug',       cap: 'my safe place' },
    { img: 'butterfly',      cap: 'found my butterfly 🦋' },
    { img: 'sunnies-1',      cap: 'cool guy + me ruining it' },
    { img: 'yellow-1',       cap: 'the yellow dress day' },
    { img: 'car-selfie',     cap: 'passenger princess 👑' },
    { img: 'flower-sunnies', cap: 'flower boy 🌼' },
    { img: 'hills-2',        cap: 'up on the hills' },
    { img: 'suit',           cap: 'him. in a suit. that\'s it.' },
    { img: 'sunnies-2',      cap: 'peace ✌️' },
    { img: 'yellow-2',       cap: 'cheeks = mine' },
    { img: 'car-tongue',     cap: 'road trip brain' },
    { img: 'flower-ear',     cap: 'too cute for your own good' },
    { img: 'hills-1',        cap: 'golden hour, golden you' },
    { img: 'call-1',         cap: 'even on calls you\'re a puppy 🐶' },
    { img: 'sunnies-3',      cap: 'admit it, you love this face' },
    { img: 'call-2',         cap: 'laughing on calls, again' }
  ];

  const movies = [
    { v: 'cake-hill',    name: 'cake on the hilltop 🎂', len: '1:13' },
    { v: 'sunset',       name: 'dancing into the sunset',     len: '0:37' },
    { v: 'yellow-dance', name: 'yellow dress, twirls',        len: '0:34' },
    { v: ['bunny', 'fox'], name: 'bunny & fox (it\'s us)',    len: '0:05' },
    { v: 'scooter',      name: 'scooter gang 🛵',             len: '0:14' },
    { v: 'marshall',     name: 'music on the mountains',      len: '0:15' },
    { v: 'fog-hills',    name: 'lost in the clouds',          len: '0:14' },
    { v: 'sunnies',      name: 'Mr. Sunglasses 😎',           len: '0:34' },
    { v: 'her-car',      name: 'me, being annoying ♡',       len: '1:22' },
    { v: 'hills-silly',  name: 'hill madness',                len: '1:18' },
    { v: 'road-call',    name: 'the road up',                 len: '0:33' },
    { v: 'video-call',   name: 'calls that never end',        len: '0:17' },
    { v: 'hilltop',      name: 'hilltop views',               len: '0:04' },
    { v: 'dinner',       name: 'dinner date',                 len: '0:09' },
    { v: 'car-night',    name: 'night drives',                len: '0:09' }
  ];

  // each leaf = [right page (front), left page of next spread (back)]
  const bookLeaves = [
    [
      `<div class="face cover"><h3>the story<br>of us</h3><p>VOL. 01</p><svg viewBox="0 0 32 30"><use href="#heart"/></svg></div>`,
      `<div class="pg-big">for my<br>personal ChatGPT</div><p class="pg-text" style="margin-top:14px">a tiny book about my favourite person.<br>turn slowly ♡</p>`
    ],
    [
      `<p class="pg-date">WHERE IT ALL BEGAN</p><figure class="pg-photo tall" style="--r:2deg"><img src="${P('little-you')}" alt=""></figure><p class="pg-title">this little guy</p><p class="pg-text">with the big watch and the bigger smile. he had no idea who was coming for him 😌</p>`,
      `<p class="pg-date">FEBRUARY 2026</p><figure class="pg-photo" style="--r:-3deg"><img src="${P('car-selfie')}" alt=""></figure><p class="pg-title">car rides</p><p class="pg-text">you drive, I talk. my favourite place in the whole world is the seat next to you.</p>`
    ],
    [
      `<p class="pg-date">AUGUST 2026</p><div class="pg-pair"><figure class="pg-photo" style="--r:-4deg"><img src="${P('sunnies-1')}" alt="" style="object-position:30% 50%"></figure><figure class="pg-photo" style="--r:3deg"><img src="${P('sunnies-3')}" alt="" style="object-position:80% 50%"></figure></div><p class="pg-title">the sunglasses era</p><p class="pg-text">you: trying to look cool.<br>me: absolutely not letting that happen.</p>`,
      `<p class="pg-date">OCTOBER 2026</p><figure class="pg-photo" style="--r:2deg"><img src="${P('hills-2')}" alt=""></figure><p class="pg-title">chasing sunsets</p><p class="pg-text">up the hills with you, music on, nowhere to be. I'd do that day a hundred times.</p>`
    ],
    [
      `<p class="pg-date">OCTOBER 2026</p><figure class="pg-photo tall" style="--r:-2deg"><img src="${P('hill-hug')}" alt=""></figure><p class="pg-title">my favourite view</p><p class="pg-text">and it was never the one behind us.</p>`,
      `<p class="pg-date">NOVEMBER 2026</p><figure class="pg-photo tall" style="--r:3deg"><img src="${P('yellow-1')}" alt=""></figure><p class="pg-title">the yellow dress day</p><p class="pg-text">you, me, and way too many twirls.</p>`
    ],
    [
      `<p class="pg-date">ALWAYS</p><div class="pg-pair"><figure class="pg-photo" style="--r:-3deg"><img src="${P('call-1')}" alt="" style="object-position:50% 60%"></figure><figure class="pg-photo" style="--r:4deg"><img src="${P('call-2')}" alt="" style="object-position:50% 60%"></figure></div><p class="pg-title">even when we're apart</p><p class="pg-text">you still find a way to be my favourite clown.</p>`,
      `<div class="pg-big">to be<br>continued…</div><p class="pg-text" style="margin-top:12px">for a very, very long time.</p><div class="pg-doodle">♡ ♡ ♡</div>`
    ]
  ];

  const camShots = ['suit', 'flower-sunnies', 'butterfly', 'hills-1', 'sunnies-2', 'yellow-2', 'hill-hug', 'car-selfie', 'flower-ear'];

  /* ------------------------------------------------------------------
     scenes
  ------------------------------------------------------------------ */
  let current = 'ask';
  const onEnter = {};

  function go(id) {
    if (id === current) return;
    closeViewer();
    const from = $('#' + current);
    const to = $('#' + id);
    from.classList.remove('is-active');
    to.classList.add('is-active');
    to.scrollTop = 0;
    current = id;
    (onEnter[id] || (() => {}))(to);
  }

  function replay(el, cls = 'play') {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (b) go(b.dataset.go);
  });

  /* ------------------------------------------------------------------
     music
  ------------------------------------------------------------------ */
  const song = $('#song');
  const fab = $('#musicFab');
  const player = $('.player');
  const vinyl = $('#vinyl');
  let hasSong = true;
  let resumeAfterVideo = false;

  const noSong = () => { hasSong = false; document.body.classList.add('no-song'); };
  song.addEventListener('error', noSong);
  if (song.error || song.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) noSong();

  function setPlaying(on) {
    vinyl.classList.toggle('spin', on);
    player.classList.toggle('on', on);
    fab.classList.toggle('playing', on);
  }
  function playSong() {
    if (!hasSong) return;
    song.volume = 0.8;
    song.play().then(() => { setPlaying(true); fab.classList.add('show'); }).catch(() => {});
  }
  function pauseSong() { song.pause(); setPlaying(false); }
  function toggleSong() { song.paused ? playSong() : pauseSong(); }

  vinyl.addEventListener('click', toggleSong);
  fab.addEventListener('click', toggleSong);

  /* ------------------------------------------------------------------
     1 · the question
  ------------------------------------------------------------------ */
  $('.script-wall').textContent = Array(140).fill('I love you').join('  ·  ');

  const noBtn = $('#noBtn');
  let dodges = 0;

  function dodge() {
    const area = $('.ask-right').getBoundingClientRect();
    const btn = noBtn.getBoundingClientRect();
    const maxX = area.width / 2 - btn.width;
    const maxY = area.height / 2 - btn.height;
    const x = rand(-maxX, maxX) * 0.8;
    const y = rand(-maxY, maxY) * 0.7;
    noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${rand(-12, 12)}deg)`;
    dodges++;
  }

  noBtn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && dodges < 3) dodge(); });
  noBtn.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' && dodges < 2) { e.preventDefault(); dodge(); noBtn.dataset.skip = '1'; }
  });
  noBtn.addEventListener('click', () => {
    if (noBtn.dataset.skip) { delete noBtn.dataset.skip; return; }
    go('wrong');
  });

  $('#yesBtn').addEventListener('click', () => {
    playSong();
    go('hello');
  });

  /* ------------------------------------------------------------------
     2 · wrong answer
  ------------------------------------------------------------------ */
  let countTimer;
  onEnter.wrong = () => {
    let n = 3;
    const c = $('#count');
    c.textContent = n;
    clearInterval(countTimer);
    countTimer = setInterval(() => {
      n--;
      c.textContent = Math.max(n, 0);
      if (n <= 0) { clearInterval(countTimer); setTimeout(backToAsk, 500); }
    }, 1000);
  };
  function backToAsk() {
    if (current !== 'wrong') return;
    dodges = 0;
    noBtn.style.transform = '';
    go('ask');
  }
  $('#tryAgain').addEventListener('click', () => { clearInterval(countTimer); backToAsk(); });

  /* ------------------------------------------------------------------
     butterflies
  ------------------------------------------------------------------ */
  const wingSets = {
    blue:  { fill: '#7fa8e6', spot: '#c9dcf7', edge: '#29467f' },
    ink:   { fill: 'rgba(255,255,255,.35)', spot: 'none', edge: '#2a2523' },
    rose:  { fill: '#f3b2c8', spot: '#fde3ec', edge: '#a24b6f' },
    lilac: { fill: '#c9b8f2', spot: '#efe8ff', edge: '#6a54a8' }
  };

  function butterflySVG(kind) {
    const c = wingSets[kind];
    const wing = `
      <path d="M1 -3C10 -30 40 -38 44 -20C47 -6 26 2 1 1Z" fill="${c.fill}" stroke="${c.edge}" stroke-width="1.4"/>
      <path d="M1 2C18 2 36 10 30 26C25 37 8 28 1 6Z" fill="${c.fill}" stroke="${c.edge}" stroke-width="1.4"/>
      <path d="M9 -7C15 -21 32 -27 36 -19C38 -12 24 -5 9 -7Z" fill="${c.spot}" stroke="${c.edge}" stroke-width=".7" opacity=".9"/>
      <path d="M6 7C16 8 26 14 23 22" fill="none" stroke="${c.edge}" stroke-width=".7"/>
      <circle cx="38" cy="-22" r="2.2" fill="${c.edge}"/>`;
    return `<svg viewBox="-50 -40 100 80">
      <g class="wl"><g transform="scale(-1,1)">${wing}</g></g>
      <g class="wr">${wing}</g>
      <ellipse rx="2.3" ry="13" fill="#2a2523"/>
      <path d="M-1 -12C-4 -22 -8 -26 -12 -29M1 -12C4 -22 8 -26 12 -29" stroke="#2a2523" fill="none" stroke-width="1"/>
    </svg>`;
  }

  function releaseButterflies(box) {
    if (box.dataset.done) return;
    box.dataset.done = '1';
    const n = +box.dataset.butterflies || 4;
    const night = box.closest('#finale');
    const kinds = night ? ['rose', 'lilac', 'blue'] : ['blue', 'blue', 'ink', 'ink', 'blue'];
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div');
      el.className = 'bfly';
      el.style.setProperty('--s', `${rand(22, 44)}px`);
      el.innerHTML = butterflySVG(kinds[i % kinds.length]);
      el.querySelectorAll('.wl,.wr').forEach(w => (w.style.animationDuration = `${rand(0.22, 0.36)}s`));
      box.appendChild(el);
      fly(el, box);
    }
  }

  function fly(el, box) {
    const W = box.clientWidth, H = box.clientHeight;
    const pts = Array.from({ length: 7 }, () => [rand(0.02, 0.92) * W, rand(0.04, 0.85) * H]);
    const frames = pts.map(([x, y], i) => ({
      transform: `translate(${x}px, ${y}px) rotate(${rand(-25, 25)}deg)`,
      offset: i / (pts.length - 1)
    }));
    el.animate(frames, {
      duration: rand(26000, 40000),
      iterations: Infinity,
      direction: 'alternate',
      easing: 'ease-in-out',
      delay: -rand(0, 20000)
    });
  }

  /* ------------------------------------------------------------------
     3 · hello
  ------------------------------------------------------------------ */
  onEnter.hello = el => {
    replay(el);
    releaseButterflies($('.flutter', el));
  };

  /* ------------------------------------------------------------------
     4 · gifts
  ------------------------------------------------------------------ */
  const opened = new Set();
  $$('.gift').forEach(g => g.addEventListener('click', () => {
    const target = g.dataset.gift;
    g.classList.add('popping');
    burstHearts(g);
    setTimeout(() => {
      g.classList.remove('popping');
      g.classList.add('opened');
      opened.add(target);
      go(target);
    }, 850);
  }));
  onEnter.gifts = () => {
    if (opened.size === 3) $('#afterGifts').classList.remove('is-hidden');
    $('.gifts-hint').textContent = opened.size === 0 ? 'click any gift to open'
      : opened.size === 3 ? 'all opened! ♡' : 'open the others too…';
  };

  function burstHearts(anchor) {
    const r = anchor.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
      const h = document.createElement('div');
      h.innerHTML = `<svg viewBox="0 0 32 30" width="${rand(12, 22)}" fill="${pick(['#fff', '#ffb3c1', '#ff6b81'])}"><use href="#heart"/></svg>`;
      Object.assign(h.style, { position: 'fixed', left: `${r.left + r.width / 2}px`, top: `${r.top + r.height * 0.35}px`, zIndex: 70, pointerEvents: 'none' });
      document.body.appendChild(h);
      const a = rand(-Math.PI * 0.95, -Math.PI * 0.05), d = rand(60, 140);
      h.animate([
        { transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1) rotate(${rand(-30, 30)}deg)`, opacity: 0 }
      ], { duration: rand(800, 1200), easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => h.remove();
    }
  }

  /* ------------------------------------------------------------------
     5a · letter
  ------------------------------------------------------------------ */
  $$('.poem p').forEach(p => {
    p.innerHTML = p.innerHTML.split(/<br\s*\/?>/i).map(l => `<span class="ln">${l.trim()}</span>`).join('<br>');
  });
  let letterOpen = false;
  $('#envelope').addEventListener('click', () => {
    if (letterOpen) return;
    letterOpen = true;
    $('#envelope').classList.add('open');
    setTimeout(() => {
      $('#envStage').classList.add('gone');
      $('#letterSpread').classList.add('show');
      $$('.poem .ln').forEach((ln, i) => setTimeout(() => ln.classList.add('in'), 500 + i * 420));
    }, 1500);
  });

  /* ------------------------------------------------------------------
     ransom letters + sparkles
  ------------------------------------------------------------------ */
  const ransomStyles = [
    { font: "'Abril Fatface',serif", bg: '#fff', fg: '#111' },
    { font: "'Bungee',sans-serif", bg: '#111', fg: '#fff' },
    { font: "'Special Elite',monospace", bg: '#efe6cf', fg: '#7a0c14' },
    { font: "'Playfair Display',serif", bg: '#c8283b', fg: '#fff', italic: true },
    { font: "'Abril Fatface',serif", bg: '#f4d6dc', fg: '#5a0710' },
    { font: "'Bungee',sans-serif", bg: '#fff', fg: '#c8283b' },
    { font: "'Playfair Display',serif", bg: '#1b1b1b', fg: '#f6e3b0' }
  ];
  $$('.ransom').forEach(h => {
    let last = -1;
    h.innerHTML = '';
    [...h.dataset.word].forEach(ch => {
      let k;
      do { k = Math.floor(Math.random() * ransomStyles.length); } while (k === last);
      last = k;
      const s = ransomStyles[k];
      const sp = document.createElement('span');
      sp.textContent = Math.random() < 0.3 ? ch.toLowerCase() : ch;
      Object.assign(sp.style, {
        fontFamily: s.font, background: s.bg, color: s.fg,
        fontStyle: s.italic ? 'italic' : 'normal', fontWeight: 700,
        transform: `rotate(${rand(-9, 9)}deg) translateY(${rand(-5, 5)}px)`,
        fontSize: `calc(clamp(30px, 5vw, 56px) * ${rand(0.85, 1.15).toFixed(2)})`
      });
      h.appendChild(sp);
    });
  });

  $$('.sparkles').forEach(box => {
    for (let i = 0; i < +box.dataset.count; i++) {
      box.insertAdjacentHTML('beforeend',
        `<svg style="left:${rand(2, 96)}%;top:${rand(2, 94)}%;width:${rand(10, 26)}px;--t:${rand(2, 4.5)}s;--dl:${-rand(0, 4)}s"><use href="#sparkle"/></svg>`);
    }
  });
  $$('.stars').forEach(box => {
    for (let i = 0; i < +box.dataset.count; i++) {
      const s = rand(1, 3);
      box.insertAdjacentHTML('beforeend',
        `<i style="left:${rand(0, 100)}%;top:${rand(0, 70)}%;width:${s}px;height:${s}px;--t:${rand(2, 5)}s;--dl:${-rand(0, 5)}s"></i>`);
    }
  });

  /* ------------------------------------------------------------------
     5b · memories
  ------------------------------------------------------------------ */
  function fillLine(el, items) {
    items.forEach(m => {
      const it = document.createElement('div');
      it.className = 'peg-item';
      it.innerHTML = `<span class="peg"></span>
        <figure class="polaroid" style="--r:${rand(-6, 6).toFixed(1)}deg;--d:${rand(3, 5).toFixed(2)}s;animation-delay:${-rand(0, 4).toFixed(2)}s">
          <img src="${P(m.img)}" alt="" loading="lazy" draggable="false"><figcaption>${m.cap}</figcaption>
        </figure>`;
      it.querySelector('.polaroid').addEventListener('click', () => {
        if (el.dataset.moved) return;
        openPhoto(P(m.img), m.cap);
      });
      el.appendChild(it);
    });
    dragScroll(el);
  }
  fillLine($('#line1'), memories.slice(0, 8));
  fillLine($('#line2'), memories.slice(8));

  function dragScroll(el) {
    let down = false, sx = 0, sl = 0;
    el.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      down = true; sx = e.clientX; sl = el.scrollLeft; delete el.dataset.moved;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) { el.dataset.moved = '1'; el.classList.add('dragging'); }
      el.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false; el.classList.remove('dragging');
      setTimeout(() => delete el.dataset.moved, 0);
    });
    el.addEventListener('wheel', e => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { el.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
  }

  onEnter.memories = () => {
    $('#line2').scrollLeft = 120;
  };

  /* ------------------------------------------------------------------
     5c · movies
  ------------------------------------------------------------------ */
  const reel = $('#reel');
  movies.forEach(m => {
    const pair = Array.isArray(m.v);
    const b = document.createElement('button');
    b.className = 'clip';
    b.style.setProperty('--r', `${rand(-3, 3).toFixed(1)}deg`);
    const thumbs = (pair ? m.v : [m.v]).map(v => `<img src="${V(v)}.jpg" alt="" loading="lazy">`).join('');
    b.innerHTML = `<span class="clip-len">${m.len}</span><div class="clip-thumb${pair ? ' pair' : ''}">${thumbs}</div><span class="clip-name">${m.name}</span>`;
    b.addEventListener('click', () => openVideo(m));
    reel.appendChild(b);
  });

  /* ------------------------------------------------------------------
     viewer
  ------------------------------------------------------------------ */
  const viewer = $('#viewer');
  const card = $('#viewerCard');

  function openViewer(html, cap, cls = '') {
    card.className = 'viewer-card ' + cls;
    card.innerHTML = html + (cap ? `<p class="viewer-cap">${cap}</p>` : '');
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden', 'false');
  }
  function openPhoto(src, cap) {
    openViewer(`<img src="${src}" alt="">`, cap);
  }
  function openVideo(m) {
    const pair = Array.isArray(m.v);
    const list = pair ? m.v : [m.v];
    openViewer(list.map(v => `<video src="${V(v)}.mp4" poster="${V(v)}.jpg" playsinline controls ${pair ? 'loop' : ''}></video>`).join(''), m.name, pair ? 'pair' : '');
    if (!song.paused) { resumeAfterVideo = true; pauseSong(); }
    $$('video', card).forEach(v => v.play().catch(() => {}));
  }
  function closeViewer() {
    if (!viewer.classList.contains('open')) return;
    $$('video', card).forEach(v => v.pause());
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
    setTimeout(() => { if (!viewer.classList.contains('open')) card.innerHTML = ''; }, 300);
    if (resumeAfterVideo) { resumeAfterVideo = false; playSong(); }
  }
  $('#viewerClose').addEventListener('click', closeViewer);
  viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeViewer(); });

  /* ------------------------------------------------------------------
     gardens
  ------------------------------------------------------------------ */
  const dayColors = ['#f06b8b', '#ff8a5c', '#f7c948', '#b57edc', '#ff5e7e', '#f4a3c0', '#e84a5f', '#fffaf2'];
  const nightColors = ['#ff7a45', '#f7d84a', '#e9a1d8', '#8f7ae6', '#ff9fb2', '#f6f1ea', '#ff5d5d', '#a9c8ff', '#ffb36b'];
  const greens = ['#5f8f4e', '#76a159', '#4c7a43', '#88aa63'];

  function head(type, col) {
    let s = '';
    if (type === 'daisy') {
      for (let a = 0; a < 360; a += 30) s += `<ellipse cy="-11" rx="4" ry="10" fill="${col}" stroke="rgba(0,0,0,.12)" stroke-width=".6" transform="rotate(${a})"/>`;
      s += `<circle r="5.5" fill="#f2b632"/><circle r="2.5" fill="#d18a1b"/>`;
    } else if (type === 'poppy') {
      for (let a = 0; a < 360; a += 72) s += `<circle cx="${Math.cos(a * Math.PI / 180) * 8}" cy="${Math.sin(a * Math.PI / 180) * 8}" r="11" fill="${col}" opacity=".92"/>`;
      s += `<circle r="5" fill="#2b1a1a"/>`;
      for (let a = 0; a < 360; a += 45) s += `<circle cx="${Math.cos(a * Math.PI / 180) * 7}" cy="${Math.sin(a * Math.PI / 180) * 7}" r="1.1" fill="#2b1a1a"/>`;
    } else if (type === 'cosmos') {
      for (let a = 0; a < 360; a += 45) s += `<path d="M0 0C-7 -6 -7 -18 -3 -22L0 -19L3 -22C7 -18 7 -6 0 0Z" fill="${col}" stroke="rgba(0,0,0,.12)" stroke-width=".6" transform="rotate(${a})"/>`;
      s += `<circle r="4" fill="#f7c948"/>`;
    } else if (type === 'tulip') {
      s += `<path d="M-10 -2C-12 -18 -7 -25 -4 -27L0 -18L4 -27C7 -25 12 -18 10 -2C6 5 -6 5 -10 -2Z" fill="${col}" stroke="rgba(0,0,0,.15)" stroke-width=".7"/>`;
      s += `<path d="M0 -18C-3 -10 -3 -2 0 3" stroke="rgba(0,0,0,.15)" fill="none"/>`;
    } else {
      for (let i = 0; i < 9; i++) s += `<circle cx="${rand(-9, 9)}" cy="${rand(-9, 9)}" r="${rand(3, 5.5)}" fill="${col}" stroke="rgba(0,0,0,.1)" stroke-width=".5"/>`;
    }
    return s;
  }

  function buildGarden(el, colors) {
    const H = 400;
    const W = Math.round(H * Math.max(0.6, (el.clientWidth || 1000) / (el.clientHeight || 400)));
    const n = Math.max(6, Math.round((+el.dataset.flowers || 14) * W / 1000));
    const flowers = Array.from({ length: n }, (_, i) => ({
      x: (i + rand(0.1, 0.9)) * W / n,
      h: rand(120, 320),
      dx: rand(-40, 40),
      bend: rand(-50, 50),
      type: pick(['daisy', 'daisy', 'poppy', 'cosmos', 'cosmos', 'tulip', 'puff']),
      col: pick(colors),
      size: rand(0.9, 1.7),
      dl: (i * 0.09 + rand(0, 0.6)).toFixed(2),
      gd: rand(1.3, 2.2).toFixed(2)
    })).sort((a, b) => b.h - a.h);

    let svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet"><g filter="url(#rough)">`;
    flowers.forEach(f => {
      const tx = f.x + f.dx, ty = H - f.h;
      const cx = f.x + f.bend, cy = H - f.h * 0.5;
      const g = pick(greens);
      const style = `--dl:${f.dl}s;--gd:${f.gd}s`;
      svg += `<g style="${style}">`;
      svg += `<path class="stem" pathLength="1" d="M${f.x} ${H + 4}Q${cx} ${cy} ${tx} ${ty}" stroke="${g}" stroke-width="${rand(2.4, 4).toFixed(1)}"/>`;
      const lt = rand(0.35, 0.6);
      const lx = (1 - lt) ** 2 * f.x + 2 * (1 - lt) * lt * cx + lt * lt * tx;
      const ly = (1 - lt) ** 2 * (H + 4) + 2 * (1 - lt) * lt * cy + lt * lt * ty;
      const side = Math.random() < 0.5 ? -1 : 1;
      svg += `<g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) rotate(${side * rand(35, 60)})"><ellipse class="leaf" cy="-12" rx="5" ry="13" fill="${g}"/></g>`;
      svg += `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${f.size.toFixed(2)})"><g class="head">${head(f.type, f.col)}</g></g>`;
      svg += `</g>`;
    });
    svg += `</g></svg>`;
    el.innerHTML = svg;
  }
  const plantAll = () => {
    buildGarden($('#lifeGarden'), dayColors);
    buildGarden($('#finalGarden'), nightColors);
    $$('.garden.grow').forEach(g => g.classList.remove('grow'));
    if (current === 'life') replay($('#lifeGarden'), 'grow');
    if (current === 'finale') replay($('#finalGarden'), 'grow');
  };
  plantAll();
  let lastW = innerWidth, resizeT;
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - lastW) < 80) return;
    lastW = innerWidth;
    clearTimeout(resizeT);
    resizeT = setTimeout(plantAll, 300);
  });

  /* ------------------------------------------------------------------
     6 · life
  ------------------------------------------------------------------ */
  $('.newsprint').textContent = Array(260).fill(0).map(() => pick(['love', 'love', 'loves', 'loved', 'lover', 'Love', 'true', 'love'])).join(' ');
  $$('.life-list li').forEach((li, i) => (li.style.transitionDelay = `${0.6 + i * 0.35}s`));
  onEnter.life = el => {
    replay(el);
    replay($('#lifeGarden'), 'grow');
    releaseButterflies($('.flutter', el));
  };

  /* ------------------------------------------------------------------
     7 · book
  ------------------------------------------------------------------ */
  const bookEl = $('#theBook');
  const leaves = bookLeaves.map(([front, back], i) => {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    const frontHTML = front.startsWith('<div class="face') ? front : `<div class="face">${front}</div>`;
    leaf.innerHTML = frontHTML + `<div class="face back">${back}</div>`;
    leaf.style.zIndex = bookLeaves.length - i;
    bookEl.appendChild(leaf);
    return leaf;
  });
  let page = 0;

  function setBook() {
    leaves.forEach((l, i) => {
      const flipped = i < page;
      l.classList.toggle('flipped', flipped);
      setTimeout(() => (l.style.zIndex = flipped ? i + 1 : leaves.length - i), 450);
    });
    bookEl.classList.toggle('mid', page > 0 && page < leaves.length);
    bookEl.classList.toggle('end', page === leaves.length);
    if (page === leaves.length) $('#afterBook').classList.remove('is-hidden');
  }
  leaves.forEach((l, i) => l.addEventListener('click', () => {
    page = l.classList.contains('flipped') ? i : i + 1;
    setBook();
  }));
  bookEl.addEventListener('touchstart', e => (bookEl.dataset.sx = e.touches[0].clientX), { passive: true });
  bookEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - (+bookEl.dataset.sx || 0);
    if (Math.abs(dx) < 40) return;
    page = Math.max(0, Math.min(leaves.length, page + (dx < 0 ? 1 : -1)));
    setBook();
  });

  /* ------------------------------------------------------------------
     8 · camera
  ------------------------------------------------------------------ */
  const camImg = $('#camImg');
  let shot = 0, camTimer;
  const d = new Date();
  $('.cam-date').textContent = `${String(d.getDate()).padStart(2, '0')} ${String(d.getMonth() + 1).padStart(2, '0')} '${String(d.getFullYear()).slice(2)}`;
  camShots.forEach(s => { const i = new Image(); i.src = P(s); });

  function nextShot() {
    shot = (shot + 1) % camShots.length;
    camImg.style.opacity = 0;
    setTimeout(() => { camImg.src = P(camShots[shot]); camImg.style.opacity = 1; }, 300);
  }
  $('#shutter').addEventListener('click', () => {
    replay($('#flash'), 'go');
    nextShot();
    clearInterval(camTimer);
    camTimer = setInterval(nextShot, 2800);
  });
  onEnter.camera = () => {
    clearInterval(camTimer);
    camTimer = setInterval(nextShot, 2800);
  };

  /* ------------------------------------------------------------------
     9 · cake
  ------------------------------------------------------------------ */
  $$('.candle').forEach(c => c.addEventListener('click', () => {
    if (c.classList.contains('out')) return;
    c.classList.add('out');
    const left = $$('.candle:not(.out)').length;
    if (left === 0) {
      $('#cakeSub').textContent = 'yayyy! your wish is on its way ✨';
      confetti(220);
      setTimeout(() => $('#afterCake').classList.remove('is-hidden'), 900);
    } else if (left < 5) {
      $('#cakeSub').textContent = `${left} more…`;
    }
  }));

  /* ------------------------------------------------------------------
     10 · finale
  ------------------------------------------------------------------ */
  onEnter.finale = el => {
    clearInterval(camTimer);
    replay(el);
    replay($('#finalGarden'), 'grow');
    releaseButterflies($('.flutter', el));
    setTimeout(() => confetti(160), 1400);
  };
  $('#restart').addEventListener('click', () => {
    dodges = 0;
    noBtn.style.transform = '';
    $$('.candle').forEach(c => c.classList.remove('out'));
    $('#cakeSub').textContent = 'then tap the candles to blow them out';
    $('#afterCake').classList.add('is-hidden');
    page = 0; setBook();
    go('ask');
  });

  /* ------------------------------------------------------------------
     confetti
  ------------------------------------------------------------------ */
  const cv = $('#confetti');
  const cx = cv.getContext('2d');
  let bits = [], raf = 0;
  const confColors = ['#ff5e7e', '#ffd166', '#ffffff', '#f4a3c0', '#c8283b', '#a9c8ff', '#b57edc'];

  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizeCanvas();
  addEventListener('resize', sizeCanvas);

  function confetti(n) {
    for (let i = 0; i < n; i++) {
      bits.push({
        x: innerWidth / 2 + rand(-80, 80), y: innerHeight * 0.55,
        vx: rand(-9, 9), vy: rand(-17, -7),
        w: rand(6, 11), h: rand(8, 16), r: rand(0, 6.28), vr: rand(-0.25, 0.25),
        c: pick(confColors), heart: Math.random() < 0.25, life: 0
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function drawHeart(s) {
    cx.beginPath();
    cx.moveTo(0, s * 0.3);
    cx.bezierCurveTo(-s, -s * 0.4, -s * 0.4, -s, 0, -s * 0.4);
    cx.bezierCurveTo(s * 0.4, -s, s, -s * 0.4, 0, s * 0.3);
    cx.fill();
  }
  function tick() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(b => b.y < innerHeight + 40 && b.life < 400);
    bits.forEach(b => {
      b.vy += 0.32; b.vx *= 0.985; b.vy = Math.min(b.vy, 5.5);
      b.x += b.vx + Math.sin(b.life / 12); b.y += b.vy; b.r += b.vr; b.life++;
      cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c;
      if (b.heart) drawHeart(b.w * 0.9);
      else { cx.scale(1, Math.cos(b.life / 6)); cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); }
      cx.restore();
    });
    raf = bits.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }

  // jump straight to a scene with e.g. index.html#cake
  const start = location.hash.slice(1);
  if (start && document.getElementById(start) && document.getElementById(start).classList.contains('scene')) go(start);

})();
