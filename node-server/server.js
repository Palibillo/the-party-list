// The Party List: one big screen hosts, phones join by QR. Run: npm start
const express = require('express');
const http = require('http');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { Server } = require('socket.io');
const QRCode = require('qrcode');
const { GAMES, close } = require('./games');
const C = require('./content');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 2e6 });
const PUB = path.join(__dirname, 'public');
app.use(express.static(PUB));
app.get('/health', (_, res) => res.send('ok'));
// Tells the TV which sound files exist, so missing ones are skipped quietly.
app.get('/api/audio', (_, res) => {
  const out = [], dir = path.join(PUB, 'audio');
  const walk = d => { try { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? walk(path.join(d, f.name)) : /\.(mp3|wav|ogg|m4a)$/i.test(f.name) && out.push(path.relative(dir, path.join(d, f.name)).split(path.sep).join('/')); } catch {} };
  walk(dir);
  res.json(out);
});

const PORT = process.env.PORT || 3000;
const SPEED = Number(process.env.PARTY_SPEED || 1); // >1 shortens every timer (testing)
const ms = s => Math.round((s * 1000) / SPEED);
const MAX_ROOM = 10;
const CANCEL = Symbol('cancel');
const rooms = new Map();
const LETTERS = 'BCDFGHJKLMNPQRSTVWXZ';
const COLORS = ['#ff3d7f', '#f5e663', '#4dd6c1', '#ff8a3d', '#8ec5ff', '#b6f06b', '#c9a7ff', '#ffffff', '#ff6b6b', '#6bffb8'];
const BOT_NAMES = ['Bot Bob', 'Bot Rita', 'Bot Zed', 'Bot Mo', 'Bot Lulu', 'Bot Kiki', 'Bot Sam'];
const GAME_LIST = Object.entries(GAMES).map(([id, x]) => ({ id, title: x.title, like: x.like, style: x.style, blurb: x.blurb, rules: x.rules, min: x.min, max: x.max }));

const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => LETTERS[crypto.randomInt(LETTERS.length)]).join(''); while (rooms.has(c)); return c; };
const pub = p => ({ id: p.id, name: p.name, color: p.color, avatar: p.avatar ?? null, score: p.score, connected: p.connected, bot: !!p.bot });
function originOf(socket) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/$/, '');
  const h = socket.handshake.headers;
  const proto = (h['x-forwarded-proto'] || '').split(',')[0] || (socket.handshake.secure ? 'https' : 'http');
  return `${proto}://${h['x-forwarded-host'] || h.host}`;
}

// ---------- step engine ----------
function step(room, screen, tasks, secs) {
  return new Promise(resolve => {
    clearTimeout(room.timer);
    const dur = secs ? ms(secs) : 0;
    const st = { id: ++room.seq, screen, tasks: tasks || {}, resp: {}, times: {}, start: Date.now(), dur, deadline: dur ? Date.now() + dur : 0, over: false };
    st.finish = () => { if (st.over) return; st.over = true; clearTimeout(room.timer); resolve(st); };
    room.cur = st;
    if (dur) room.timer = setTimeout(st.finish, dur);
    sync(room);
    runBots(room, st);
  });
}
function checkDone(room) {
  const st = room.cur;
  if (!st || st.over || !Object.keys(st.tasks).length) return;
  const need = room.players.filter(p => p.connected && st.tasks[p.id]?.length);
  if (need.length && need.every(p => st.tasks[p.id].every(t => st.resp[p.id]?.[t.id] !== undefined))) setTimeout(st.finish, 700);
}
function record(room, st, p, t, v) {
  (st.resp[p.id] ??= {})[t.id] = v;
  (st.times[p.id] ??= {})[t.id] = (Date.now() - st.start) / (st.dur || 1);
  sync(room); checkDone(room);
}
function ctx(room, tok) {
  const check = () => { if (room.token !== tok) throw CANCEL; };
  const g = {
    times: {},
    live: () => room.players.filter(p => p.connected),
    name: id => room.players.find(p => p.id === id)?.name || 'Someone',
    award: (id, pts) => { const p = room.players.find(x => x.id === id); if (p && pts) p.score += pts; },
    shuffle,
    pick(key, list, n) {
      const used = (room.used[key] ??= new Set());
      let idx = list.map((_, i) => i).filter(i => !used.has(i));
      if (idx.length < n) { used.clear(); idx = list.map((_, i) => i); }
      const out = shuffle(idx).slice(0, n);
      out.forEach(i => used.add(i));
      return out.map(i => list[i]);
    },
    async ask(screen, tasks, secs) { check(); const st = await step(room, { ...screen, asking: true }, tasks, secs); check(); g.times = st.times; return st.resp; },
    async show(screen, secs) {
      check();
      if (screen.kind === 'scores') {
        const r = [...room.players].sort((a, b) => b.score - a.score);
        const hot = hotPlayer(room, r);
        if (hot) screen = { ...screen, hot };
        if (r.length > 1 && r[0].score >= 1000 && r[0].score >= 2 * Math.max(1, r[1].score)) screen = { ...screen, meme: 'win', long: true, leader: r[0].name };
      }
      await step(room, screen, {}, secs); check();
    },
  };
  return g;
}
// who is on a hot streak: leading two scoreboards in a row, or the round's runaway top scorer
function hotPlayer(room, ranked) {
  const gains = room.players.map(p => ({ n: p.name, g: p.score - (room.snap?.[p.id] ?? 0) })).sort((a, b) => b.g - a.g);
  room.snap = Object.fromEntries(room.players.map(p => [p.id, p.score]));
  const lead = ranked.length > 1 && ranked[0].score > ranked[1].score && ranked[0].score > 0 ? ranked[0].name : null;
  room.leadRun = lead && lead === room.lastLead ? (room.leadRun || 1) + 1 : 1;
  room.lastLead = lead;
  if (lead && room.leadRun >= 2) return lead;
  if (gains.length > 1 && gains[0].g > 0 && gains[0].g >= 1.5 * Math.max(1, gains[1].g)) return gains[0].n;
  return null;
}
async function runGame(room) {
  cancel(room);
  const tok = room.token;
  const game = GAMES[room.game];
  room.players = room.players.filter(p => p.connected);
  room.players.forEach(p => (p.score = 0));
  room.snap = {}; room.lastLead = null; room.leadRun = 0;
  room.phase = 'play';
  const g = ctx(room, tok);
  try {
    await g.show({ kind: 'intro', idle: 'Eyes on the TV! The host is explaining how to play.' }, 70);
    await game.run(g);
    if (room.token !== tok) return;
    room.phase = 'end';
    clearTimeout(room.timer);
    const ranked = [...room.players].sort((a, b) => b.score - a.score), last = ranked[ranked.length - 1];
    room.cur = { id: ++room.seq, screen: { kind: 'end', cue: 'winner', vo: 'winner', hot: ranked[0]?.score > 0 ? ranked[0].name : null, loser: ranked.length > 1 && last.score < ranked[0].score ? last.name : null }, tasks: {}, resp: {}, over: true, deadline: 0 };
    sync(room);
  } catch (e) {
    if (e === CANCEL) return;
    console.error(e);
    room.phase = 'lobby'; room.cur = null; sync(room);
  }
}
function cancel(room) {
  room.token++;
  clearTimeout(room.timer);
  const c = room.cur;
  room.cur = null;
  if (c && !c.over) c.finish();
}

// ---------- test bots ----------
function botDrawing() {
  const col = ['#111', '#e63946', '#1d3557', '#2a9d8f', '#f4a261'];
  let paths = '';
  for (let i = 0; i < 4 + Math.random() * 4; i++) {
    let d = `M${40 + Math.random() * 220} ${40 + Math.random() * 220}`;
    for (let k = 0; k < 6; k++) d += ` Q${Math.random() * 300} ${Math.random() * 300} ${Math.random() * 300} ${Math.random() * 300}`;
    paths += `<path d="${d}" fill="none" stroke="${col[i % col.length]}" stroke-width="${4 + Math.random() * 6}" stroke-linecap="round"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#fff"/>${paths}</svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}
function botAnswer(t) {
  if (t.type === 'choose') return t.choices[crypto.randomInt(t.choices.length)].key;
  if (t.type === 'draw') return botDrawing();
  if (t.type === 'number') return Math.round(t.lo + Math.random() * (t.hi - t.lo));
  let s = C.botLines[crypto.randomInt(C.botLines.length)];
  if (t.reject && close(s, t.reject)) s = 'Probably a goat';
  return s.slice(0, t.max || 80);
}
function runBots(room, st) {
  for (const p of room.players.filter(x => x.bot)) {
    (st.tasks[p.id] || []).forEach((t, i) => setTimeout(() => {
      if (st.over || room.cur !== st || st.resp[p.id]?.[t.id] !== undefined) return;
      record(room, st, p, t, botAnswer(t));
    }, ms(1.5 + Math.random() * 5 + i * 2)));
  }
}

// ---------- views ----------
function hostView(room) {
  const st = room.cur, asking = !!(st && !st.over && Object.keys(st.tasks).length);
  return {
    role: 'host', code: room.code, joinUrl: room.joinUrl, qr: room.qr, phase: room.phase, game: room.game, games: GAME_LIST, step: st?.id || 0,
    left: st?.deadline ? Math.max(0, st.deadline - Date.now()) : 0, asking, screen: st?.screen || null,
    players: room.players.map(p => ({ ...pub(p), done: asking && st.tasks[p.id]?.length ? st.tasks[p.id].every(t => st.resp[p.id]?.[t.id] !== undefined) : null })),
  };
}
function playerView(room, p) {
  const st = room.cur;
  let task;
  if (room.phase === 'menu') task = { type: 'wait', msg: 'The host is picking a game...' };
  else if (room.phase === 'lobby') task = { type: 'lobby', players: room.players.map(pub), min: GAMES[room.game].min };
  else if (room.phase === 'end') { const r = [...room.players].sort((a, b) => b.score - a.score); task = { type: 'end', rank: r.findIndex(x => x.id === p.id) + 1, of: r.length }; }
  else {
    const ts = st && !st.over ? st.tasks[p.id] : null;
    const next = ts?.find(t => st.resp[p.id]?.[t.id] === undefined);
    if (next) { const { reject, rejectMsg, ...rest } = next; task = rest; }
    else if (ts?.length) task = { type: 'wait', msg: 'Locked in! Eyes on the big screen.' };
    else task = { type: 'wait', msg: st?.screen?.idle || 'Eyes on the big screen!' };
  }
  const people = room.players.filter(x => x.id !== p.id).map(x => ({ id: x.id, name: x.name, avatar: x.avatar ?? null }));
  return { role: 'player', code: room.code, phase: room.phase, game: room.game, me: pub(p), hostHere: !!room.host, task, step: st?.id || 0, people };
}
function sync(room) {
  if (room.host) io.to(room.host).emit('state', hostView(room));
  for (const p of room.players) {
    if (!p.socket) continue;
    const v = playerView(room, p), key = JSON.stringify(v);
    const left = room.cur?.deadline ? Math.max(0, room.cur.deadline - Date.now()) : 0;
    if (key === p.last && Math.abs(left - (p.lastLeft || 0)) < 3000) continue; // nothing new for this phone
    p.last = key; p.lastLeft = left;
    io.to(p.socket).emit('state', { ...v, left });
  }
}

// ---------- sockets ----------
io.on('connection', socket => {
  let room = null, player = null, isHost = false;
  const host = fn => (...a) => { if (isHost && room && room.host === socket.id) fn(...a); };

  socket.on('host:create', async (opts, cb) => {
    const want = String(opts?.code || '').toUpperCase();
    const code = /^[A-Z]{4}$/.test(want) && !rooms.has(want) ? want : newCode(), joinUrl = `${originOf(socket)}/?r=${code}`;
    room = { code, key: crypto.randomUUID(), host: socket.id, joinUrl, players: [], phase: 'menu', game: null, used: {}, cur: null, seq: 0, token: 0 };
    room.qr = await QRCode.toDataURL(joinUrl, { margin: 1, width: 480 });
    rooms.set(code, room); isHost = true;
    cb?.({ code, key: room.key });
    sync(room);
  });
  socket.on('host:resume', ({ code, key } = {}, cb) => {
    const r = rooms.get(String(code || '').toUpperCase());
    if (!r || r.key !== key) return cb?.({ ok: false });
    room = r; isHost = true; room.host = socket.id; clearTimeout(room.reaper);
    cb?.({ ok: true }); sync(room);
    room.players.forEach(p => p.sound && socket.emit('psound', { name: p.name, data: p.sound }));
  });
  socket.on('host:pick', host(id => { if (!GAMES[id]) return; cancel(room); room.game = id; room.phase = 'lobby'; sync(room); }));
  socket.on('host:menu', host(() => { cancel(room); room.phase = 'menu'; room.game = null; sync(room); }));
  socket.on('host:start', host(() => {
    if (!room.game || (room.phase !== 'lobby' && room.phase !== 'end')) return;
    if (room.players.filter(p => p.connected).length < GAMES[room.game].min) return;
    runGame(room);
  }));
  socket.on('host:skip', host(() => room.cur && !room.cur.over && room.cur.finish()));
  socket.on('host:bot', host(() => {
    if (room.phase === 'play' || room.players.length >= MAX_ROOM) return;
    const name = BOT_NAMES.find(n => !room.players.some(p => p.name === n));
    if (!name) return;
    const used = room.players.map(x => x.color);
    room.players.push({ id: 'bot-' + crypto.randomUUID(), name, bot: true, connected: true, score: 0, avatar: crypto.randomInt(12), color: COLORS.find(c => !used.includes(c)) || '#fff' });
    sync(room);
  }));
  socket.on('host:kick', host(pid => {
    const p = room.players.find(x => x.id === pid);
    if (!p) return;
    room.players = room.players.filter(x => x !== p);
    if (p.socket) io.to(p.socket).emit('kicked', 'The host removed you.');
    sync(room); checkDone(room);
  }));

  socket.on('player:join', ({ code, name, pid, avatar, sound } = {}, cb) => {
    const r = rooms.get(clean(code, 4).toUpperCase());
    if (!r) return cb?.({ ok: false, error: 'No game with that code. Check the big screen.' });
    pid = clean(pid, 64) || crypto.randomUUID();
    if (pid.startsWith('bot-')) pid = crypto.randomUUID();
    let p = r.players.find(x => x.id === pid);
    if (!p) {
      name = clean(name, 12);
      if (!name) return cb?.({ ok: false, error: 'Pick a name first.' });
      if (r.players.length >= MAX_ROOM) return cb?.({ ok: false, error: `Room is full (${MAX_ROOM} max).` });
      if (r.players.some(x => x.name.toLowerCase() === name.toLowerCase())) return cb?.({ ok: false, error: 'Someone already took that name.' });
      const used = r.players.map(x => x.color);
      p = { id: pid, name, score: 0, color: COLORS.find(c => !used.includes(c)) || '#fff' };
      r.players.push(p);
    }
    if (Number.isInteger(avatar) && ((avatar >= 0 && avatar < 12) || (avatar >= 1000 && avatar < 1900))) p.avatar = avatar;
    const snd = typeof sound === 'string' && /^data:audio\/[\w.+-]+(;[\w=.+-]+)*;base64,[A-Za-z0-9+/=]+$/.test(sound) && sound.length <= 90000 ? sound : null;
    if (snd !== (p.sound || null)) { p.sound = snd; if (r.host) io.to(r.host).emit('psound', { name: p.name, data: snd }); }
    if (p.socket && p.socket !== socket.id) io.to(p.socket).emit('kicked', 'Opened on another device.');
    p.socket = socket.id; p.connected = true; p.last = null;
    room = r; player = p;
    cb?.({ ok: true, pid, code: r.code });
    sync(r);
  });

  socket.on('player:input', ({ id, value, pid, code } = {}, cb) => {
    if (!player && typeof pid === 'string' && typeof code === 'string') { // phone reconnected and its answer beat the rejoin
      const r = rooms.get(code.toUpperCase()), p = r?.players.find(x => x.id === pid && !x.bot);
      if (p) { room = r; player = p; p.socket = socket.id; p.connected = true; p.last = null; sync(r); }
    }
    const st = room?.cur;
    if (!player || !st || st.over) return cb?.({ ok: false });
    const t = st.tasks[player.id]?.find(x => x.id === id);
    if (!t || st.resp[player.id]?.[id] !== undefined) return cb?.({ ok: false });
    let v = value;
    if (t.type === 'text') {
      v = clean(value, t.max || 80);
      if (!v) return cb?.({ ok: false, error: 'Type something first.' });
      if (t.reject && close(v, t.reject)) return cb?.({ ok: false, error: t.rejectMsg || 'Try something else.' });
    } else if (t.type === 'draw') {
      if (typeof v !== 'string' || v.length > 700000 || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v)) return cb?.({ ok: false, error: 'That drawing did not send. Try again.' });
    } else if (t.type === 'number') {
      v = Math.round(Number(value));
      if (!Number.isFinite(v) || v < -1e9 || v > 1e9) return cb?.({ ok: false, error: 'Enter a number.' });
    } else if (t.type === 'choose') {
      if (!t.choices.some(c => c.key === v)) return cb?.({ ok: false });
    } else return cb?.({ ok: false });
    cb?.({ ok: true });
    player.last = null;
    record(room, st, player, t, v);
  });

  const BOT_WHISPERS = ['Shhh! Your secret is safe with me.', 'Who, me? I saw nothing.', 'Deal. I am voting for you. Maybe.', 'Too late, I already told everyone.', 'Interesting... very interesting.'];
  socket.on('player:whisper', ({ to, text } = {}, cb) => {
    if (!player || !room) return cb?.({ ok: false });
    const now = Date.now();
    if (now - (player.lastW || 0) < 3500) return cb?.({ ok: false, error: 'Easy! One whisper every few seconds.' });
    const t = room.players.find(x => x.id === to);
    text = clean(text, 80);
    if (!t || t.id === player.id || !text) return cb?.({ ok: false, error: 'Pick someone and write a message.' });
    player.lastW = now;
    if (t.socket) io.to(t.socket).emit('whisper', { from: player.name, avatar: player.avatar ?? null, text });
    if (room.host) io.to(room.host).emit('whispered', { from: player.name, fa: player.avatar ?? null, to: t.name, ta: t.avatar ?? null });
    if (t.bot) { const me = player; setTimeout(() => { if (me.socket) io.to(me.socket).emit('whisper', { from: t.name, avatar: t.avatar ?? null, text: BOT_WHISPERS[crypto.randomInt(BOT_WHISPERS.length)] }); }, 1800 + crypto.randomInt(1500)); }
    cb?.({ ok: true });
  });

  socket.on('disconnect', () => {
    if (!room) return;
    if (isHost && room.host === socket.id) {
      room.host = null;
      const r = room;
      r.reaper = setTimeout(() => { cancel(r); rooms.delete(r.code); r.players.forEach(p => p.socket && io.to(p.socket).emit('kicked', 'The host closed the game.')); }, 10 * 60 * 1000);
      sync(room);
    } else if (player && player.socket === socket.id) {
      player.connected = false; player.socket = null;
      sync(room); checkDone(room);
    }
  });
});

server.listen(PORT, () => console.log(`The Party List is running on http://localhost:${PORT}`));
