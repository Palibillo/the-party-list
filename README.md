# The Party List

Jackbox-style party games for the living room. One screen acts as the TV, and everyone else joins from their phone by scanning a QR code.

This repository holds the playable demo. The TV screen and one player's phone run side by side on a single device, and test bots fill in as the other players.

## Play it

Open `index.html` through any static web server, for example:

```
npx serve .
```

You can also turn on GitHub Pages (Settings → Pages → Deploy from branch → `main`, folder `/`) and play it at `https://palibillo.github.io/the-party-list/`.

## What's inside

- `index.html` is the demo launcher
- `client.html` is the game screens (TV and phone)
- `server.bundle.js` is the game server, bundled to run in the browser for the demo
- `audio/` holds music, narrator lines and sound effects
- `fonts/` holds the web fonts used by each game's art style

Made by The Pal · [@ba.alhaj_adv](https://instagram.com/ba.alhaj_adv)
