# Satoshi Portal

A portable retro terminal that opens on **3 January 2009, 18:15 UTC**: a chat room with a small language model playing Satoshi Nakamoto. Ask it about Bitcoin and it answers in character; the conversation is saved on the device after you close the app.

## Run it

- **Preview:** tap Run in FreeMilk; the portal opens in the in-app browser.
- **Portable:** download `index.html` and `assets/vt323.ttf`, keep them side by side, and open `index.html` in a modern browser (Chrome, Edge, Safari). No build step, no server, no dependencies.
  Opening from `file://` works in most browsers; if the model fetch fails from a local file, serve the folder with any static file server instead.

## First run: the brain

The chat runs on **SmolLM2-360M-Instruct** (Hugging Face, Apache-2.0) through [Transformers.js](https://huggingface.co/docs/transformers.js), loaded from jsDelivr and pinned to `@4.3.2`.

- On first start the portal asks for approval before downloading the model from huggingface.co: about **273 MB** when WebGPU is available, **388 MB** otherwise. Nothing is fetched without your yes.
- The weights are cached by the browser (Cache Storage), so later visits load from cache. Your chat log lives in `localStorage` on the device only.
- If you decline, the terminal still works: the offline archive answers common Bitcoin questions. Type `/download` any time to fetch the brain.
- The model runs entirely in the browser: WebGPU when available, otherwise CPU/WASM. No API key, no server, no account.

## Commands

- `/help` — list commands
- `/download` — fetch the brain model (first time only; cached after)
- `/clear` — wipe the chat log
- `/about` — what this relay is

## Files

- `index.html` — the whole app: CRT terminal, chat, commands, local model and offline archive
- `assets/vt323.ttf` — VT323 font (SIL Open Font License)

The persona is a small model *playing* Satoshi Nakamoto; it is not the real Satoshi. It knows Bitcoin as of 2009 (the whitepaper, the genesis block, proof-of-work, Merkle trees, the 21 million cap) and does not pretend to know the future.
