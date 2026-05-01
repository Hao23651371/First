import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nextCli = require.resolve('next/dist/bin/next');
const url = process.env.DEV_URL ?? 'http://localhost:3000';

let browserOpened = false;

function tryOpenBrowser() {
  if (browserOpened) return;
  browserOpened = true;

  const cmd = process.platform === 'win32'
    ? 'cmd'
    : process.platform === 'darwin'
      ? 'open'
      : 'xdg-open';

  const args = process.platform === 'win32'
    ? ['/c', 'start', '', url]
    : [url];

  const opener = spawn(cmd, args, {
    detached: true,
    stdio: 'ignore',
  });

  opener.on('error', () => {
    // Ignore opener failures; dev server should still run.
  });

  opener.unref();
}

const child = spawn(process.execPath, [nextCli, 'dev'], {
  env: process.env,
  stdio: ['inherit', 'pipe', 'pipe'],
});

const onOutput = (chunk) => {
  const text = chunk.toString();
  process.stdout.write(text);

  if (/Ready|Local:\s+http:\/\/localhost:3000|started server/i.test(text)) {
    tryOpenBrowser();
  }
};

child.stdout.on('data', onOutput);
child.stderr.on('data', (chunk) => {
  process.stderr.write(chunk);
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});

for (const event of ['SIGINT', 'SIGTERM']) {
  process.on(event, () => {
    if (!child.killed) {
      child.kill(event);
    }
  });
}
