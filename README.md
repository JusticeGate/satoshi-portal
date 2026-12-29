# Satoshi Portal

A retro terminal chat room that opens on **3 January 2009, 18:15 UTC**: talk to a small language model playing Satoshi Nakamoto. It answers in character about Bitcoin, and the conversation is saved after you close the app.

## Screenshots

![The terminal on 3 January 2009, with the first-run prompt to contact Satoshi's DB](docs/screenshots/terminal.jpg)

![Satoshi answers about the whitepaper from the offline archive](docs/screenshots/chat.jpg)

The first is the first run: the terminal boots and asks whether to contact Satoshi's DB. The second is the offline archive answering while the DB is not connected; once it is, replies come from the local model.

It runs as a **web app** at GitHub Pages and as a **Windows app** (its own window, no browser chrome).

## Web app

Open the **GitHub Pages** site for this repository — its address is in **Settings → Pages** (and under **Deployments → github-pages**) — nothing to install. It is sized for a phone (the terminal fills the screen, the keyboard slides it up and the prompt stays above it) and for a PC (it sits in a centered CRT window). GitHub Pages serves `index.html` and `assets/` straight from `main`; the Pages build runs on each push.

The first run asks before contacting Satoshi's DB. On a phone it uses the smaller **SmolLM2 135M** on the CPU (~182 MB, the 360M is too heavy for a phone browser); on a PC, **SmolLM2 360M** (~273 MB with WebGPU, ~388 MB on the CPU). The browser caches it, so later visits load it from cache. If the browser drops the contact while it loads, the next visit retries on the CPU and then with the smaller model; `/cancel` stops a download mid-load and `/unlink` deletes the chat log, the cached model and the other files this site keeps in your browser. The offline archive answers at once if you tap "N -- stay offline".

## Windows app

Download from [Releases](../../releases/latest) — or, for the newest build, from **Actions → Windows build → latest run → Artifacts → `satoshi-portal-windows`**:

- `SatoshiPortal-0.1.0-portable.exe` — no install: download it and run it.
- `SatoshiPortal-Setup-0.1.0.exe` — installer (desktop shortcut, Start menu entry, uninstaller and a Start menu "Uninstall Satoshi Portal" shortcut).

Either way, a window opens with the terminal. The EXEs are unsigned (no code-signing certificate), so Windows SmartScreen may say "Windows protected your PC": choose More info → Run anyway.

The app starts a tiny local-only relay at `http://127.0.0.1:21321` (loopback, nothing exposed to the network) so the page runs on a normal secure origin: the chat log lives in `%APPDATA%\Satoshi Portal`, and the downloaded model stays cached there between launches. Keep port 21321 free so the same origin is reused; if it is busy the app tries the next port and starts with empty storage. If WebGPU works it is used; otherwise the app falls back to CPU/WASM.

The Actions workflow (`.github/workflows/windows.yml`) builds both files on `windows-latest`, attaches them (with the blockmap and update files) to the **v0.1.0** GitHub release, with the notes in `release-notes.md`, and uploads them as artifacts too. Pushing to `main` rebuilds them and re-uploads the release files.

### Uninstall (removes everything)

Uninstall the installed app from **Windows Settings → Apps → Installed apps → Satoshi Portal → Uninstall**, from the installed **Start Menu → Uninstall Satoshi Portal**, or with **Uninstall Satoshi Portal.exe** in the install folder. It removes the app and its folder, the desktop and Start menu shortcuts, the Apps & Features entry and registry keys, the chat log and the downloaded model (`%APPDATA%\Satoshi Portal`), any crash reports, and the installer copy in `%LOCALAPPDATA%\satoshi-portal-updater` — everything, as before install. An update (installing the next version over it) keeps the chat and the model.

The portable exe has no installer, so there is nothing to uninstall: delete the exe, and delete `%APPDATA%\Satoshi Portal` (paste that into File Explorer's address bar) to remove the chat log and the model too.

Run from source on Windows (needs Node 22.12+): `npm install` then `npm start`.

Files: `main.js` (Electron main: window + local file relay), `package.json` (Electron and electron-builder config), `build/installer.nsh` (NSIS uninstall hooks: shortcuts, chat log and model cleanup), `index.html` (the whole app), `assets/vt323.ttf` (VT323 font).

## Web preview

Tap Run in FreeMilk; the portal opens in the in-app browser (a private preview of the same `index.html` that GitHub Pages serves).

## First run: Satoshi's DB

The chat runs on **SmolLM2-360M-Instruct** on a PC and **SmolLM2-135M-Instruct** on a phone (Hugging Face, Apache-2.0) through [Transformers.js](https://huggingface.co/docs/transformers.js), loaded from jsDelivr and pinned to `@4.3.2`. Either way Satoshi stays as Satoshi and brings every reply back to Bitcoin.

- On first start the portal asks for approval before contacting Satoshi's DB (downloading the model) from huggingface.co: about **273 MB** with WebGPU or **388 MB** on the CPU on a PC, and about **182 MB** on a phone. Nothing is downloaded without your yes.
- The weights are cached (browser Cache Storage, in `%APPDATA%\Satoshi Portal` in the Windows app), so later runs load from cache. Your chat log is kept in local storage on the device only.
- If the browser drops the contact while the DB loads, the next visit retries on the CPU, and then with the smaller model. Type `/cancel` to stop a download, or `/unlink` to delete the chat log, the cached model and every file this site keeps in your browser.
- If you decline, the terminal still works: the offline archive answers common Bitcoin questions. Type `/download` any time to contact Satoshi's DB.
- **Satoshi's notes** — the app carries a small hand-written knowledge base (`assets/knowledge.js`, about 20 Bitcoin topics). The offline archive answers from it, and the local model gets the matching notes as context for each reply, so answers stay specific and on Bitcoin even with the tiny model.
- The model runs entirely on your machine: WebGPU when available, otherwise CPU/WASM. No API key, no account, no server beyond the one-time download.
- A language model runs the persona; it is a small model *playing* Satoshi Nakamoto, not the real Satoshi. Every reply stays in character and comes back to Bitcoin.

## Terminal shortcuts

- Up / Down arrows recall earlier input, like a shell.
- Tab completes a slash command (for example `/d` → `/download`); Tab on an ambiguous prefix lists the matches.
- If you scroll up, a `[ latest ]` button appears above the prompt to jump back to the newest message.

## Commands

- `/help` — list commands
- `/download` — contact Satoshi's DB (first time: ~273-388 MB on a PC, ~182 MB on a phone; cached after)
- `/cancel` — stop the download while it loads
- `/unlink` — unlink the DB (delete the chat log, cached model and browser files)
- `/clear` — wipe the chat log
- `/about` — what this relay is

## Files

- `index.html` — the whole app: CRT terminal, chat, commands, local model
- `assets/knowledge.js` — Satoshi's notes: the offline knowledge base used by the archive and to ground the model's replies
- `main.js` — Electron main process: app window and local file relay
- `package.json` — Electron + electron-builder settings (NSIS installer and portable exe)
- `assets/vt323.ttf` — VT323 font (SIL Open Font License)
- `.github/workflows/windows.yml` — builds the Windows downloads on GitHub Actions and publishes them to the GitHub release
- `.github/workflows/check.yml` — runs `node scripts/check.mjs` on every push (syntax, asset and id checks, knowledge-base retrieval tests)
- `scripts/check.mjs` — the dependency-free check script
- `release-notes.md` — the notes shown on the GitHub release
- `docs/screenshots/` — the two screenshots above
- `SECURITY.md` — how the app handles your data and how to report a vulnerability
- `LICENSE` — MIT

The persona is a small model *playing* Satoshi Nakamoto; it knows Bitcoin as of 2009 (the whitepaper, the genesis block, proof-of-work, Merkle trees, the 21 million cap) and does not pretend to know the future.

## License

MIT — see [LICENSE](LICENSE). Security notes are in [SECURITY.md](SECURITY.md).
