import net from 'node:net';
import { spawn } from 'node:child_process';

const PORT = 5173;
const HOST = 'localhost';

function isPortOpen(port, host) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => {
      socket.destroy();
      resolve(false);
    });
  });
}

console.log('Starting INSICLE client...');

if (await isPortOpen(PORT, HOST)) {
  console.log(`INSICLE_VITE_READY http://${HOST}:${PORT}/`);
  process.exit(0);
}

const child = spawn(
  process.execPath,
  ['./node_modules/vite/bin/vite.js', '--port', String(PORT), '--host', HOST],
  {
    stdio: 'inherit',
    env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' },
  }
);

const timer = setInterval(async () => {
  if (await isPortOpen(PORT, HOST)) {
    clearInterval(timer);
    console.log(`INSICLE_VITE_READY http://${HOST}:${PORT}/`);
  }
}, 250);

child.on('exit', (code) => {
  clearInterval(timer);
  process.exit(code ?? 0);
});
