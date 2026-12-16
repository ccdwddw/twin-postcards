// shoot.mjs — capture the 4 staged Twin Postcards states in headless Chrome
// via the DevTools protocol. Runs in GitHub Actions (Chrome preinstalled);
// screenshots are unedited browser renders, JPEG quality 85, 1280x820.
// Temporary tooling: pushed to the repo root, run once via the shots
// workflow, then removed before submission.
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const SHOTS = [
  ['1-play.jpg', '?shot=play&seed=7&scene=alpine&difficulty=normal'],
  ['2-start.jpg', '?shot=start&seed=11&scene=reef&difficulty=normal'],
  ['3-hint.jpg', '?shot=hint&seed=5&scene=temple&difficulty=normal'],
  ['4-win.jpg', '?shot=win&seed=9&scene=rocket&difficulty=normal'],
];
const BASE = 'http://127.0.0.1:8080/game/index.html';
const PORT = 9222;

const chrome = spawn(process.env.CHROME || 'google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${PORT}`, '--window-size=1280,820', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitForDebugger() {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome DevTools port never came up');
}

await waitForDebugger();
const tab = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));

let id = 0;
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}) => new Promise((resolve) => {
  const mid = ++id;
  pending.set(mid, resolve);
  ws.send(JSON.stringify({ id: mid, method, params }));
});

await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', {
  width: 1280, height: 820, deviceScaleFactor: 1, mobile: false,
});
await mkdir('screenshots', { recursive: true });
for (const [name, query] of SHOTS) {
  await send('Page.navigate', { url: BASE + query });
  await sleep(1500); // first frames + staged state settle
  const shot = await send('Page.captureScreenshot', {
    format: 'jpeg', quality: 85, captureBeyondViewport: false,
  });
  const data = shot.result?.data;
  if (!data) throw new Error(`capture failed for ${name}: ${JSON.stringify(shot)}`);
  await writeFile(`screenshots/${name}`, Buffer.from(data, 'base64'));
  console.log('wrote', name);
}
ws.close();
chrome.kill();
