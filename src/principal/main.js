import { app, BrowserWindow, Menu, Tray, ipcMain, nativeImage, net, screen, shell } from 'electron';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FAMILIA } from '../nucleo/familia.js';
import { versaoNova } from '../nucleo/versao.js';
import { NOME_MAX, arrumarVoce } from '../nucleo/voce.js';
import { abrirEntrada } from './entrada-x11.js';

const LINUX = process.platform === 'linux';
const aqui = arquivo => join(import.meta.dirname, arquivo);

const pedidos = process.argv.slice(1).filter(a => a in FAMILIA);
const podem = new Set(pedidos.length ? pedidos : Object.keys(FAMILIA));
let quantos = 1, escondido = false, voce = arrumarVoce();
let janela, bandeja, janelinha, novidade = null;

// Sem placa de vídeo que sirva (máquina virtual, CI), o Chromium nega o WebGL e a tela fica vazia. Com isto ele desenha pelo
// processador. O "unsafe" é para quem abre página dos outros; esta só abre a daqui.
app.commandLine.appendSwitch('enable-unsafe-swiftshader');

// No Wayland um app não escolhe onde a janela fica nem fica por cima das outras; pelo XWayland, sim. Isso se decide antes
// de este arquivo rodar, e por isso vem de fora: do `npm start` ou do atalho instalado. Aberto de outro jeito (o
// `joli-desktop` do terminal), ele se abre de novo.
const PELO_X11 = '--ozone-platform=x11';
if (LINUX && !process.argv.includes(PELO_X11)) {
  app.relaunch({ args: [...process.argv.slice(1), PELO_X11] });
  app.exit();
} else if (!app.requestSingleInstanceLock()) {
  console.log('Os porquinhos já estão na tela.');
  app.quit();
} else {
  app.whenReady().then(abrir);
  app.on('window-all-closed', () => app.quit());
}

function abrir() {
  voce = lerVoce();
  janela = new BrowserWindow({
    ...area(),
    show: false, frame: false, transparent: true, hasShadow: false, resizable: false, skipTaskbar: true, alwaysOnTop: true,
    // sem foco, a janela nunca rouba o teclado; no Linux isto também a tira do gerenciador de janelas (fica em todas as
    // áreas de trabalho e fora do Alt+Tab)
    focusable: false,
    webPreferences: { preload: aqui('ponte.cjs'), backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required' },
  });
  // o clique começa passando em tudo: se a conversa com o servidor X falhar, ninguém fica sem a área de trabalho
  janela.setIgnoreMouseEvents(true);
  if (LINUX) ouvirClique(); else janela.setAlwaysOnTop(true, 'screen-saver');
  janela.webContents.on('console-message', ({ level, message }) => { if (level === 'error') console.error('[tela]', message); });
  janela.loadFile(aqui('../tela/index.html'));

  for (const mudou of ['display-metrics-changed', 'display-added', 'display-removed']) screen.on(mudou, () => janela.setBounds(area()));
  ipcMain.on('pronta', () => { avisarVoce(); avisarFamilia(); janela.showInactive(); seguirMouse(); procurarVersao(); });
  ipcMain.on('pegar-mouse', (_, sim) => { if (!LINUX) janela.setIgnoreMouseEvents(!sim); });
  ipcMain.on('baixar', baixar);
  ipcMain.on('nome', (_, nome) => { janelinha?.close(); chamarDe({ tipo: 'nome', nome }); });

  bandeja = new Tray(nativeImage.createFromPath(aqui('icone.png')).resize({ width: LINUX ? 22 : 16 }));
  bandeja.setToolTip('Joli Desktop');
  montarMenu();
}

// A área sem a barra e sem a dock. Do tamanho do monitor inteiro, o GNOME trata a janela como tela cheia: esconde a barra
// e segura as notificações.
const area = () => screen.getPrimaryDisplay().workArea;

const avisarFamilia = () => janela.webContents.send('familia', { podem: [...podem], quantos });
function mudarFamilia() { avisarFamilia(); montarMenu(); }

// ----- como eles chamam a pessoa (nucleo/voce.js), guardado de uma vez para a outra
const avisarVoce = () => janela.webContents.send('voce', voce);
const arquivoVoce = () => join(app.getPath('userData'), 'voce.json');
function lerVoce() {
  // na primeira vez o arquivo não existe; estragado, vale o mesmo
  try { return arrumarVoce(JSON.parse(readFileSync(arquivoVoce(), 'utf8'))); } catch { return arrumarVoce(); }
}
function chamarDe(nova) {
  voce = arrumarVoce(nova);
  try { writeFileSync(arquivoVoce(), JSON.stringify(voce)); } catch (e) { console.error('Na próxima vez eles vão esquecer o seu nome.', e.message); }
  avisarVoce(); montarMenu();
}
function perguntarNome() {
  if (janelinha) { janelinha.focus(); return; }
  janelinha = new BrowserWindow({
    width: 360, height: 220, useContentSize: true, resizable: false, minimizable: false, maximizable: false, alwaysOnTop: true, autoHideMenuBar: true, show: false,
    icon: aqui('icone.png'), webPreferences: { preload: aqui('ponte.cjs') },
  });
  janelinha.removeMenu();
  janelinha.once('ready-to-show', () => janelinha.show());
  janelinha.on('closed', () => { janelinha = null; montarMenu(); });
  janelinha.loadFile(aqui('../tela/nome.html'), { query: { nome: voce.nome, max: String(NOME_MAX) } });
}

// ----- a versão nova (nucleo/versao.js): uma pergunta ao GitHub cada vez que o app instalado abre. Do código, a versão é
// 0.0.0 (a de verdade é a tag), e tudo pareceria novidade
const ULTIMA = 'lucaspolo/joli-desktop/releases/latest';
const baixar = () => shell.openExternal(`https://github.com/${ULTIMA}`);
async function procurarVersao() {
  if (!app.isPackaged) return;
  try {
    const r = await net.fetch(`https://api.github.com/repos/${ULTIMA}`, { signal: AbortSignal.timeout(15_000) });
    if (r.ok) novidade = versaoNova((await r.json()).tag_name, app.getVersion());
  } catch { /* sem internet: fica para a próxima vez */ }
  if (!novidade || janela.isDestroyed()) return;
  janela.webContents.send('novidade', novidade);
  montarMenu();
}

// No Windows é por aqui que a página sabe que o mouse chegou num porquinho e pede para pegar o clique.
// ⚠️ Pelo XWayland o sistema só conta onde está o mouse enquanto ele passa por janelas X11 (e pelos porquinhos). Por isso
// a página recebe só as mudanças: posição que não muda faz tempo é posição velha, e ela para de confiar.
function seguirMouse() {
  let antes = '';
  const relogio = setInterval(() => {
    if (!janela.isVisible()) return;
    const p = screen.getCursorScreenPoint(), b = janela.getBounds(), agora = `${p.x},${p.y}`;
    if (agora === antes) return;
    antes = agora;
    janela.webContents.send('mouse', { x: p.x - b.x, y: p.y - b.y });
  }, 33);
  // sem isto, ao sair o relógio consulta a janela que já não existe, e o erro segura o app aberto num diálogo
  janela.on('closed', () => clearInterval(relogio));
}

async function ouvirClique() {
  let entrada = null, ultimas = [];
  const passar = () => {
    if (!entrada || janela.isDestroyed()) return;
    const k = screen.getPrimaryDisplay().scaleFactor;
    const areas = ultimas.map(a => ({ x: Math.round(a.x * k), y: Math.round(a.y * k), width: Math.round(a.width * k), height: Math.round(a.height * k) }));
    entrada.pegarEm(janela.getNativeWindowHandle().readUInt32LE(0), areas);
  };
  ipcMain.on('forma', (_, areas) => { ultimas = areas; passar(); });
  janela.on('closed', () => entrada?.fechar());
  try { entrada = await abrirEntrada(); passar(); } catch (e) { console.error('Os porquinhos não vão ouvir o mouse.', e.message); }
}

// a página não sabe que foi escondida (backgroundThrottling desligado): sem o aviso, continuaria desenhando para ninguém
function esconder(sim) {
  escondido = sim;
  if (sim) janela.hide(); else janela.showInactive();
  janela.webContents.send('escondida', sim);
  montarMenu();
}

// refeito a cada escolha: no Linux, a marca de um item não muda no menu que já está na bandeja
function montarMenu() {
  // ao sair com a janelinha do nome aberta, ela fecha depois da bandeja
  if (bandeja.isDestroyed()) return;
  bandeja.setContextMenu(Menu.buildFromTemplate([
    ...(novidade ? [{ label: `Baixar a versão ${novidade}`, click: baixar }, { type: 'separator' }] : []),
    ...Object.entries(FAMILIA).map(([quem, { nome }]) => ({
      label: nome, type: 'checkbox', checked: podem.has(quem),
      click: ({ checked }) => { if (checked) podem.add(quem); else podem.delete(quem); mudarFamilia(); },
    })),
    { type: 'separator' },
    { label: 'Quantos por vez', submenu: [1, 2, 3, Object.keys(FAMILIA).length].map(n => ({
      label: n > 3 ? 'Todos' : String(n), type: 'radio', checked: n === quantos, click: () => { quantos = n; mudarFamilia(); },
    })) },
    { label: 'Como eles me chamam', submenu: [
      ...[['mamae', 'Mamãe'], ['papai', 'Papai'], ['nenhum', 'Cada um do seu jeito']].map(([tipo, label]) => ({ label, type: 'radio', checked: voce.tipo === tipo, click: () => chamarDe({ tipo }) })),
      // no menu, um & sozinho vira atalho de teclado
      { label: voce.nome ? `${voce.nome.replaceAll('&', '&&')} (trocar…)` : 'Pelo nome…', type: 'radio', checked: voce.tipo === 'nome', click: perguntarNome },
    ] },
    { label: 'Chamar todo mundo', click: () => janela.webContents.send('chamar') },
    { label: 'Hora de nanar', click: () => janela.webContents.send('nanar') },
    { label: 'Esconder', type: 'checkbox', checked: escondido, click: ({ checked }) => esconder(checked) },
    { type: 'separator' },
    { label: app.isPackaged ? `Versão ${app.getVersion()}` : 'Versão do código', enabled: false },
    { label: 'Sair', click: () => app.quit() },
  ]));
}
