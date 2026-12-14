# The Party List

Twelve party games on one big screen. Everyone joins by scanning a QR code with their phone: no app, no account.

| Game | Style | Like | Players |
|---|---|---|---|
| Zinger | Neo-Brutalism | Quiplash | 3–8 |
| Bluff Box | Y2K | Fibbage | 3–8 |
| Doodle Decoy | Scrapbook | Drawful | 3–8 |
| Sketchy Suspects | Cybercore | Weapons Drawn | 3–8 |
| Most Likely | Claymorphism | Who's most likely to... | 3–10 |
| Split Decision | Synthwave | Split the Room | 3–8 |
| Quiz Quest | Pixel Art | Trivia | 1–10 |
| Dream Dictionary | Surrealism | Dictionarium | 3–8 |
| Mind Meld | Glassmorphism | Herd Mentality | 3–10 |
| Close Call | Neumorphism | Guess the number | 2–10 |
| Odd One Out | Pop Art | Spot the impostor | 3–10 |
| Acro Dash | 70s Groovy | Acrophobia | 3–8 |

## Test it alone
Run it, press **Host on this screen**, then press **Add a test bot** a few times. Bots answer, draw and vote on their own.
Open the join link on your phone (or a second browser tab) to play alongside them.

## Run it at home (same Wi-Fi)
1. Install Node.js 18+ from nodejs.org
2. In this folder: `npm install`, then `npm start`
3. On the TV or laptop, open `http://<your computer's local IP>:3000`, for example http://192.168.1.20:3000. Don't use localhost here, because the QR code uses whatever address the host page was opened on.

Fonts are bundled, so it works at a party even without internet.

## Put it online
Any Node host with WebSockets: Render, Railway, Fly.io or a VPS.
On **Render**: push this folder to GitHub, then New, Web Service, Build `npm install`, Start `npm start`.
Optional: set `PUBLIC_URL` to your own domain so the QR always points there.

## On the TV
Press **Esc** (or the Menu button) for volume, kicking players and going back to the main menu.

## Customize
- Sounds and narrator: see **AUDIO-GUIDE.md**, then drop the MP3s into `public/audio/`
- Prompts, facts, trivia and words: `content.js` and `prompts-zinger.js`
- Game rules, timers and scoring: `games.js`
- Look of each game: the theme blocks at the top of `public/index.html`
