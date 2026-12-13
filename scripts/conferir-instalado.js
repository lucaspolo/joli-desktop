// Abre o app instalado, espera alguém entrar na tela, fotografa (tela.png) e fecha. Falha se ninguém entrar ou se houver erro.
// node scripts/conferir-instalado.js <executável> [opções para o app]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const PORTA = 9333, PRAZO = 90_000, limite = Date.now() + PRAZO;
const [executavel, ...opcoes] = process.argv.slice(2), erros = [];
const dorme = ms => new Promise(r => setTimeout(r, ms));

/** tenta até dar certo: aberto sem a opção do X11, o app se reabre, e a porta some e volta */
async function insistir(oque, f) {
  for (;;) {
    let motivo;
    try { const r = await f(); if (r) return r; } catch (e) { motivo = e.message; }
    if (Date.now() > limite) throw new Error(`${oque}: passou de ${PRAZO / 1000} s${motivo ? ` (${motivo})` : ''}`);
    await dorme(500);
  }
}
async function conectar(url) {
  const ws = new WebSocket(url), espera = new Map();
  let id = 0;
  await new Promise((ok, falha) => { ws.onopen = ok; ws.onerror = () => falha(new Error('a conexão caiu')); });
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.method === 'Runtime.exceptionThrown') erros.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    espera.get(m.id)?.(m.result);
  };
  return (method, params = {}) => new Promise(r => { espera.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
}
const json = async caminho => (await fetch(`http://127.0.0.1:${PORTA}/${caminho}`)).json();

const app = spawn(executavel, [`--remote-debugging-port=${PORTA}`, ...opcoes], { stdio: 'inherit' });
app.on('error', e => { console.error(`Não abriu: ${e.message}`); process.exit(1); });
try {
  const pagina = await insistir('abrir a tela', async () => {
    const alvo = (await json('json')).find(a => a.url.endsWith('index.html'));
    return alvo && conectar(alvo.webSocketDebuggerUrl);
  });
  await pagina('Runtime.enable');
  const quem = await insistir('alguém entrar', async () => (await pagina('Runtime.evaluate', { expression: '[...joli.atores.keys()].join()' })).result.value);
  await dorme(6000);
  const { data } = await pagina('Page.captureScreenshot', { format: 'png' });
  writeFileSync('tela.png', Buffer.from(data, 'base64'));
  if (erros.length) throw new Error(`erro na tela: ${erros[0]}`);
  console.log(`Abriu, e entrou: ${quem}.`);
} catch (e) {
  console.error(`Não passou: ${e.message}`);
  for (const erro of new Set(erros)) console.error(`[tela] ${erro}`);
  process.exitCode = 1;
}
// pela porta, porque o processo que abrimos pode já ter dado lugar a outro
try { (await conectar((await json('json/version')).webSocketDebuggerUrl))('Browser.close'); } catch { app.kill(); }
await dorme(1500);
process.exit();
