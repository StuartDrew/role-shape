// Role Shape app. Edit roles.js, not this file, to change layers or roles.
{
const CFG = window.ROLE_SHAPE || { layers: [], roles: [] };
const LAYERS = CFG.layers;
const ROLES = CFG.roles.map(r => ({ ...r, v: Object.fromEntries(LAYERS.map((L, i) => [L.id, clamp(r.split?.[i] ?? 50)])) }));
const KEY = 'role-shape-v1';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function clamp(v) { return Math.max(0, Math.min(100, Math.round((+v || 0) / 5) * 5)); }
const dollars = p => '$'.repeat(Math.max(1, Math.min(5, Math.round(p / 20) + 1)));

const fresh = () => ({ v: Object.fromEntries(LAYERS.map(L => [L.id, 50])), pay: 50, payW: 50, cA: 'me', cB: ROLES[0]?.id || 'me', sort: 'match' });
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
S = { ...fresh(), ...(S || {}) };
LAYERS.forEach(L => { if (S.v[L.id] == null) S.v[L.id] = 50; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const ME = () => ({ id: 'me', name: 'My shape', v: S.v, pay: S.pay });
const byId = id => id === 'me' ? ME() : ROLES.find(r => r.id === id) || ME();

// ---------- pyramid ----------
const W = 640, TOP = 12, BOT = 428, HALF = 210, CX = 320;
const edge = y => { const t = (y - TOP) / (BOT - TOP); return [CX - HALF * t, CX + HALF * t]; };
let uid = 0;
function pyr(svg, v) {
  const n = LAYERS.length, h = (BOT - TOP) / n, cp = 'cp' + (uid++), geo = [];
  let g = '', over = '';
  LAYERS.forEach((L, i) => {
    const y0 = TOP + i * h, ym = y0 + h / 2, [a, b] = edge(ym), p = v[L.id], x = a + (b - a) * p / 100;
    geo.push({ y0, y1: y0 + h, a, b, id: L.id });
    g += `<rect x="0" y="${y0}" width="${x}" height="${h}" style="fill:var(--gold)"/><rect x="${x}" y="${y0}" width="${W - x}" height="${h}" style="fill:var(--mar)"/><line x1="${x}" x2="${x}" y1="${y0}" y2="${y0 + h}" stroke="#1f1a17" stroke-width="4"/>`;
    if (x - a > 38) g += `<text x="${(a + x) / 2}" y="${ym + 9}" text-anchor="middle" font-size="26" fill="#1f1a17">${p}%</text>`;
    if (b - x > 38) g += `<text x="${(x + b) / 2}" y="${ym + 9}" text-anchor="middle" font-size="26" fill="#fff">${100 - p}%</text>`;
    if (i) g += `<line x1="0" x2="${W}" y1="${y0}" y2="${y0}" stroke="#1f1a17" stroke-width="3"/>`;
    over += `<text x="${a - 10}" y="${ym + 8}" text-anchor="end" font-size="25" fill="currentColor">${esc(L.left)}</text><text x="${b + 10}" y="${ym + 8}" font-size="25" fill="currentColor">${esc(L.right)}</text>`;
  });
  const tri = `${CX},${TOP} ${CX + HALF},${BOT} ${CX - HALF},${BOT}`;
  svg.innerHTML = `<defs><clipPath id="${cp}"><polygon points="${tri}"/></clipPath></defs><g clip-path="url(#${cp})">${g}</g><polygon points="${tri}" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>${over}`;
  return geo;
}

// ---------- scoring ----------
function shapeScore(a, b, payWeight) {
  let sw = 0, sg = 0, worst = null;
  LAYERS.forEach((L, i) => {
    const w = i + 1, g = Math.abs(a.v[L.id] - b.v[L.id]);
    sw += w; sg += w * g;
    if (!worst || w * g > worst.s) worst = { s: w * g, L, g, b: b.v[L.id] };
  });
  if (payWeight) {
    const pw = payWeight / 100 * LAYERS.length, pg = Math.abs(a.pay - b.pay);
    sw += pw; sg += pw * pg;
    if (pw * pg > worst.s) worst = { s: pw * pg, pay: true, g: pg };
  }
  return { m: Math.round(100 - sg / sw), worst };
}
const ranked = () => ROLES.map(r => ({ r, ...shapeScore(ME(), r, S.payW) })).sort((x, y) => y.m - x.m);

// ---------- My shape ----------
const main = $('main');
let geo = [];
function sliders() {
  $('sliders').innerHTML = LAYERS.slice().reverse().map(L => { const v = S.v[L.id]; return `<div class="row"><div class="lab"><span>${esc(L.left)} <b id="vl-${L.id}">${v}%</b></span><span><b id="vr-${L.id}">${100 - v}%</b> ${esc(L.right)}</span></div><input type="range" min="0" max="100" step="5" value="${v}" data-id="${L.id}" aria-label="${esc(L.left)} versus ${esc(L.right)}, percent ${esc(L.left)}"></div>`; }).join('');
  $('pay').value = S.pay; $('payW').value = S.payW; money();
}
function money() {
  $('payL').textContent = dollars(S.pay);
  const w = S.payW;
  $('payWL').textContent = w < 20 ? 'Barely' : w < 45 ? 'A little' : w < 70 ? 'Quite a lot' : w < 90 ? 'A lot' : "It's the main thing";
}
let bestId = '';
function results() {
  const list = ranked(); if (!list.length) return;
  const top = list[0], w = top.worst, flat = LAYERS.every(L => S.v[L.id] === 50);
  bestId = top.r.id;
  $('bestN').textContent = top.r.name;
  $('bestP').textContent = `${top.m}% match · pay ${dollars(top.r.pay)}`;
  let t = top.r.summary || '';
  if (flat) t = 'You are sitting on the fence on every layer. Move a divider to see the roles pull apart.';
  else if (w && w.g >= 15) t += w.pay ? ` Watch the pay: it sits at ${dollars(top.r.pay)} against the ${dollars(S.pay)} you're aiming for.` : ` Biggest difference: it's about ${w.b}% ${w.L.left.toLowerCase()} and ${100 - w.b}% ${w.L.right.toLowerCase()}, and you chose ${S.v[w.L.id]}/${100 - S.v[w.L.id]}.`;
  $('bestW').textContent = t;
  $('top').innerHTML = list.slice(0, 5).map(x => `<button class="role" data-role="${esc(x.r.id)}"><span class="h">${esc(x.r.name)}</span><span class="m">${x.m}%</span><span class="bar"><i style="width:${x.m}%"></i></span></button>`).join('');
}
function drawMain() { geo = pyr(main, S.v); }
function setV(id, v) {
  v = clamp(v); if (S.v[id] === v) return; S.v[id] = v;
  const s = document.querySelector(`#sliders input[data-id="${id}"]`); if (s) s.value = v;
  $('vl-' + id).textContent = v + '%'; $('vr-' + id).textContent = (100 - v) + '%';
  drawMain(); results(); save();
}
const pt = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(main.getScreenCTM().inverse());
let drag = null;
main.addEventListener('pointerdown', e => { const q = pt(e), g = geo.find(g => q.y >= g.y0 && q.y < g.y1); if (!g) return; drag = g; main.setPointerCapture(e.pointerId); setV(g.id, (q.x - g.a) / (g.b - g.a) * 100); });
main.addEventListener('pointermove', e => { if (!drag) return; const q = pt(e); setV(drag.id, (q.x - drag.a) / (drag.b - drag.a) * 100); });
['pointerup', 'pointercancel'].forEach(t => main.addEventListener(t, () => drag = null));
$('sliders').addEventListener('input', e => { if (e.target.dataset.id) setV(e.target.dataset.id, +e.target.value); });
$('pay').addEventListener('input', e => { S.pay = +e.target.value; money(); results(); save(); });
$('payW').addEventListener('input', e => { S.payW = +e.target.value; money(); results(); save(); });
let arm = false;
$('reset').addEventListener('click', e => {
  if (!arm) { arm = true; e.target.textContent = 'Tap again to reset'; setTimeout(() => { arm = false; e.target.textContent = 'Back to 50/50'; }, 3000); return; }
  arm = false; e.target.textContent = 'Back to 50/50';
  const f = fresh(); S.v = f.v; S.pay = f.pay; S.payW = f.payW;
  sliders(); drawMain(); results(); save(); $('msg').textContent = 'Reset to 50/50.';
});
$('copy').addEventListener('click', async () => {
  const t = 'My role shape\n' + LAYERS.slice().reverse().map(L => `${L.left} ${S.v[L.id]}% / ${100 - S.v[L.id]}% ${L.right}`).join('\n') +
    `\nPay aiming for: ${dollars(S.pay)} (matters: ${$('payWL').textContent})\n\nClosest roles:\n` + ranked().slice(0, 5).map(x => `${x.r.name}: ${x.m}%`).join('\n');
  try { await navigator.clipboard.writeText(t); $('msg').textContent = 'Copied, ready to paste into an email or notes.'; }
  catch (err) { $('msg').textContent = 'Your browser blocked copying.'; }
});

// ---------- Explore roles ----------
function grid() {
  const sc = Object.fromEntries(ranked().map(x => [x.r.id, x.m]));
  const list = ROLES.slice().sort((a, b) => S.sort === 'name' ? a.name.localeCompare(b.name) : S.sort === 'pay' ? b.pay - a.pay : sc[b.id] - sc[a.id]);
  $('sortSel').value = S.sort;
  $('grid').innerHTML = list.map(r => `<button class="rc" data-role="${esc(r.id)}"><svg class="pyr" viewBox="-40 0 720 440" data-mini="${esc(r.id)}" aria-hidden="true"></svg><span class="h">${esc(r.name)}</span><span class="meta"><span>Pay ${dollars(r.pay)}</span><span>Match <b>${sc[r.id]}%</b></span></span></button>`).join('');
  document.querySelectorAll('#grid svg[data-mini]').forEach(s => pyr(s, byId(s.dataset.mini).v));
}
$('sortSel').addEventListener('change', e => { S.sort = e.target.value; save(); grid(); });

// ---------- Role page ----------
const dlg = $('dlg');
let openId = '';
function openRole(id) {
  const r = byId(id); if (r.id === 'me') return; openId = id;
  const s = shapeScore(ME(), r, S.payW);
  $('dN').textContent = r.name;
  $('dM').textContent = `Pay ${dollars(r.pay)} · ${s.m}% match with your shape`;
  $('dS').textContent = r.summary || ''; $('dD').textContent = r.day || ''; $('dR').textContent = r.routes || '';
  $('dP').setAttribute('aria-label', r.name + ' role shape');
  pyr($('dP'), r.v);
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
}
const closeDlg = () => { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); };
$('dX').addEventListener('click', closeDlg);
dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
$('dC').addEventListener('click', () => { S.cA = 'me'; S.cB = openId; save(); closeDlg(); location.hash = 'compare'; route(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-role]'); if (b) openRole(b.dataset.role); });
$('bestOpen').addEventListener('click', () => openRole(bestId));

// ---------- Compare ----------
function compare() {
  const opts = [{ id: 'me', name: 'My shape' }, ...ROLES];
  ['cA', 'cB'].forEach(k => { $(k).innerHTML = opts.map(o => `<option value="${esc(o.id)}"${o.id === S[k] ? ' selected' : ''}>${esc(o.name)}</option>`).join(''); });
  const A = byId(S.cA), B = byId(S.cB);
  pyr($('pA'), A.v); pyr($('pB'), B.v);
  $('nA').textContent = A.name; $('nB').textContent = B.name;
  $('kA').textContent = A.name; $('kB').textContent = B.name;
  $('cS').textContent = shapeScore(A, B, 0).m + '%';
  $('cGaps').innerHTML = LAYERS.slice().reverse().map(L => { const a = A.v[L.id], b = B.v[L.id]; return `<div class="gap"><div class="lab"><span>${esc(L.left)}</span><span>${esc(L.right)}</span></div><div class="trk"><i style="left:${Math.min(a, b)}%;width:${Math.abs(a - b)}%"></i><em style="left:${a}%"></em><s style="left:${b}%"></s></div></div>`; }).join('');
  $('cPay').textContent = `Pay: ${A.name} ${dollars(A.pay)}, ${B.name} ${dollars(B.pay)}. The similarity score compares the work only; pay is shown separately.`;
}
['cA', 'cB'].forEach(k => $(k).addEventListener('change', e => { S[k] = e.target.value; save(); compare(); }));

// ---------- routing ----------
const VIEWS = ['shape', 'roles', 'compare', 'about'];
function route() {
  const v = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'shape';
  VIEWS.forEach(x => { $('v-' + x).hidden = x !== v; });
  document.querySelectorAll('nav a').forEach(a => { if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  window.scrollTo(0, 0);
  if (v === 'roles') grid();
  if (v === 'compare') compare();
}
window.addEventListener('hashchange', route);

const up = /^(\d{4})-(\d{2})-(\d{2})$/.exec(CFG.updated || '');
if (up) { const t = 'Roles last updated ' + new Date(+up[1], up[2] - 1, +up[3]).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); $('upd').textContent = t; $('upd2').textContent = t; }

sliders(); drawMain(); results(); route();
}
