const { app, Menu, BrowserWindow, dialog, shell } = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const HOST = '127.0.0.1';
const START_PORT = 21321;
const PORT_TRIES = 20;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
};

let win = null;
let server = null;

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setAppUserModelId('app.freemilk.satoshiportal');

  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
    createWindow();
  });

  app.on('window-all-closed', () => {
    app.quit();
  });

  app.on('before-quit', () => {
    if (server) {
      try { server.close(); } catch {}
      server = null;
    }
  });
}

function handle(req, res) {
  try {
    const u = new URL(req.url, 'http://' + HOST);
    let rel = decodeURIComponent(u.pathname);
    if (rel === '/') rel = '/index.html';
    if (rel === '/favicon.ico') {
      res.writeHead(204, { 'Cross-Origin-Resource-Policy': 'same-origin' });
      res.end();
      return;
    }
    const file = path.normalize(path.join(ROOT, rel));
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
      res.writeHead(403);
      res.end('forbidden');
      return;
    }
    fs.stat(file, (err, st) => {
      if (err || !st.isFile()) {
        res.writeHead(404);
        res.end('not found');
        return;
      }
      const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': type,
        'Content-Length': st.size,
        'Cache-Control': 'no-cache',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'credentialless',
        'Cross-Origin-Resource-Policy': 'same-origin',
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(file);
      stream.on('error', () => {
        try { res.destroy(); } catch {}
      });
      stream.pipe(res);
    });
  } catch {
    res.writeHead(500);
    res.end('error');
  }
}

function startServer() {
  return new Promise((resolve, reject) => {
    const tryPort = (port, left) => {
      const srv = http.createServer(handle);
      srv.once('error', (err) => {
        if (err && err.code === 'EADDRINUSE' && left > 0) {
          tryPort(port + 1, left - 1);
        } else {
          reject(err);
        }
      });
      srv.listen(port, HOST, () => resolve({ srv, port }));
    };
    tryPort(START_PORT, PORT_TRIES);
  });
}

async function createWindow() {
  let started = null;
  try {
    started = await startServer();
  } catch (err) {
    dialog.showErrorBox(
      'Satoshi Portal could not start',
      'The local relay could not listen on ' + HOST + ':' + START_PORT + '.\n' +
        (err && err.message ? err.message : String(err))
    );
    app.quit();
    return;
  }
  server = started.srv;
  const url = 'http://' + HOST + ':' + started.port + '/index.html';

  win = new BrowserWindow({
    width: 1120,
    height: 840,
    minWidth: 720,
    minHeight: 560,
    show: false,
    backgroundColor: '#000000',
    title: 'Satoshi Portal',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      backgroundThrottling: false,
    },
  });

  win.once('ready-to-show', () => {
    if (win) win.show();
  });

  win.on('closed', () => {
    win = null;
  });

  win.webContents.setWindowOpenHandler(({ url: target }) => {
    if (/^https:\/\//i.test(target)) {
      shell.openExternal(target).catch(() => {});
    }
    return { action: 'deny' };
  });

  win.webContents.on('did-fail-load', (event, code, desc) => {
    if (code === -3) return;
    dialog.showErrorBox('Satoshi Portal failed to open', desc + ' (' + code + ')');
  });

  win.loadURL(url).catch((err) => {
    dialog.showErrorBox(
      'Satoshi Portal failed to open',
      err && err.message ? err.message : String(err)
    );
  });
}
