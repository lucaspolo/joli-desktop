// Abre o Electron com o que cada sistema precisa. O que vier depois de `npm start --` vai para o app.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import electron from 'electron';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const opcoes = [];

if (process.platform === 'linux') {
  // No Wayland um app não escolhe onde a janela fica nem fica por cima das outras. Pelo XWayland, sim.
  opcoes.push('--ozone-platform=x11');
  if (!sandboxFunciona()) opcoes.push('--no-sandbox');
}

// O Ubuntu (24.04 em diante) proíbe o sandbox do Chromium a programas sem perfil do AppArmor, e o Electron do
// node_modules não tem: ele aborta ao abrir. Ligar o chrome-sandbox como root resolve sem abrir mão do sandbox (README).
function sandboxFunciona() {
  const trava = '/proc/sys/kernel/apparmor_restrict_unprivileged_userns';
  if (!existsSync(trava) || readFileSync(trava, 'utf8').trim() === '0') return true;
  const ajudante = statSync(join(dirname(electron), 'chrome-sandbox'), { throwIfNoEntry: false });
  return !!ajudante && ajudante.uid === 0 && (ajudante.mode & 0o4000) !== 0;
}

const app = spawn(electron, [...opcoes, raiz, ...process.argv.slice(2)], { stdio: 'inherit' });
for (const sinal of ['SIGINT', 'SIGTERM']) process.on(sinal, () => app.kill(sinal));
app.on('close', codigo => process.exit(codigo ?? 1));
