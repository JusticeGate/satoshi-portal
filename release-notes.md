# Satoshi Portal 0.1.0 for Windows

A retro terminal chat room that opens on **3 January 2009, 18:15 UTC**: talk to a small language model playing Satoshi Nakamoto. It answers in character about Bitcoin, and the conversation is saved after you close the app.

## Downloads

- **SatoshiPortal-0.1.0-portable.exe** — no install: download it and double-click it.
- **SatoshiPortal-Setup-0.1.0.exe** — installer: desktop shortcut, Start menu entry and an Uninstall Satoshi Portal shortcut.

The EXEs are unsigned, so Windows SmartScreen may say "Windows protected your PC": choose More info → Run anyway.

## First run

The terminal asks before contacting Satoshi's DB (downloading the small model): about 273 MB with WebGPU or 388 MB on CPU. The chat log and the model live in `%APPDATA%\Satoshi Portal` and are kept between launches. Uninstalling removes them too. `/cancel` stops a download mid-load and `/unlink` deletes this app's chat log, cached model and browser entries.

Replies are grounded in **Satoshi's notes**, a small offline Bitcoin knowledge base that also powers the archive when the DB is offline. Up/Down recall earlier input, Tab completes slash commands, and a `[ latest ]` button appears when you scroll up. The persona is a small model playing Satoshi Nakamoto; it knows Bitcoin as of 2009 and does not pretend to know the future.
