'use strict';
/* 영어 섬 탐험 - 어린이 영어 단어 놀이 */

let KID = '친구'; // 이름은 처음 실행할 때 입력받아 이 기기에만 저장 (코드에는 넣지 않음)
const PET = '꼬미';
const SAVE_KEY = 'word-island-v2';
const OLD_KEYS = []; // 예전 저장 이름이 있으면 여기서 옮겨 옴

/* 모든 마을을 한 줄로 펼친 목록 (지도 순서). 섬나라마다 마지막에 보스가 있어요 */
const ISL = [];
WORLDS.forEach((world, wi) => {
  let ii = 0;
  world.islands.forEach((isl) => {
    ISL.push({ ...isl, who: isl.who || HELPERS[isl.en] || '🐱 꼬미', world, wi, ii, idx: ISL.length, code: `${wi + 1}-${ii + 1}` });
    ii++;
  });
  const sky = (typeof SKIES !== 'undefined' && SKIES[wi]) || null;
  if (sky) sky.islands.forEach((isl) => {
    ISL.push({ ...isl, sky: true, who: isl.who || '🧚 구름 요정', world, wi, ii, idx: ISL.length, code: `${wi + 1}-${ii + 1}` });
    ii++;
  });
  const b = world.boss || { e: '👾', name: '몬스터', en: 'Monster' };
  ISL.push({
    boss: true, sky: !!sky, bossInfo: b, name: b.name, en: `Boss · ${b.en}`, icon: b.e,
    words: ISL.filter((x) => x.wi === wi).flatMap((x) => x.words),
    world, wi, ii, idx: ISL.length, code: `${wi + 1}-B`,
  });
});
const lastOfWorld = (wi) => ISL.filter((x) => x.wi === wi).slice(-1)[0];

/* 꼬미 상점 물건 */
/* 상점 칸 (꼬미에게 겹쳐 입히는 순서와 상관없이, 탭 순서) */
const SLOTS = [
  { id: 'head', name: '모자', icon: '👒' }, { id: 'face', name: '얼굴', icon: '👓' }, { id: 'outfit', name: '옷', icon: '👗' },
  { id: 'back', name: '등', icon: '🦋' }, { id: 'hand', name: '손', icon: '🪄' }, { id: 'fur', name: '털 색', icon: '🎨' },
  { id: 'pet', name: '친구', icon: '🐰' }, { id: 'land', name: '땅 탈것', icon: '🛴' }, { id: 'ride', name: '바다 탈것', icon: '⛵' },
];
const DEFAULT_ITEM = { land: 'l_walk', ride: 'r_canoe', fur: 'c_orange' }; // 벗을 수 없고 기본으로 갖고 있는 것
const SHOP = [
  { id: 'h_ribbon', slot: 'head', e: '🎀', name: '리본', price: 30 },
  { id: 'h_flower', slot: 'head', e: '🌸', name: '벚꽃 핀', price: 30 },
  { id: 'h_straw', slot: 'head', e: '🍓', name: '딸기 모자', price: 40 },
  { id: 'h_cap', slot: 'head', e: '🧢', name: '야구 모자', price: 50 },
  { id: 'h_daisy', slot: 'head', e: '🌼', name: '데이지 꽃', price: 50 },
  { id: 'h_sunhat', slot: 'head', e: '👒', name: '밀짚모자', price: 60 },
  { id: 'h_cupcake', slot: 'head', e: '🧁', name: '컵케이크 모자', price: 70 },
  { id: 'h_tophat', slot: 'head', e: '🎩', name: '마술사 모자', price: 90 },
  { id: 'h_grad', slot: 'head', e: '🎓', name: '박사 모자', price: 120 },
  { id: 'h_gem', slot: 'head', e: '💎', name: '보석 핀', price: 150 },
  { id: 'h_unicorn', slot: 'head', e: '🦄', name: '유니콘 머리띠', price: 180 },
  { id: 'h_crown', slot: 'head', e: '👑', name: '공주 왕관', price: 250 },
  { id: 'f_sparkle', slot: 'face', e: '✨', name: '반짝이', price: 30 },
  { id: 'f_glasses', slot: 'face', e: '👓', name: '동그란 안경', price: 40 },
  { id: 'f_heart', slot: 'face', e: '💗', name: '하트 볼터치', price: 50 },
  { id: 'f_goggles', slot: 'face', e: '🥽', name: '수경', price: 60 },
  { id: 'f_sun', slot: 'face', e: '🕶️', name: '선글라스', price: 80 },
  { id: 'f_mask', slot: 'face', e: '🎭', name: '무도회 가면', price: 100 },
  { id: 'o_tshirt', slot: 'outfit', e: '👕', name: '티셔츠', price: 40 },
  { id: 'o_blouse', slot: 'outfit', e: '👚', name: '블라우스', price: 50 },
  { id: 'o_swim', slot: 'outfit', e: '🩱', name: '수영복', price: 60 },
  { id: 'o_coat', slot: 'outfit', e: '🧥', name: '코트', price: 70 },
  { id: 'o_judo', slot: 'outfit', e: '🥋', name: '태권도복', price: 80 },
  { id: 'o_dress', slot: 'outfit', e: '👗', name: '드레스', price: 120 },
  { id: 'o_kimono', slot: 'outfit', e: '👘', name: '꽃무늬 옷', price: 140 },
  { id: 'o_sari', slot: 'outfit', e: '🥻', name: '공주 드레스', price: 200 },
  { id: 'b_bag', slot: 'back', e: '🎒', name: '책가방', price: 40 },
  { id: 'b_star', slot: 'back', e: '⭐', name: '별빛', price: 80 },
  { id: 'b_wing', slot: 'back', e: '🦋', name: '나비 날개', price: 120 },
  { id: 'b_rainbow', slot: 'back', e: '🌈', name: '무지개', price: 160 },
  { id: 'b_moon', slot: 'back', e: '🌙', name: '달님', price: 140 },
  { id: 'n_balloon', slot: 'hand', e: '🎈', name: '풍선', price: 30 },
  { id: 'n_ice', slot: 'hand', e: '🍦', name: '아이스크림', price: 30 },
  { id: 'n_candy', slot: 'hand', e: '🍭', name: '막대사탕', price: 30 },
  { id: 'n_umbrella', slot: 'hand', e: '☂️', name: '우산', price: 40 },
  { id: 'n_bouquet', slot: 'hand', e: '💐', name: '꽃다발', price: 60 },
  { id: 'n_bear', slot: 'hand', e: '🧸', name: '곰 인형', price: 70 },
  { id: 'n_wand', slot: 'hand', e: '🪄', name: '요술봉', price: 100 },
  { id: 'n_mirror', slot: 'hand', e: '🪞', name: '손거울', price: 80 },
  { id: 'c_orange', slot: 'fur', e: '🧡', name: '주황 고양이', price: 0, filter: 'none' },
  { id: 'c_pink', slot: 'fur', e: '🩷', name: '분홍 고양이', price: 80, filter: 'hue-rotate(-58deg) saturate(.85) brightness(1.15)' },
  { id: 'c_mint', slot: 'fur', e: '💚', name: '민트 고양이', price: 100, filter: 'hue-rotate(110deg) saturate(.8) brightness(1.08)' },
  { id: 'c_sky', slot: 'fur', e: '🩵', name: '하늘 고양이', price: 100, filter: 'hue-rotate(170deg) saturate(.9) brightness(1.1)' },
  { id: 'c_purple', slot: 'fur', e: '💜', name: '보라 고양이', price: 120, filter: 'hue-rotate(215deg) saturate(1.05)' },
  { id: 'c_white', slot: 'fur', e: '🤍', name: '하얀 고양이', price: 150, filter: 'grayscale(1) brightness(1.45) contrast(.9)' },
  { id: 'p_chick', slot: 'pet', e: '🐥', name: '병아리', price: 80 },
  { id: 'p_hamster', slot: 'pet', e: '🐹', name: '햄스터', price: 90 },
  { id: 'p_bunny', slot: 'pet', e: '🐰', name: '토끼', price: 100 },
  { id: 'p_puppy', slot: 'pet', e: '🐶', name: '강아지', price: 100 },
  { id: 'p_penguin', slot: 'pet', e: '🐧', name: '펭귄', price: 120 },
  { id: 'p_unicorn', slot: 'pet', e: '🦄', name: '아기 유니콘', price: 250 },
  { id: 'p_b1', slot: 'pet', e: '👻', name: '유령 친구', price: 0, boss: 0 },
  { id: 'p_b2', slot: 'pet', e: '🐲', name: '드래곤 친구', price: 0, boss: 1 },
  { id: 'p_b3', slot: 'pet', e: '🤖', name: '로봇 친구', price: 0, boss: 2 },
  { id: 'p_b4', slot: 'pet', e: '👾', name: '우주 친구', price: 0, boss: 3 },
  { id: 'l_walk', slot: 'land', e: '🐾', name: '걸어가기', price: 0 },
  { id: 'l_scooter', slot: 'land', e: '🛴', name: '킥보드', price: 60 },
  { id: 'l_skate', slot: 'land', e: '🛼', name: '롤러스케이트', price: 80 },
  { id: 'l_bike', slot: 'land', e: '🚲', name: '자전거', price: 100 },
  { id: 'l_pony', slot: 'land', e: '🐴', name: '조랑말', price: 150 },
  { id: 'l_car', slot: 'land', e: '🚗', name: '미니카', price: 200 },
  { id: 'l_unicorn', slot: 'land', e: '🦄', name: '유니콘', price: 300 },
  { id: 'r_canoe', slot: 'ride', e: '🛶', name: '카누', price: 0 },
  { id: 'r_sail', slot: 'ride', e: '⛵', name: '돛단배', price: 80 },
  { id: 'r_speed', slot: 'ride', e: '🚤', name: '모터보트', price: 120 },
  { id: 'r_swan', slot: 'ride', e: '🦢', name: '백조 보트', price: 150 },
  { id: 'r_ship', slot: 'ride', e: '🛳️', name: '유람선', price: 180 },
  { id: 'r_whale', slot: 'ride', e: '🐳', name: '고래 타기', price: 200 },
  { id: 'r_rocket', slot: 'ride', e: '🚀', name: '로켓', price: 250 },
  { id: 'r_ufo', slot: 'ride', e: '🛸', name: 'UFO', price: 300 },
];
const ITEM = Object.fromEntries(SHOP.map((i) => [i.id, i]));

/* 별 6개마다 열리는 보물상자 스티커 */
const STAR_PER_CHEST = 6;
const STICKERS = [
  { e: '🦄', name: '유니콘' }, { e: '🐉', name: '용' }, { e: '🦖', name: '공룡' }, { e: '🌈', name: '무지개' },
  { e: '🍦', name: '아이스크림' }, { e: '🎠', name: '회전목마' }, { e: '🚂', name: '증기기관차' }, { e: '🧜', name: '인어' },
  { e: '🦸', name: '슈퍼히어로' }, { e: '🧚', name: '요정' }, { e: '💎', name: '보석' }, { e: '🍭', name: '막대사탕' },
  { e: '🦋', name: '나비' }, { e: '🏆', name: '트로피' },
];

/* ---------------- 저장 ---------------- */
const store = {
  data: {},
  load() {
    try {
      let raw = localStorage.getItem(SAVE_KEY);
      if (!raw) { const k = OLD_KEYS.find((x) => localStorage.getItem(x)); if (k) raw = localStorage.getItem(k); }
      this.data = JSON.parse(raw) || {};
    } catch (e) { this.data = {}; }
    const d = this.data;
    d.stars = d.stars || {}; d.coins = d.coins || 0; d.learned = d.learned || {};
    d.wrong = d.wrong || {}; d.worldClear = d.worldClear || {};
    d.owned = d.owned || { r_canoe: true };
    d.equip = Object.assign({ ride: 'r_canoe', land: 'l_walk', fur: 'c_orange' }, d.equip || {});
    d.chests = d.chests || 0;
    d.settings = Object.assign({ kidName: '', limit: 0, rate: 1, sfx: true }, d.settings || {});
    d.attend = d.attend || { last: '', streak: 0, total: 0 };
    d.time = d.time || {};   // 날짜 → 공부한 초
    d.extra = d.extra || {}; // 날짜 → 부모님이 늘려준 분 (-1이면 오늘은 제한 없음)
    if (typeof d.pos !== 'number') d.pos = 0;
  },
  save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { /* 저장 불가 */ } },
};

/* ---------------- 도우미 ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app');
const fx = $('#fx');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const f1 = (v) => v.toFixed(1);
const starsHTML = (n) => [0, 1, 2].map((k) => `<i class="${k < n ? 'on' : ''}">★</i>`).join('');
const picHTML = (w, cls = 'pic') => `<span class="${cls}">${w.p}</span>`;
const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

function highlight(w) {
  const root = w.w.toLowerCase().slice(0, Math.max(3, w.w.length - 1));
  return w.s.split(' ').map((t) => (t.toLowerCase().replace(/[^a-z]/g, '').startsWith(root) ? `<b>${t}</b>` : t)).join(' ');
}
function seeded(seed) { let s = (seed * 7919) % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function tween(dur, fn, alive = () => true) {
  return new Promise((res) => {
    const t0 = performance.now();
    const step = (now) => {
      if (!alive()) return res();
      const k = Math.min(1, (now - t0) / dur); fn(k);
      if (k < 1) requestAnimationFrame(step); else res();
    };
    requestAnimationFrame(step);
  });
}
const easeInOut = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

/* 화면을 바꿀 때 돌던 루프/타이머/키 입력 정리 */
let cleanups = [];
function onLeave(fn) { cleanups.push(fn); }
function leaveScreen() {
  cleanups.forEach((fn) => { try { fn(); } catch (e) { /* 무시 */ } });
  cleanups = [];
  document.onkeydown = null; document.onkeyup = null;
  const p = $('.panel'); if (p) p.remove();
}

/* ---------------- 읽어주기 ---------------- */
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice(lang) {
  const norm = (v) => v.lang.replace('_', '-').toLowerCase();
  const L = lang.toLowerCase();
  const cand = voices.filter((v) => norm(v).startsWith(L.slice(0, 2)));
  if (!cand.length) return null;
  const pref = L.startsWith('en')
    ? ['Google US English', 'Samantha', 'Aria', 'Jenny', 'Ava', 'Allison', 'Zira']
    : ['Google 한국의', 'Yuna', 'SunHi', 'Heami'];
  for (const p of pref) { const v = cand.find((x) => x.name.includes(p)); if (v) return v; }
  return cand.find((v) => norm(v) === L) || cand[0];
}
function speak(text, opts = {}) {
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = opts.lang || 'en-US';
    u.rate = (opts.rate || (u.lang.startsWith('ko') ? 1 : 0.8)) * (store.data.settings ? store.data.settings.rate : 1);
    u.pitch = 1.1;
    const v = pickVoice(u.lang); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { /* 음성 미지원 */ }
}
const speakKo = (t) => speak(t, { lang: 'ko-KR' });

/* ---------------- 효과음 ---------------- */
let actx = null;
function unlockAudio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) { /* 무시 */ } }
function beep(freqs, dur = 0.12, type = 'sine', vol = 0.22) {
  if (!actx || (store.data.settings && !store.data.settings.sfx)) return;
  try {
    const t0 = actx.currentTime;
    freqs.forEach((fq, i) => {
      const o = actx.createOscillator(); const g = actx.createGain(); const t = t0 + i * dur;
      o.type = type; o.frequency.value = fq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.05);
    });
  } catch (e) { /* 무시 */ }
}
const sfx = {
  tap: () => beep([520], 0.06, 'sine', 0.12),
  step: () => beep([380, 520], 0.05, 'square', 0.06),
  pip: (n) => beep([440 + n * 45], 0.08, 'triangle', 0.18),
  ok: () => beep([660, 880], 0.11),
  bad: () => beep([240, 190], 0.14, 'triangle', 0.2),
  win: () => beep([523, 659, 784, 1047], 0.16),
  lock: () => beep([200, 160], 0.1, 'square', 0.08),
  pop: () => beep([900, 1400], 0.05, 'square', 0.1),
  bonk: () => beep([300, 600], 0.06, 'square', 0.12),
};

/* ---------------- 화면 효과 ---------------- */
function popText(text, cls = '') {
  const el = document.createElement('div');
  el.className = `pop-text ${cls}`; el.textContent = text;
  fx.appendChild(el); setTimeout(() => el.remove(), 1200);
}
function burstAt(x, y, emoji = '✨', n = 6) {
  for (let i = 0; i < n; i++) {
    const el = document.createElement('span');
    el.className = 'burst'; el.textContent = emoji;
    el.style.left = x + 'px'; el.style.top = y + 'px';
    const a = (i / n) * Math.PI * 2;
    el.style.setProperty('--dx', Math.cos(a) * 60 + 'px'); el.style.setProperty('--dy', Math.sin(a) * 60 + 'px');
    fx.appendChild(el); setTimeout(() => el.remove(), 700);
  }
}
function confetti(n = 36) {
  const items = ['🎉', '⭐', '🌟', '✨', '🎊', '💖', '🐱'];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('span');
    el.className = 'confetti'; el.textContent = pick(items);
    el.style.left = Math.random() * 100 + 'vw';
    el.style.animationDuration = 1.8 + Math.random() * 1.6 + 's';
    el.style.animationDelay = Math.random() * 0.6 + 's';
    fx.appendChild(el); setTimeout(() => el.remove(), 4200);
  }
}
function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
function ask(message, yesText, onYes, noText = '계속할래', onNo = null) {
  const el = document.createElement('div');
  el.className = 'modal';
  el.innerHTML = `<div class="modal-box"><p>${message}</p>
    <div class="btn-row"><button class="btn" data-a="no">${noText}</button><button class="btn primary" data-a="yes">${yesText}</button></div></div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    el.remove(); if (a.dataset.a === 'yes') onYes(); else if (onNo) onNo();
  });
}

/* ---------------- 끌어다 놓기 ---------------- */
function makeDraggable(el, { onTap, onDrop }) {
  el.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY; let moved = false;
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* 무시 */ }
    const move = (ev) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!moved && Math.hypot(dx, dy) > 8) { moved = true; el.classList.add('dragging'); }
      if (moved) el.style.transform = `translate(${dx}px, ${dy}px) scale(1.12)`;
    };
    const up = (ev) => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      el.classList.remove('dragging'); el.style.transform = '';
      if (!moved) { if (ev.type === 'pointerup' && onTap) onTap(); return; }
      el.style.visibility = 'hidden';
      const target = document.elementFromPoint(ev.clientX, ev.clientY);
      el.style.visibility = '';
      if (onDrop) onDrop(target);
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}

/* ---------------- 진행 규칙 ---------------- */
const starsOf = (idx) => store.data.stars[ISL[idx].code] || 0;
const unlocked = (idx) => { for (let i = 0; i < idx; i++) if (!starsOf(i)) return false; return true; };
const chestsReady = () => Math.max(0, Math.min(STICKERS.length, Math.floor(totalStars() / STAR_PER_CHEST)) - store.data.chests);
const reviewWords = () => ISL.filter((x) => !x.boss).flatMap((x) => x.words)
  .filter((w) => store.data.learned[w.w] && (store.data.wrong[w.w] || 0) >= 2)
  .sort((a, b) => store.data.wrong[b.w] - store.data.wrong[a.w]).slice(0, 6);

/* 꼬미 (꾸미기 아이템을 쓴 모습) */
/* eq를 주면 그 차림으로 (상점 입어보기용), 없으면 지금 입은 차림 */
function catHTML(cls = '', eq = null) {
  const e = eq || store.data.equip || {};
  const it = (slot) => (e[slot] && ITEM[e[slot]]) || null;
  const fur = it('fur');
  const lay = (slot, c) => (it(slot) ? `<span class="${c}">${it(slot).e}</span>` : '');
  return `<span class="kcat ${cls} ${it('outfit') ? 'has-outfit' : ''} ${it('pet') ? 'has-pet' : ''}">${lay('back', 'kc-back')}${lay('outfit', 'kc-outfit')}`
    + `<span class="kc-body"${fur && fur.filter !== 'none' ? ` style="filter:${fur.filter}"` : ''}>🐱</span>`
    + `${lay('face', 'kc-face')}${lay('head', 'kc-head')}${lay('hand', 'kc-hand')}${lay('pet', 'kc-pet')}</span>`;
}
const rideEmoji = () => (ITEM[store.data.equip.ride] || ITEM.r_canoe).e;
const landEmoji = () => { const i = ITEM[store.data.equip.land]; return i && i.id !== 'l_walk' ? i.e : ''; };
const bossBeaten = (wi) => { const b = ISL.find((x) => x.boss && x.wi === wi); return !!(b && starsOf(b.idx)); };
const owns = (i) => (i.boss !== undefined ? bossBeaten(i.boss) : !!store.data.owned[i.id] || DEFAULT_ITEM[i.slot] === i.id);
const worldOpen = (wi) => unlocked(ISL.findIndex((x) => x.wi === wi));
const totalStars = () => Object.values(store.data.stars).reduce((a, b) => a + b, 0);
const firstOpenIdx = () => { const i = ISL.findIndex((x, k) => unlocked(k) && !starsOf(k)); return i < 0 ? ISL.length - 1 : i; };

/* ================= 처음 화면 ================= */
function renderHome() {
  leaveScreen();
  const named = !!store.data.settings.kidName;
  const A = store.data.attend;
  app.innerHTML = `<div class="screen home">
    <button class="parent-btn" id="parent" aria-label="부모 메뉴">👨‍👩‍👧 부모${backupDue() ? '<b class="badge-n">!</b>' : ''}</button>
    ${named && isIOS() && !isStandalone() && location.protocol.startsWith('http') ? `<div class="home-tip">📲 <b>부모님께:</b> Safari <b>공유(⬆️) → 홈 화면에 추가</b>로 설치해 주세요. 설치하지 않으면 7일 동안 안 열었을 때 기록이 지워질 수 있어요.</div>` : ''}
    <div class="home-art"><span class="cat bounce">${catHTML()}</span><span class="isle-deco">🏝️</span></div>
    <h1>${named ? `<span class="kid">${store.data.princess ? `👑 ${KID} 공주` : KID}</span>의<br>` : ''}영어 섬 탐험</h1>
    ${named ? `<p class="sub">고양이 친구 <b>${PET}</b>랑 ${WORLDS.length}개 섬나라, ${ISL.filter((x) => !x.boss).length}개 마을을 모험해요!</p>
      <button class="btn big primary" id="start">▶ 시작하기</button>
      <div class="stat-row"><span class="pill">⭐ ${totalStars()} / ${ISL.length * 3}</span><span class="pill">🪙 ${store.data.coins}</span>${A.streak ? `<span class="pill">🔥 ${A.streak}일 연속</span>` : ''}</div>`
    : `<p class="sub">안녕! 나는 고양이 <b>${PET}</b>야. 너의 이름은 뭐야?</p>
      <form class="name-form" id="nameForm"><input id="kidName" class="text-in big" maxlength="8" placeholder="이름" autocomplete="off" aria-label="이름">
      <button class="btn big primary" type="submit">▶ 시작하기</button></form>`}
  </div>`;
  $('#parent').onclick = () => { unlockAudio(); parentGate(renderParent); };
  if (!named) {
    $('#nameForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = $('#kidName').value.trim().slice(0, 8);
      if (!v) { shake($('#kidName')); return; }
      store.data.settings.kidName = v; store.save(); applySettings();
      unlockAudio(); renderHome();
      speakKo(`${kidYa()}, 반가워! 같이 모험을 떠나자!`);
    });
    return;
  }
  $('#start').onclick = () => {
    unlockAudio(); sfx.tap();
    if (timeUp()) return showTimeUp();
    speakKo(`${kidYa()}, 안녕! 나는 ${PET}야. 같이 모험을 떠나자!`);
    const go = () => checkAttendance(() => renderMap({ intro: true }));
    if (!seen('prologue')) playStory('prologue', go); else go();
  };
}

/* ================= 바다 지도 ================= */
/* 섬나라(땅) + 옆에 떠 있는 하늘섬(구름). 땅 마을 → 무지개 다리 → 하늘섬 마을 → 하늘 성의 보스 → 배 타고 다음 섬나라 */
const MAP = (() => {
  const W = 1320, TOP = 480, GAP = 720;
  const isles = WORLDS.map((w, wi) => ({ cx: wi % 2 ? 880 : 440, cy: TOP + wi * GAP, rx: 340, ry: 290, seed: 13 + wi * 29 }));
  const skies = WORLDS.map((w, wi) => ({ cx: wi % 2 ? 210 : 1110, cy: TOP + wi * GAP - 10, rx: 165, ry: 315, seed: 71 + wi * 17 }));
  const H = TOP + (WORLDS.length - 1) * GAP + 480;
  // 땅 마을 6개 (짝수 섬나라 기준, 홀수는 좌우 반전)
  const REL = [[0.36, -0.52], [-0.22, -0.5], [-0.62, -0.05], [0, 0], [-0.36, 0.45], [0.44, 0.42]];
  // 하늘섬 마을 3개 + 보스
  const SKY_REL = [[-0.32, -0.66], [0.34, -0.24], [-0.3, 0.2], [0.18, 0.64]];
  const nodes = ISL.map((isl) => {
    const flip = isl.wi % 2 ? -1 : 1;
    if (isl.sky) {
      const S = skies[isl.wi]; const k = isl.ii - WORLDS[isl.wi].islands.length; const r = SKY_REL[Math.min(k, SKY_REL.length - 1)];
      return { x: S.cx + flip * r[0] * S.rx, y: S.cy + r[1] * S.ry };
    }
    const I = isles[isl.wi]; const r = REL[isl.ii % REL.length];
    return { x: I.cx + flip * r[0] * I.rx, y: I.cy + r[1] * I.ry };
  });
  // 섬나라 사이 뱃길, 땅→하늘 무지개 다리 (2차 베지어 조절점)
  const seaCtrl = (a, b, wi) => ({ x: (a.x + b.x) / 2 + (wi % 2 ? 160 : -160), y: (a.y + b.y) / 2 });
  const rainbowCtrl = (a, b) => ({ x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 220 });
  return { W, H, isles, skies, nodes, seaCtrl, rainbowCtrl };
})();
const bez = (a, c, b, t) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t * t * b.y });
function mixHex(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

function splinePath(p, closed) {
  const n = p.length; if (n < 2) return '';
  const g = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])},${f1(p[0][1])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}
function blobPath(cx, cy, rx, ry, seed, scale = 1, n = 30) {
  const r = seeded(seed);
  const ph = [r() * 6.28, r() * 6.28, r() * 6.28, r() * 6.28];
  const am = [0.07 + r() * 0.05, 0.04 + r() * 0.04, 0.025 + r() * 0.02, 0.015];
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + am[0] * Math.sin(2 * a + ph[0]) + am[1] * Math.sin(3 * a + ph[1]) + am[2] * Math.sin(5 * a + ph[2]) + am[3] * Math.sin(9 * a + ph[3]);
    pts.push([cx + Math.cos(a) * rx * k * scale, cy + Math.sin(a) * ry * k * scale]);
  }
  return splinePath(pts, true);
}
function textW(s, size) { let w = 0; for (const ch of s) w += /[\x00-\x7f]/.test(ch) ? size * 0.55 : size; return w; }
const clearedRatio = (wi, sky) => {
  const vs = ISL.filter((x) => x.wi === wi && !x.boss && !!x.sky === sky);
  return vs.length ? vs.filter((x) => starsOf(x.idx)).length / vs.length : 0;
};

/* 지도 그리기: 움직이지 않는 그림(SVG 한 장)과 움직이는 것(HTML 레이어)을 나눠서
   화면을 움직일 때 지도를 다시 그리지 않게 함 → 부드러운 이동/확대 */
function buildMap(opt) {
  const { W, H, isles, skies, nodes } = MAP;
  const rnd = seeded(7);
  const svg = [];
  const fxl = [];
  svg.push(`<defs>
    <linearGradient id="ocean" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6f5"/><stop offset="1" stop-color="#3aa6dc"/></linearGradient>
    <radialGradient id="glint"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>`);
  svg.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="url(#ocean)"/>`);
  for (let i = 0; i < 9; i++) svg.push(`<ellipse cx="${f1(rnd() * W)}" cy="${f1(rnd() * H)}" rx="${f1(120 + rnd() * 160)}" ry="${f1(60 + rnd() * 80)}" fill="url(#glint)"/>`);

  // 물결 (HTML, 움직임)
  const inLand = (x, y, pad) => [...isles, ...skies].some((I) => ((x - I.cx) / (I.rx * pad)) ** 2 + ((y - I.cy) / (I.ry * pad)) ** 2 < 1);
  for (let i = 0, k = 0; i < 300 && k < 36; i++) {
    const x = rnd() * W, y = rnd() * H;
    if (inLand(x, y, 1.25)) continue;
    k++;
    fxl.push(`<i class="wv" style="left:${f1(x)}px;top:${f1(y)}px;animation-delay:${f1(-rnd() * 5)}s"></i>`);
  }

  // 섬나라 사이 뱃길: 하늘 성(보스) → 다음 섬나라 첫 마을
  for (let wi = 0; wi < WORLDS.length - 1; wi++) {
    const a = nodes[lastOfWorld(wi).idx];
    const b = nodes[ISL.findIndex((x) => x.wi === wi + 1 && x.ii === 0)];
    const c = MAP.seaCtrl(a, b, wi);
    svg.push(`<path d="M${f1(a.x)},${f1(a.y)} Q${f1(c.x)},${f1(c.y)} ${f1(b.x)},${f1(b.y)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 16" opacity=".9"/>`);
  }

  // 바다 친구들 (섬나라 사이 바다)
  const swimmers = ['🐳', '⛵', '🐬', '🚢', '🐢', '🐠'];
  isles.forEach((I, wi) => {
    if (wi === WORLDS.length - 1) return;
    fxl.push(`<span class="swim" style="left:${W / 2}px;top:${I.cy + GAP_HALF()}px;animation-duration:${9 + wi}s"><span class="swim-y small" style="animation-duration:${5 + wi * 0.7}s">${swimmers[wi % swimmers.length]}</span></span>`);
  });

  // 큰 섬 (정지). 별을 되찾은 만큼 회색 → 색이 돌아옴
  isles.forEach((I, wi) => {
    const world = WORLDS[wi]; const open = worldOpen(wi); const t = open ? 0.25 + 0.75 * clearedRatio(wi, false) : 0;
    svg.push(`<path d="${blobPath(I.cx, I.cy, I.rx, I.ry, I.seed, 1.16)}" fill="#a8e6f6" opacity=".7"/>`);
    svg.push(`<path d="${blobPath(I.cx, I.cy, I.rx, I.ry, I.seed, 1.05)}" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="10 18" stroke-linecap="round"/>`);
    svg.push(`<path d="${blobPath(I.cx, I.cy, I.rx, I.ry, I.seed)}" fill="${mixHex('#e6e0d2', '#f5dfa0', t)}"/>`);
    svg.push(`<path d="${blobPath(I.cx, I.cy, I.rx, I.ry, I.seed, 0.88)}" fill="${mixHex('#cfd3cb', world.land, t)}"/>`);
    svg.push(`<path d="${blobPath(I.cx + 40, I.cy - 20, I.rx * 0.5, I.ry * 0.45, I.seed + 5)}" fill="#000" opacity=".06"/>`);
    svg.push(`<path d="${blobPath(I.cx - 70, I.cy + 50, I.rx * 0.32, I.ry * 0.3, I.seed + 9)}" fill="#fff" opacity=".12"/>`);
    const pts = ISL.filter((x) => x.wi === wi && !x.sky).map((x) => [nodes[x.idx].x, nodes[x.idx].y]);
    const road = splinePath(pts, false);
    svg.push(`<path d="${road}" fill="none" stroke="${open ? '#f1d796' : '#e3ddd0'}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`);
    svg.push(`<path d="${road}" fill="none" stroke="${open ? '#d1ad5d' : '#bdb6a8'}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/>`);
    const r2 = seeded(I.seed + 100); const placed = [];
    for (let k = 0; k < 120 && placed.length < 11; k++) {
      const x = I.cx + (r2() * 2 - 1) * I.rx * 0.8, y = I.cy + (r2() * 2 - 1) * I.ry * 0.8;
      if (((x - I.cx) / I.rx) ** 2 + ((y - I.cy) / I.ry) ** 2 > 0.6) continue;
      if (pts.some(([nx, ny]) => Math.hypot(nx - x, (ny + 40) - y) < 115)) continue;
      if (placed.some(([px, py]) => Math.hypot(px - x, py - y) < 55)) continue;
      placed.push([x, y]);
      const e = world.deco[placed.length % world.deco.length];
      svg.push(`<text x="${f1(x)}" y="${f1(y)}" font-size="${f1(40 + r2() * 20)}" text-anchor="middle" opacity="${f1(0.35 + 0.65 * t)}">${e}</text>`);
    }
  });

  // 무지개 다리 (땅 마지막 마을 → 하늘섬 첫 마을)
  WORLDS.forEach((w, wi) => {
    const lastLand = ISL.filter((x) => x.wi === wi && !x.sky).slice(-1)[0];
    const firstSky = ISL.find((x) => x.wi === wi && x.sky);
    if (!lastLand || !firstSky) return;
    const a = nodes[lastLand.idx], b = nodes[firstSky.idx], c = MAP.rainbowCtrl(a, b);
    const on = unlocked(firstSky.idx);
    const d = `M${f1(a.x)},${f1(a.y)} Q${f1(c.x)},${f1(c.y)} ${f1(b.x)},${f1(b.y)}`;
    ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'].forEach((col, k) => {
      svg.push(`<path d="${d}" fill="none" stroke="${on ? col : mixHex(col, '#dddddd', 0.75)}" stroke-width="${30 - k * 5}" stroke-linecap="round" opacity="${on ? 0.9 : 0.6}"/>`);
    });
  });

  // 하늘섬 (구름 섬)
  skies.forEach((S, wi) => {
    const open = worldOpen(wi); const t = open ? 0.3 + 0.7 * clearedRatio(wi, true) : 0;
    svg.push(`<ellipse cx="${S.cx}" cy="${S.cy + S.ry + 40}" rx="${S.rx * 0.9}" ry="26" fill="#1b4f72" opacity=".12"/>`);
    const r3 = seeded(S.seed);
    for (let k = 0; k < 22; k++) {
      const a = (k / 22) * Math.PI * 2; const rr = 44 + r3() * 26;
      svg.push(`<circle cx="${f1(S.cx + Math.cos(a) * S.rx * 1.02)}" cy="${f1(S.cy + Math.sin(a) * S.ry * 1.0)}" r="${f1(rr)}" fill="#ffffff"/>`);
    }
    svg.push(`<path d="${blobPath(S.cx, S.cy, S.rx, S.ry, S.seed)}" fill="#ffffff"/>`);
    svg.push(`<path d="${blobPath(S.cx, S.cy, S.rx, S.ry, S.seed, 0.86)}" fill="${mixHex('#eef0f4', '#e7dcff', t)}"/>`);
    const pts = ISL.filter((x) => x.wi === wi && x.sky).map((x) => [nodes[x.idx].x, nodes[x.idx].y]);
    svg.push(`<path d="${splinePath(pts, false)}" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity=".9"/>`);
    svg.push(`<path d="${splinePath(pts, false)}" fill="none" stroke="#c9b8f5" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"/>`);
    const flip = wi % 2 ? -1 : 1;
    [['✨', -0.55, -0.15], ['🌈', 0.55, -0.62], ['✨', 0.55, 0.52], ['🏰', -0.45, 0.62]].forEach(([e, dx, dy]) => {
      svg.push(`<text x="${f1(S.cx + flip * dx * S.rx)}" y="${f1(S.cy + dy * S.ry)}" font-size="${e === '🏰' ? 56 : 34}" text-anchor="middle" opacity="${f1(0.4 + 0.6 * t)}">${e}</text>`);
    });
    const lab = `☁️ ${SKIES[wi] ? SKIES[wi].name : '하늘섬'}`; const lw = textW(lab, 22) + 30;
    svg.push(`<g transform="translate(${S.cx},${S.cy - S.ry - 46})"><rect x="${f1(-lw / 2)}" y="-20" width="${f1(lw)}" height="40" rx="20" fill="#fff" stroke="#b9a6f0" stroke-width="4"/>
      <text y="1" font-size="22" text-anchor="middle" dominant-baseline="central" fill="#6b4fc0">${lab}</text></g>`);
  });

  // 섬나라 이름표
  isles.forEach((I, wi) => {
    const world = WORLDS[wi];
    const t1 = `WORLD ${wi + 1} · ${world.name}`; const t2 = `Lv.${world.lv} · ${world.en}${store.data.worldClear[wi] ? ' 👑' : ''}`;
    const w = Math.max(textW(t1, 30), textW(t2, 22)) + 60; const y = I.cy - I.ry - 34;
    svg.push(`<g transform="translate(${I.cx},${y})"><rect x="${f1(-w / 2)}" y="-36" width="${f1(w)}" height="76" rx="38" fill="#fff" stroke="${world.color}" stroke-width="6"/>
      <text y="-10" font-size="30" text-anchor="middle" dominant-baseline="central" fill="#3f3356">${t1}</text>
      <text y="22" font-size="22" text-anchor="middle" dominant-baseline="central" fill="${world.color}">${t2}</text></g>`);
  });

  // 마을: 별을 되찾기 전엔 흐릿, 되찾으면 반짝 (정지) + 다음 마을 고리 (움직임)
  ISL.forEach((isl, i) => {
    const n = nodes[i], un = unlocked(i), st = starsOf(i);
    const base = isl.sky ? '#8f6ee8' : isl.world.color;
    const col = isl.boss ? (un ? '#e5484d' : '#c9a3a5') : un ? (st ? base : mixHex(base, '#b9b2c5', 0.45)) : '#b9b2c5';
    const label = isl.boss ? '👑 보스' : `${isl.code} ${isl.name}`; const lw = textW(label, 22) + 28;
    const R = isl.boss ? 56 : 46;
    if (un && !st) fxl.push(`<i class="ring ${isl.boss ? 'boss' : ''}" style="left:${f1(n.x)}px;top:${f1(n.y)}px;width:${(R + 4) * 2}px;height:${(R + 4) * 2}px"></i>`);
    svg.push(`<g class="mnode ${un ? '' : 'locked'}" data-i="${i}" transform="translate(${f1(n.x)},${f1(n.y)})">
      <ellipse cx="0" cy="${R - 4}" rx="${R - 6}" ry="10" fill="#000" opacity=".13"/>
      <circle r="${R}" fill="${isl.boss ? '#fff1f1' : st ? '#fff' : un ? '#f3f1f6' : '#ece8f1'}" stroke="${col}" stroke-width="8" ${isl.boss ? 'stroke-dasharray="14 6"' : ''}/>
      <text y="3" font-size="${isl.boss ? 60 : un ? 46 : 32}" text-anchor="middle" dominant-baseline="central" ${(isl.boss && !un) || (un && !st && !isl.boss) ? 'opacity=".5"' : ''}>${un || isl.boss ? isl.icon : '🔒'}</text>
      ${st && !isl.boss ? `<text x="${R - 8}" y="${-R + 10}" font-size="26" text-anchor="middle" dominant-baseline="central">🌟</text>` : ''}
      <g transform="translate(0,70)"><rect x="${f1(-lw / 2)}" y="-19" width="${f1(lw)}" height="38" rx="19" fill="${col}" stroke="#fff" stroke-width="3"/>
        <text y="1" font-size="22" fill="#fff" text-anchor="middle" dominant-baseline="central">${label}</text></g>
      ${st || un ? `<text y="108" font-size="28" text-anchor="middle" dominant-baseline="central">${[0, 1, 2].map((k) => `<tspan fill="${k < st ? '#ffc61a' : '#ffffff'}" ${k < st ? 'stroke="#b88a00" stroke-width="1"' : 'opacity=".75"'}>★</tspan>`).join('')}</text>` : ''}
    </g>`);
  });

  // 꼬미 (HTML, 움직임)
  fxl.push(`<div class="kk-map" id="kk"><i class="kk-shadow"></i><span class="kk-boat" id="kkBoat" style="display:none">${rideEmoji()}</span><span class="kk-land" id="kkLand">${landEmoji()}</span>
    <span class="kk-balloon" id="kkBalloon" style="display:none">🎈</span>
    <div class="kk-bob"><div class="kk-face ${landEmoji() ? 'riding' : ''}" id="kkFace">${catHTML()}</div></div></div>`);

  // 잠긴 섬나라 구름 (땅 + 하늘섬 둘 다)
  isles.forEach((I, wi) => {
    const open = worldOpen(wi);
    const revealing = opt.reveal === wi;
    if (open && !revealing) return;
    const c = [[-170, -90, 170], [40, -140, 190], [190, -40, 160], [-90, 70, 190], [130, 120, 170], [-210, 150, 140], [0, 10, 210]]
      .map(([dx, dy, s], k) => `<span class="fog-cloud" style="left:${dx}px;top:${dy}px;font-size:${s}px;animation-delay:${-k * 0.7}s">☁️</span>`).join('');
    fxl.push(`<div class="fog ${revealing ? 'clearing' : ''}" style="left:${I.cx}px;top:${I.cy}px">${c}<span class="fog-lock">🔒 Lv.${WORLDS[wi].lv}</span></div>`);
    const S = skies[wi];
    const c2 = [[0, -200, 170], [-20, -40, 190], [10, 120, 170], [0, 250, 150]]
      .map(([dx, dy, s], k) => `<span class="fog-cloud" style="left:${dx}px;top:${dy}px;font-size:${s}px;animation-delay:${-k * 0.9}s">☁️</span>`).join('');
    fxl.push(`<div class="fog ${revealing ? 'clearing' : ''}" style="left:${S.cx}px;top:${S.cy}px">${c2}</div>`);
  });

  // 지나가는 구름
  for (let i = 0; i < 6; i++) {
    fxl.push(`<span class="cloud" style="top:${f1(80 + rnd() * (H - 160))}px;font-size:${f1(80 + rnd() * 70)}px;animation-duration:${f1(60 + rnd() * 60)}s;animation-delay:${f1(-rnd() * 120)}s">☁️</span>`);
  }
  return {
    svg: `<svg class="map-static" xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${svg.join('')}</svg>`,
    fx: `<div class="map-fx">${fxl.join('')}</div>`,
  };
}
const GAP_HALF = () => 360;

let mapState = null;
function renderMap(opt = {}) {
  if (timeUp()) return showTimeUp();
  leaveScreen();
  if (store.data.pos >= ISL.length || !unlocked(store.data.pos)) store.data.pos = firstOpenIdx();
  // 다음 섬나라로 처음 건너갈 때는 구름이 걷히는 연출
  let reveal = -1;
  if (typeof opt.walkTo === 'number' && opt.walkTo < ISL.length && ISL[opt.walkTo].ii === 0 && !starsOf(opt.walkTo)) reveal = ISL[opt.walkTo].wi;
  const built = buildMap({ reveal });

  app.innerHTML = `<div class="screen map-screen">
    <div class="mapview" id="mapview">
      <div class="world-layer" id="cam" style="width:${MAP.W}px;height:${MAP.H}px">${built.svg}${built.fx}</div>
    </div>
    <div class="map-top">
      <button class="icon-btn" id="home" aria-label="처음으로">🏠</button>
      <span class="pill">⭐${totalStars()} 🪙${store.data.coins}</span>
      <span class="spacer"></span>
      <button class="icon-btn ${chestsReady() ? 'has-badge' : ''}" id="treasure" aria-label="보물상자">🎁${chestsReady() ? `<b class="badge-n">${chestsReady()}</b>` : ''}</button>
      <button class="icon-btn ${missionsReady() ? 'has-badge' : ''}" id="mission" aria-label="미션">🎯${missionsReady() ? `<b class="badge-n">${missionsReady()}</b>` : ''}</button>
      <button class="icon-btn" id="shop" aria-label="꼬미 옷가게">🛍️</button>
      <button class="icon-btn" id="book" aria-label="단어장">📖</button>
    </div>
    ${reviewWords().length >= 3 ? `<button class="review-mon" id="review" aria-label="복습 몬스터"><span class="rm-e">👾</span><span class="rm-t">복습 몬스터<br><b>${reviewWords().length}마리</b></span></button>` : ''}
    <div class="zoom-ctrl">
      <button class="icon-btn" id="zin" aria-label="확대">＋</button>
      <button class="icon-btn" id="zout" aria-label="축소">－</button>
      <button class="icon-btn" id="zcat" aria-label="꼬미에게">🐱</button>
      <button class="icon-btn" id="zall" aria-label="전체 지도">🗺️</button>
    </div>
  </div>`;
  const panel = document.createElement('div');
  panel.className = 'panel'; panel.id = 'panel';
  document.body.appendChild(panel);

  const view = $('#mapview'), camEl = $('#cam'), kk = $('#kk');
  let alive = true; onLeave(() => { alive = false; window.removeEventListener('resize', onResize); clearTimeout(settleT); });
  const isAlive = () => alive;
  const vw = () => view.clientWidth, vh = () => view.clientHeight;
  const cam = { s: 1, tx: 0, ty: 0 };
  const minS = () => Math.min(vw() / MAP.W, vh() / MAP.H) * 0.92;
  const maxS = () => Math.max(1.3, vw() / 520);
  const defS = () => Math.min(1.05, Math.max(0.56, vw() / 660));
  const clamp = () => {
    cam.s = Math.max(minS(), Math.min(maxS(), cam.s));
    const cw = MAP.W * cam.s, ch = MAP.H * cam.s;
    cam.tx = cw <= vw() ? (vw() - cw) / 2 : Math.min(80, Math.max(vw() - cw - 80, cam.tx));
    cam.ty = ch <= vh() ? (vh() - ch) / 2 : Math.min(140, Math.max(vh() - ch - 170, cam.ty));
  };
  // 움직이는 동안에는 GPU가 지도 그림을 그대로 옮기고, 멈추면 선명하게 다시 그림
  let settleT = null, lastS = 0;
  const apply = () => {
    clamp();
    if (cam.s !== lastS) {
      lastS = cam.s;
      camEl.classList.add('moving');
      clearTimeout(settleT); settleT = setTimeout(() => camEl.classList.remove('moving'), 220);
    }
    camEl.style.transform = `translate3d(${f1(cam.tx)}px,${f1(cam.ty)}px,0) scale(${cam.s.toFixed(4)})`;
  };
  let rafPending = false;
  const applySoon = () => { if (rafPending) return; rafPending = true; requestAnimationFrame(() => { rafPending = false; if (alive) apply(); }); };
  const zoomAt = (px, py, factor) => {
    const wx = (px - cam.tx) / cam.s, wy = (py - cam.ty) / cam.s;
    cam.s = Math.max(minS(), Math.min(maxS(), cam.s * factor));
    cam.tx = px - wx * cam.s; cam.ty = py - wy * cam.s; apply();
  };
  const centerFor = (x, y, s) => ({ s, tx: vw() / 2 - x * s, ty: vh() * 0.44 - y * s });
  const flyTo = (x, y, s, dur = 700) => {
    const a = { ...cam }, b = centerFor(x, y, s);
    return tween(dur, (k) => { const e = easeInOut(k); cam.s = a.s + (b.s - a.s) * e; cam.tx = a.tx + (b.tx - a.tx) * e; cam.ty = a.ty + (b.ty - a.ty) * e; apply(); }, isAlive);
  };
  const onResize = () => apply();
  window.addEventListener('resize', onResize);

  // 꼬미 위치
  const CAT_DY = -82;
  const setCat = (x, y, lift = 0) => { kk.style.transform = `translate3d(${f1(x)}px,${f1(y + CAT_DY - lift)}px,0)`; };
  const node = (i) => MAP.nodes[i];
  mapState = { pos: store.data.pos, walking: false, follow: true };
  setCat(node(mapState.pos).x, node(mapState.pos).y);

  // 확대/축소, 끌기, 두 손가락 핀치, 마우스 휠
  const ptrs = new Map(); let pan = null, pinch = null, down = null;
  const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) || 1;
  view.addEventListener('pointerdown', (e) => {
    try { view.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) {
      pan = { x: e.clientX, y: e.clientY, tx: cam.tx, ty: cam.ty };
      down = { x: e.clientX, y: e.clientY, node: e.target.closest && e.target.closest('.mnode'), moved: false };
    } else if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()]; const r = view.getBoundingClientRect(); const m = mid(a, b);
      pinch = { d: dist(a, b), s: cam.s, wx: (m.x - r.left - cam.tx) / cam.s, wy: (m.y - r.top - cam.ty) / cam.s };
      if (down) down.moved = true;
    }
  });
  view.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size >= 2 && pinch) {
      const [a, b] = [...ptrs.values()]; const r = view.getBoundingClientRect(); const m = mid(a, b);
      cam.s = Math.max(minS(), Math.min(maxS(), pinch.s * dist(a, b) / pinch.d));
      cam.tx = m.x - r.left - pinch.wx * cam.s; cam.ty = m.y - r.top - pinch.wy * cam.s; applySoon();
    } else if (pan && down) {
      const dx = e.clientX - pan.x, dy = e.clientY - pan.y;
      if (!down.moved && Math.hypot(dx, dy) > 9) { down.moved = true; mapState.follow = false; }
      if (down.moved) { cam.tx = pan.tx + dx; cam.ty = pan.ty + dy; applySoon(); }
    }
  });
  const up = (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    if (ptrs.size === 0) {
      if (down && !down.moved && e.type === 'pointerup' && down.node) onNode(+down.node.dataset.i);
      pan = null; pinch = null; down = null;
    } else if (ptrs.size === 1) {
      const [a] = [...ptrs.values()]; pan = { x: a.x, y: a.y, tx: cam.tx, ty: cam.ty }; pinch = null;
      if (!down) down = { moved: true };
    }
  };
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
  view.addEventListener('wheel', (e) => {
    e.preventDefault(); const r = view.getBoundingClientRect();
    const wx = e.clientX - r.left, wy = e.clientY - r.top, f = Math.exp(-e.deltaY * 0.0015);
    const px = (wx - cam.tx) / cam.s, py = (wy - cam.ty) / cam.s;
    cam.s = Math.max(minS(), Math.min(maxS(), cam.s * f)); cam.tx = wx - px * cam.s; cam.ty = wy - py * cam.s; applySoon();
  }, { passive: false });
  $('#zin').onclick = () => { sfx.tap(); const s0 = cam.s; tween(250, (k) => { cam.s = s0; zoomAt(vw() / 2, vh() / 2, 1 + 0.5 * k); }, isAlive); };
  $('#zout').onclick = () => { sfx.tap(); const s0 = cam.s; tween(250, (k) => { cam.s = s0; zoomAt(vw() / 2, vh() / 2, 1 / (1 + 0.5 * k)); }, isAlive); };
  $('#zcat').onclick = () => { sfx.tap(); mapState.follow = true; const n = node(mapState.pos); flyTo(n.x, n.y, defS()); };
  $('#zall').onclick = () => { sfx.tap(); flyTo(MAP.W / 2, MAP.H / 2, minS(), 800); };

  // 섬 사이를 걷기 (땅은 땅 탈것, 하늘섬은 풍선, 바다는 배)
  const walkTo = async (target) => {
    if (mapState.walking || target === mapState.pos) return;
    mapState.walking = true; mapState.follow = true;
    const dir = target > mapState.pos ? 1 : -1;
    while (mapState.pos !== target && alive) {
      const from = mapState.pos, to = from + dir;
      const a = node(from), b = node(to);
      const sea = ISL[from].wi !== ISL[to].wi;
      const rainbow = !sea && !!ISL[from].sky !== !!ISL[to].sky; // 땅 ↔ 하늘섬
      $('#kkFace').classList.toggle('flip', b.x < a.x);
      $('#kkBoat').style.display = sea ? '' : 'none';
      $('#kkLand').style.display = sea || rainbow ? 'none' : '';
      $('#kkBalloon').style.display = rainbow ? '' : 'none';
      const c = sea ? MAP.seaCtrl(dir > 0 ? a : b, dir > 0 ? b : a, ISL[Math.min(from, to)].wi)
        : rainbow ? MAP.rainbowCtrl(dir > 0 ? a : b, dir > 0 ? b : a) : null;
      const dur = sea ? 1800 : rainbow ? 1700 : 430;
      if (sea) speakKo('배 타고 출발!');
      if (rainbow) speakKo(dir > 0 ? '풍선 타고 무지개 다리 위로!' : '무지개 다리를 타고 내려가자!');
      await tween(dur, (k) => {
        const e = c ? easeInOut(k) : k;
        let x, y;
        if (c) ({ x, y } = bez(a, c, b, e));
        else { x = a.x + (b.x - a.x) * e; y = a.y + (b.y - a.y) * e; }
        const lift = sea ? Math.sin(k * Math.PI * 8) * 5 : rainbow ? Math.sin(k * Math.PI * 4) * 6 : Math.sin(k * Math.PI) * 30;
        setCat(x, y, lift);
        if (mapState.follow) {
          const t = centerFor(x, y, cam.s);
          cam.tx += (t.tx - cam.tx) * 0.12; cam.ty += (t.ty - cam.ty) * 0.12; apply();
        }
      }, isAlive);
      if (!alive) return;
      mapState.pos = to; sfx.step();
      $('#kkBalloon').style.display = 'none';
      if (sea || rainbow) { $('#kkBoat').style.display = 'none'; $('#kkLand').style.display = ''; }
      if (sea) {
        $$('.fog.clearing').forEach((fog) => fog.classList.add('go'));
        if ($('.fog.clearing')) { sfx.win(); popText(`🏝️ ${ISL[to].world.name} 도착!`); }
      }
      if (rainbow && dir > 0) popText('☁️ 하늘섬 도착!');
    }
    store.data.pos = mapState.pos; store.save();
    mapState.walking = false;
    updatePanel(); speak(ISL[mapState.pos].en);
    // 처음 도착한 곳이면 이야기 보여주기
    const here = ISL[mapState.pos];
    if (here.ii === 0 && !seen(`w${here.wi}`)) setTimeout(() => playStory(`w${here.wi}`), 500);
    else if (here.sky && !here.boss && !seen(`sky${here.wi}`)) setTimeout(() => playStory(`sky${here.wi}`), 500);
  };
  mapState.walkTo = walkTo;

  // 시작 카메라
  const n0 = node(mapState.pos);
  if (opt.intro) {
    Object.assign(cam, centerFor(MAP.W / 2, MAP.H / 2, minS())); apply();
    setTimeout(() => flyTo(n0.x, n0.y, defS(), 1300), 450);
  } else {
    Object.assign(cam, centerFor(n0.x, n0.y, defS())); apply();
  }
  updatePanel();

  $('#home').onclick = renderHome;
  $('#book').onclick = renderBook;
  $('#shop').onclick = () => { unlockAudio(); sfx.tap(); renderShop(); };
  $('#mission').onclick = () => { unlockAudio(); sfx.tap(); renderMissions(); };
  $('#treasure').onclick = () => { unlockAudio(); sfx.tap(); renderTreasure(); };
  if ($('#review')) $('#review').onclick = () => { unlockAudio(); sfx.tap(); startReview(); };
  document.onkeydown = (e) => {
    if (e.target && e.target.closest && e.target.closest('input, textarea') || $('.modal')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); onNode(mapState.pos + 1, true); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); onNode(mapState.pos - 1, true); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    if (e.key === '+' || e.key === '=') zoomAt(vw() / 2, vh() / 2, 1.25);
    if (e.key === '-') zoomAt(vw() / 2, vh() / 2, 0.8);
  };
  if (typeof opt.walkTo === 'number' && opt.walkTo < ISL.length) setTimeout(() => walkTo(opt.walkTo), 700);
  else {
    const here = ISL[mapState.pos]; const key = here.sky && !here.boss ? `sky${here.wi}` : `w${here.wi}`;
    if (!seen(key)) setTimeout(() => { if (alive && !$('.modal')) playStory(key); }, opt.intro ? 1900 : 500);
  }
}

function onNode(i, fromKey = false) {
  if (!mapState || mapState.walking || i < 0 || i >= ISL.length) return;
  unlockAudio();
  if (!unlocked(i)) {
    sfx.lock();
    popText('🔒 앞 마을을 먼저 깨요!', 'small-pop');
    return;
  }
  if (i === mapState.pos) { if (!fromKey) go(); return; }
  mapState.walkTo(i);
}

function updatePanel() {
  const p = $('#panel'); if (!p) return;
  const isl = ISL[mapState.pos]; const st = starsOf(mapState.pos);
  p.style.setProperty('--wc', isl.world.color);
  p.innerHTML = `<div class="panel-in">
    <div class="p-info">
      <span class="p-icon">${isl.icon}</span>
      <div class="p-text">
        <div class="p-world">WORLD ${isl.wi + 1} · Lv.${isl.world.lv} ${isl.sky && SKIES[isl.wi] ? `☁️ ${SKIES[isl.wi].name}` : isl.world.name}</div>
        <div class="p-name">${isl.boss ? '👑' : isl.code} ${isl.name} <span class="en">${isl.en}</span></div>
        <div class="p-words">${isl.boss ? `${isl.words.length}단어 · ❤️×3` : isl.words.map((w) => w.p).join(' ')} <span class="p-stars">${starsHTML(st)}</span></div>
      </div>
    </div>
    <button class="btn primary go-btn ${isl.boss ? 'boss-go' : ''}" id="go">${isl.boss ? '⚔️ 도전!' : st ? '다시 가기 ▶' : '출발! ▶'}</button>
  </div>`;
  $('#go').onclick = go;
}
function go() {
  if (!mapState || mapState.walking) return;
  unlockAudio(); sfx.tap();
  startStage(mapState.pos);
}

/* ================= 단어장 ================= */
function renderBook() {
  leaveScreen();
  const all = ISL.flatMap((x) => x.words);
  const n = all.filter((w) => store.data.learned[w.w]).length;
  app.innerHTML = `<div class="screen book">
    <div class="topbar"><button class="icon-btn" id="back" aria-label="지도로">⬅</button>
      <h2 class="top-title">📖 ${KID}의 단어장</h2><span class="spacer"></span><span class="pill">${n} / ${all.length}</span></div>
    <p class="book-tip">배운 단어를 누르면 읽어줘요. ❓ 단어는 마을에 가면 열려요!</p>
    ${WORLDS.map((world, wi) => `<h3 class="book-world" style="--wc:${world.color}">WORLD ${wi + 1} · ${world.name}</h3>
      ${ISL.filter((x) => x.wi === wi && !x.boss).map((isl) => `<h4 class="book-isl">${isl.sky ? '☁️ ' : ''}${isl.icon} ${isl.code} ${isl.name}${isl.sky ? ' <small>(움직임·느낌 말)</small>' : ''}</h4>
      <div class="book-grid">${isl.words.map((w) => store.data.learned[w.w]
        ? `<button class="book-item" data-w="${w.w}">${picHTML(w, 'pic md')}<span class="en">${w.w}</span><span class="k">${w.k}</span></button>`
        : '<div class="book-item locked"><span class="pic md">❓</span><span class="en">? ? ?</span></div>').join('')}</div>`).join('')}`).join('')}
  </div>`;
  $('#back').onclick = () => renderMap();
  $$('.book-item[data-w]').forEach((b) => b.onclick = () => { speak(b.dataset.w); shake(b); });
}

/* ================= 스테이지 진행 ================= */
let run = null;
const MINI_GAMES = ['snake', 'balloon', 'mole'];
const STEP_META = {
  cards:    { icon: '📇', tip: '카드를 눌러 뒤집고, 옆으로 밀어서 넘겨봐!' },
  match:    { icon: '🧩', tip: '그림을 알맞은 단어 칸으로 끌어다 놓아봐!' },
  snake:    { icon: '🐛', tip: '지렁이를 움직여서 맞는 그림만 냠냠! (화살표나 화면 밀기)' },
  balloon:  { icon: '🎈', tip: '맞는 그림 풍선을 눌러서 팡! 터뜨려봐!' },
  mole:     { icon: '🐹', tip: '맞는 그림을 든 두더지를 콩! 때려봐!' },
  spell:    { icon: '🔤', tip: '글자를 순서대로 골라서 단어를 만들어봐!' },
  sentence: { icon: '📝', tip: '단어를 순서대로 놓아서 문장을 만들어봐!' },
  rain:     { icon: '🌧️', tip: `마지막 종합! ${PET}를 움직여 맞는 그림만 받고, 틀린 건 피해!` },
};

function startStage(idx) {
  const isl = ISL[idx];
  if (timeUp()) return showTimeUp();
  if (isl.boss) return startBoss(idx);
  run = {
    idx, isl, words: isl.words, step: 0, mistakes: 0, combo: 0, bestCombo: 0,
    steps: [
      { type: 'cards' },
      { type: 'match' },
      { type: MINI_GAMES[idx % MINI_GAMES.length] },
      { type: 'spell', words: shuffle(isl.words).slice(0, 3) },
      { type: 'sentence', words: shuffle(isl.words).slice(0, 2) },
      { type: 'rain' },
    ],
  };
  showStep();
}

function stageShell(inner, opts = {}) {
  leaveScreen();
  const steps = run.steps.map((st, k) =>
    `<span class="step ${k < run.step ? 'done' : ''} ${k === run.step ? 'now' : ''}">${k < run.step ? '✔' : STEP_META[st.type].icon}</span>`).join('<span class="step-line"></span>');
  app.innerHTML = `<div class="screen stage ${opts.cls || ''}" style="--c:${run.isl.world.color}">
    <div class="topbar">
      <button class="icon-btn" id="quit" aria-label="그만하기">✖</button>
      <div class="steps">${steps}</div>
      <div class="combo" id="combo">${run.combo >= 2 ? '🔥' + run.combo : ''}</div>
    </div>
    <div class="bubble-row">${opts.who ? `<span class="cat small who">${opts.who.split(' ')[0]}</span>` : `<span class="cat small">${catHTML()}</span>`}<div class="bubble">${opts.tip || STEP_META[run.steps[run.step].type].tip}</div></div>
    <div class="stage-body">${inner}</div>
  </div>`;
  $('#quit').onclick = () => ask('그만하고 지도로 갈까?<br><small>지금 마을은 저장되지 않아요.</small>', '그만할래', () => renderMap());
}
function showStep() {
  const step = run.steps[run.step];
  ({ cards: stepCards, match: stepMatch, snake: stepSnake, balloon: stepBalloon, mole: stepMole, spell: stepSpell, sentence: stepSentence, rain: stepRain })[step.type](step);
}
function nextStep() {
  const doneType = run.steps[run.step].type;
  if (MINI_GAMES.includes(doneType)) missionEvent('mini');
  pieceToast(run.step + 1, run.steps.length, doneType);
  run.step++; if (run.step >= run.steps.length) showResult(); else showStep(); }
function finishGame(text) {
  popText(text || pick(['Great! 👍', 'Good job! 🌟', 'Awesome! 🎉', 'Super! 💪', 'Perfect! 💯']));
  setTimeout(nextStep, 1100);
}
function good() {
  run.combo++; run.bestCombo = Math.max(run.bestCombo, run.combo);
  sfx.ok();
  const c = $('#combo'); if (c) c.textContent = run.combo >= 2 ? '🔥' + run.combo : '';
  if (run.combo === 5) missionEvent('combo5');
  if (run.combo === 3 || run.combo === 5 || run.combo % 10 === 0) popText(`🔥 ${run.combo} 콤보!`, 'combo-pop');
}
function bad(word, el) {
  run.mistakes++; run.combo = 0; sfx.bad();
  if (word) store.data.wrong[word.w] = (store.data.wrong[word.w] || 0) + 1;
  shake(el);
  const c = $('#combo'); if (c) c.textContent = '';
}

/* 액션 게임 공통 상단: 찾을 단어 + 개수 */
const hudHTML = (goal, label = '이 단어를 찾아요!') => `<div class="catch-top">
  <button class="round-btn" id="say" aria-label="다시 듣기">🔊</button>
  <div class="target"><span class="t-label">${label}</span><span class="t-word" id="tw"></span></div>
  <div class="catch-count"><span id="cc">0</span>/${goal}</div>
</div>`;

/* ---------- 단어 카드 ---------- */
function stepCards() {
  const W = run.words; let k = 0; const seen = new Set();
  // 마을 친구의 부탁 (이야기)
  const [h1, h2] = shuffle(W).slice(0, 2);
  const whoName = run.isl.who.split(' ').slice(1).join(' ');
  const plea = run.isl.sky
    ? `말의 별이 사라져서 "${h1.k}", "${h2.k}" 같은 말이 생각이 안 나! ${kidYa()}, 도와줄래?`
    : `말의 별이 사라져서 ${h1.k}, ${h2.k} 이름이 생각이 안 나! ${kidYa()}, 도와줄래?`;
  let firstDraw = true;
  stageShell(`<div class="card-area">
      <button class="nav" id="prev" aria-label="이전 카드">◀</button>
      <div class="card-wrap" id="cardWrap"></div>
      <button class="nav" id="next" aria-label="다음 카드">▶</button>
    </div>
    <div class="dots" id="dots"></div>
    <div class="bottom"><button class="btn big primary hidden" id="go">게임하러 가기 ▶</button></div>`,
  { who: run.isl.who, tip: `<b>${whoName}</b>: ${plea}` });
  const draw = (dir = 0) => {
    const w = W[k]; seen.add(k); store.data.learned[w.w] = 1; store.save(); missionEvent('card');
    $('#cardWrap').innerHTML = `<div class="card ${dir > 0 ? 'in-right' : dir < 0 ? 'in-left' : ''}" id="card">
      <div class="face front">
        ${picHTML(w, 'pic huge')}
        <div class="word">${w.w}</div>
        <div class="card-btns"><button class="round-btn" data-say="w" aria-label="듣기">🔊</button><button class="round-btn" data-say="ws" aria-label="천천히 듣기">🐢</button></div>
        <div class="hint">👆 눌러서 뒤집기</div>
      </div>
      <div class="face back">
        <div class="ko">${w.k}</div>
        <div class="sent">${highlight(w)}</div>
        <div class="sent-ko">${w.sk}</div>
        <div class="card-btns"><button class="round-btn" data-say="s" aria-label="문장 듣기">🔊</button><button class="round-btn" data-say="ss" aria-label="문장 천천히 듣기">🐢</button></div>
        <div class="hint">👆 다시 눌러서 앞면</div>
      </div>
    </div>`;
    $('#dots').innerHTML = W.map((_, j) => `<i class="${j === k ? 'on' : ''} ${seen.has(j) ? 'seen' : ''}"></i>`).join('');
    $('#prev').disabled = k === 0; $('#next').disabled = k === W.length - 1;
    if (seen.size === W.length) $('#go').classList.remove('hidden');
    if (firstDraw) { firstDraw = false; speakKo(`${whoName}: ${plea}`); } else speak(w.w);
    const card = $('#card'); let sx = null, sy = 0;
    card.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
    card.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { move(dx < 0 ? 1 : -1); return; }
      const b = e.target.closest('[data-say]');
      if (b) {
        const m = b.dataset.say;
        if (m === 'w') speak(w.w); else if (m === 'ws') speak(w.w, { rate: 0.45 });
        else if (m === 's') speak(w.s); else speak(w.s, { rate: 0.5 });
        return;
      }
      card.classList.toggle('flipped'); sfx.tap();
      if (card.classList.contains('flipped')) setTimeout(() => speak(w.s), 250); else speak(w.w);
    });
  };
  const move = (d) => { const n = k + d; if (n < 0 || n >= W.length) return; k = n; sfx.tap(); draw(d); };
  $('#prev').onclick = () => move(-1);
  $('#next').onclick = () => move(1);
  $('#go').onclick = () => { sfx.tap(); nextStep(); };
  document.onkeydown = (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
  draw();
}

/* ---------- 짝 맞추기 ---------- */
function stepMatch() {
  const W = run.words;
  stageShell(`<div class="match">
    <div class="pics">${shuffle(W).map((w) => `<div class="tile pic-tile" data-w="${w.w}">${picHTML(w)}</div>`).join('')}</div>
    <div class="arrow-down" aria-hidden="true">⬇️</div>
    <div class="targets">${shuffle(W).map((w) => `<div class="drop" data-w="${w.w}"><span class="slot-pic"></span><span class="lbl">${w.w}</span></div>`).join('')}</div>
  </div>`);
  let left = W.length, selected = null;
  const tryMatch = (tile, zone) => {
    if (!zone || zone.classList.contains('ok')) return false;
    const w = W.find((x) => x.w === tile.dataset.w);
    if (zone.dataset.w === w.w) {
      zone.classList.add('ok');
      zone.querySelector('.slot-pic').innerHTML = picHTML(w, 'pic sm');
      tile.classList.add('gone'); tile.classList.remove('sel');
      good(); speak(w.w);
      if (--left === 0) finishGame();
      return true;
    }
    bad(w, zone); shake(tile);
    return false;
  };
  $$('.pic-tile').forEach((t) => makeDraggable(t, {
    onTap() { $$('.pic-tile').forEach((x) => x.classList.remove('sel')); selected = t; t.classList.add('sel'); sfx.tap(); },
    onDrop(target) { if (tryMatch(t, target && target.closest('.drop'))) selected = null; },
  }));
  $$('.drop').forEach((z) => z.addEventListener('click', () => {
    if (z.classList.contains('ok') || !selected) { speak(z.dataset.w); return; }
    if (tryMatch(selected, z)) selected = null;
  }));
}

/* ---------- 🐛 지렁이 게임 ---------- */
function stepSnake() {
  const W = run.words, order = shuffle(W), GOAL = order.length;
  stageShell(`<div class="action">
    ${hudHTML(GOAL, '이 그림을 먹어요!')}
    <div class="arena snake-arena" id="arena"><canvas id="cv"></canvas><div class="snake-ready" id="ready">준비~</div></div>
    <div class="dpad">
      <button class="dp up" data-d="0,-1" aria-label="위">▲</button>
      <button class="dp left" data-d="-1,0" aria-label="왼쪽">◀</button>
      <button class="dp down" data-d="0,1" aria-label="아래">▼</button>
      <button class="dp right" data-d="1,0" aria-label="오른쪽">▶</button>
    </div>
  </div>`, { cls: 'action-screen' });

  const arena = $('#arena'), cv = $('#cv'), ctx = cv.getContext('2d');
  const COLS = 9;
  let cell = Math.floor(arena.clientWidth / COLS);
  const ROWS = Math.max(7, Math.min(13, Math.floor(arena.clientHeight / cell)));
  const fit = () => {
    cell = Math.floor(Math.min(arena.clientWidth / COLS, arena.clientHeight / ROWS));
    const dpr = window.devicePixelRatio || 1;
    cv.width = COLS * cell * dpr; cv.height = ROWS * cell * dpr;
    cv.style.width = COLS * cell + 'px'; cv.style.height = ROWS * cell + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  fit(); window.addEventListener('resize', fit);

  const my = Math.floor(ROWS / 2);
  let snake = [{ x: 3, y: my }, { x: 2, y: my }, { x: 1, y: my }];
  let prev = snake.map((p) => ({ ...p }));
  let dir = { x: 1, y: 0 }; const queue = [];
  let grow = 0, t = 0, eaten = 0, items = [], alive = true, playing = false, done = false;
  const interval = 330 - run.isl.world.lv * 18;
  let acc = 0, last = performance.now();

  const busy = (x, y) => snake.some((p) => p.x === x && p.y === y) || items.some((it) => it.x === x && it.y === y);
  const freeCell = () => {
    const h = snake[0];
    for (let k = 0; k < 300; k++) {
      const x = Math.floor(Math.random() * COLS), y = Math.floor(Math.random() * ROWS);
      if (busy(x, y) || Math.abs(x - h.x) + Math.abs(y - h.y) < 3) continue;
      return { x, y };
    }
    return { x: 0, y: 0 };
  };
  const placeItems = () => {
    items = [];
    const target = order[t];
    [target, ...shuffle(W.filter((w) => w !== target)).slice(0, 2)].forEach((w) => items.push({ ...freeCell(), w }));
  };
  const setTarget = () => { $('#tw').textContent = order[t].w; speak(order[t].w); placeItems(); };
  $('#say').onclick = () => speak(order[t].w);

  const turn = (dx, dy) => {
    const base = queue.length ? queue[queue.length - 1] : dir;
    if ((dx === -base.x && dy === -base.y) || (dx === base.x && dy === base.y)) return;
    if (queue.length < 2) queue.push({ x: dx, y: dy });
  };
  $$('.dp').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); const [dx, dy] = b.dataset.d.split(',').map(Number); turn(dx, dy); }));
  document.onkeydown = (e) => {
    const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (m) { e.preventDefault(); turn(...m); }
  };
  let sw = null;
  arena.addEventListener('pointerdown', (e) => { sw = { x: e.clientX, y: e.clientY }; });
  arena.addEventListener('pointermove', (e) => {
    if (!sw) return;
    const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (Math.hypot(dx, dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) turn(Math.sign(dx), 0); else turn(0, Math.sign(dy));
    sw = { x: e.clientX, y: e.clientY };
  });
  ['pointerup', 'pointercancel'].forEach((ev) => arena.addEventListener(ev, () => { sw = null; }));

  const tick = () => {
    prev = snake.map((p) => ({ ...p }));
    if (queue.length) dir = queue.shift();
    const h = snake[0];
    const nh = { x: (h.x + dir.x + COLS) % COLS, y: (h.y + dir.y + ROWS) % ROWS };
    snake.unshift(nh);
    if (grow > 0) grow--; else snake.pop();
    const hit = items.find((it) => it.x === nh.x && it.y === nh.y);
    if (!hit) return;
    const r = cv.getBoundingClientRect();
    const sx = r.left + (nh.x + 0.5) * cell, sy = r.top + (nh.y + 0.5) * cell;
    if (hit.w === order[t]) {
      eaten++; $('#cc').textContent = eaten; grow += 2;
      good(); speak(hit.w.w); burstAt(sx, sy, '⭐');
      items = [];
      if (eaten >= GOAL) { done = true; playing = false; setTimeout(() => finishGame('냠냠! 🐛'), 500); return; }
      t++; setTimeout(() => { if (alive) setTarget(); }, 650);
    } else {
      bad(order[t], arena); burstAt(sx, sy, '💦');
      popText(`앗! ${hit.w.w}`, 'small-pop');
      items = items.filter((x) => x !== hit);
      items.push({ ...freeCell(), w: hit.w });
      if (snake.length > 3) { snake.pop(); prev.pop(); }
    }
  };

  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  const draw = (k) => {
    ctx.clearRect(0, 0, COLS * cell, ROWS * cell);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { ctx.fillStyle = (x + y) % 2 ? '#bfe8a6' : '#cdefb6'; ctx.fillRect(x * cell, y * cell, cell, cell); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = `${Math.floor(cell * 0.7)}px ${EMOJI_FONT}`;
    items.forEach((it) => {
      ctx.fillStyle = 'rgba(255,255,255,.9)'; rr(it.x * cell + 3, it.y * cell + 3, cell - 6, cell - 6, cell * 0.25); ctx.fill();
      ctx.fillStyle = '#000'; ctx.fillText(it.w.p, it.x * cell + cell / 2, it.y * cell + cell / 2 + cell * 0.04);
    });
    for (let i = snake.length - 1; i >= 0; i--) {
      const b = snake[i], a = prev[i] || b; let x = b.x, y = b.y;
      if (Math.abs(a.x - b.x) <= 1 && Math.abs(a.y - b.y) <= 1) { x = a.x + (b.x - a.x) * k; y = a.y + (b.y - a.y) * k; }
      const cx = x * cell + cell / 2, cy = y * cell + cell / 2;
      const r = i === 0 ? cell * 0.48 : cell * Math.max(0.3, 0.42 - i * 0.008);
      ctx.fillStyle = i === 0 ? '#ff6f9f' : i % 2 ? '#ff93b8' : '#ffadc9';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      if (i === 0) {
        const px = -dir.y, py = dir.x;
        for (const s of [-1, 1]) {
          const ex = cx + dir.x * r * 0.3 + px * r * 0.4 * s, ey = cy + dir.y * r * 0.3 + py * r * 0.4 * s;
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex, ey, r * 0.26, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#3f3356'; ctx.beginPath(); ctx.arc(ex + dir.x * r * 0.08, ey + dir.y * r * 0.08, r * 0.13, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#ff4f86'; ctx.beginPath(); ctx.arc(cx + dir.x * r * 0.75, cy + dir.y * r * 0.75, r * 0.14, 0, Math.PI * 2); ctx.fill();
      }
    }
  };
  const loop = (now) => {
    if (!alive) return;
    const dt = Math.min(200, now - last); last = now;
    if (playing) { acc += dt; while (acc >= interval && playing) { acc -= interval; tick(); } }
    draw(playing ? Math.min(1, acc / interval) : 1);
    if (!done || alive) requestAnimationFrame(loop);
  };
  if (window.__test) window.__test.snake = () => ({ items, head: snake[0], target: order[t] });
  onLeave(() => { alive = false; window.removeEventListener('resize', fit); });
  setTarget();
  requestAnimationFrame((n) => { last = n; loop(n); });
  setTimeout(() => { if (!alive) return; $('#ready').textContent = '출발!'; }, 900);
  setTimeout(() => { if (!alive) return; $('#ready').remove(); playing = true; acc = 0; }, 1500);
}

/* ---------- 🎈 풍선 터뜨리기 ---------- */
function stepBalloon() {
  const W = run.words, order = shuffle(W), GOAL = order.length;
  stageShell(`<div class="action">${hudHTML(GOAL, '이 그림 풍선을 터뜨려요!')}<div class="arena sky-arena" id="arena"></div></div>`, { cls: 'action-screen' });
  const arena = $('#arena');
  let Wd = arena.clientWidth, Hd = arena.clientHeight;
  const onResize = () => { Wd = arena.clientWidth; Hd = arena.clientHeight; };
  window.addEventListener('resize', onResize);
  const COLORS = ['#ff6b8b', '#ffb347', '#5ab8ff', '#9b7bff', '#4fcf86', '#ffcf3f'];
  let t = 0, got = 0, alive = true, items = [], spawnT = 0.2, since = 0, last = performance.now(), clock = 0;
  $('#tw').textContent = order[0].w;
  setTimeout(() => speak(order[0].w), 300);
  $('#say').onclick = () => speak(order[t].w);

  const spawn = () => {
    const target = order[t];
    const isT = since >= 2 || Math.random() < 0.34;
    const w = isT ? target : pick(W.filter((x) => x !== target));
    since = isT ? 0 : since + 1;
    const lanes = [0.14, 0.38, 0.62, 0.86].filter((lx) => !items.some((it) => Math.abs(it.x - lx) < 0.1 && it.y > Hd - 140));
    if (!lanes.length) return;
    const el = document.createElement('button');
    el.className = 'balloon'; el.style.setProperty('--bc', pick(COLORS));
    el.innerHTML = `<span class="b-pic">${w.p}</span>`;
    arena.appendChild(el);
    const it = { el, w, x: pick(lanes), y: Hd + 10, sp: 0.85 + Math.random() * 0.35, ph: Math.random() * 6, dead: false };
    items.push(it);
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (it.dead || !alive) return;
      it.dead = true;
      if (it.w === order[t]) {
        el.classList.add('pop'); sfx.pop(); burstAt(e.clientX, e.clientY, '✨');
        good(); speak(it.w.w);
        got++; $('#cc').textContent = got;
        setTimeout(() => el.remove(), 300);
        if (got >= GOAL) { alive = false; setTimeout(() => finishGame('팡팡! 🎈'), 500); return; }
        t++; $('#tw').textContent = order[t].w;
        setTimeout(() => { if (alive) speak(order[t].w); }, 600);
      } else {
        el.classList.add('wrong'); it.sp = 3;
        bad(order[t], el); popText(`앗! ${it.w.w}`, 'small-pop');
      }
    });
  };
  const loop = (now) => {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
    spawnT -= dt;
    if (spawnT <= 0) { spawn(); spawnT = Math.max(0.7, 1.05 - got * 0.04); }
    const speed = Hd * (0.17 + run.isl.world.lv * 0.012 + got * 0.01);
    for (const it of [...items]) {
      it.y -= speed * it.sp * dt;
      const x = (it.x + Math.sin(clock * 1.6 + it.ph) * 0.025) * Wd;
      it.el.style.transform = `translate(${f1(x)}px, ${f1(it.y)}px) translateX(-50%)`;
      if (it.y < -170) { it.el.remove(); items = items.filter((v) => v !== it); }
    }
    requestAnimationFrame(loop);
  };
  onLeave(() => { alive = false; window.removeEventListener('resize', onResize); });
  requestAnimationFrame((n) => { last = n; loop(n); });
}

/* ---------- 🐹 두더지 잡기 ---------- */
function stepMole() {
  const W = run.words, order = shuffle(W), GOAL = order.length;
  stageShell(`<div class="action">${hudHTML(GOAL, '이 그림 두더지를 콩!')}
    <div class="arena mole-arena"><div class="holes">${Array.from({ length: 9 }, (_, i) => `<div class="hole" data-h="${i}">
      <div class="mole-wrap"><button class="mole" aria-label="두더지"><span class="m-card"></span><span class="m-face">🐹</span></button></div>
      <span class="dirt"></span></div>`).join('')}</div></div>
  </div>`, { cls: 'action-screen' });
  const holes = $$('.hole');
  const st = holes.map(() => ({ up: false, w: null, hit: false, timer: null }));
  let t = 0, got = 0, alive = true, since = 0;
  const stay = () => 1900 - run.isl.world.lv * 120 + Math.random() * 500;
  $('#tw').textContent = order[0].w;
  setTimeout(() => speak(order[0].w), 300);
  $('#say').onclick = () => speak(order[t].w);

  const hide = (i) => { st[i].up = false; holes[i].classList.remove('up', 'hit', 'miss'); };
  const show = (i, w) => {
    const s = st[i]; s.up = true; s.w = w; s.hit = false;
    holes[i].querySelector('.m-card').textContent = w.p;
    holes[i].classList.add('up');
    clearTimeout(s.timer); s.timer = setTimeout(() => hide(i), stay());
  };
  const spawnTick = () => {
    if (!alive) return;
    const free = st.map((s, i) => (s.up ? -1 : i)).filter((i) => i >= 0);
    if (free.length && 9 - free.length < 3) {
      const target = order[t];
      const targetUp = st.some((s) => s.up && !s.hit && s.w === target);
      const isT = !targetUp && (since >= 1 || Math.random() < 0.45);
      const w = isT ? target : pick(W.filter((x) => x !== target));
      since = isT ? 0 : since + 1;
      show(pick(free), w);
    }
    setTimeout(spawnTick, 520 + Math.random() * 380);
  };
  holes.forEach((h, i) => h.querySelector('.mole').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const s = st[i];
    if (!alive || !s.up || s.hit) return;
    s.hit = true; clearTimeout(s.timer);
    hammer(e.clientX, e.clientY);
    if (s.w === order[t]) {
      h.classList.add('hit'); sfx.bonk(); burstAt(e.clientX, e.clientY, '⭐');
      good(); speak(s.w.w);
      got++; $('#cc').textContent = got;
      s.timer = setTimeout(() => hide(i), 550);
      if (got >= GOAL) { alive = false; setTimeout(() => finishGame('콩콩! 🐹'), 600); return; }
      t++; $('#tw').textContent = order[t].w;
      setTimeout(() => { if (alive) speak(order[t].w); }, 600);
    } else {
      h.classList.add('miss'); bad(order[t], h); popText(`앗! ${s.w.w}`, 'small-pop');
      s.timer = setTimeout(() => hide(i), 450);
    }
  }));
  const hammer = (x, y) => {
    const el = document.createElement('span'); el.className = 'hammer'; el.textContent = '🔨';
    el.style.left = x + 'px'; el.style.top = y + 'px'; fx.appendChild(el); setTimeout(() => el.remove(), 350);
  };
  onLeave(() => { alive = false; st.forEach((s) => clearTimeout(s.timer)); });
  setTimeout(spawnTick, 700);
}

/* ---------- 🌧️ 종합 단어 비: 모든 단어가 계속 쏟아지고, 다 받으면 끝 ---------- */
function stepRain() {
  const W = run.words;
  const order = shuffle(W);
  const GOAL = order.length;
  // 이전에 배운 다른 마을 단어도 섞어서 헷갈리게 (종합)
  const others = shuffle(ISL.filter((x) => x.idx !== run.idx).flatMap((x) => x.words).filter((w) => store.data.learned[w.w])).slice(0, 5);
  const pool = [...W, ...others];
  stageShell(`<div class="catch">
    ${hudHTML(GOAL, '이 단어를 받아요!')}
    <div class="playfield rain-field" id="pf">
      <div class="rain-bg" aria-hidden="true"></div>
      <div class="ground"></div>
      <div class="kkomi" id="kk"><span class="kk-face">${catHTML()}</span><span class="kk-basket">🧺</span></div>
    </div>
    <div class="ctrl">
      <button class="ctrl-btn" id="left" aria-label="왼쪽">◀</button>
      <span class="ctrl-tip">손가락으로 ${PET}를 밀어도 돼요</span>
      <button class="ctrl-btn" id="right" aria-label="오른쪽">▶</button>
    </div>
  </div>`, { cls: 'catch-screen' });

  const pf = $('#pf'), kk = $('#kk');
  let Wd = pf.clientWidth, Hd = pf.clientHeight;
  const onResize = () => { Wd = pf.clientWidth; Hd = pf.clientHeight; };
  window.addEventListener('resize', onResize);

  let catX = 0.5, vel = 0, dragX = null;
  let items = [], t = 0, caught = 0, spawnT = 0, sinceTarget = 0, running = true, last = performance.now(), warm = 1.3;
  const LANES = [0.1, 0.3, 0.5, 0.7, 0.9];
  const showTarget = () => {
    const tw = $('#tw'); tw.textContent = order[t].w;
    tw.classList.remove('flash'); void tw.offsetWidth; tw.classList.add('flash');
    speak(order[t].w);
  };
  $('#say').onclick = () => speak(order[t].w);

  const hold = (btn, d) => {
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); vel = d; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => btn.addEventListener(ev, () => { if (vel === d) vel = 0; }));
  };
  hold($('#left'), -1); hold($('#right'), 1);
  document.onkeydown = (e) => { if (e.key === 'ArrowLeft') vel = -1; if (e.key === 'ArrowRight') vel = 1; };
  document.onkeyup = (e) => { if ((e.key === 'ArrowLeft' && vel < 0) || (e.key === 'ArrowRight' && vel > 0)) vel = 0; };
  pf.addEventListener('pointerdown', (e) => { dragX = (e.clientX - pf.getBoundingClientRect().left) / Wd; try { pf.setPointerCapture(e.pointerId); } catch (er) { /* 무시 */ } });
  pf.addEventListener('pointermove', (e) => { if (dragX !== null) dragX = (e.clientX - pf.getBoundingClientRect().left) / Wd; });
  ['pointerup', 'pointercancel'].forEach((ev) => pf.addEventListener(ev, () => { dragX = null; }));

  const spawn = () => {
    const target = order[t];
    const isTarget = sinceTarget >= 2 || Math.random() < 0.3;
    const w = isTarget ? target : pick(pool.filter((x) => x !== target));
    sinceTarget = isTarget ? 0 : sinceTarget + 1;
    const free = LANES.filter((lx) => !items.some((it) => it.x === lx && it.y < 110));
    if (!free.length) return;
    const el = document.createElement('div');
    el.className = 'fall drop-item'; el.textContent = w.p;
    pf.appendChild(el);
    items.push({ el, w, x: pick(free), y: -70, sp: 0.8 + Math.random() * 0.45 });
  };

  const loop = (now) => {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (dragX !== null) catX += (dragX - catX) * Math.min(1, dt * 14);
    else catX += vel * dt * 1.0;
    catX = Math.max(0.07, Math.min(0.93, catX));
    kk.style.transform = `translateX(${f1(catX * Wd)}px) translateX(-50%)`;
    kk.classList.toggle('walk', vel !== 0 || dragX !== null);
    if (vel) kk.classList.toggle('face-left', vel < 0);
    if (warm > 0) { warm -= dt; requestAnimationFrame(loop); return; }

    spawnT -= dt;
    if (spawnT <= 0) { spawn(); spawnT = Math.max(0.42, 0.72 - caught * 0.04 - run.isl.world.lv * 0.02); }
    const speed = Hd * (0.22 + caught * 0.02 + run.isl.world.lv * 0.01);
    const catchY = Hd - 105;
    for (const it of [...items]) {
      it.y += speed * it.sp * dt;
      it.el.style.transform = `translate(${f1(it.x * Wd)}px, ${f1(it.y)}px) translateX(-50%)`;
      const hit = it.y > catchY - 40 && it.y < catchY + 30 && Math.abs(it.x - catX) * Wd < 54;
      if (hit) {
        items = items.filter((x) => x !== it);
        if (it.w === order[t]) {
          it.el.classList.add('got'); setTimeout(() => it.el.remove(), 400);
          caught++; $('#cc').textContent = caught;
          kk.classList.remove('yay'); void kk.offsetWidth; kk.classList.add('yay');
          good();
          if (caught >= GOAL) {
            running = false;
            items.forEach((x) => x.el.classList.add('got'));
            speak('All done!');
            setTimeout(() => finishGame('🌈 다 모았다!'), 700);
            return;
          }
          t++; showTarget(); // 쉬지 않고 바로 다음 단어
        } else {
          it.el.classList.add('boom'); setTimeout(() => it.el.remove(), 400);
          bad(order[t], kk); popText(`앗! ${it.w.w}`, 'small-pop');
        }
      } else if (it.y > Hd + 10) {
        it.el.remove(); items = items.filter((x) => x !== it);
      }
    }
    requestAnimationFrame(loop);
  };
  onLeave(() => { running = false; window.removeEventListener('resize', onResize); });
  showTarget();
  requestAnimationFrame((n) => { last = n; loop(n); });
}

/* ---------- 순서 맞추기 공용 (철자 / 문장) ---------- */
function setupSequence(tokens, word, onDone) {
  let pos = 0;
  const slots = $$('#slots .slot');
  const place = (tile) => {
    if (pos >= tokens.length || tile.classList.contains('used')) return;
    if (tile.dataset.t === tokens[pos]) {
      slots[pos].textContent = tokens[pos];
      slots[pos].classList.remove('hinted');
      slots[pos].classList.add('filled', 'pop');
      tile.classList.add('used');
      pos++; sfx.pip(pos);
      if (pos === tokens.length) { $('#slots').classList.add('complete'); good(); onDone(); }
    } else bad(word, tile);
  };
  $$('#tiles .tile').forEach((t) => makeDraggable(t, {
    onTap() { place(t); },
    onDrop(target) { if (target && target.closest('#slots')) place(t); },
  }));
  return { get pos() { return pos; } };
}

/* ---------- 철자 퍼즐 ---------- */
function stepSpell(step) {
  let r = 0;
  const round = () => {
    const w = step.words[r];
    const letters = w.w.split('');
    const nExtra = run.isl.world.lv >= 3 ? 3 : 2;
    const extra = shuffle('abcdefghijklmnopqrstuvwxyz'.split('').filter((c) => !letters.includes(c))).slice(0, nExtra);
    stageShell(`<div class="spell">
      <div class="round-info">${r + 1} / ${step.words.length}</div>
      <div class="q-row">${picHTML(w, 'pic big')}
        <div class="q-btns"><button class="round-btn" id="say" aria-label="듣기">🔊</button><button class="round-btn" id="hint" aria-label="힌트">💡</button></div>
      </div>
      <div class="slots ${letters.length > 7 ? 'long' : ''}" id="slots">${letters.map(() => '<span class="slot"></span>').join('')}</div>
      <div class="tiles" id="tiles">${shuffle([...letters, ...extra]).map((c) => `<button class="tile letter" data-t="${c}">${c}</button>`).join('')}</div>
    </div>`);
    const seq = setupSequence(letters, w, () => {
      speak(w.w);
      setTimeout(() => { r++; if (r < step.words.length) round(); else finishGame(); }, 1400);
    });
    $('#say').onclick = () => speak(w.w);
    $('#hint').onclick = () => {
      const slots = $$('#slots .slot');
      slots.forEach((s, i) => { if (i >= seq.pos) { s.dataset.h = letters[i]; s.classList.add('hinted'); } });
      setTimeout(() => slots.forEach((s) => s.classList.remove('hinted')), 1500);
    };
    setTimeout(() => speak(w.w), 350);
  };
  round();
}

/* ---------- 문장 만들기 ---------- */
function stepSentence(step) {
  let r = 0;
  const round = () => {
    const w = step.words[r];
    const punct = (w.s.match(/[.!?]$/) || [''])[0];
    const tokens = w.s.replace(/[.!?]$/, '').split(' ');
    stageShell(`<div class="sentence">
      <div class="round-info">${r + 1} / ${step.words.length}</div>
      <div class="q-row">${picHTML(w, 'pic big')}
        <div class="q-text"><div class="ko-sent">${w.sk}</div>
          <div class="q-btns"><button class="round-btn" id="say" aria-label="문장 듣기">🔊</button><button class="round-btn" id="slow" aria-label="천천히 듣기">🐢</button></div></div>
      </div>
      <div class="slots words" id="slots">${tokens.map(() => '<span class="slot wide"></span>').join('')}<span class="punct">${punct}</span></div>
      <div class="tiles" id="tiles">${shuffle(tokens).map((t) => `<button class="tile word-tile" data-t="${t}">${t}</button>`).join('')}</div>
    </div>`);
    setupSequence(tokens, w, () => {
      speak(w.s);
      setTimeout(() => { r++; if (r < step.words.length) round(); else finishGame(); }, 2300);
    });
    $('#say').onclick = () => speak(w.s);
    $('#slow').onclick = () => speak(w.s, { rate: 0.5 });
    setTimeout(() => speak(w.s), 350);
  };
  round();
}

/* ================= 결과 ================= */
function showResult() {
  leaveScreen();
  const m = run.mistakes;
  const stars = m <= 2 ? 3 : m <= 6 ? 2 : 1;
  const { isl, idx } = run;
  const prev = store.data.stars[isl.code] || 0;
  let coins = stars * 10;
  if (run.bestCombo >= 5) coins += 5;
  if (stars > prev) store.data.stars[isl.code] = stars;
  missionEvent('clear'); if (stars === 3) missionEvent('star3');
  let worldClear = false;
  store.data.coins += coins;
  const hasNext = idx + 1 < ISL.length;
  store.save();

  const msg = { 3: `${kidYa()}, 완벽해! 최고야!`, 2: `${kidYa()}, 정말 잘했어!`, 1: `${kidYa()}, 잘했어! 다시 하면 별을 더 받을 수 있어!` }[stars];
  app.innerHTML = `<div class="screen result" style="--c:${isl.world.color}">
    <div class="cat bounce">${stars === 3 ? '😻' : '😺'}</div>
    <h2>${isl.icon} ${isl.code} ${isl.name} 클리어!</h2>
    <div class="big-stars">${[0, 1, 2].map((j) => `<span class="bs ${j < stars ? 'on' : ''}" style="animation-delay:${0.3 + j * 0.35}s">★</span>`).join('')}</div>
    <p class="msg">${msg}</p>
    <div class="star-back">🌟 <b>${isl.name}</b>에 말의 별이 돌아왔어요!<br><small>${isl.who}: "고마워, ${kidYa()}! 이제 다 기억났어!"</small></div>
    <div class="reward-row">
      <span class="pill">🪙 +${coins}</span>
      ${run.bestCombo >= 3 ? `<span class="pill">🔥 최고 ${run.bestCombo}콤보</span>` : ''}
      ${prev && stars > prev ? '<span class="pill hot">🎉 신기록!</span>' : ''}
    </div>
    ${worldClear ? `<div class="conquer">👑 WORLD ${isl.wi + 1} ${isl.world.name} 클리어! 보너스 🪙50${hasNext ? `<br><small>다음 섬나라: ${WORLDS[isl.wi + 1].name} (Lv.${WORLDS[isl.wi + 1].lv}) — 배 타고 가요!</small>` : ''}</div>` : ''}
    <p class="learned-title">오늘 배운 단어 (눌러서 듣기)</p>
    <div class="learned">${run.words.map((w) => `<button class="mini" data-w="${w.w}">${picHTML(w, 'pic xs')}<span>${w.w}</span></button>`).join('')}</div>
    <div class="btn-row">
      <button class="btn" id="again">🔁 다시하기</button>
      <button class="btn" id="map">🗺️ 지도</button>
      ${hasNext ? `<button class="btn primary" id="next">${ISL[idx + 1].boss ? '👑 보스에게 ▶' : '다음 마을로 ▶'}</button>` : ''}
    </div>
  </div>`;
  sfx.win();
  if (stars === 3 || worldClear) confetti();
  setTimeout(() => speakKo(worldClear ? `${kidYa()}, ${isl.world.name}을 모두 클리어했어! ${msg}` : msg), 700);
  $$('.mini').forEach((b) => b.onclick = () => speak(b.dataset.w));
  $('#again').onclick = () => startStage(idx);
  $('#map').onclick = () => { store.data.pos = idx; store.save(); renderMap(); };
  if (hasNext) $('#next').onclick = () => { store.data.pos = idx; store.save(); renderMap({ walkTo: idx + 1 }); };
}

/* ================= 📖 이야기 「꼬미와 사라진 말의 별」 ================= */
const josa = (word, a, b) => word + (hasBatchim(word) ? a : b);
function storyFmt(t) {
  return t.replace(/\{ya\}/g, kidYa()).replace(/\{nameReul\}/g, josa(KID, '을', '를')).replace(/\{nameEun\}/g, josa(KID, '은', '는'))
    .replace(/\{name\}/g, KID).replace(/\{pet\}/g, PET);
}
const BASE_STORY = {
  prologue: [
    { art: '🏝️ ⭐ 🏝️ ⭐ 🏝️', text: '옛날 옛적, 바다 위 영어 섬나라에는 단어마다 반짝이는 "말의 별"이 있었어요. 별 덕분에 섬은 늘 알록달록했지요.' },
    { art: '👻 🐲 🤖 👾 💨', text: '그런데 어느 날, 장난꾸러기 몬스터 넷이 말의 별을 몽땅 훔쳐 갔어요! 섬은 회색이 되고, 아무도 물건 이름을 부를 수 없게 됐어요.' },
    { art: '🐱 💌', text: '고양이 {pet}가 {nameReul} 찾아왔어요. "{ya}, 나랑 같이 말의 별을 되찾아 줄래?"' },
    { art: '👑 ✨', text: '"별을 모두 되찾으면 {nameEun} 영어 섬나라의 공주님이 될 거야! 자, 출발!"' },
  ],
  ending: [
    { art: '🏝️ ✨ ☁️ ✨ 🏝️', text: '말의 별이 모두 돌아왔어요! 영어 섬나라가 다시 알록달록, 반짝반짝 빛나요.' },
    { art: '👻 🐲 🤖 👾 🐱', text: '몬스터 친구들과 마을 친구들이 모두 모여서 {nameReul} 위한 축제를 열었어요. 🎆' },
    { art: '👸 👑 🎉', text: '여왕님이 왕관을 씌워 주셨어요. "이제 {nameEun} 영어 섬나라의 공주님이에요!"' },
    { art: '🐱 💖', text: '{pet}: "{ya}, 함께해서 정말 즐거웠어! 앞으로도 같이 단어 모험하자!"' },
  ],
};
function storyPages(key) {
  if (BASE_STORY[key]) return BASE_STORY[key];
  const m = key.match(/^(w|sky|boss|bw)(\d+)$/); if (!m) return [];
  const S = WORLD_STORY[+m[2]]; if (!S) return [];
  return { w: S.intro, sky: S.sky, boss: S.bossIntro, bw: S.bossWin }[m[1]] || [];
}
const seen = (key) => !!(store.data.seen && store.data.seen[key]);
function playStory(key, then) {
  const pages = storyPages(key);
  store.data.seen = store.data.seen || {};
  if (!pages.length) { if (then) then(); return; }
  let i = 0;
  const el = document.createElement('div');
  el.className = 'modal story';
  document.body.appendChild(el);
  const done = () => { store.data.seen[key] = true; store.save(); el.remove(); try { speechSynthesis.cancel(); } catch (e) { /* 무시 */ } if (then) then(); };
  const show = () => {
    const p = pages[i]; const text = storyFmt(p.text);
    el.innerHTML = `<div class="storybook">
      <div class="sb-art">${p.art.split(' ').map((a, k) => `<span style="animation-delay:${k * 0.12}s">${a}</span>`).join('')}</div>
      <p class="sb-text">${text}</p>
      <div class="sb-dots">${pages.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="btn-row"><button class="btn small" data-a="skip">건너뛰기</button>
        <button class="btn primary" data-a="next">${i < pages.length - 1 ? '다음 ▶' : '좋아!'}</button></div></div>`;
    speakKo(text.replace(/["“”]/g, ''));
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    sfx.tap();
    if (b.dataset.a === 'skip') return done();
    i++; if (i >= pages.length) done(); else show();
  });
  show();
}
/* 단계가 끝날 때마다 별 조각이 모이는 알림 */
const PIECE_TEXT = {
  cards: '단어를 모두 만났어!', match: '짝꿍을 다 찾아 줬어!', snake: '지렁이가 냠냠 다 먹었어!', balloon: '풍선을 팡팡 다 터뜨렸어!',
  mole: '두더지를 콩콩 다 잡았어!', spell: '철자 마법 성공!', sentence: '문장도 술술!', rain: '말의 별 완성!',
};
function pieceToast(got, total, type) {
  const el = document.createElement('div');
  el.className = 'piece-toast';
  el.innerHTML = `<span class="pt-stars">${Array.from({ length: total }, (_, k) => (k < got ? '⭐' : '☆')).join('')}</span><span>별 조각 ${got}/${total} · ${PIECE_TEXT[type] || '잘했어!'}</span>`;
  fx.appendChild(el); setTimeout(() => el.remove(), 2200);
}

/* ================= 🎯 미션 (코인 모으는 곳) ================= */
const DAILY_POOL = [
  { id: 'clear1', icon: '🏝️', text: '마을 1곳 깨기 (다시 해도 돼요)', goal: 1, ev: 'clear', reward: 20 },
  { id: 'clear2', icon: '🗺️', text: '마을 2곳 깨기', goal: 2, ev: 'clear', reward: 40 },
  { id: 'star3', icon: '⭐', text: '마을에서 별 3개 받기', goal: 1, ev: 'star3', reward: 30 },
  { id: 'combo5', icon: '🔥', text: '5콤보 만들기', goal: 1, ev: 'combo5', reward: 20 },
  { id: 'cards', icon: '📇', text: '단어 카드 12장 보기', goal: 12, ev: 'card', reward: 15 },
  { id: 'mini', icon: '🎮', text: '미니게임 2번 하기', goal: 2, ev: 'mini', reward: 20 },
  { id: 'tryon', icon: '👗', text: '옷가게에서 3개 입어보기', goal: 3, ev: 'tryon', reward: 10, go: 'shop' },
  { id: 'review', icon: '👾', text: '복습 몬스터 물리치기', goal: 1, ev: 'review', reward: 35, need: () => reviewWords().length >= 3 },
];
const villagesWith3 = () => ISL.filter((x) => !x.boss && starsOf(x.idx) === 3).length;
const learnedCount = () => Object.keys(store.data.learned).length;
const bossCount = () => ISL.filter((x) => x.boss && starsOf(x.idx)).length;
const CHALLENGES = [
  { id: 'c_first', icon: '🌱', text: '첫 마을 깨기', reward: 30, prog: () => [Math.min(1, ISL.filter((x) => !x.boss && starsOf(x.idx)).length), 1] },
  { id: 'c_star5', icon: '⭐', text: '별 3개 받은 마을 5곳', reward: 80, prog: () => [villagesWith3(), 5] },
  { id: 'c_star15', icon: '🌟', text: '별 3개 받은 마을 15곳', reward: 200, prog: () => [villagesWith3(), 15] },
  { id: 'c_boss1', icon: '👑', text: '보스 처음 이기기', reward: 100, prog: () => [Math.min(1, bossCount()), 1] },
  { id: 'c_boss2', icon: '🏆', text: '보스 2명 이기기', reward: 200, prog: () => [bossCount(), 2] },
  { id: 'c_words50', icon: '📖', text: '단어 50개 배우기', reward: 100, prog: () => [learnedCount(), 50] },
  { id: 'c_words100', icon: '📚', text: '단어 100개 배우기', reward: 200, prog: () => [learnedCount(), 100] },
  { id: 'c_att3', icon: '📅', text: '3일 연속 출석', reward: 50, prog: () => [store.data.attend.best || store.data.attend.streak || 0, 3] },
  { id: 'c_att7', icon: '🗓️', text: '7일 연속 출석', reward: 150, prog: () => [store.data.attend.best || store.data.attend.streak || 0, 7] },
  { id: 'c_stk5', icon: '🦄', text: '스티커 5장 모으기', reward: 80, prog: () => [store.data.chests, 5] },
];
function ensureDaily() {
  const d = store.data; const k = todayKey();
  d.missions = d.missions || {};
  if (d.missions.day === k) return d.missions;
  const r = seeded(+k.replace(/-/g, ''));
  const pool = DAILY_POOL.filter((m) => !m.need || m.need());
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  d.missions = { day: k, daily: pool.slice(0, 3).map((m) => m.id), prog: {}, claimed: {} };
  store.save();
  return d.missions;
}
const dailyDefs = () => ensureDaily().daily.map((id) => DAILY_POOL.find((m) => m.id === id)).filter(Boolean);
function missionEvent(ev, n = 1) {
  const M = ensureDaily();
  dailyDefs().forEach((m) => {
    if (m.ev !== ev) return;
    const before = M.prog[m.id] || 0;
    M.prog[m.id] = Math.min(m.goal, before + n);
    if (before < m.goal && M.prog[m.id] >= m.goal) setTimeout(() => popText('🎯 미션 완료!', 'combo-pop'), 900);
  });
  store.save();
}
function missionsReady() {
  const M = ensureDaily(); const C = store.data.chal || {};
  const daily = dailyDefs().filter((m) => (M.prog[m.id] || 0) >= m.goal && !M.claimed[m.id]).length;
  const chal = CHALLENGES.filter((c) => { const [a, b] = c.prog(); return a >= b && !C[c.id]; }).length;
  return daily + chal;
}

function renderMissions(from = 'map') {
  leaveScreen();
  const d = store.data; const M = ensureDaily(); d.chal = d.chal || {};
  const card = (m, cur, goal, claimed, kind) => {
    const done = cur >= goal;
    const btn = claimed ? '<span class="m-done">✔ 받았어요</span>'
      : done ? `<button class="btn primary small m-claim" data-k="${kind}" data-id="${m.id}">🪙 ${m.reward} 받기</button>`
        : `<button class="btn small m-go" data-go="${m.go || 'map'}">하러 가기 ▶</button>`;
    return `<div class="mcard ${done && !claimed ? 'ready' : ''} ${claimed ? 'claimed' : ''}">
      <span class="m-icon">${m.icon}</span>
      <div class="m-body"><div class="m-text">${m.text}</div>
        <div class="m-bar"><i style="width:${Math.min(100, (cur / goal) * 100)}%"></i></div>
        <div class="m-sub">${Math.min(cur, goal)} / ${goal} · 보상 🪙${m.reward}</div></div>
      ${btn}</div>`;
  };
  app.innerHTML = `<div class="screen missions">
    <div class="topbar"><button class="icon-btn" id="back" aria-label="뒤로">⬅</button>
      <h2 class="top-title">🎯 미션</h2><span class="spacer"></span><span class="pill">🪙 ${d.coins}</span></div>
    <h3 class="album-title">☀️ 오늘의 미션 <small>매일 새로 바뀌어요</small></h3>
    <div class="mlist">${dailyDefs().map((m) => card(m, M.prog[m.id] || 0, m.goal, !!M.claimed[m.id], 'd')).join('')}</div>
    <h3 class="album-title">🏅 도전 미션</h3>
    <div class="mlist">${CHALLENGES.map((c) => { const [a, b] = c.prog(); return card(c, a, b, !!d.chal[c.id], 'c'); })
      .sort((x, y) => (x.includes('claimed') ? 1 : 0) - (y.includes('claimed') ? 1 : 0)).join('')}</div>
  </div>`;
  $('#back').onclick = () => (from === 'shop' ? renderShop(shopState.tab, true) : renderMap());
  $$('.m-go').forEach((b) => b.onclick = () => (b.dataset.go === 'shop' ? renderShop() : renderMap()));
  $$('.m-claim').forEach((b) => b.onclick = () => {
    const id = b.dataset.id;
    const m = b.dataset.k === 'd' ? DAILY_POOL.find((x) => x.id === id) : CHALLENGES.find((x) => x.id === id);
    if (b.dataset.k === 'd') M.claimed[id] = true; else d.chal[id] = true;
    d.coins += m.reward; store.save();
    sfx.win(); confetti(20); speakKo(`미션 성공! 코인 ${m.reward}개!`);
    renderMissions(from);
  });
}

/* ================= 🛍️ 꼬미 옷가게 (입어보기 → 사기) ================= */
const shopState = { tab: 'head', trial: null, sel: null, spin: false };
function renderShop(tab = 'head', keep = false) {
  leaveScreen();
  const d = store.data;
  if (!keep || !shopState.trial) { shopState.trial = { ...d.equip }; shopState.sel = null; }
  shopState.tab = tab;
  const T = shopState.trial;
  const sel = shopState.sel ? ITEM[shopState.sel] : null;
  // 입어보는 중인데 아직 안 산 것들
  const unpaid = Object.values(T).map((id) => ITEM[id]).filter((i) => i && !owns(i));
  const unpaidSum = unpaid.reduce((a, i) => a + i.price, 0);
  const rideShown = tab === 'ride' ? ITEM[T.ride] : ITEM[T.land];
  let action = `<p class="fit-hint">👆 아래에서 골라서 ${PET}에게 입혀 봐요! 입어보기는 공짜예요.</p>`;
  if (sel) {
    const own = owns(sel), on = d.equip[sel.slot] === sel.id, trying = T[sel.slot] === sel.id;
    const removable = !DEFAULT_ITEM[sel.slot];
    if (sel.boss !== undefined && !own) action = `<div class="fit-act"><span class="fit-name">${sel.e} ${sel.name}</span><span class="fit-msg">WORLD ${sel.boss + 1} 보스를 이기면 친구가 돼요!</span></div>`;
    else if (!own) {
      const lack = sel.price - d.coins;
      action = `<div class="fit-act"><span class="fit-name">${sel.e} ${sel.name}</span>
        ${trying && removable ? '<button class="btn small" id="takeoff">벗기</button>' : ''}
        ${lack > 0 ? `<span class="fit-msg">🪙 ${lack}개 모자라요</span><button class="btn small primary" id="toMission">🎯 미션 하러 가기</button>`
          : `<button class="btn primary" id="buy">🪙 ${sel.price} 사기</button>`}</div>`;
    } else {
      action = `<div class="fit-act"><span class="fit-name">${sel.e} ${sel.name}</span>
        ${on ? '<span class="fit-msg ok">쓰는 중 ✔</span>' : '<span class="fit-msg">가지고 있어요</span>'}
        ${on && removable ? '<button class="btn small" id="takeoff">벗기</button>' : ''}</div>`;
    }
  }
  app.innerHTML = `<div class="screen shop">
    <div class="topbar"><button class="icon-btn" id="back" aria-label="지도로">⬅</button>
      <h2 class="top-title">🛍️ ${PET} 옷가게</h2><span class="spacer"></span>
      <button class="icon-btn ${missionsReady() ? 'has-badge' : ''}" id="mis" aria-label="미션">🎯${missionsReady() ? `<b class="badge-n">${missionsReady()}</b>` : ''}</button>
      <span class="pill">🪙 ${d.coins}</span></div>
    <div class="fitting">
      <div class="mirror"><div class="preview ${shopState.spin ? 'spin' : 'bounce'}" id="pv">${catHTML('', T)}</div>
        <div class="preview-ride">${rideShown && rideShown.id !== 'l_walk' ? rideShown.e : ''}</div></div>
      ${unpaid.length ? `<div class="trying">입어보는 중: ${unpaid.map((i) => i.e).join(' ')} <b>🪙 ${unpaidSum}</b>
        <button class="btn small" id="reset">원래대로</button>${unpaid.length > 1 && unpaidSum <= d.coins ? '<button class="btn small primary" id="buyAll">한꺼번에 사기</button>' : ''}</div>` : ''}
      ${action}
    </div>
    <div class="tabs scroll">${SLOTS.map((s) => `<button class="tab ${s.id === tab ? 'on' : ''}" data-t="${s.id}">${s.icon} ${s.name}</button>`).join('')}</div>
    <div class="shop-grid">${SHOP.filter((i) => i.slot === tab).map((i) => {
      const own = owns(i), on = d.equip[i.slot] === i.id, trying = T[i.slot] === i.id && !on;
      const lockedBoss = i.boss !== undefined && !own;
      const label = on ? '쓰는 중 ✔' : trying ? '입어보는 중' : lockedBoss ? '🔒 보스' : own ? '가지고 있어요' : `🪙 ${i.price}`;
      return `<button class="item ${own ? 'own' : ''} ${on ? 'on' : ''} ${trying ? 'trying' : ''} ${lockedBoss ? 'locked' : ''} ${shopState.sel === i.id ? 'sel' : ''}" data-id="${i.id}">
        <span class="i-e"${i.filter && i.filter !== 'none' ? ` style="filter:${i.filter}"` : ''}>${i.slot === 'fur' ? '🐱' : i.e}</span><span class="i-n">${i.name}</span>
        <span class="i-p">${label}</span></button>`;
    }).join('')}</div>
    <p class="shop-tip">${{ land: `땅 탈것은 ${PET}가 지도에서 마을 사이를 다닐 때 타요!`, ride: `바다 탈것은 ${PET}가 섬나라 사이 바다를 건널 때 타요!`, pet: '친구는 꼬미 옆에서 같이 다녀요. 보스를 이기면 보스도 친구가 돼요!', fur: `${PET} 털 색깔을 바꿔요.` }[tab] || '하나를 골라서 입어 보고, 마음에 들면 사요!'}</p>
  </div>`;

  shopState.spin = false;
  const rerender = (spin = true) => { shopState.spin = spin; renderShop(tab, true); };
  $('#back').onclick = () => { shopState.trial = null; renderMap(); };
  $('#mis').onclick = () => { sfx.tap(); renderMissions('shop'); };
  $$('.tab').forEach((b) => b.onclick = () => { sfx.tap(); shopState.sel = null; renderShop(b.dataset.t, true); });
  $$('.item').forEach((b) => b.onclick = () => {
    const i = ITEM[b.dataset.id];
    shopState.sel = i.id;
    if (T[i.slot] === i.id && !DEFAULT_ITEM[i.slot] && shopState.lastTap === i.id) {
      delete T[i.slot]; if (owns(i)) { delete d.equip[i.slot]; store.save(); } // 같은 걸 또 누르면 벗기
      shopState.lastTap = null; sfx.tap(); return rerender();
    }
    shopState.lastTap = i.id;
    if (i.boss !== undefined && !owns(i)) { sfx.lock(); return rerender(false); }
    T[i.slot] = i.id;
    if (owns(i)) { d.equip[i.slot] = i.id; store.save(); sfx.ok(); }  // 가진 건 바로 입음
    else { sfx.pop(); missionEvent('tryon'); }
    rerender();
  });
  const take = $('#takeoff');
  if (take) take.onclick = () => {
    const i = sel; delete T[i.slot]; if (d.equip[i.slot] === i.id) { delete d.equip[i.slot]; store.save(); }
    sfx.tap(); rerender();
  };
  if ($('#reset')) $('#reset').onclick = () => { shopState.trial = { ...d.equip }; shopState.sel = null; sfx.tap(); rerender(); };
  if ($('#toMission')) $('#toMission').onclick = () => { sfx.tap(); renderMissions('shop'); };
  const buy = (items) => {
    const sum = items.reduce((a, i) => a + i.price, 0);
    ask(`${items.map((i) => `${i.e} <b>${i.name}</b>`).join(', ')}<br>🪙 ${sum}에 살까?`, '살래!', () => {
      d.coins -= sum;
      items.forEach((i) => { d.owned[i.id] = true; d.equip[i.slot] = i.id; });
      store.save(); sfx.win(); confetti(24);
      speakKo(`우와! 예쁘다! 고마워 ${kidYa()}!`);
      rerender();
    }, '안 살래');
  };
  if ($('#buy')) $('#buy').onclick = () => buy([sel]);
  if ($('#buyAll')) $('#buyAll').onclick = () => buy(unpaid);
}

/* ================= 🎁 보물상자 + 스티커 앨범 ================= */
function renderTreasure() {
  leaveScreen();
  const d = store.data, ts = totalStars(), ready = chestsReady();
  const nextAt = (d.chests + 1) * STAR_PER_CHEST;
  const bosses = ISL.filter((x) => x.boss);
  const have = d.chests + bosses.filter((b) => starsOf(b.idx)).length;
  const prog = Math.min(100, ((ts - d.chests * STAR_PER_CHEST) / STAR_PER_CHEST) * 100);
  app.innerHTML = `<div class="screen treasure">
    <div class="topbar"><button class="icon-btn" id="back" aria-label="지도로">⬅</button>
      <h2 class="top-title">🎁 보물상자</h2><span class="spacer"></span><span class="pill">⭐ ${ts}</span></div>
    <div class="chest-box">
      ${ready > 0
        ? `<button class="chest ready" id="open" aria-label="상자 열기">🎁</button><p class="chest-msg">상자를 눌러서 열어봐! <b>(${ready}개)</b></p>`
        : d.chests >= STICKERS.length
          ? '<div class="chest">🏆</div><p class="chest-msg">보물을 모두 찾았어!</p>'
          : `<div class="chest wait">🎁</div><p class="chest-msg">별 <b>${nextAt}</b>개를 모으면 열려요!</p>
             <div class="progress"><i style="width:${prog}%"></i></div><p class="small">⭐ ${ts} / ${nextAt}</p>`}
    </div>
    <h3 class="album-title">🌟 스티커 앨범 <small>${have} / ${STICKERS.length + bosses.length}</small></h3>
    <div class="album">${STICKERS.map((s, i) => (i < d.chests
      ? `<div class="stk"><span class="stk-e">${s.e}</span><span>${s.name}</span></div>`
      : `<div class="stk locked"><span class="stk-e">❓</span><span>⭐ ${(i + 1) * STAR_PER_CHEST}</span></div>`)).join('')}</div>
    <h3 class="album-title">👑 보스 스티커</h3>
    <div class="album">${bosses.map((b) => (starsOf(b.idx)
      ? `<div class="stk boss"><span class="stk-e">${b.icon}</span><span>${b.name}</span></div>`
      : `<div class="stk locked"><span class="stk-e">❓</span><span>WORLD ${b.wi + 1} 보스</span></div>`)).join('')}</div>
  </div>`;
  $('#back').onclick = () => renderMap();
  const btn = $('#open');
  if (btn) btn.onclick = () => {
    if (btn.classList.contains('opening')) return;
    btn.classList.add('opening'); sfx.pop();
    setTimeout(() => {
      const s = STICKERS[d.chests];
      d.chests++; d.coins += 20; store.save();
      sfx.win(); confetti();
      speakKo(`우와! ${s.name} 스티커다!`);
      const el = document.createElement('div');
      el.className = 'modal';
      el.innerHTML = `<div class="modal-box reveal"><div class="reveal-e">${s.e}</div>
        <p><b>${s.name}</b> 스티커를 찾았어!<br>🪙 +20</p><button class="btn primary big" id="okr">좋아!</button></div>`;
      document.body.appendChild(el);
      $('#okr').onclick = () => { el.remove(); renderTreasure(); };
    }, 900);
  };
}

/* ================= ⚔️ 대결 (보스전 / 복습 몬스터) ================= */
function startBattle(cfg) {
  leaveScreen();
  run = { idx: cfg.idx, isl: ISL[cfg.idx] || ISL[0], words: cfg.words, step: 0, steps: [], mistakes: 0, combo: 0, bestCombo: 0 };
  let hp = cfg.hp, hearts = 3, alive = true, locked = false, timerId = null;
  const queue = [];
  const weighted = (ws) => ws.map((w) => [w, (store.data.wrong[w.w] || 0) + Math.random() * 3]).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  const nextWord = () => { if (!queue.length) queue.push(...weighted(cfg.words)); return queue.shift(); };

  app.innerHTML = `<div class="screen battle" style="--c:${cfg.color}">
    <div class="topbar"><button class="icon-btn" id="quit" aria-label="그만하기">✖</button>
      <div class="hearts" id="hearts"></div><span class="spacer"></span><div class="combo" id="combo"></div></div>
    <div class="arena-b" id="arenaB">
      <div class="foe-wrap">
        <div class="foe-name">${cfg.foe.name}</div>
        <div class="hpbar"><i id="hp"></i><span id="hpt"></span></div>
        <div class="foe" id="foe">${cfg.foe.e}</div>
      </div>
      <div class="me" id="me">${catHTML()}</div>
    </div>
    <div class="qbox" id="qbox"></div>
  </div>`;
  const renderHP = () => { $('#hp').style.width = (Math.max(0, hp) / cfg.hp) * 100 + '%'; $('#hpt').textContent = `${Math.max(0, hp)} / ${cfg.hp}`; };
  const renderHearts = () => { $('#hearts').innerHTML = [0, 1, 2].map((k) => `<span class="${k < hearts ? '' : 'lost'}">❤️</span>`).join(''); };
  renderHP(); renderHearts();
  $('#quit').onclick = () => ask('그만하고 지도로 갈까?', '그만할래', () => renderMap());
  onLeave(() => { alive = false; clearTimeout(timerId); });

  const ask1 = () => {
    if (!alive) return;
    locked = false;
    const w = nextWord();
    if (window.__test) window.__test.cur = w;
    let type = pick(cfg.lv >= 2 ? ['listen', 'pic2word', 'word2pic', 'blank', 'blank'] : ['listen', 'pic2word', 'word2pic']);
    let blankS = '';
    if (type === 'blank') {
      const toks = w.s.split(' ');
      const i = toks.findIndex((t) => t.toLowerCase().replace(/[^a-z]/g, '') === w.w);
      if (i < 0) type = 'pic2word';
      else { toks[i] = '<span class="blank">?</span>' + toks[i].replace(/[a-zA-Z]/g, ''); blankS = toks.join(' '); }
    }
    const opts = shuffle([w, ...shuffle(cfg.pool.filter((x) => x.w !== w.w)).slice(0, 3)]);
    const picOpts = type === 'listen' || type === 'word2pic';
    const prompt = {
      listen: '<button class="speaker-big sm" id="qsay" aria-label="다시 듣기">🔊</button><div class="q-label">잘 듣고 그림을 골라요!</div>',
      pic2word: `<div class="q-pic">${w.p}</div><div class="q-label">이 그림의 영어 단어는?</div>`,
      word2pic: `<div class="q-word">${w.w}</div><div class="q-label">이 단어에 맞는 그림은?</div>`,
      blank: `<div class="q-sent">${blankS}</div><div class="q-label">빈칸에 들어갈 단어는? <small>(${w.sk})</small></div>`,
    }[type];
    $('#qbox').innerHTML = `<div class="q-prompt">${prompt}</div>
      ${cfg.timer ? '<div class="tbar"><i id="tb"></i></div>' : ''}
      <div class="b-opts ${picOpts ? 'pics' : 'words'}">${opts.map((o) => `<button class="b-opt" data-w="${o.w}">${picOpts ? o.p : o.w}</button>`).join('')}</div>`;
    if (type === 'listen') { $('#qsay').onclick = () => speak(w.w); setTimeout(() => speak(w.w), 300); }
    $$('.b-opt').forEach((b) => b.onclick = () => answer(b, b.dataset.w === w.w, w));
    if (cfg.timer) {
      const tb = $('#tb');
      tb.style.transition = 'none'; tb.style.width = '100%'; void tb.offsetWidth;
      tb.style.transition = `width ${cfg.timer}s linear`; tb.style.width = '0%';
      clearTimeout(timerId); timerId = setTimeout(() => { if (!locked) answer(null, false, w, true); }, cfg.timer * 1000);
    }
  };
  const answer = (btn, ok, w, timeout = false) => {
    if (locked || !alive) return;
    locked = true; clearTimeout(timerId);
    const tb = $('#tb'); if (tb) { tb.style.width = getComputedStyle(tb).width; tb.style.transition = 'none'; }
    if (ok) {
      btn.classList.add('right'); good(); speak(w.w);
      if (cfg.onCorrect) cfg.onCorrect(w);
      const s = document.createElement('span'); s.className = 'shot'; s.textContent = '⭐'; $('#arenaB').appendChild(s);
      setTimeout(() => {
        if (!alive) return; s.remove(); hp--; renderHP();
        const foe = $('#foe'); foe.classList.remove('hit'); void foe.offsetWidth; foe.classList.add('hit');
        const r = foe.getBoundingClientRect(); burstAt(r.left + r.width / 2, r.top + r.height / 2, '💥', 5);
        if (hp <= 0) foe.classList.add('dead');
      }, 420);
    } else {
      if (btn) btn.classList.add('wrong');
      const right = $(`.b-opt[data-w="${w.w}"]`); if (right) right.classList.add('right');
      bad(w, btn); hearts--; renderHearts(); queue.push(w);
      if (timeout) popText('⏰ 시간 끝!', 'small-pop');
      const foe = $('#foe'); foe.classList.remove('lunge'); void foe.offsetWidth; foe.classList.add('lunge');
      setTimeout(() => shake($('#me')), 250);
      speak(w.w);
    }
    setTimeout(() => {
      if (!alive) return;
      if (hp <= 0) { alive = false; sfx.win(); setTimeout(() => cfg.onWin(hearts), 700); }
      else if (hearts <= 0) {
        alive = false;
        speakKo('아쉬워! 다시 해보자!');
        ask(`😿 아쉬워!<br>${cfg.foe.name}이(가) 이겼어.<br><small>틀린 단어를 다시 보고 도전해봐!</small>`, '다시 도전!', () => startBattle(cfg), '지도로', () => renderMap());
      } else ask1();
    }, ok ? 1050 : 1800);
  };
  speakKo(cfg.intro);
  setTimeout(ask1, 900);
}

function startBoss(idx) {
  const isl = ISL[idx];
  if (!seen(`boss${isl.wi}`)) return playStory(`boss${isl.wi}`, () => startBoss(idx));
  const pool = [...isl.words, ...shuffle(ISL.filter((x) => !x.boss && x.wi < isl.wi).flatMap((x) => x.words)).slice(0, 12)];
  startBattle({
    idx, foe: { e: isl.icon, name: isl.name }, hp: 10, words: isl.words, pool, color: '#e5484d',
    timer: 16 - isl.world.lv, lv: isl.world.lv,
    intro: `${isl.name}이 나타났다! ${kidYa()}, 단어로 물리치자!`,
    onWin: (hearts) => showBossWin(idx, hearts),
  });
}

function startReview() {
  if (timeUp()) return showTimeUp();
  const words = reviewWords();
  if (words.length < 3) return renderMap();
  const learned = ISL.filter((x) => !x.boss).flatMap((x) => x.words).filter((w) => store.data.learned[w.w]);
  startBattle({
    idx: store.data.pos, foe: { e: '👾', name: '복습 몬스터' }, hp: words.length, words, pool: learned.length >= 4 ? learned : ISL[0].words,
    color: '#7c5cd6', timer: 0, lv: 2,
    intro: `자주 틀린 단어 몬스터야! ${kidYa()}, 이번엔 맞혀보자!`,
    onCorrect: (w) => { store.data.wrong[w.w] = Math.max(0, (store.data.wrong[w.w] || 0) - 2); store.save(); },
    onWin: (hearts) => {
      const coins = 15 + hearts * 5; missionEvent('review');
      store.data.coins += coins; store.save();
      confetti(); speakKo(`복습 몬스터를 물리쳤어! 최고야 ${kidYa()}!`);
      app.innerHTML = `<div class="screen result"><div class="cat bounce">${catHTML()}</div>
        <h2>👾 복습 몬스터를 물리쳤어!</h2>
        <p class="msg">헷갈리던 단어를 다시 익혔어요</p>
        <div class="learned">${words.map((w) => `<button class="mini" data-w="${w.w}">${picHTML(w, 'pic xs')}<span>${w.w}</span></button>`).join('')}</div>
        <div class="reward-row"><span class="pill">🪙 +${coins}</span></div>
        <div class="btn-row"><button class="btn primary" id="map">🗺️ 지도로</button></div></div>`;
      $$('.mini').forEach((b) => b.onclick = () => speak(b.dataset.w));
      $('#map').onclick = () => renderMap();
    },
  });
}

function showBossWin(idx, hearts, storyDone = false) {
  const isl0 = ISL[idx];
  // 처음 이겼을 때: 몬스터가 친구가 되는 이야기 → (마지막 보스면) 공주 엔딩
  if (!storyDone && !starsOf(idx)) {
    const last = idx === ISL.length - 1;
    const after = () => showBossWin(idx, hearts, true);
    playStory(`bw${isl0.wi}`, () => {
      if (!last) return after();
      playStory('ending', () => {
        const d = store.data;
        d.princess = true; d.owned.h_crown = true; d.owned.o_sari = true; d.equip.head = 'h_crown'; d.equip.outfit = 'o_sari'; d.coins += 200; store.save();
        const el = document.createElement('div');
        el.className = 'modal';
        el.innerHTML = `<div class="modal-box reveal"><div class="reveal-e">👑</div>
          <p><b>${KID} 공주님</b> 탄생!<br>공주 왕관 👑 + 공주 드레스 🥻 + 🪙200</p><button class="btn primary big" id="okp">좋아!</button></div>`;
        document.body.appendChild(el); confetti(60); sfx.win();
        $('#okp').onclick = () => { el.remove(); after(); };
      });
    });
    return;
  }
  leaveScreen();
  const isl = ISL[idx];
  const prev = starsOf(idx);
  const stars = Math.max(1, hearts);
  if (stars > prev) store.data.stars[isl.code] = stars;
  let coins = stars * 10;
  const first = !store.data.worldClear[isl.wi] || !prev;
  if (first) coins += 50;
  store.data.worldClear[isl.wi] = true;
  store.data.coins += coins;
  store.save();
  const hasNext = idx + 1 < ISL.length;
  const nextW = hasNext ? ISL[idx + 1].world : null;
  app.innerHTML = `<div class="screen result" style="--c:${isl.world.color}">
    <div class="boss-down"><span class="bd-foe">${isl.icon}</span><span class="bd-cat">${catHTML()}</span></div>
    <h2>🎉 ${isl.name} 격파!</h2>
    <div class="big-stars">${[0, 1, 2].map((j) => `<span class="bs ${j < stars ? 'on' : ''}" style="animation-delay:${0.3 + j * 0.35}s">★</span>`).join('')}</div>
    <p class="msg">${kidYa()}, 정말 대단해!</p>
    <div class="reward-row"><span class="pill">🪙 +${coins}</span>${prev ? '' : `<span class="pill hot">${isl.icon} 보스 스티커 획득!</span>`}</div>
    <div class="conquer">👑 WORLD ${isl.wi + 1} ${isl.world.name} 클리어!${hasNext ? `<br><small>다음 섬나라: ${nextW.name} (Lv.${nextW.lv}) — ${rideEmoji()} 타고 가요!</small>` : '<br><small>모든 섬나라를 정복했어! 🏆</small>'}</div>
    <div class="btn-row">
      <button class="btn" id="again">🔁 다시 대결</button>
      <button class="btn" id="map">🗺️ 지도</button>
      ${hasNext ? '<button class="btn primary" id="next">다음 섬나라로 ▶</button>' : ''}
    </div>
  </div>`;
  sfx.win(); confetti(48);
  setTimeout(() => speakKo(`${kidYa()}, ${isl.name}을 물리쳤어! ${isl.world.name} 클리어!`), 700);
  $('#again').onclick = () => startBoss(idx);
  $('#map').onclick = () => { store.data.pos = idx; store.save(); renderMap(); };
  if (hasNext) $('#next').onclick = () => { store.data.pos = idx; store.save(); renderMap({ walkTo: idx + 1 }); };
}

/* ================= 3차: 이름 · 출석 · 공부 시간 · 부모 메뉴 · 앱 설치 ================= */
const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function hasBatchim(name) { const c = name.charCodeAt(name.length - 1); if (c < 0xac00 || c > 0xd7a3) return false; return (c - 0xac00) % 28 !== 0; }
function kidYa() { return KID + (hasBatchim(KID) ? '아' : '야'); }
function applySettings() {
  KID = store.data.settings.kidName || '친구';
  document.title = store.data.settings.kidName ? `${KID}의 영어 섬 탐험` : '영어 섬 탐험';
}

/* 공부 시간: 화면을 보고 있고 1분 안에 만진 적이 있을 때만 셈 */
let lastAct = Date.now();
['pointerdown', 'keydown'].forEach((ev) => document.addEventListener(ev, () => { lastAct = Date.now(); }, true));
const minutesToday = () => Math.floor((store.data.time[todayKey()] || 0) / 60);
function timeUp() {
  const L = store.data.settings.limit; const ex = store.data.extra[todayKey()] || 0;
  if (!L || ex === -1) return false;
  return minutesToday() >= L + ex;
}
setInterval(() => {
  if (document.hidden || Date.now() - lastAct > 60000) return;
  const k = todayKey(); store.data.time[k] = (store.data.time[k] || 0) + 15;
  const keys = Object.keys(store.data.time).sort(); while (keys.length > 31) delete store.data.time[keys.shift()];
  store.save();
  if (timeUp() && $('.map-screen')) showTimeUp(); // 지도에 있을 때만 바로 막음 (게임 중에는 끝까지 하게)
}, 15000);

function showTimeUp() {
  leaveScreen();
  app.innerHTML = `<div class="screen result timeup">
    <div class="cat sleepy">${catHTML()}<span class="zzz">💤</span></div>
    <h2>오늘은 여기까지!</h2>
    <p class="msg">${kidYa()}, 오늘 ${minutesToday()}분 동안 정말 열심히 했어.<br>내일 또 만나자!</p>
    <div class="btn-row"><button class="btn" id="unlock">👨‍👩‍👧 부모님 잠금 해제</button></div>
  </div>`;
  speakKo(`${kidYa()}, 오늘은 여기까지! 내일 또 만나자!`);
  $('#unlock').onclick = () => parentGate(() => ask('얼마나 더 할까요?', '10분 더', () => {
    store.data.extra[todayKey()] = (store.data.extra[todayKey()] || 0) + 10; store.save(); renderMap();
  }, '오늘은 제한 없이', () => { store.data.extra[todayKey()] = -1; store.save(); renderMap(); }));
}

/* 부모님 확인 (곱셈 문제) */
function parentGate(onPass) {
  const a = 3 + Math.floor(Math.random() * 7), b = 3 + Math.floor(Math.random() * 7);
  const el = document.createElement('div');
  el.className = 'modal';
  el.innerHTML = `<div class="modal-box gate"><p>👨‍👩‍👧 부모님 확인<br><small>문제의 답을 입력해 주세요</small></p>
    <div class="gate-q">${a} × ${b} = ?</div>
    <input id="gateIn" class="gate-in" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="답">
    <div class="btn-row"><button class="btn" data-a="no">닫기</button><button class="btn primary" data-a="yes">확인</button></div></div>`;
  document.body.appendChild(el);
  const inp = $('#gateIn'); setTimeout(() => inp.focus(), 50);
  const check = () => { if (+inp.value === a * b) { el.remove(); onPass(); } else { shake(inp); inp.value = ''; sfx.lock(); } };
  inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') check(); });
  el.addEventListener('click', (e) => { const t = e.target.closest('[data-a]'); if (!t) return; if (t.dataset.a === 'no') el.remove(); else check(); });
}

/* 매일 출석 도장: 하루 첫 시작 때 한 번 */
function checkAttendance(next) {
  const A = store.data.attend, k = todayKey();
  if (A.last === k) return next();
  const y = new Date(); y.setDate(y.getDate() - 1);
  A.streak = A.last === todayKey(y) ? A.streak + 1 : 1;
  A.last = k; A.total = (A.total || 0) + 1; A.best = Math.max(A.best || 0, A.streak);
  const day = ((A.streak - 1) % 7) + 1;
  const coins = 10 + (day === 7 ? 50 : 0);
  store.data.coins += coins; store.save();
  const el = document.createElement('div');
  el.className = 'modal';
  el.innerHTML = `<div class="modal-box attend">
    <div class="att-title">📅 출석 도장 쾅!</div>
    <div class="stamps">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<div class="stamp ${n <= day ? 'on' : ''} ${n === day ? 'today' : ''}">
      <span>${n <= day ? '🐾' : n === 7 ? '🎁' : n}</span><small>${n}일</small></div>`).join('')}</div>
    <p class="att-streak">🔥 <b>${A.streak}일</b> 연속 출석!${day === 7 ? '<br>7일 개근 보너스!' : ''}</p>
    <p class="att-coin">🪙 +${coins}</p>
    <button class="btn primary big" id="attOk">좋아!</button></div>`;
  document.body.appendChild(el);
  sfx.win(); if (day === 7) confetti();
  speakKo(`${kidYa()}, 오늘도 왔구나! ${A.streak}일 연속 출석이야!`);
  $('#attOk').onclick = () => { el.remove(); next(); };
}

/* 앱 설치 (홈 화면에 추가) */
let installEvt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvt = e; });
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && document.querySelector('link[rel="manifest"]')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

/* 기록 백업 (다른 기기로 옮길 때) */
function exportCode() {
  const bytes = new TextEncoder().encode(JSON.stringify(store.data));
  let s = ''; bytes.forEach((b) => { s += String.fromCharCode(b); });
  return btoa(s);
}
function importCode(code) {
  const bin = atob(code.trim()); const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const d = JSON.parse(new TextDecoder().decode(bytes));
  if (!d || typeof d !== 'object' || !d.stars) throw new Error('bad');
  localStorage.setItem(SAVE_KEY, JSON.stringify(d));
  store.load(); applySettings();
}

/* ================= 👨‍👩‍👧 부모 메뉴 ================= */
function renderParent() {
  leaveScreen();
  const d = store.data, S = d.settings;
  const villages = ISL.filter((x) => !x.boss), bosses = ISL.filter((x) => x.boss);
  const allWords = villages.flatMap((x) => x.words);
  const learned = allWords.filter((w) => d.learned[w.w]).length;
  const cleared = villages.filter((x) => starsOf(x.idx)).length;
  const bossWins = bosses.filter((x) => starsOf(x.idx)).length;
  const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
  const week = [...Array(7)].map((_, i) => {
    const dt = new Date(); dt.setDate(dt.getDate() - 6 + i);
    return { label: i === 6 ? '오늘' : DAYS[dt.getDay()], m: Math.round((d.time[todayKey(dt)] || 0) / 60), today: i === 6 };
  });
  const weekSum = week.reduce((a, b) => a + b.m, 0);
  const max = Math.max(10, S.limit || 0, ...week.map((x) => x.m));
  const wrongTop = allWords.filter((w) => (d.wrong[w.w] || 0) > 0).sort((a, b) => d.wrong[b.w] - d.wrong[a.w]).slice(0, 10);
  const chip = (group, val, label, on) => `<button class="chip ${on ? 'on' : ''}" data-g="${group}" data-v="${val}">${label}</button>`;
  let install;
  if (isStandalone()) install = '<p class="ok-note">✅ 앱으로 설치되어 있어요.</p>';
  else if (installEvt) install = '<button class="btn primary" id="install">📲 홈 화면에 앱 설치</button>';
  else if (isIOS()) install = '<p>Safari 아래쪽 <b>공유 버튼(⬆️)</b> → <b>홈 화면에 추가</b>를 누르면 앱처럼 쓸 수 있어요.</p>';
  else install = '<p>브라우저 메뉴(⋮)에서 <b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르면 앱처럼 쓸 수 있어요.<br><small>인터넷 주소로 접속했을 때만 설치할 수 있어요.</small></p>';

  app.innerHTML = `<div class="screen parent">
    <div class="topbar"><button class="icon-btn" id="back" aria-label="처음 화면으로">⬅</button>
      <h2 class="top-title">👨‍👩‍👧 부모 메뉴</h2></div>

    <section class="pcard">
      <h3>${KID}의 학습 현황</h3>
      <div class="kpis">
        <div class="kpi"><b>${learned}</b><span>배운 단어 / ${allWords.length}</span></div>
        <div class="kpi"><b>${cleared}</b><span>깬 마을 / ${villages.length}</span></div>
        <div class="kpi"><b>${bossWins}</b><span>이긴 보스 / ${bosses.length}</span></div>
        <div class="kpi"><b>${totalStars()}</b><span>별 / ${ISL.length * 3}</span></div>
        <div class="kpi"><b>${d.attend.streak}일</b><span>연속 출석 (총 ${d.attend.total || 0}일)</span></div>
        <div class="kpi"><b>${minutesToday()}분</b><span>오늘 공부 시간</span></div>
      </div>
    </section>

    <section class="pcard">
      <h3>최근 7일 공부 시간 <small>합계 ${weekSum}분</small></h3>
      <div class="chart" role="img" aria-label="최근 7일 공부 시간: ${week.map((x) => `${x.label} ${x.m}분`).join(', ')}">
        ${S.limit ? `<div class="limit-line" style="bottom:${f1(22 + 120 * (S.limit / max))}px"><span>제한 ${S.limit}분</span></div>` : ''}
        ${week.map((x) => `<div class="col ${x.today ? 'today' : ''}" tabindex="0" title="${x.label} ${x.m}분">
          <span class="val">${x.m}분</span>
          <div class="bar-wrap"><i class="bar" style="height:${x.m ? Math.max(3, (x.m / max) * 100) : 0}%"></i></div>
          <span class="lab">${x.label}</span></div>`).join('')}
      </div>
    </section>

    <section class="pcard">
      <h3>자주 틀리는 단어</h3>
      ${wrongTop.length ? `<table class="wtable"><thead><tr><th>단어</th><th>뜻</th><th class="num">틀린 횟수</th></tr></thead><tbody>
        ${wrongTop.map((w) => `<tr><td><button class="wbtn" data-w="${w.w}">${w.p} ${w.w} 🔊</button></td><td>${w.k}</td><td class="num">${d.wrong[w.w]}</td></tr>`).join('')}
      </tbody></table><p class="hint-s">두 번 이상 틀린 단어가 3개 넘으면 지도에 👾 복습 몬스터가 나타나요.</p>` : '<p class="hint-s">아직 틀린 단어가 없어요.</p>'}
    </section>

    <section class="pcard">
      <h3>설정</h3>
      <div class="set-row"><label for="nameIn">아이 이름</label>
        <div class="set-ctrl"><input id="nameIn" class="text-in" value="${S.kidName}" maxlength="8"><button class="btn small" id="saveName">저장</button></div></div>
      <div class="set-row"><span>하루 사용 시간</span>
        <div class="set-ctrl chips">${[0, 15, 20, 30, 45, 60].map((m) => chip('limit', m, m ? `${m}분` : '제한 없음', S.limit === m)).join('')}</div></div>
      <div class="set-row"><span>읽어주기 속도</span>
        <div class="set-ctrl chips">${[[0.8, '느리게'], [1, '보통'], [1.2, '빠르게']].map(([v, l]) => chip('rate', v, l, S.rate === v)).join('')}
          <button class="chip" id="testVoice">🔊 들어보기</button></div></div>
      <div class="set-row"><span>효과음</span>
        <div class="set-ctrl chips">${chip('sfx', 1, '켜기', S.sfx)}${chip('sfx', 0, '끄기', !S.sfx)}</div></div>
    </section>

    <section class="pcard">
      <h3>앱으로 설치</h3>${install}
    </section>

    <section class="pcard ${backupDue() ? 'warn' : ''}" id="backupCard">
      <h3>기록 지키기 · 옮기기</h3>
      <p class="hint-s">기록은 이 기기의 브라우저에만 저장돼요. 브라우저 기록을 지우거나${isIOS() ? ', 아이패드/아이폰에서 홈 화면에 추가하지 않고 7일 동안 안 열면' : ''} 사라질 수 있어요.
        <b>가끔 백업 파일을 저장해 두세요.</b> 다른 기기로 옮길 때도 이 파일이나 코드를 쓰면 돼요.</p>
      <p class="hint-s">마지막 백업: <b>${store.data.lastBackup ? store.data.lastBackup : '아직 없음'}</b> · 영구 저장: <b>${storagePersisted === true ? '켜짐 ✅' : storagePersisted === false ? '브라우저가 허락 안 함' : '확인 중'}</b></p>
      <div class="btn-row left"><button class="btn small primary" id="expFile">💾 백업 파일 저장</button><label class="btn small file-btn">📂 백업 파일 열기<input type="file" id="impFile" accept=".json,.txt,application/json" hidden></label></div>
      <div class="btn-row left"><button class="btn small" id="exp">📤 백업 코드 복사</button><button class="btn small" id="impShow">📥 백업 코드 넣기</button></div>
      <textarea id="codeBox" class="code-box" rows="3" hidden aria-label="백업 코드"></textarea>
      <button class="btn small primary" id="impDo" hidden>이 코드로 불러오기</button>
    </section>

    <section class="pcard danger">
      <h3>처음부터 다시</h3>
      <p class="hint-s">별, 코인, 배운 단어, 출석 기록이 모두 지워져요.</p>
      <button class="btn small" id="reset">🗑️ 모든 기록 지우기</button>
    </section>
  </div>`;

  $('#back').onclick = renderHome;
  $$('.wbtn').forEach((b) => b.onclick = () => speak(b.dataset.w));
  $('#saveName').onclick = () => {
    const v = $('#nameIn').value.trim().slice(0, 8);
    if (!v) { shake($('#nameIn')); return; }
    S.kidName = v; store.save(); applySettings(); popText('저장했어요', 'small-pop'); renderParent();
  };
  $$('.chip[data-g]').forEach((b) => b.onclick = () => {
    const g = b.dataset.g, v = +b.dataset.v;
    if (g === 'limit') S.limit = v; else if (g === 'rate') S.rate = v; else S.sfx = !!v;
    store.save(); sfx.tap(); renderParent();
  });
  $('#testVoice').onclick = () => speak('Hello! I like apples.');
  if ($('#install')) $('#install').onclick = async () => { installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { /* 무시 */ } installEvt = null; renderParent(); };
  const box = $('#codeBox');
  const markBackup = () => { store.data.lastBackup = todayKey(); store.save(); };
  if ($('#expFile')) $('#expFile').onclick = () => {
    try {
      const blob = new Blob([JSON.stringify({ app: 'word-island', saved: new Date().toISOString(), code: exportCode() })], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `영어섬-백업-${todayKey()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      markBackup(); popText('백업 파일을 저장했어요', 'small-pop'); setTimeout(renderParent, 600);
    } catch (e) { popText('이 화면에서는 파일 저장이 안 돼요. 백업 코드를 쓰세요', 'small-pop'); }
  };
  $('#impFile').onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        let code = String(r.result).trim();
        try { const j = JSON.parse(code); if (j && j.code) code = j.code; } catch (er) { /* 코드만 든 파일 */ }
        importCode(code); popText('불러왔어요', 'small-pop'); renderParent();
      } catch (er) { popText('백업 파일이 올바르지 않아요', 'small-pop'); }
    };
    r.readAsText(f);
  };
  $('#exp').onclick = () => {
    const code = exportCode(); box.hidden = false; box.value = code; $('#impDo').hidden = true; markBackup();
    const done = () => popText('복사했어요', 'small-pop');
    try { navigator.clipboard.writeText(code).then(done, () => { box.select(); }); } catch (e) { box.select(); }
  };
  $('#impShow').onclick = () => { box.hidden = false; box.value = ''; box.placeholder = '여기에 백업 코드를 붙여 넣으세요'; $('#impDo').hidden = false; box.focus(); };
  $('#impDo').onclick = () => {
    try { importCode(box.value); popText('불러왔어요', 'small-pop'); renderParent(); } catch (e) { shake(box); popText('코드가 올바르지 않아요', 'small-pop'); }
  };
  $('#reset').onclick = () => ask('정말 모든 기록을 지울까요?<br><small>되돌릴 수 없어요.</small>', '지우기', () =>
    ask('한 번 더 확인할게요.<br>정말 지울까요?', '네, 지워요', () => {
      try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* 무시 */ }
      store.data = {}; store.load(); applySettings(); renderHome();
    }, '취소'), '취소');
}

/* 기록 지키기: 브라우저에 영구 저장 요청, 백업 알림 */
let storagePersisted = null;
(async () => {
  try {
    if (navigator.storage && navigator.storage.persist) {
      storagePersisted = (await navigator.storage.persisted()) || (await navigator.storage.persist());
    }
  } catch (e) { storagePersisted = false; }
})();
function backupDue() {
  // 배운 단어가 생긴 뒤로 7일 넘게 백업을 안 했으면 알림
  if (!Object.keys(store.data.learned).length) return false;
  const last = store.data.lastBackup;
  if (!last) return (store.data.attend.total || 0) >= 3;
  return (Date.now() - new Date(last).getTime()) / 86400000 >= 7;
}

/* ---------------- 시작 ---------------- */
store.load();
applySettings();
renderHome();
