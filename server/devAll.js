// This script runs both Vite and server/index.js concurrently using the 'concurrently' package
const concurrently = require('concurrently');

concurrently([
  { command: 'vite', name: 'vite', prefixColor: 'cyan' },
  { command: 'node server/index.js', name: 'server', prefixColor: 'magenta' }
], {
  prefix: 'name',
  killOthers: ['failure', 'success'],
  restartTries: 0
}).then(
  () => {},
  () => process.exit(1)
);
