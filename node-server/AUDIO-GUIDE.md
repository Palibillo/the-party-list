# The Party List: audio wishlist and narrator scripts

Drop each file into `public/audio/<folder>/` with exactly the name shown, as **.mp3**. Any file you skip is simply silent, so you can add sounds a few at a time. Only the TV plays sound; phones stay quiet.

Total: **12 shared files + 33 game files = 45 files** (10 music loops, 18 narrator lines, 17 sound effects).

---

## 1. Shared files: `public/audio/common/`

| File | What it is | When it plays |
|---|---|---|
| `menu-music.mp3` | Music loop, 60–120 s, upbeat lounge/funk, instrumental | Game-picker screen |
| `join.mp3` | Short pop or bubble "bloop" (under 1 s) | A player joins |
| `submit.mp3` | Soft click or swoosh (under 0.5 s) | A player locks in an answer |
| `tick.mp3` | Single clock tick (under 0.3 s) | Each of the last 5 seconds |
| `timesup.mp3` | Buzzer or air horn (about 1 s) | Timer hits zero |
| `reveal.mp3` | Whoosh plus drum hit (about 1 s) | Answers are revealed |
| `points.mp3` | Coins or cash-register cascade (1–2 s) | Scoreboard appears |
| `winner.mp3` | Short fanfare with cheering crowd (3–5 s) | Final winner screen |
| `fooled.mp3` | Sad trombone "wah-wah" or crowd "ooooh" (1–2 s) | Someone fell for a lie |
| `truth.mp3` | Bright chime or "ding ding" (about 1 s) | Nobody got fooled |
| `vo-scores.mp3` | Narrator line (script below) | Scoreboard |
| `vo-winner.mp3` | Narrator line (script below) | End of every game |

**Shared narrator lines** (one warm, playful game-show host voice for both):
- `vo-scores`: "Let's take a look at the scoreboard!"
- `vo-winner`: "And that's the game! Give it up for our champion. Everyone else... there's always a rematch."

---

## 2. Each game

Every game needs `music.mp3`, a background loop of 60–120 s that plays in the lobby and during play. Keep it **instrumental, low-key and loopable**, because it sits under the narrator and the game ducks it automatically when the voice speaks.

### Zinger: `public/audio/zinger/` (Neo-Brutalism, like Quiplash)
- `music.mp3`: punchy indie-funk or garage rock, 110 BPM, slap bass and hand claps
- `zinger.mp3`: big comedy stinger, like a rimshot plus crowd roar (2 s)
- `vo-intro.mp3`: **Voice:** loud, cheeky comedy-club MC.
  > "Welcome to Zinger! You'll get two prompts on your phone. Write the funniest thing you can think of. Your answer goes head to head with someone else's, and everyone else votes. Sweep every single vote and you land a ZINGER. No pressure. Okay, a little pressure."
- `vo-round2.mp3`: "Round two! Every vote is now worth double. Time to get weird."
- `vo-final.mp3`: "Final round! Everyone answers the same prompt. Make it count."

### Bluff Box: `public/audio/bluff/` (Y2K, like Fibbage)
- `music.mp3`: bubbly Y2K pop, 120 BPM, glossy synths, sparkly bells
- `vo-intro.mp3`: **Voice:** bubbly, gossipy early-2000s TV presenter.
  > "Hiii, welcome to Bluff Box! I've got totally real, totally weird facts, but one word is missing. Type a fake answer that sounds believable. Then find the real one hiding among everyone's lies. Spot the truth and you score. Fool your friends and you score even more. Like, so much more."
- `vo-round2.mp3`: "Round two, babes! Everything is worth double now."

### Doodle Decoy: `public/audio/doodle/` (Scrapbook, like Drawful)
- `music.mp3`: cosy acoustic ukulele and whistling, 95 BPM, pencil-on-paper vibe
- `vo-intro.mp3`: **Voice:** gentle, slightly sarcastic art teacher.
  > "Welcome to Doodle Decoy. Everyone gets something strange to draw. No words, no letters, just your, um, artistic vision. Then everyone writes a fake title for each drawing to trick the others. Find the real title to score. And artists, you score when people figure out what you were going for. Good luck with that."
- `vo-draw.mp3`: "Pencils ready. Draw your secret prompt, and don't let anyone peek."

### Sketchy Suspects: `public/audio/sketchy/` (Cybercore, like Weapons Drawn)
- `music.mp3`: dark synth noir with a ticking pulse, 90 BPM, low bass and glitchy hi-hats
- `case.mp3`: digital alarm or "new file" alert beep (1 s)
- `caught.mp3`: gavel slam or short police siren (1–2 s)
- `vo-intro.mp3`: **Voice:** cool, deadpan AI detective with a slight robotic edge.
  > "Welcome to Sketchy Suspects. Each of you has a secret signature letter, taken from your own name. Draw your weapons, and hide that letter somewhere inside every drawing. Then the crimes begin. Study each weapon, find the hidden letter, and accuse the artist. Catch a culprit and you score. Escape justice, and so do you."
- `vo-draw.mp3`: "Arm yourselves. Remember, every weapon carries your mark."

### Most Likely: `public/audio/likely/` (Claymorphism)
- `music.mp3`: soft bouncy marimba and claps, 100 BPM, playful and friendly
- `drumroll.mp3`: short drumroll ending in a cymbal (2 s)
- `vo-intro.mp3`: **Voice:** warm, teasing best-friend energy.
  > "Welcome to Most Likely! I'll ask who in this room is most likely to do something. Vote for anyone, even yourself, no judgement. Okay, some judgement. If you vote with the majority, you score. And whoever wins each question gets a little crown. Let's find out what your friends really think of you."

### Split Decision: `public/audio/split/` (Synthwave, like Split the Room)
- `music.mp3`: 80s synthwave, 105 BPM, arpeggiated bass, gated drums, neon night drive
- `split.mp3`: dramatic synth "whoosh plus laser" stinger (2 s)
- `vo-intro.mp3`: **Voice:** smooth late-night radio DJ.
  > "Welcome to Split Decision. You'll get a dilemma with a blank in it. Fill it in so the room is torn right down the middle: half say yes, half say no way. The closer you get to a perfect fifty-fifty split, the more points you score. Stay smooth out there."
- `vo-round2.mp3`: "Round two. The points are doubled, and the dilemmas are getting darker."

### Quiz Quest: `public/audio/quiz/` (Pixel Art)
- `music.mp3`: 8-bit chiptune adventure, 130 BPM, energetic and loopable
- `correct.mp3`: 8-bit coin or power-up sound (under 1 s)
- `wrong.mp3`: 8-bit "fail" blip (under 1 s)
- `vo-intro.mp3`: **Voice:** excitable retro arcade announcer.
  > "Player one, ready? Welcome to Quiz Quest! Ten questions, four answers each. Tap the right one on your phone. A correct answer scores five hundred points, plus a bonus for speed. Press start!"

### Dream Dictionary: `public/audio/dream/` (Surrealism, like Dictionarium)
- `music.mp3`: dreamy ambient harp and soft pads, 70 BPM, floaty and slightly strange
- `vo-intro.mp3`: **Voice:** slow, whispery, dreamy storyteller.
  > "Welcome... to the Dream Dictionary. Words drift in from dreams. Words that don't exist... yet. Write what each one means. Then vote for the definition you love most. In the final dream, you'll use a word in a sentence. Sleep tight."
- `vo-final.mp3`: "The final dream. Use the word in a sentence. Make it beautiful, or make it ridiculous."

### Mind Meld: `public/audio/meld/` (Glassmorphism, like Herd Mentality)
- `music.mp3`: chill lo-fi electronic, 85 BPM, airy and glassy
- `match.mp3`: soft "harmony" chime, like two notes merging (1 s)
- `vo-intro.mp3`: **Voice:** calm, meditative wellness-app guide.
  > "Welcome to Mind Meld. Breathe in. A simple question will appear. Don't be original. Give the answer you think everyone else will give. For every player who matches you, you score. Become one with the herd."

---

## Tips for ElevenLabs
- **Voices:** use Voice Design and paste the voice description from each game, for example "loud, cheeky comedy-club MC". Generate 2–3 takes and keep the best.
- **Sound effects:** ElevenLabs Sound Effects can make every effect above. Paste the description from the table, for example "sad trombone wah-wah, comedic, 2 seconds".
- **Music:** ElevenLabs Music, or any royalty-free library. Ask for "instrumental, seamless loop" plus the description.
- Export everything as MP3, trim the silence at the start, and keep effects short so they don't overlap.
