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

const alreadyRunning = await isPortOpen(PORT, HOST);

if (alreadyRunning) {
  console.log('Starting INSICLE client check: already running');
  console.log(`  Local:   http://localhost:${PORT}/`);
  process.exit(0);
}

console.log('Starting INSICLE client dev server...');
const viteBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const child = spawn(viteBin, ['vite', '--port', String(PORT), '--host', HOST], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

child.on('exit', (code) => process.exit(code ?? 0));
