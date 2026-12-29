(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = window.SAYT, tiho = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
document.documentElement.classList.add('js');
const tg = t => `https://t.me/${S.telegram}?text=${encodeURIComponent(t)}`;
const vnesh = (a, href) => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; };
$$('[data-tg]').forEach(a => vnesh(a, tg(a.dataset.tg)));
vnesh($('#chat'), S.chat); vnesh($('#insta'), S.instagram);
if (S.avtor) { const a = document.createElement('a'); a.textContent = S.avtor.imya; vnesh(a, S.avtor.url); $('#avtor').append('Сайт сделал ', a); $('#avtor').hidden = false; }

/* ---------- Дом: лупа на компьютере, лазерный уровень на телефоне ---------- */
const dom = $('#dom'), scena = $('#scena'), glaz = $('#glaz'), nutro = $('#nutro'), lupa = $('#lupa'), luch = $('#luch'), bir = $('#bir'), uz = window.UZLY;
const telefon = matchMedia('(max-width:800px),(max-width:960px) and (max-height:500px)'), R = 118;
const G = { W: 1, H: 1, top: 0, put: 1, tp: 82 };   // размеры дома и его место на странице
const L = { x: 0, y: 0, tx: 0, ty: 0, k: 1, on: 0, vis: true, mouse: false, tap: 0, next: 0, t: 0, kl: '' };
let teper = -2;
const knop = uz.map((u, i) => {
  const b = document.createElement('button');
  b.className = 'tochka'; b.style.left = u.x / 12.96 + '%'; b.style.top = u.y / 19.44 + '%';
  b.setAttribute('aria-label', `${u.n}: ${u.d}. ${u.t}`);
  b.onclick = () => vyb(i, 9000); b.onfocus = () => b.matches(':focus-visible') && vyb(i, 9000);
  $('#uzly').append(b); return b;
});
function vyb(i, pauza) {
  L.on = i; L.tx = uz[i].x / 1296 * G.W; L.ty = uz[i].y / 1944 * G.H; L.next = performance.now() + pauza; L.tap = pauza > 5000 ? L.next : 0; L.kl = '';
  if (telefon.matches && pauza > 5000) scrollTo({ top: G.top - G.tp + G.put * (1 - uz[i].y / 1944 + .03), behavior: tiho ? 'auto' : 'smooth' });
  pokaz(i);
}
function pokaz(i) {
  if (i === teper) return; teper = i;
  knop.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const [b, s, t] = bir.children;
  if (i < 0) { if (!telefon.matches) { bir.classList.add('off'); return; } b.textContent = 'Листай вниз'; s.textContent = 'Дом оживёт снизу вверх'; t.textContent = 'Каждая точка расскажет про свой документ.'; return; }
  const u = uz[i]; b.textContent = u.n; s.textContent = u.d; t.textContent = u.t;
  if (telefon.matches) { bir.removeAttribute('style'); bir.classList.remove('off'); if (!tiho) bir.animate([{ transform: 'translateY(10px)' }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }); return; }
  mesto(); bir.classList.remove('off');
}
function mesto() {
  if (telefon.matches || teper < 0) return;
  const u = uz[teper], x = u.x / 1296 * G.W, y = u.y / 1944 * G.H, w = bir.offsetWidth, h = bir.offsetHeight, niz = Math.min(G.H + 20, innerHeight + scrollY - G.top - 8);
  bir.style.left = clamp(x - w / 2, -8, G.W - w + 8) + 'px';
  bir.style.top = (y + R + 14 + h < niz ? y + R + 14 : y - R - 14 - h) + 'px';
}
function razmer() {
  const w = dom.clientWidth, h = dom.clientHeight; if (!w) return;
  const kx = w / G.W, ky = h / G.H; L.x *= kx; L.tx *= kx; L.y *= ky; L.ty *= ky;
  G.W = w; G.H = h; G.tp = parseFloat(getComputedStyle(dom).top) || 82; G.top = scena.getBoundingClientRect().top + scrollY; G.put = telefon.matches ? scena.clientHeight - parseFloat(getComputedStyle(scena).paddingBottom) - h : 1;
  dom.style.setProperty('--u', w / 1296 + 'px'); L.kl = ''; mesto();
}
const blizh = (x, y) => uz.reduce((m, u, i) => { const d = Math.hypot(u.x / 1296 * G.W - x, u.y / 1944 * G.H - y); return d < m[1] ? [i, d] : m; }, [-1, 1e9]);
dom.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || telefon.matches) return;
  const r = dom.getBoundingClientRect(); L.tx = e.clientX - r.left; L.ty = e.clientY - r.top; L.mouse = true; L.tap = 0;
  const [i, d] = blizh(L.tx, L.ty); pokaz(d < G.W * .17 ? i : -1);
});
// мышка ушла с дома: лупа сразу едет к ближайшей точке и дальше обходит их сама
dom.addEventListener('pointerleave', () => { if (!L.mouse) return; L.mouse = false; vyb(blizh(L.x, L.y)[0], 3000); });
function kadrDom(t) {
  if (!L.vis) return;
  requestAnimationFrame(kadrDom);
  const dt = Math.min(50, t - L.t); L.t = t;
  if (telefon.matches) {   // уровень поднимается вместе с прокруткой
    const cel = clamp((scrollY - G.top + G.tp) / G.put, 0, 1), v = tiho ? cel : L.k + (cel - L.k) * (1 - Math.exp(-dt / 70)), kl = v.toFixed(4);
    if (kl === L.kl) return; L.kl = kl; L.k = v; const y = (1 - v) * G.H;
    glaz.style.transform = `translate3d(0,${y}px,0)`; nutro.style.transform = `translate3d(0,${-y}px,0)`; luch.style.transform = `translate3d(0,${y}px,0)`;
    dom.classList.toggle('start', v < .004); dom.classList.toggle('gotov', v > .996);
    let i = -1, niz = 1e9; uz.forEach((u, n) => { if (u.y / 1944 * G.H >= y && u.y < niz) { niz = u.y; i = n; } }); pokaz(i); return;
  }
  if (!L.mouse && !tiho && t > L.next && !(dom.contains(document.activeElement) && document.activeElement.matches(':focus-visible'))) vyb((L.on + 1) % uz.length, 3800);
  const s = tiho ? 1 : 1 - Math.exp(-dt / (L.mouse ? 55 : 170)); L.x += (L.tx - L.x) * s; L.y += (L.ty - L.y) * s;
  const p = clamp((60 + scrollY - G.top) / (G.H * .55), 0, 1), kl = [L.x.toFixed(1), L.y.toFixed(1), p.toFixed(4), t < L.tap, L.mouse].join();
  if (kl === L.kl) return; L.kl = kl;
  const m = 1 + p * p * 13;
  glaz.style.transform = `translate3d(${L.x - R}px,${L.y - R}px,0) scale(${m})`;
  nutro.style.transform = `translate3d(${R - L.x / m}px,${R - L.y / m}px,0) scale(${1 / m})`;
  lupa.style.transform = `translate3d(${L.x - R}px,${L.y - R}px,0)`;
  dom.classList.toggle('ves', p > .12); bir.classList.toggle('off', teper < 0 || (p > .12 && !L.mouse && t >= L.tap));
}
new IntersectionObserver(([e]) => { const b = L.vis; L.vis = e.isIntersecting; dom.classList.toggle('stop', !L.vis); if (L.vis && !b) requestAnimationFrame(kadrDom); }).observe(dom);
function nachat() { teper = -2; L.kl = ''; ['transform'].forEach(k => [glaz, nutro, lupa, luch].forEach(e => e.style[k] = '')); razmer(); L.k = 0; if (telefon.matches) { dom.classList.remove('ves'); bir.classList.remove('off'); bir.removeAttribute('style'); pokaz(-1); } else { vyb(0, 3800); L.x = L.tx; L.y = L.ty; } }
new ResizeObserver(razmer).observe(dom); addEventListener('resize', razmer); telefon.addEventListener('change', nachat);
document.fonts.ready.then(() => { nachat(); requestAnimationFrame(kadrDom); });

/* ---------- Документы ---------- */
const listok = { table: `<div class="p-t"><b>Шаг 1. Аудит рынка</b><table><tr><th>№</th><th>Должность</th><th>Софт</th><th>Документы</th><th>З/п</th></tr><tr><td>1</td><td>Инженер ПТО</td><td>AutoCAD, MS Office, 1С</td><td>Исполнительная документация, акты</td><td>50&nbsp;000 – 150&nbsp;000</td></tr>${'<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td></tr>'.repeat(9)}</table></div>`,
  resume: `<div class="p-r"><b>[Фамилия Имя Отчество]</b>Помощник инженера ПТО<u>ЦЕЛЬ</u>Начало карьеры в строительной компании на позиции, связанной с документооборотом и технической документацией.<u>ОБРАЗОВАНИЕ</u>[год окончания], [учебное заведение]<u>ПОВЫШЕНИЕ КВАЛИФИКАЦИИ</u>[год], [название курса]<u>КЛЮЧЕВЫЕ НАВЫКИ</u>Документооборот: знание основных видов исполнительной документации (акты, журналы).<s></s><s style="width:92%"></s><s></s><s style="width:64%"></s></div>` };
const str = (d, n) => `${d.prefix}${String(n).padStart(2, '0')}.webp`;
const mini = (d, n) => str(d, n).replace('.webp', '-m.webp');
const metka = d => d.status === 'free' ? 'Скачать сразу' : d.status === 'paid' ? d.price : 'По запросу';
const prosba = d => tg(`Здравствуйте, Анна! Хочу получить документ «${d.name}».`);
const deistvie = d => d.status === 'free' ? `<a class="btn red" href="${d.file}" download>Скачать</a>` : `<a class="btn red" target="_blank" rel="noopener" href="${d.status === 'paid' ? d.pay : prosba(d)}">${d.status === 'paid' ? 'Купить' : 'Попросить у Анны'}</a>`;
const grid = $('#grid');
grid.innerHTML = window.DOKUMENTY.map(d => `<article class="card poyav ${d.status}" data-s="${d.status}">
  <button class="stol" data-open="${d.id}" aria-label="Открыть: ${d.name}"><span class="metka">${metka(d)}</span>${d.pages > 2 ? `<span class="sheet c"><img src="${mini(d, 3)}" alt="" loading="lazy" decoding="async"></span>` : '<span class="sheet c"></span>'}${d.pages > 1 ? `<span class="sheet b"><img src="${mini(d, 2)}" alt="" loading="lazy" decoding="async"></span>` : '<span class="sheet b"></span>'}<span class="sheet a">${d.cover ? `<img src="${d.cover}" alt="" loading="lazy" decoding="async">` : listok[d.paper]}</span></button>
  <div class="telo"><h3>${d.name}</h3><p>${d.text}</p><small>${d.kind}</small><div class="row">${deistvie(d)}<button class="btn dark" data-open="${d.id}">Посмотреть</button></div></div></article>`).join('') +
 `<article class="card poyav" data-s="video"><button class="stol vid" data-video="aosr" aria-label="Смотреть видео про АОСР"><img src="img/aosr-poster.webp?v=2" alt="" loading="lazy" decoding="async"><span><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span></button><div class="telo"><h3>Как заполнять АОСР: видео из урока</h3><p>Титул, подписанты, ссылка на приказ и подсказка, которая уже есть в самом акте.</p><small>Видео, 1 минута</small><div class="row"><button class="btn red" data-video="aosr">Смотреть</button></div></div></article>`;
const tabs = $('#tabs');
const podvin = () => { const b = $('[aria-pressed=true]', tabs); tabs.style.setProperty('--l', b.offsetLeft + 'px'); tabs.style.setProperty('--w', b.offsetWidth + 'px'); };
tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return;
  $$('button', tabs).forEach(x => x.setAttribute('aria-pressed', x === b)); podvin();
  const f = b.dataset.f; $$('.card', grid).forEach(c => { c.hidden = !(f === 'all' || c.dataset.s === f || (f === 'ask' && c.dataset.s === 'paid')); c.classList.add('vid1');
    if (!c.hidden && !tiho) c.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' }); }); };
document.fonts.ready.then(podvin); addEventListener('resize', podvin);

/* ---------- Окно просмотра ---------- */
const okno = $('#okno'), okB = $('#okB'), okF = $('#okF');
const video = { kurs: 'Курс «Инженер ПТО с нуля»', aosr: 'Как заполнять АОСР' };
function otkroy(zag, telo, niz, v) { $('#okT').textContent = zag; okB.innerHTML = telo; okF.innerHTML = niz; okB.classList.toggle('v', !!v); document.body.style.overflow = 'hidden'; if (!okno.open) okno.showModal(); okB.scrollTop = 0; }
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'), v = e.target.closest('[data-video]');
  if (o) { const id = '#' + o.dataset.open; if (location.hash === id) poHash(); else location.hash = id; }
  if (v) { const id = '#video-' + v.dataset.video; if (location.hash === id) poHash(); else location.hash = id; }
});
function dok(d) {
    const st = d.pages ? Array.from({ length: d.pages }, (_, i) => `<img src="${str(d, i + 1)}" alt="Страница ${i + 1}" width="900" height="1272" ${i > 1 ? 'loading="lazy" decoding="async"' : ''}>`).join('') : `<div class="sheet bol">${listok[d.paper]}</div>`;
    otkroy(d.name, st + (d.status === 'free' ? '' : `<div class="dalee">${d.total ? `Это первые страницы. Всего в документе ${d.total}.` : 'Так выглядит начало файла.'}</div>`), deistvie(d) + `<button class="btn dark" data-link="${d.id}">Ссылка на документ</button>`);
}
$('#okX').onclick = () => okno.close();
const poHash = () => { const h = location.hash, d = window.DOKUMENTY.find(x => '#' + x.id === h), k = Object.keys(video).find(x => '#video-' + x === h);
  if (d) dok(d); else if (k) otkroy(video[k], `<video src="video/${k}.mp4" poster="img/${k}-poster.webp?v=2" controls autoplay playsinline></video>`, '', 1); else if (okno.open) okno.close(); };
addEventListener('hashchange', poHash);
okF.onclick = async e => { const b = e.target.closest('[data-link]'); if (!b) return; const u = location.href.split('#')[0] + '#' + b.dataset.link; try { await navigator.clipboard.writeText(u); b.textContent = 'Скопировано'; setTimeout(() => b.textContent = 'Ссылка на документ', 1800); } catch { prompt('Ссылка на документ', u); } };
let mimo = false; okno.onpointerdown = e => mimo = e.target === okno;
okno.onclick = e => { if (mimo && e.target === okno) okno.close(); };
okno.onclose = () => { okB.innerHTML = ''; document.body.style.overflow = ''; if (/^#video-/.test(location.hash) || window.DOKUMENTY.some(d => '#' + d.id === location.hash)) history.replaceState(null, '', location.pathname + location.search); };

poHash();

/* ---------- Урок на каждый день ----------
   Без учётных записей: браузер хранит, какие уроки пройдены и в какой день.
   Новый урок открывается на следующий календарный день после предыдущего. */
const U = window.UROKI, KL = 'pto-uroki-1';
const den = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const chitay = () => { let p = {}; try { p = JSON.parse(localStorage.getItem(KL)) || {}; } catch {} return { n: clamp(p.n | 0, 0, U.length), on: typeof p.on === 'string' ? p.on : '', nap: p.nap ? 1 : 0 }; };
let P = chitay();
const zapis = () => { try { localStorage.setItem(KL, JSON.stringify(P)); } catch {} };
const mozhno = () => P.n < U.length && P.on !== den();
let vid = mozhno() ? P.n : Math.max(0, P.n - 1), zanyat = false, idet = Promise.resolve();
const stroy = $('#stroy'), tel = $('#telezhka'), plo = $('#ploshadka');
const kusok = i => { const d = document.createElement('div'); d.className = 'kus'; const K = U[i].k, pt = (x, y) => `${(x / 12.96).toFixed(3)}% ${(y / 19.44).toFixed(3)}%`, a = [], o = pt(K[0][0], K[0][1]);
  K.forEach(([x, y, w, h]) => a.push(pt(x, y), pt(x + w, y), pt(x + w, y + h), pt(x, y + h), pt(x, y), o)); d.style.clipPath = `polygon(${a.join(',')})`; return d; };
for (let i = 0; i < P.n; i++) stroy.append(kusok(i));
$('#pechat').classList.toggle('on', P.n >= U.length);
const ed = () => plo.clientWidth / 993, kryuk = { x: 330, t: 26 };
const stav = () => { tel.style.left = kryuk.x / 9.93 + '%'; tel.style.setProperty('--t', kryuk.t * ed() + 'px'); };
stav(); addEventListener('resize', stav);
const plavno = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const hod = (ms, f) => new Promise(r => { if (tiho) { f(1); return r(); } const a = performance.now(); const k = t => { const p = clamp((t - a) / ms, 0, 1); f(plavno(p)); p < 1 ? requestAnimationFrame(k) : r(); }; requestAnimationFrame(k); });
async function postavit(i) {
  const K = U[i].k, x0 = Math.min(...K.map(r => r[0])), x1 = Math.max(...K.map(r => r[0] + r[2])), y0 = Math.min(...K.map(r => r[1]));
  const cx = 40 + (x0 + x1) / 2 / 1296 * 556, verh = 442 + y0 / 1944 * 834, nul = 171 + 174, T0 = 26, d = kusok(i);
  const niz = verh - nul, a = kryuk.x; // на сколько выпустить трос, чтобы деталь встала на место
  await hod(700, p => { kryuk.x = a + (cx - a) * p; stav(); });
  stroy.append(d); d.animate && !tiho && d.animate([{ opacity: 0 }, { opacity: 1 }], 350);
  await hod(1100 + Math.max(0, niz) * 1.1, p => { kryuk.t = T0 + (niz - T0) * p; d.style.transform = `translateY(${(kryuk.t - niz) * ed()}px)`; stav(); });
  d.style.transform = '';
  await hod(900, p => { kryuk.t = niz + (T0 - niz) * p; stav(); });
  if (P.n >= U.length) $('#pechat').classList.add('on');
}
const ostalos = () => { const n = new Date(), z = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), m = Math.ceil((z - n) / 60000); return m >= 60 ? `${Math.floor(m / 60)}\u00a0ч\u00a0${m % 60}\u00a0мин` : `${m}\u00a0мин`; };
function dni() {
  $('#dni').innerHTML = U.map((u, i) => { const est = i < P.n, seg = i === P.n && mozhno();
    return `<li>${est || seg ? `<button class="${est ? 'est' : 'seg'}" data-d="${i}" ${i === vid ? 'aria-current="true"' : ''} aria-label="День ${i + 1}: ${u.term}">${i + 1}</button>` : `<span aria-label="День ${i + 1}, ещё закрыт">${i + 1}</span>`}</li>`; }).join('');
}
function urok() {
  const u = U[vid], est = vid < P.n, posl = vid === P.n - 1;
  $('#list').innerHTML = `<h3 tabindex="-1">${u.term}</h3><p class="nm">${u.name}</p><p class="tx">${u.text}</p><p class="q">${u.q}</p><div class="otv">${u.a.map((t, i) => `<button data-o="${i}" ${est ? 'disabled' : ''} class="${est && i === u.ok ? 'da' : ''}">${t}</button>`).join('')}</div><p class="net-t" id="net" role="status"></p>` +
    (est ? `<p class="itogo" id="itogo" tabindex="-1">${P.n >= U.length ? 'Дом сдан. Все термины пройдены, можно повторить любой день.' : !posl ? `Уже на месте: ${u.part.toLowerCase()}.` : mozhno() ? `Готово: ${u.part.toLowerCase()}. Следующий урок открыт.` : `Готово: ${u.part.toLowerCase()}. Следующий урок через <span id="cherez">${ostalos()}</span>.`}</p>` : '') +
    (est && posl && P.n < U.length && !mozhno() ? `<a class="${P.nap ? 'demo nap2' : 'btn dark napomni'}" data-nap href="${kalendar()}" ${/^http/.test(kalendar()) ? 'target="_blank" rel="noopener"' : ''}>${P.nap ? 'Поставить напоминание ещё раз' : 'Напоминать каждый день'}</a>` : '') +
    (P.n >= U.length && posl ? `<a class="btn red napomni" href="#kurs">Дальше: курс «Инженер ПТО с нуля»</a>` : '') +
    (S.demo && est && posl ? `<button class="demo" id="demo">${P.n >= U.length ? 'Демо: начать сначала' : 'Демо: показать следующий день'}</button>` : '');
}
let bylo; const kalendar = () => { const d = new Date(Date.now() + 864e5), z = n => String(n).padStart(2, '0'), dn = `${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}`, sk = U.length - P.n, url = location.href.split('#')[0] + '#urok', t = 'Урок по ПТО: 2 минуты';
  if (/iPhone|iPad|Macintosh/.test(navigator.userAgent)) return 'files/urok-kazhdyj-den.ics';
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t)}&dates=${dn}T100000/${dn}T100500&recur=${encodeURIComponent(`RRULE:FREQ=DAILY;COUNT=${sk}`)}&details=${encodeURIComponent(url)}`; };
const vse = () => { bylo = mozhno(); dni(); urok(); }; vse();
const pereriv = p => { P = p; $$('.kus', stroy).forEach(k => k.remove()); for (let i = 0; i < P.n; i++) stroy.append(kusok(i)); $('#pechat').classList.toggle('on', P.n >= U.length); vid = mozhno() ? P.n : Math.max(0, P.n - 1); vse(); };
addEventListener('storage', e => { if (e.key === KL && !zanyat) pereriv(chitay()); });
$('#dni').onclick = e => { const b = e.target.closest('button'); if (b) { vid = +b.dataset.d; vse(); $(`#dni [data-d="${vid}"]`).focus({ preventScroll: true }); } };
$('#list').onclick = async e => {
  if (e.target.closest('[data-nap]')) { P.nap = 1; zapis(); return; }
  if (e.target.id === 'demo') { e.target.textContent = zanyat ? 'Кран ставит деталь…' : e.target.textContent; await idet; if (P.n >= U.length) { P = { n: 0, on: '' }; $$('.kus', stroy).forEach(k => k.remove()); $('#pechat').classList.remove('on'); } else P.on = ''; zapis(); vid = Math.min(P.n, U.length - 1); vse(); $('#list h3').focus({ preventScroll: true }); if ($('#list').getBoundingClientRect().top < 80) $('#dni').scrollIntoView({ block: 'start', behavior: tiho ? 'auto' : 'smooth' }); return; }
  const b = e.target.closest('[data-o]'); if (zanyat || !b || b.disabled || b.getAttribute('aria-disabled')) return;
  if (+b.dataset.o !== U[vid].ok) { b.className = 'net'; b.setAttribute('aria-disabled', 'true'); const n = $$('.net', $('#list')).length; $('#net').textContent = n > 1 ? 'Тоже нет. Остался один вариант.' : 'Не то, попробуй ещё раз.'; return; }
  const sv = chitay(); if (sv.n > P.n) return pereriv(sv); // в другой вкладке ушли дальше
  zanyat = true; let gotovo; idet = new Promise(q => gotovo = q); const i = vid; P = { n: i + 1, on: den(), nap: P.nap }; zapis(); vse(); $('#itogo').focus({ preventScroll: true });
  const r = plo.getBoundingClientRect();
  if (r.bottom > innerHeight || r.top < 60) { plo.scrollIntoView({ block: r.height < innerHeight - 90 ? 'end' : 'center', behavior: tiho ? 'auto' : 'smooth' }); await new Promise(q => setTimeout(q, tiho ? 0 : 700)); }
  await postavit(i); zanyat = false; gotovo(); if (mozhno() !== bylo) vse();
};
const chasy = () => { if (document.hidden || zanyat) return; if (mozhno() !== bylo) return vse(); const c = $('#cherez'); if (c) c.textContent = ostalos(); };
setInterval(chasy, 20000);
document.addEventListener('visibilitychange', chasy);

/* ---------- Курс и вопросы ---------- */
$('#temy').innerHTML = window.PROGRAMMA.map(p => `<details name="temy"><summary>${p.t}</summary><div class="in">${p.h}</div></details>`).join('');
$('#itog').innerHTML = window.ITOG.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
$('#faq').innerHTML = window.VOPROSY.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join('');

/* ---------- Анна моргает, миксер едет ---------- */
const veki = $('#veki'), FAZ = 6; let annaVid = false;   // morg.webp: 6 фаз, веко едет по форме глаза
new IntersectionObserver(([e]) => annaVid = e.isIntersecting).observe($('#anna'));
const vek = p => { const n = Math.round(p * FAZ); veki.style.opacity = n ? 1 : 0; if (n) veki.style.backgroundPosition = `0 ${(n - 1) / (FAZ - 1) * 100}%`; };
const mig = () => new Promise(q => { const a = performance.now(), k = t => { const m = t - a; // закрыть 90 мс, подержать 35, открыть 190
  vek(m < 90 ? Math.max(0, m / 90) ** 1.4 : m < 125 ? 1 : m < 315 ? (1 - (m - 125) / 190) ** 1.7 : 0); m < 315 ? requestAnimationFrame(k) : q(); }; requestAnimationFrame(k); });
(async function morg() { await new Promise(q => setTimeout(q, 2200 + Math.random() * 3600)); if (annaVid && !tiho && !document.hidden) { await mig(); if (Math.random() < .16) { await new Promise(q => setTimeout(q, 110)); await mig(); } } morg(); })();
const miks = $('#mikser'), kol = $$('i', miks), dor = $('.doroga'); let ed2 = false, mx = null;
new IntersectionObserver(([e]) => { const b = ed2; ed2 = e.isIntersecting; if (ed2 && !b) requestAnimationFrame(edet); }).observe(dor);
function edet() { if (!ed2) return; const r = dor.getBoundingClientRect(), w = miks.offsetWidth, p = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1), x = -w * .6 + p * (r.width + w * .4);
  mx = mx === null || tiho ? x : mx + (x - mx) * .09; miks.style.transform = `translateX(${mx}px)`; const g = mx / (w * .0485 * 1.7) * 57.3 + 'deg'; kol.forEach(k => k.style.rotate = g); requestAnimationFrame(edet); }

/* ---------- Картинки готовим заранее, в простое: прокрутка не спотыкается ---------- */
const prostoy = window.requestIdleCallback || (f => setTimeout(f, 300));
addEventListener('load', () => prostoy(async () => { for (const i of $$('.grid img, .doroga img, .ploshadka img, .kino img, #anna img')) { i.loading = 'eager'; try { await i.decode(); } catch {} await new Promise(q => prostoy(q)); } }));

/* ---------- Появление и меню ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vid1'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.poyav').forEach(e => io.observe(e));
const nav = $$('.top nav a'), io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nav.forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main>section').forEach(s => io2.observe(s));
})();
