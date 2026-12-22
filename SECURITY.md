# Security Policy

## Reporting a vulnerability

Please report security issues privately through GitHub Security Advisories:

https://github.com/JusticeGate/satoshi-portal/security/advisories/new

Do not open a public issue for a vulnerability.

## Supported versions

0.1.x (current `main`) receives security fixes.

## How Satoshi Portal handles your code and data

**What runs and what it trusts.** Satoshi Portal is a local desktop app. Its UI is `index.html` (HTML, CSS and one inline script). It loads two remote pieces:

- **Transformers.js** — the `@huggingface/transformers@4.3.2` library, imported at runtime from jsDelivr (`cdn.jsdelivr.net`). It is not vendored or integrity-pinned, so **jsDelivr serves code that executes inside the app**. A compromise of jsDelivr or that package version could run code in the app. ONNX Runtime Web's WASM runtime, which Transformers.js loads from jsDelivr too, runs the same way.
- **The model** — the `SmolLM2-360M-Instruct` weights and tokenizer files (a few files from `huggingface.co`; the smaller `SmolLM2-135M-Instruct` if the browser drops the contact while loading), downloaded once after you approve it in the terminal (or type `/download`), then cached locally. It runs on your machine through WebGPU or CPU/WASM. Inference is local; no text leaves the machine during a chat.

**No servers, no accounts, no keys.** The Windows app starts a small local HTTP server bound to `127.0.0.1` (port 21321, or the next free port) that serves the app's own files to the app's own window. It is not reachable from other machines. There are no API keys, logins, accounts, telemetry or analytics, and nothing you type is sent anywhere. The only outbound requests are the one-time model download from huggingface.co and the CDN loads from jsDelivr.

**Where your data stays.** The transcript is stored in browser storage on your device — localStorage and Cache Storage in the Electron app (`%APPDATA%\Satoshi Portal`), or in the browser's storage for the site when you use the web app (https://justicegate.github.io/satoshi-portal/ or the FreeMilk preview). Anyone or anything that can read that user profile or browser can read your transcript. `/unlink` in the terminal deletes the chat log, the cached model and every file the site keeps in your browser (on the web app there is no uninstaller; `/unlink` is the way to remove it). **Do not paste secrets, keys or passwords into the chat.**

**What the app is not.** The "Satoshi" voice is a small language model (SmolLM2-360M-Instruct, or the smaller SmolLM2-135M-Instruct as a fallback) playing a role. It is not the real Satoshi Nakamoto, and what it says may be wrong. Nothing in the terminal is financial advice.

**Downloads.** The Windows EXEs built by GitHub Actions are not code-signed. Download them only from this repository's Actions run page; Windows SmartScreen may warn that "Windows protected your PC".

**Renderer isolation.** The Electron app runs the page with `contextIsolation` and `sandbox` enabled and no Node.js integration in the page. The local server serves only files inside the app's own directory.
