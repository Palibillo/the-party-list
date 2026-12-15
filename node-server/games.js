// The nine Party List games. Each `run(g)` is a script of steps:
//   await g.ask(screen, tasksByPlayerId, seconds) -> answers  (phones get tasks)
//   await g.show(screen, seconds)                             (big screen only)
// A screen's `cue` / `vo` names a sound file the TV plays (see AUDIO-GUIDE.md).
const C = require('./content');

const norm = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/^(a|an|the) /, '').replace(/\s+/g, ' ').trim();
const stem = s => norm(s).replace(/(es|s)$/, '');
function close(a, b) {
  a = norm(a); b = norm(b);
  if (!a || !b) return false;
  if (a === b || stem(a) === stem(b)) return true;
  return Math.min(a.length, b.length) > 3 && (a.includes(b) || b.includes(a));
}
const answersFor = (resp, tid) => Object.fromEntries(Object.entries(resp).filter(([, v]) => v[tid] !== undefined).map(([k, v]) => [k, v[tid]]));
const votersOf = (votes, key) => Object.keys(votes).filter(v => votes[v] === key);
const each = (players, make) => Object.fromEntries(players.map(p => [p.id, make(p)]).filter(([, t]) => t && t.length));

// Shared: a "write something, then vote on the best" round (Zinger final, Dream Dictionary)
async function writeAndVote(g, { prompt, title, sub, label, voteLabel, max = 80, secs = 60, perVote = 200, cueWin = 'reveal', vo = null }) {
  const resp = await g.ask({ kind: 'title', title, prompt, sub, vo }, each(g.live(), () => [{ id: 'w', type: 'text', prompt, label, max }]), secs);
  const ans = g.shuffle(Object.entries(answersFor(resp, 'w')).map(([key, text]) => ({ key, text })));
  if (ans.length < 2) return g.show({ kind: 'title', title: 'Not enough answers', sub: 'Moving on...' }, 3);
  const votes = answersFor(await g.ask({ kind: 'vote', prompt, items: ans.map(a => ({ text: a.text })), sub: voteLabel },
    each(g.live(), p => { const ch = ans.filter(a => a.key !== p.id); return ch.length ? [{ id: 'v', type: 'choose', prompt, label: voteLabel, choices: ch }] : null; }), 25), 'v');
  const top = Math.max(0, ...ans.map(a => votersOf(votes, a.key).length));
  const items = ans.map(a => {
    const vs = votersOf(votes, a.key), pts = vs.length * perVote + (top && vs.length === top ? perVote : 0);
    g.award(a.key, pts);
    return { text: a.text, owner: g.name(a.key), votes: vs.map(g.name), pts, win: top > 0 && vs.length === top };
  }).sort((a, b) => b.votes.length - a.votes.length);
  await g.show({ kind: 'reveal', prompt, items, cue: cueWin, meme: top > 0 && items[0].votes.length === Object.keys(votes).length && Object.keys(votes).length > 1 ? 'win' : null }, 9);
}

// Shared: "write a fake answer, then find the truth" (Bluff Box, Doodle Decoy)
async function bluffRound(g, { prompt, image, truth, mult = 1, writers, choosers, artist, writeLabel, writeSub }) {
  const resp = await g.ask({ kind: image ? 'vote' : 'title', prompt, image, items: [], sub: writeSub, idle: 'This one is yours. Stay calm.' },
    each(writers, () => [{ id: 'lie', type: 'text', prompt, image, max: 45, label: writeLabel, reject: truth, rejectMsg: "That's the real answer (or too close). Write a lie!" }]), 50);
  const opts = [];
  for (const [pid, text] of Object.entries(answersFor(resp, 'lie'))) {
    const same = opts.find(o => norm(o.text) === norm(text));
    same ? same.owners.push(pid) : opts.push({ text, owners: [pid] });
  }
  opts.push({ text: truth, owners: [], truth: true });
  const list = g.shuffle(opts).map((o, i) => ({ ...o, key: 'o' + i }));
  const votes = answersFor(await g.ask({ kind: 'vote', prompt, image, layout: 'list', items: list.map(o => ({ text: o.text })), sub: 'Find the truth on your phone', idle: 'Watch them squirm.' },
    each(choosers, p => [{ id: 'v', type: 'choose', prompt, image, label: 'Which one is real?', choices: list.filter(o => !o.owners.includes(p.id)).map(o => ({ key: o.key, text: o.text })) }]), 25), 'v');
  let fooled = 0;
  const items = list.map(o => {
    const vs = votersOf(votes, o.key);
    if (o.truth) {
      vs.forEach(v => g.award(v, 500 * mult));
      if (artist) g.award(artist, vs.length * 500 * mult);
      return { text: o.text, tag: 'THE TRUTH', votes: vs.map(g.name), pts: vs.length ? 500 * mult : 0, win: true, note: artist ? `${g.name(artist)} drew it` : null };
    }
    fooled += vs.length;
    const pts = vs.length * 250 * mult;
    o.owners.forEach(ow => g.award(ow, pts));
    return { text: o.text, tag: 'LIE', owner: o.owners.map(g.name).join(' & '), votes: vs.map(g.name), pts };
  }).sort((a, b) => (a.win ? 1 : 0) - (b.win ? 1 : 0) || b.votes.length - a.votes.length);
  const found = items.find(x => x.win)?.votes.length || 0;
  await g.show({ kind: 'reveal', prompt, image, layout: 'list', items, cue: fooled ? 'fooled' : 'truth', meme: !found ? 'fail' : fooled >= 2 ? 'boom' : null }, 10);
}

const GAMES = {
  zinger: {
    title: 'Zinger', like: 'Quiplash', style: 'Neo-Brutalism', min: 3, max: 8,
    blurb: 'Two players, one prompt. Funniest answer wins the room.',
    rules: 'You get two prompts. Write the funniest answer you can. Your answer goes head to head against another player, and everyone else votes. Win every vote for a ZINGER bonus.',
    async run(g) {
      for (let r = 1; r <= 2; r++) {
        const ps = g.shuffle(g.live());
        const texts = g.pick('zinger', C.zinger, ps.length);
        const qs = ps.map((p, i) => ({ id: 'q' + i, text: texts[i], authors: [p.id, ps[(i + 1) % ps.length].id] }));
        const tasks = {};
        qs.forEach(q => q.authors.forEach(a => { const l = (tasks[a] ??= []); l.push({ id: q.id, type: 'text', prompt: q.text, max: 80, label: `Prompt ${l.length + 1} of 2` }); }));
        const resp = await g.ask({ kind: 'title', title: r === 1 ? 'Phones out!' : 'Round 2: double points', sub: `Answer your two prompts. Each vote is worth ${100 * r}.`, vo: r === 2 ? 'round2' : null }, tasks, 90);
        for (const q of qs) {
          const ans = q.authors.filter(a => resp[a]?.[q.id]).map(a => ({ key: a, text: resp[a][q.id] }));
          if (!ans.length) continue;
          let votes = {};
          if (ans.length === 2) {
            votes = answersFor(await g.ask({ kind: 'vote', prompt: q.text, layout: 'duel', items: ans.map(a => ({ text: a.text })), sub: 'Vote for the funnier one', idle: "That's your answer up there. Look innocent." },
              each(g.live().filter(p => !q.authors.includes(p.id)), () => [{ id: 'v', type: 'choose', prompt: q.text, label: 'Which is funnier?', choices: ans }]), 20), 'v');
          }
          const total = Object.keys(votes).length;
          let banner = null;
          const items = ans.map(a => {
            const vs = votersOf(votes, a.key);
            let pts = vs.length * 100 * r;
            if (ans.length === 1) pts += 100 * r;
            else if (total && vs.length === total) { pts += 100 * r; banner = 'ZINGER! Clean sweep'; }
            g.award(a.key, pts);
            return { text: a.text, owner: g.name(a.key), votes: vs.map(g.name), pts, win: total > 0 && vs.length === total, tag: ans.length === 1 ? 'Wins by forfeit' : null };
          });
          await g.show({ kind: 'reveal', prompt: q.text, layout: ans.length === 2 ? 'duel' : null, items, banner, cue: banner ? 'zinger' : 'reveal', meme: banner ? 'boom' : (total > 1 && items.some(x => !x.votes.length) ? 'fail' : null) }, 7);
        }
        await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
      const [prompt] = g.pick('zingerFinal', C.zingerFinal, 1);
      await writeAndVote(g, { prompt, title: 'Final round', sub: 'Everyone answers the same prompt. Votes are worth 300.', label: 'Final prompt', voteLabel: 'Vote for your favourite', perVote: 300, cueWin: 'zinger', vo: 'final' });
    },
  },

  bluff: {
    title: 'Bluff Box', like: 'Fibbage', style: 'Y2K', min: 3, max: 8,
    blurb: 'Weird true facts. Write a lie so good your friends pick it.',
    rules: 'You will see a strange fact with a missing word. Write a fake answer that sounds real. Then find the truth among everyone\'s lies. Finding the truth scores, and fooling your friends scores too.',
    async run(g) {
      const facts = g.pick('bluff', C.bluff, 6);
      for (const [i, f] of facts.entries()) {
        if (i === 3) { await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10); await g.show({ kind: 'title', title: 'Round 2', sub: 'Everything is worth double now.', vo: 'round2' }, 4); }
        const live = g.live();
        await bluffRound(g, { prompt: f.q, truth: f.a, mult: i < 3 ? 1 : 2, writers: live, choosers: live, writeLabel: 'Write a lie that sounds true', writeSub: 'Write a believable lie on your phone' });
      }
    },
  },

  doodle: {
    title: 'Doodle Decoy', like: 'Drawful', style: 'Scrapbook', min: 3, max: 8,
    blurb: 'Draw a weird prompt. Everyone else invents a fake title.',
    rules: 'Everyone secretly gets something strange to draw. Then, for each drawing, write a fake title to fool the others. Finally, find the real title. The artist scores when people find the truth.',
    async run(g) {
      const rounds = g.live().length <= 4 ? 2 : 1;
      for (let r = 1; r <= rounds; r++) {
        const ps = g.live();
        const prompts = g.pick('doodle', C.doodle, ps.length);
        const resp = await g.ask({ kind: 'title', title: r === 1 ? 'Draw your secret prompt' : 'Round 2: draw again', sub: "Check your phone. Don't let anyone see it!", vo: 'draw' },
          each(ps, p => [{ id: 'd', type: 'draw', prompt: prompts[ps.indexOf(p)], label: 'Draw this. No words or letters!' }]), 80);
        const drawings = g.shuffle(ps.filter(p => resp[p.id]?.d).map(p => ({ pid: p.id, img: resp[p.id].d, truth: prompts[ps.indexOf(p)] })));
        for (const d of drawings) {
          const others = g.live().filter(p => p.id !== d.pid);
          await bluffRound(g, { prompt: 'What is this drawing?', image: d.img, truth: d.truth, artist: d.pid, writers: others, choosers: others, writeLabel: 'Write a fake title', writeSub: 'Write a title that will fool everyone' });
        }
        await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  sketchy: {
    title: 'Sketchy Suspects', like: 'Weapons Drawn', style: 'Cybercore', min: 3, max: 8,
    blurb: 'Draw the murder weapon, hide your secret letter, dodge the detectives.',
    rules: 'You get a secret signature letter from your name. Draw your weapons and hide that letter somewhere inside each drawing. Then crimes happen. Study each weapon and accuse who drew it. Catch culprits to score, or escape to score.',
    async run(g) {
      const ps = g.live();
      const letter = {};
      ps.forEach(p => { const ls = [...p.name.toUpperCase().replace(/[^A-Z]/g, '')]; letter[p.id] = ls.length ? ls[Math.floor(Math.random() * ls.length)] : 'X'; });
      const per = ps.length <= 4 ? 2 : 1;
      const weapons = g.pick('weapons', C.weapons, ps.length * per);
      const jobs = [];
      ps.forEach((p, i) => { for (let j = 0; j < per; j++) jobs.push({ pid: p.id, tid: 'w' + j, weapon: weapons[i * per + j] }); });
      const tasks = {};
      jobs.forEach((j, n) => (tasks[j.pid] ??= []).push({ id: j.tid, type: 'draw', prompt: `Draw ${j.weapon}`, label: `Hide your letter "${letter[j.pid]}" in this drawing${per > 1 ? ` (weapon ${j.tid === 'w0' ? 1 : 2} of 2)` : ''}`, letter: letter[j.pid] }));
      const resp = await g.ask({ kind: 'title', title: 'Arm yourselves', sub: 'Draw your weapons on your phone. Each one must secretly contain your signature letter.', vo: 'draw' }, tasks, 110);
      const cases = g.shuffle(jobs.filter(j => resp[j.pid]?.[j.tid])).slice(0, 8);
      for (const [i, c] of cases.entries()) {
        const victims = ps.filter(p => p.id !== c.pid);
        const victim = victims[Math.floor(Math.random() * victims.length)];
        const scene = C.scenes[Math.floor(Math.random() * C.scenes.length)];
        const img = resp[c.pid][c.tid];
        const prompt = `${victim.name} ${scene}. The weapon: ${c.weapon}.`;
        const votes = answersFor(await g.ask({ kind: 'vote', title: `Case file #${i + 1}`, prompt, image: img, items: [], sub: 'Who drew this weapon? Hunt for the hidden letter.', idle: 'You did this. Act natural.', cue: 'case' },
          each(g.live().filter(p => p.id !== c.pid), p => [{ id: 'g', type: 'choose', prompt: 'Who drew this weapon?', image: img, label: 'Find the hidden letter. Accuse someone.', choices: ps.filter(x => x.id !== p.id).map(x => ({ key: x.id, text: x.name })) }]), 35), 'g');
        const right = votersOf(votes, c.pid), wrong = Object.keys(votes).length - right.length;
        right.forEach(v => g.award(v, 300));
        g.award(c.pid, wrong * 150);
        const accused = [...new Set(Object.values(votes))];
        if (!accused.includes(c.pid)) accused.push(c.pid);
        const items = accused.map(k => ({ text: g.name(k), tag: k === c.pid ? `GUILTY · letter ${letter[c.pid]}` : 'Innocent', votes: votersOf(votes, k).map(g.name), win: k === c.pid, pts: k === c.pid ? wrong * 150 : 0 }))
          .sort((a, b) => (b.win ? 1 : 0) - (a.win ? 1 : 0));
        await g.show({ kind: 'reveal', title: `Case file #${i + 1}`, prompt, image: img, layout: 'list', items, banner: right.length ? `${right.length} detective${right.length > 1 ? 's' : ''} cracked it` : 'The culprit got away!', cue: right.length ? 'caught' : 'fooled', meme: !right.length ? 'fail' : !wrong && right.length > 1 ? 'boom' : null }, 8);
        if (i === 3 && cases.length > 5) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  likely: {
    title: 'Most Likely', like: 'Who\'s most likely to...', style: 'Claymorphism', min: 3, max: 10,
    blurb: 'Vote on which friend is most likely to... and match the crowd.',
    rules: 'A question appears: who is most likely to do something? Vote for any player, even yourself. You score if you vote with the majority, and the winner of each question gets a little crown bonus.',
    async run(g) {
      const qs = g.pick('likely', C.likely, 8);
      for (const [i, q] of qs.entries()) {
        const ps = g.live();
        const prompt = `Who is most likely ${q}?`;
        const votes = answersFor(await g.ask({ kind: 'title', title: prompt, big: true, sub: 'Vote on your phone. Match the majority to score.' },
          each(ps, () => [{ id: 'v', type: 'choose', prompt, label: 'Yourself counts too', choices: ps.map(x => ({ key: x.id, text: x.name })) }]), 20), 'v');
        const counts = {};
        Object.values(votes).forEach(k => (counts[k] = (counts[k] || 0) + 1));
        const top = Math.max(0, ...Object.values(counts));
        const winners = Object.keys(counts).filter(k => counts[k] === top);
        Object.keys(votes).forEach(v => winners.includes(votes[v]) && g.award(v, 200));
        winners.forEach(w => g.award(w, 100));
        const items = Object.keys(counts).map(k => ({ text: g.name(k), votes: votersOf(votes, k).map(g.name), win: winners.includes(k), pts: winners.includes(k) ? 100 : 0 })).sort((a, b) => b.votes.length - a.votes.length);
        await g.show({ kind: 'reveal', prompt, items, banner: winners.length ? `${winners.map(g.name).join(' & ')}, it's you!` : 'Nobody voted?!', cue: 'drumroll', meme: winners.length === 1 && top === Object.keys(votes).length && top > 2 ? 'boom' : null }, 7);
        if (i === 3) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  split: {
    title: 'Split Decision', like: 'Split the Room', style: 'Synthwave', min: 3, max: 8,
    blurb: 'Finish a dilemma so the room splits exactly in half.',
    rules: 'You get a "would you take it?" scenario with a blank. Fill it so that exactly half the room says yes and half says no. The closer to a perfect split, the more points you get.',
    async run(g) {
      for (let r = 1; r <= 2; r++) {
        const ps = g.live();
        const ts = g.pick('split', C.split, ps.length);
        const resp = await g.ask({ kind: 'title', title: r === 1 ? 'Split the room' : 'Round 2: double points', sub: 'Finish your scenario on your phone. Aim for a perfect 50/50.', vo: r === 2 ? 'round2' : null },
          each(ps, p => [{ id: 's', type: 'text', prompt: ts[ps.indexOf(p)], label: 'Make it a tough call', max: 70 }]), 75);
        for (const [i, p] of ps.entries()) {
          const fill = resp[p.id]?.s;
          if (!fill) continue;
          const full = ts[i].replace('____', fill);
          const votes = answersFor(await g.ask({ kind: 'title', title: full, big: true, sub: 'Would you take the deal? Vote on your phone.', idle: 'Your scenario. Fingers crossed for a split.' },
            each(g.live().filter(x => x.id !== p.id), () => [{ id: 'v', type: 'choose', prompt: full, label: 'Would you take it?', choices: [{ key: 'y', text: 'Yes, deal!' }, { key: 'n', text: 'No way' }] }]), 20), 'v');
          const yes = votersOf(votes, 'y').length, no = votersOf(votes, 'n').length, tot = yes + no;
          const pts = tot ? Math.round((1000 * r * (1 - Math.abs(yes - no) / tot)) / 50) * 50 : 0;
          g.award(p.id, pts);
          const perfect = tot > 1 && yes === no;
          await g.show({ kind: 'reveal', prompt: full, items: [{ text: `${yes} yes · ${no} no`, owner: p.name, pts, bar: { yes, no }, votes: [], win: perfect }], banner: perfect ? 'Perfect split!' : null, cue: perfect ? 'split' : 'reveal', meme: perfect ? 'win' : tot > 1 && !pts ? 'fail' : null }, 6);
        }
        await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  quiz: {
    title: 'Quiz Quest', like: 'Trivia showdown', style: 'Pixel Art', min: 1, max: 10,
    blurb: 'Ten fast trivia questions. Speed counts.',
    rules: 'Ten questions that get harder as you go: easy, then medium, then hard. Pick the right answer on your phone. Harder questions score more, and faster answers earn a bonus.',
    async run(g) {
      const LV = { easy: { tag: 'Easy', pts: 500 }, med: { tag: 'Medium', pts: 750 }, hard: { tag: 'Hard', pts: 1000 } };
      const qs = [...g.pick('quiz', C.quiz, 4).map(q => ({ ...q, lv: 'easy' })), ...g.pick('quizMed', C.quizMed, 3).map(q => ({ ...q, lv: 'med' })), ...g.pick('quizHard', C.quizHard, 3).map(q => ({ ...q, lv: 'hard' }))];
      for (const [i, q] of qs.entries()) {
        const lv = LV[q.lv];
        const opts = g.shuffle(q.o.map((t, k) => ({ key: 'k' + k, text: t, right: k === 0 })));
        const resp = await g.ask({ kind: 'vote', title: `Question ${i + 1} of ${qs.length} · ${lv.tag}`, prompt: q.q, layout: 'list', items: opts.map(o => ({ text: o.text })), sub: `${lv.tag} · ${lv.pts} points + speed bonus` },
          each(g.live(), () => [{ id: 'a', type: 'choose', prompt: q.q, label: `Question ${i + 1}`, choices: opts.map(o => ({ key: o.key, text: o.text })) }]), 20);
        const votes = answersFor(resp, 'a'), times = g.times;
        const right = opts.find(o => o.right);
        const items = opts.map(o => {
          const vs = votersOf(votes, o.key);
          if (o.right) vs.forEach(v => g.award(v, lv.pts + Math.round(500 * Math.max(0, 1 - (times[v]?.a ?? 1)))));
          return { text: o.text, votes: vs.map(g.name), win: o.right, tag: o.right ? 'CORRECT' : null };
        });
        await g.show({ kind: 'reveal', title: `Question ${i + 1} of ${qs.length} · ${lv.tag}`, prompt: q.q, layout: 'list', items, cue: votersOf(votes, right.key).length ? 'correct' : 'wrong', meme: !votersOf(votes, right.key).length && Object.keys(votes).length ? 'fail' : null }, 5);
        if (i === 3 || i === 6) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
        if (i === 3 || i === 6) await g.show({ kind: 'title', title: i === 3 ? 'Level up: Medium' : 'Final level: Hard', sub: i === 3 ? 'Medium questions are worth 750 points.' : 'Hard questions are worth 1,000 points. Good luck!' }, 4);
      }
    },
  },

  dream: {
    title: 'Dream Dictionary', like: 'Dictionarium', style: 'Surrealism', min: 3, max: 8,
    blurb: 'Define words that don\'t exist. Best definition wins.',
    rules: 'A made-up word floats in from a dream. Write what it means. Then vote for the best definition. In the last round, use a word in a sentence.',
    async run(g) {
      const words = g.pick('dream', C.dream, 3);
      for (const [i, w] of words.entries()) {
        const last = i === words.length - 1;
        await writeAndVote(g, {
          prompt: last ? `Use "${w}" in a sentence.` : `${w} (noun or verb, you decide)`,
          title: last ? 'Final dream' : `Word ${i + 1}`, sub: last ? 'Write a sentence that uses the word.' : 'Write a definition for this word.',
          label: last ? 'Your sentence' : 'Your definition', voteLabel: 'Vote for the best one', max: 90, perVote: 200 * (last ? 2 : 1), vo: last ? 'final' : null,
        });
        if (!last) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  meld: {
    title: 'Mind Meld', like: 'Herd Mentality', style: 'Glassmorphism', min: 3, max: 10,
    blurb: 'Answer like everyone else. Matching minds score.',
    rules: 'A question like "Name a pizza topping" appears. Don\'t be original. Try to give the same answer as everyone else. You score 100 points for every player who matched you.',
    async run(g) {
      const qs = g.pick('meld', C.meld, 8);
      for (const [i, q] of qs.entries()) {
        const resp = await g.ask({ kind: 'title', title: q, big: true, sub: 'Think like the herd. Type the answer everyone else will.' },
          each(g.live(), () => [{ id: 'm', type: 'text', prompt: q, label: 'One or two words', max: 30 }]), 25);
        const groups = [];
        for (const [pid, text] of Object.entries(answersFor(resp, 'm'))) {
          const grp = groups.find(x => close(x.text, text) && (norm(x.text) === norm(text) || stem(x.text) === stem(text)));
          grp ? grp.who.push(pid) : groups.push({ text, who: [pid] });
        }
        groups.sort((a, b) => b.who.length - a.who.length);
        groups.forEach(x => x.who.forEach(p => g.award(p, (x.who.length - 1) * 100)));
        const all = groups.length === 1 && groups[0].who.length > 1;
        await g.show({ kind: 'reveal', prompt: q, items: groups.map(x => ({ text: x.text, votes: x.who.map(g.name), pts: (x.who.length - 1) * 100, win: x.who.length > 1 && x === groups[0] })), banner: all ? 'MIND MELD! Everyone matched' : null, cue: groups[0]?.who.length > 1 ? 'match' : 'reveal', meme: all ? 'win' : groups.length > 2 && groups.every(x => x.who.length === 1) ? 'fail' : null }, 7);
        if (i === 3) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  close: {
    title: 'Close Call', like: 'Guess the number', style: 'Neumorphism', min: 2, max: 10,
    blurb: 'Guess the number. Closest guess takes the points.',
    rules: 'A question with a number answer appears, like how tall the Burj Khalifa is. Slide or type your best guess on your phone. The closest guess scores the most, and a perfect guess gets a bonus.',
    async run(g) {
      const qs = g.pick('close', C.close, 7);
      for (const [i, q] of qs.entries()) {
        const resp = await g.ask({ kind: 'title', title: `Question ${i + 1} of ${qs.length}`, prompt: q.q, sub: 'Enter your guess on your phone' },
          each(g.live(), () => [{ id: 'n', type: 'number', prompt: q.q, label: 'Your best guess', lo: q.lo, hi: q.hi }]), 30);
        const guesses = Object.entries(answersFor(resp, 'n')).map(([pid, v]) => ({ pid, v, d: Math.abs(v - q.a) })).sort((a, b) => a.d - b.d);
        const prize = [1000, 600, 400, 200, 100];
        let place = -1, lastD = null;
        const items = guesses.map((x, k) => {
          if (x.d !== lastD) { place = k; lastD = x.d; }
          const pts = (prize[place] ?? 50) + (x.d === 0 ? 500 : 0);
          g.award(x.pid, pts);
          return { text: x.v.toLocaleString(), owner: g.name(x.pid), pts, tag: x.d === 0 ? 'BULLSEYE' : `off by ${x.d.toLocaleString()}`, win: place === 0 };
        });
        await g.show({ kind: 'reveal', title: `The answer is ${q.a.toLocaleString()}`, prompt: q.q, layout: 'list', items, banner: guesses[0]?.d === 0 ? 'BULLSEYE!' : null, cue: 'reveal', meme: guesses[0]?.d === 0 ? 'win' : null }, 7);
        if (i === 3) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },

  odd: {
    title: 'Odd One Out', like: 'Spot the impostor', style: 'Pop Art', min: 3, max: 10,
    blurb: 'One player got a different question. Find them.',
    rules: 'Everyone answers the same question, except one secret Odd One who gets a different one. All the answers go up on the TV. Talk it out, then vote for who you think is the Odd One. Blend in if it is you!',
    async run(g) {
      const rounds = Math.min(4, Math.max(3, g.live().length));
      const pairs = g.pick('odd', C.odd, rounds);
      for (const [i, [crew, oddQ]] of pairs.entries()) {
        const ps = g.live();
        const odd = ps[Math.floor(Math.random() * ps.length)];
        const resp = await g.ask({ kind: 'title', title: `Round ${i + 1} of ${rounds}`, sub: 'Answer the question on your phone. One of you got a different one...', vo: i === 0 ? null : 'oddround' },
          each(ps, p => [{ id: 'a', type: 'text', prompt: p.id === odd.id ? oddQ : crew, label: 'Answer it, and blend in', max: 40 }]), 40);
        const ans = answersFor(resp, 'a');
        const shown = ps.filter(p => ans[p.id]).map(p => ({ text: ans[p.id], owner: p.name }));
        const votes = answersFor(await g.ask({ kind: 'vote', title: 'Everyone got this question...', prompt: crew, items: shown, sub: 'Who is the Odd One? Talk it out, then vote on your phone.', idle: '' },
          each(ps, p => [{ id: 'v', type: 'choose', prompt: 'Who is the Odd One?', label: p.id === odd.id ? 'Psst, it\'s you. Vote for someone else!' : 'Pick the impostor', choices: ps.filter(x => x.id !== p.id).map(x => ({ key: x.id, text: x.name + (ans[x.id] ? ` · "${ans[x.id]}"` : '') })) }]), 45), 'v');
        const counts = {};
        Object.values(votes).forEach(k => (counts[k] = (counts[k] || 0) + 1));
        const top = Math.max(0, ...Object.values(counts));
        const caught = (counts[odd.id] || 0) === top && top > 0 && Object.values(counts).filter(c => c === top).length === 1;
        votersOf(votes, odd.id).forEach(v => g.award(v, 300));
        if (!caught) g.award(odd.id, 800);
        const items = ps.filter(p => counts[p.id] || p.id === odd.id).map(p => ({ text: p.name, tag: p.id === odd.id ? 'THE ODD ONE' : 'Innocent', votes: votersOf(votes, p.id).map(g.name), win: p.id === odd.id, pts: p.id === odd.id && !caught ? 800 : 0, note: p.id === odd.id ? `Their question: ${oddQ}` : null }))
          .sort((a, b) => (b.win ? 1 : 0) - (a.win ? 1 : 0));
        await g.show({ kind: 'reveal', prompt: `${odd.name} was the Odd One!`, items, layout: 'list', banner: caught ? 'CAUGHT!' : 'THEY GOT AWAY!', cue: caught ? 'caught' : 'fooled', meme: caught ? 'boom' : 'fail' }, 9);
      }
    },
  },

  acro: {
    title: 'Acro Dash', like: 'Acrophobia', style: '70s Groovy', min: 3, max: 8,
    blurb: 'Random letters. Turn them into the funniest phrase.',
    rules: 'You get a few random letters, like B.T.W., and a category. Write a phrase where each word starts with those letters, in order. Then everyone votes for the best one.',
    async run(g) {
      const L = 'ABCDEFGHILMNOPRSTW';
      const cats = g.pick('acro', C.acroCats, 3);
      for (const [i, n] of [3, 4, 5].entries()) {
        const letters = Array.from({ length: n }, () => L[Math.floor(Math.random() * L.length)]).join('.') + '.';
        await writeAndVote(g, {
          prompt: `${letters}  ·  ${cats[i]}`, title: `Round ${i + 1}: ${n} letters`, sub: `Each word must start with ${letters}`,
          label: `${cats[i]}: one word per letter`, voteLabel: 'Vote for the best one', max: 80, perVote: 200 * (i + 1), secs: 70,
        });
        if (i < 2) await g.show({ kind: 'scores', cue: 'points', vo: 'scores' }, 10);
      }
    },
  },
};

module.exports = { GAMES, close, norm };
