<div align="center">

<img src="assets/mani-mode-bot.jpg" alt="Mani Mode Bot" width="220"/>

# Mani Mode Bot

**Smart • Fast • Powerful** — multi-device WhatsApp bot with a web pairing page.
Log aayein, apna number daalein, pair code lein, aur apna bot run karein.

![Node](https://img.shields.io/badge/Node.js-20.x-339933?logo=node.js&logoColor=white)
![Baileys](https://img.shields.io/badge/Baileys-Multi--Device-7c3aed)
![License](https://img.shields.io/badge/License-MIT-blue)

**Developer: Muhammad Suleman (Mani Mode)**

</div>

---

## Features

- Web pairing page (pair code + QR) — dark glass UI
- Group moderation: anti-link, anti-spam, welcome/goodbye, admin tools
- Anti-delete / anti-call, auto status seen/react
- Menu system (`.menu`), fun commands, media downloaders, sticker maker
- AI chat/image/music commands (API key optional)
- Course PDF library commands

## Pair Your WhatsApp (users ke liye)

1. Pairing website kholein.
2. Apna number country code ke sath likhein, `+` ke baghair (example: `923001234567`).
3. **GET PAIR CODE** dabayein aur code copy karein.
4. WhatsApp → Settings → Linked Devices → Link a device → **Link with phone number instead** mein code daalein.
5. Bot connect ho jayega. Chat mein `.menu` likhein.


## Apne Naam Se Bot Chalao (har banda apna bot)

Har banda bot apne naam se use kar sakta hai:

**Tareeqa 1 — Pair karke (sab se asan):** Pairing page par apna number pair karo,
bot tumhare number par chalega. Phir chat mein ye commands likho:
- `.botname Ali Bot` — bot ka naam apna set karo
- `.ownername Ali` — owner ka naam apna set karo

Note: ye naam restart tak rehta hai. Permanent karne ke liye Tareeqa 2 use karo.

**Tareeqa 2 — Apna deploy (permanent naam):** Repo ko apne Railway/Render par
deploy karo aur ye env variables apne set karo:
- `BOT_NAME` — tumhare bot ka naam (maslan `Ali Bot`)
- `OWNER_NAME` — tumhara naam
- `OWNER_NUMBER` — tumhara WhatsApp number, country code ke sath, `+` ke baghair
- `SESSION_ID` — apna session naam (maslan `ALI-BOT`)

Phir bot hamesha tumhare naam se chalega.

## Deploy (owner ke liye)

Bot long-running process hai, is liye **Railway ya Render** par deploy karein.
Vercel serverless par WhatsApp socket wala bot sahi nahi chalta.

### Railway
1. Railway par **New Project → Deploy from GitHub repo** → `mani-mode-bot` select karein.
2. Variables mein `.env.example` wali values set karein (kam az kam `BOT_NAME`, `OWNER_NAME`, `OWNER_NUMBER`, `SESSION_ID`).
3. Deploy ke baad jo public URL mile, woh `APP_URL` aur `PAIRING_URL` mein daalein.
4. Wahi URL logon ko dein — woh wahan se pair karenge.

### Render
1. Render par **New Web Service** → ye repo connect karein.
2. Build command: `npm install` — Start command: `npm start`.
3. Environment variables `.env.example` se set karein.

### Local
```bash
git clone <repo-url>
cd mani-mode-bot
npm install
cp .env.example .env
npm start
```
Phir `http://localhost:8000` kholein.



### One-click deploy buttons (repo live hone ke baad)

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/new/template?template=https://github.com/mani-freebot/mani-mode-bot)
[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/mani-freebot/mani-mode-bot)
[![Deploy](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/mani-freebot/mani-mode-bot)

> Note: Vercel par ye bot deploy nahi hoga — WhatsApp socket ko long-running
> server chahiye. Pair site live karne ke liye Railway (best) ya Render choose karein.

## Owners

| Name | Contact |
|---|---|
| Muhammad Suleman (Mani Mode) | _number jald add hoga_ |

Channel link / group link / channel JID: _jald add honge (env vars se set karein)._

## Note

Ye unofficial WhatsApp automation hai (Baileys). Aise bot se number restrict/ban
hone ka khatra hota hai — apne risk par use karein, spam ke liye bilkul nahi.

## License

MIT — original copyright notice `LICENSE` file mein barqarar hai.
Mani Mode rebranding by Muhammad Suleman.
