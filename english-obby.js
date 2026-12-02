// ===== ENGLISH YEAR 1 OBBY =====
// Click the "Year 1" NPC in the English portal -> warp to this obby dimension.
// Every checkpoint island asks questions from one Year 1 unit; answering them opens the bridge to the next island.
// Needs english-bank.js (ENG_UNITS / ENG_BANK) and the obby physics in the main script.
const ENG_Q_PER_CP = 5;          // questions asked at each checkpoint (a unit has 10; change to 10 to ask all)
const ENG_DIM = 'engobby1';
const ENG_YEAR = 1;
const ENG_ISL = [
  { x: 0,   z: -3, y: 0.8,  cp: 0,  label: '🚩 START' },
  { x: -22, z: -3, y: 1.6,  cp: 1 },
  { x: -22, z: 9,  y: 2.4,  cp: 2 },
  { x: -4,  z: 9,  y: 3.2,  cp: 3 },
  { x: 14,  z: 9,  y: 4.0,  cp: 4 },
  { x: 32,  z: 9,  y: 4.8,  cp: 5 },
  { x: 32,  z: 21, y: 5.6,  cp: 6 },
  { x: 14,  z: 21, y: 6.4,  cp: 7 },
  { x: -4,  z: 21, y: 7.2,  cp: 8 },
  { x: -22, z: 21, y: 8.0,  cp: 9 },
  { x: -22, z: 32, y: 8.8,  cp: 10 },
  { x: -4,  z: 32, y: 9.6,  cp: 11 },
  { x: 14,  z: 32, y: 10.4, cp: 12, fin: true, label: '🏁 FINISH' }
];
const ENG_STAR_SLOT = 8;         // the "Year 1" NPC uses English quest slot idx 8 for stars
let eng = null;
let engGates = {};

// ---------- data ----------
function engYearUnits() {
  const idx = [];
  ENG_UNITS.forEach((u, i) => { if (u.y === ENG_YEAR) idx.push(i); });
  return idx;                    // unit indexes for Year 1 (Unit 1..9, Jolly Phonics, General)
}
function engPickQuestions(unitIdx) {
  const rows = ENG_BANK.filter(r => r[0] === unitIdx).slice();
  for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; }
  return rows.slice(0, ENG_Q_PER_CP);
}

// ---------- game logic (no UI) ----------
function engUnlockSection(k) {
  obby.plats.forEach(p => { if (p.sec === k && p.locked) { p.locked = false; p.mesh.visible = true; } });
  if (engGates[k]) { engGates[k].visible = false; }
}
function engUnitDone(k, mistakes) {
  if (!eng || eng.cleared[k]) return { xp: 0 };
  eng.cleared[k] = true; eng.mistakes += mistakes;
  S.engObby = S.engObby || { y1: { units: {}, done: false } };
  let xp = 0;
  if (!S.engObby.y1.units[k]) { S.engObby.y1.units[k] = 1; xp = 20 + (mistakes === 0 ? 10 : 0); S.xp += xp; }
  save(); hud(); pushState(true);
  engUnlockSection(k);
  return { xp };
}
function engTotalCleared() { return eng ? Object.keys(eng.cleared).length : 0; }
function engOnCheckpoint(p) {
  if (p.cp === 0) { say('🚩 Welcome! Reach each ⭐ island and answer the questions to open the bridge.', 4500); return; }
  if (p.fin) return;
  say('📍 Checkpoint ' + p.cp + '! Answer the questions to open the bridge.', 2500);
  engOpenQuiz(p.cp);
}
function engFinish() {
  const o = obby; if (o.done || !eng) return;
  if (engTotalCleared() < ENG_ISL.length - 2) return;     // all checkpoints must be cleared
  o.done = true; o.doneAt = Date.now();
  const m = eng.mistakes, st = m <= 5 ? 3 : m <= 15 ? 2 : 1;
  const prev = S.stars[ENG_STAR_SLOT] || 0;
  S.stars[ENG_STAR_SLOT] = Math.max(prev, st);
  if (!S.questLastXpAt) S.questLastXpAt = {};
  const now = Date.now();
  let bonus = 0;
  if (prev === 0) { bonus = 210 + st * 30; S.questLastXpAt[ENG_STAR_SLOT] = now; }
  else if (st > prev) { bonus = (st - prev) * 60; S.questLastXpAt[ENG_STAR_SLOT] = now; }
  else if (now - (S.questLastXpAt[ENG_STAR_SLOT] || 0) >= 90000) { bonus = 35; S.questLastXpAt[ENG_STAR_SLOT] = now; }
  S.xp += bonus;
  S.engObby = S.engObby || { y1: { units: {}, done: false } };
  S.engObby.y1.done = true;
  S.hp = 100; save(); hud(); pushState(true); obbyHud();
  const secs = Math.floor((o.doneAt - (o.t0 || o.doneAt)) / 1000), tm = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
  sendChat('🏁 Finished the English Year 1 Obby (' + st + '/3 stars) in ' + tm + '!', true);
  engShowFinish(st, bonus, m, tm);
}

// ---------- UI ----------
function engHeader(k) {
  const u = ENG_UNITS[engYearUnits()[k - 1]];
  return '<div style="font-size:0.75em;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#f472b6">📚 English Year 1 · ' + esc(u.u) + '</div>';
}
function engOpenQuiz(k) {
  if (eng.cleared[k]) return;
  const unitIdx = engYearUnits()[k - 1];
  eng.cur = { k, unitIdx, qs: engPickQuestions(unitIdx), qi: 0, m: 0 };
  $('#dlg').style.display = 'flex';
  engRenderQ();
}
function engRenderQ() {
  const c = eng.cur, pn = $('#pn'), q = c.qs[c.qi];
  const dots = c.qs.map((_, i) => '<i class="' + (i < c.qi ? 'ok' : i === c.qi ? 'on' : '') + '"></i>').join('');
  const opts = shuf([q[2], q[3], q[4]]);
  pn.innerHTML = engHeader(c.k) + '<div class="steps">' + dots + '</div><div class="q" style="font-size:1.12em;margin:12px 0">' + esc(q[1]) + '</div>' +
    opts.map((o, j) => '<button class="opt" data-j="' + j + '">' + esc(o.t) + '</button>').join('') + '<div class="fb" id="eng-fb"></div>';
  let wrong = 0;
  pn.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
    const ch = opts[btn.dataset.j];
    if (ch.ok) {
      pn.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (opts[b.dataset.j].ok) b.classList.add('ok'); });
      c.qi++;
      if (c.qi >= c.qs.length) setTimeout(() => engQuizDone(c), 350);
      else setTimeout(engRenderQ, 450);
    } else {
      btn.disabled = true; btn.classList.add('bad'); c.m++; wrong++;
      $('#eng-fb').innerHTML = '🙂 Not quite. Try again!' + (wrong >= 2 ? '<br><small>💡 Skill: ' + esc(ENG_UNITS[c.unitIdx].f) + '</small>' : '');
    }
  });
}
function engQuizDone(c) {
  const r = engUnitDone(c.k, c.m), pn = $('#pn');
  pn.innerHTML = engHeader(c.k) + '<h2>✅ Checkpoint cleared!</h2><p>Mistakes: <b>' + c.m + '</b>' + (r.xp ? ' · <b>+' + r.xp + ' XP</b>' : ' <small style="color:#a5b4fc">(XP only the first time)</small>') + '</p><p>🌉 The bridge is open! Jump to the next island.</p><button class="btn" id="eng-go">Let\'s jump!</button>';
  $('#eng-go').onclick = () => { $('#dlg').style.display = 'none'; eng.cur = null; obbyHud(); };
  obbyHud();
}
function engShowFinish(st, bonus, mistakes, tm) {
  const pn = $('#pn'); $('#dlg').style.display = 'flex';
  pn.innerHTML = '<h2>🏆 Year 1 Obby Complete!</h2><div>' + star(st) + '</div><p>Time <b>' + tm + '</b> · Wrong answers <b>' + mistakes + '</b> · <b>+' + bonus + ' XP</b></p>' +
    '<div class="row" style="gap:8px;margin-top:12px"><button class="btn" id="eng-again" style="background:#0284c7">Play Again</button><button class="btn" id="eng-back">Back to English Portal</button></div>';
  $('#eng-again').onclick = () => { $('#dlg').style.display = 'none'; engRebuild(); };
  $('#eng-back').onclick = () => { $('#dlg').style.display = 'none'; enterDimension('english'); };
}
function engHudText() {
  const o = obby, secs = o.t0 ? Math.floor(((o.done ? o.doneAt : Date.now()) - o.t0) / 1000) : 0;
  return '🧗 Year 1 Obby · ✅ ' + engTotalCleared() + '/' + (ENG_ISL.length - 2) + ' · 💫 ' + o.falls + ' · ⏱ ' + Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
}

// ---------- world ----------
function engBuildCourse() {
  if (obby.group) worldGroup.remove(obby.group);
  const g = new THREE.Group(); obby.group = g; worldGroup.add(g); obby.plats = []; engGates = {};
  const add = (x, z, y, hw, hd, col, extra) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(hw * 2, 0.6, hd * 2), new THREE.MeshLambertMaterial({ color: col }));
    m.position.set(x, y - 0.3, z); g.add(m);
    const p = Object.assign({ x, z, y, hw, hd, mesh: m }, extra || {});
    obby.plats.push(p); return p;
  };
  const voidFloor = new THREE.Mesh(new THREE.PlaneGeometry(120, 100), new THREE.MeshBasicMaterial({ color: 0x2e1065 }));
  voidFloor.rotation.x = -Math.PI / 2; voidFloor.position.set(0, -0.4, 10); g.add(voidFloor);
  const lava = new THREE.Mesh(new THREE.PlaneGeometry(80, 44), new THREE.MeshBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0.25 }));
  lava.rotation.x = -Math.PI / 2; lava.position.set(0, 0.08, 15); g.add(lava);
  const safe = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), new THREE.MeshLambertMaterial({ color: 0x86efac }));
  safe.rotation.x = -Math.PI / 2; safe.position.set(0, 0.02, -26.4); g.add(safe);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(76, 0.12, 0.35), new THREE.MeshBasicMaterial({ color: 0xff2d55 }));
  bar.position.set(0, 0.1, -6.4); g.add(bar);
  const units = engYearUnits();
  ENG_ISL.forEach(i => {
    i.hw = 3.5; i.hd = 3.5;
    const col = i.fin ? 0xf59e0b : i.cp === 0 ? 0x22d3ee : (i.cp % 2 ? 0xf9a8d4 : 0xfde047);
    i.p = add(i.x, i.z, i.y, i.hw, i.hd, col, { cp: i.cp, fin: i.fin });
    const u = i.cp >= 1 && !i.fin ? ENG_UNITS[units[i.cp - 1]].u : '';
    const text = i.label || ('📍 ' + u);
    const sp = makeTextSprite(text, 'rgba(15,23,42,0.88)', '#fde047', 512, 100, 'bold 40px Fredoka, sans-serif');
    sp.position.set(i.x, i.y + 6, i.z); g.add(sp);
  });
  for (let k = 0; k < ENG_ISL.length - 1; k++) {
    obbyConnect(ENG_ISL[k], ENG_ISL[k + 1], k, true, (x, z, y, hw, hd, col, extra) => {
      const p = add(x, z, y, hw, hd, col, Object.assign({ sec: k, locked: k > 0 }, extra));
      if (k > 0) p.mesh.visible = false;
      return p;
    });
    if (k > 0) {                                  // glowing gate on the edge of island k that blocks the way to k+1
      const A = ENG_ISL[k], B = ENG_ISL[k + 1], ux = B.x - A.x, uz = B.z - A.z;
      const horiz = Math.abs(ux) > Math.abs(uz);
      const gate = new THREE.Mesh(horiz ? new THREE.BoxGeometry(0.3, 3.2, 7) : new THREE.BoxGeometry(7, 3.2, 0.3), new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.38 }));
      gate.position.set(A.x + (horiz ? Math.sign(ux) * 3.3 : 0), A.y + 1.6, A.z + (horiz ? 0 : Math.sign(uz) * 3.3));
      g.add(gate); engGates[k] = gate;
    }
  }
  const F = ENG_ISL[ENG_ISL.length - 1];
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 1.6, 12), new THREE.MeshLambertMaterial({ color: 0xfacc15 }));
  cup.position.set(F.x + 1.8, F.y + 0.8, F.z); g.add(cup);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 10), new THREE.MeshLambertMaterial({ color: 0xfde047 }));
  ball.position.set(F.x + 1.8, F.y + 2.2, F.z); g.add(ball);
}
function engResetRun() {
  eng = { cleared: {}, mistakes: 0, cur: null };
  Object.assign(obby, { cp: -1, falls: 0, t0: 0, done: false, air: false, vy: 0, stand: null, buf: 0, coy: 0 });
}
function engRebuild() {
  engResetRun(); engBuildCourse();
  P.x = 0; P.z = -12; P.y = 0; P.tx = 0; P.tz = -12; P.pend = null;
  obbyHud();
}
function setupEngObby() {
  const old = document.getElementById('ob-ui'); if (old) old.remove();
  sc.background = new THREE.Color(0x4c1d95); sc.fog = new THREE.Fog(0x4c1d95, 60, 150);
  obby.on = true; obby.mode = 'easy'; obby.safeZ = -6.4; obby.isl = ENG_ISL;
  obby.onCp = engOnCheckpoint; obby.onFin = engFinish; obby.hudText = engHudText;
  engResetRun(); engBuildCourse();
  camYaw = Math.PI; camRot = 0;
  if (!document.getElementById('ob-css')) {
    const st = document.createElement('style'); st.id = 'ob-css';
    st.textContent = '#ob-jump{position:absolute;right:.8em;bottom:12em;width:5em;height:5em;border-radius:50%;border:2.5px solid #fff;background:radial-gradient(circle at 35% 30%,#22d3ee,#0369a1);color:#fff;font-size:1em;font-weight:800;z-index:5;pointer-events:auto;box-shadow:0 0 16px rgba(34,211,238,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;touch-action:none}#ob-jump em{font-style:normal;font-size:.62em;letter-spacing:.05em}#ob-info{position:absolute;left:50%;bottom:6.6em;transform:translateX(-50%);display:flex;gap:.6em;align-items:center;padding:.35em .8em;border-radius:99px;background:rgba(15,23,42,.82);border:1.5px solid rgba(34,211,238,.6);color:#fff;font-size:.82em;font-weight:700;z-index:5;pointer-events:auto;white-space:nowrap}#ob-mode{border:0;border-radius:99px;padding:.25em .7em;font-weight:800;color:#fff}.ob-r{border:0;background:rgba(255,255,255,.18);color:#fff;border-radius:50%;width:2em;height:2em;font-size:1em;touch-action:none}';
    document.head.appendChild(st);
  }
  const ui = document.createElement('div'); ui.id = 'ob-ui';
  ui.innerHTML = '<button id="ob-jump">⬆<em>JUMP</em></button><div id="ob-info"><button class="ob-r" id="ob-rl">⟲</button><span id="ob-txt"></span><button class="ob-r" id="ob-rr">⟳</button></div>';
  stg.appendChild(ui);
  document.getElementById('ob-jump').addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); obby.buf = 0.14; });
  [['ob-rl', -1], ['ob-rr', 1]].forEach(([id, d]) => {
    const b = document.getElementById(id);
    b.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); camRot = d; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { camRot = 0; }));
  });
  if (!obby.keyBound) {
    obby.keyBound = true;
    addEventListener('keydown', e => {
      if (!obby.on || e.key !== ' ') return;
      const a = document.activeElement;
      if (a && (a.id === 'chat-in' || a.id === 'ni')) return;
      obby.buf = 0.14;
    });
  }
  obbyHud();
  say('🧗 English Year 1 Obby! Jump to each island and answer the questions to open the bridge.', 5000);
}

// ---------- hooks into the main game ----------
(function engHooks() {
  DIMS[ENG_DIM] = { name: 'English Year 1 Obby', icon: '🧗', color: '#f472b6' };
  if (typeof NO_DRONE_DIMS !== 'undefined' && !NO_DRONE_DIMS.includes(ENG_DIM)) NO_DRONE_DIMS.push(ENG_DIM);
  const npc = C.find(q => q.idx === ENG_STAR_SLOT);
  if (npc) Object.assign(npc, { yearObby: ENG_DIM, n: 'Year 1', sg: 'YEAR 1 OBBY', t: 'English Year 1 Obby' });
  const prev = window.buildWorldForDimension;
  window.buildWorldForDimension = function (dimKey) {
    prev.apply(this, arguments);
    if (dimKey === ENG_DIM) { try { setupEngObby(); } catch (e) { console.warn('English obby failed', e); } }
  };
})();
function enterEngObby() {
  if (typeof ENG_BANK === 'undefined') { say('⚠️ english-bank.js is missing!', 4000); return; }
  enterDimension(ENG_DIM);
}
