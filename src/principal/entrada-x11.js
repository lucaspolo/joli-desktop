// Diz ao servidor X em que pedaços da janela o clique pega (a região "Input" da extensão SHAPE); o resto passa para a
// janela de baixo. O Electron só tem tudo ou nada (`setIgnoreMouseEvents`) e o `setShape`, que corta também o que
// aparece: o corte chega antes ou depois do desenho, e quem está andando sai decepado.
// O protocolo: https://www.x.org/releases/current/doc/xproto/x11protocol.html e .../doc/xextproto/shape.html
import { readFileSync } from 'node:fs';
import { connect } from 'node:net';

const COOKIE = 'MIT-MAGIC-COOKIE-1';
const QUERY_EXTENSION = 98, CREATE_WINDOW = 1, MAP_WINDOW = 8, CONFIGURE_WINDOW = 12, SHAPE_RECTANGLES = 1;
const SET = 0, INPUT = 2, INPUT_OUTPUT = 1, FUNDO = 1 << 1, OVERRIDE_REDIRECT = 1 << 9, X = 1;
const LA_FORA = -8;
// o GNOME recebe a área nova por outro caminho (o Xwayland); o empurrão tem de chegar depois dela
const EMPURRAR_DEPOIS = 50;
const ate4 = n => (n + 3) & ~3;

/** a senha da tela `numero` num arquivo .Xauthority, ou null */
export function lerSenha(arquivo, numero) {
  let i = 0;
  const campo = () => { const n = arquivo.readUInt16BE(i), c = arquivo.subarray(i + 2, i + 2 + n); i += 2 + n; return c; };
  while (i + 2 < arquivo.length) {
    i += 2; campo(); // a família e o endereço da máquina: o soquete é sempre o daqui
    const tela = campo().toString(), nome = campo().toString(), senha = campo();
    if (nome === COOKIE && (tela === '' || tela === numero)) return senha;
  }
  return null;
}

function pedidoDeConexao(senha) {
  const nome = senha ? COOKIE : '', b = Buffer.alloc(12 + ate4(nome.length) + ate4(senha?.length ?? 0));
  b.write('l', 0); b.writeUInt16LE(11, 2); b.writeUInt16LE(nome.length, 6); b.writeUInt16LE(senha?.length ?? 0, 8);
  b.write(nome, 12); senha?.copy(b, 12 + ate4(nome.length));
  return b;
}

function pedidoDaExtensao(nome) {
  const b = Buffer.alloc(8 + ate4(nome.length));
  b[0] = QUERY_EXTENSION; b.writeUInt16LE(b.length / 4, 2); b.writeUInt16LE(nome.length, 4); b.write(nome, 8);
  return b;
}

/** sem nenhum retângulo, o clique não pega em lugar nenhum */
export function pedidoDosRetangulos(extensao, janela, areas) {
  const b = Buffer.alloc(16 + 8 * areas.length);
  b[0] = extensao; b[1] = SHAPE_RECTANGLES; b.writeUInt16LE(b.length / 4, 2);
  b[4] = SET; b[5] = INPUT; b.writeUInt32LE(janela, 8);
  areas.forEach(({ x, y, width, height }, i) => {
    const o = 16 + 8 * i;
    b.writeInt16LE(x, o); b.writeInt16LE(y, o + 2); b.writeUInt16LE(width, o + 4); b.writeUInt16LE(height, o + 6);
  });
  return b;
}

function pedidoDeJanela(janela, raiz) {
  const b = Buffer.alloc(40);
  b[0] = CREATE_WINDOW; b.writeUInt16LE(10, 2); b.writeUInt32LE(janela, 4); b.writeUInt32LE(raiz, 8);
  b.writeInt16LE(LA_FORA, 12); b.writeInt16LE(LA_FORA, 14);
  b.writeUInt16LE(1, 16); b.writeUInt16LE(1, 18); b.writeUInt16LE(INPUT_OUTPUT, 22);
  b.writeUInt32LE(FUNDO | OVERRIDE_REDIRECT, 28); b.writeUInt32LE(0, 32); b.writeUInt32LE(1, 36);
  return b;
}
function pedidoDeMostrar(janela) { const b = Buffer.alloc(8); b[0] = MAP_WINDOW; b.writeUInt16LE(2, 2); b.writeUInt32LE(janela, 4); return b; }
function pedidoDeMover(janela, x) {
  const b = Buffer.alloc(16);
  b[0] = CONFIGURE_WINDOW; b.writeUInt16LE(4, 2); b.writeUInt32LE(janela, 4); b.writeUInt16LE(X, 8); b.writeInt32LE(x, 12);
  return b;
}

/** abre a conversa com o servidor X; devolve `pegarEm(janela, areas)`, com as áreas em pixels da tela, e `fechar()` */
export async function abrirEntrada({ DISPLAY = '', XAUTHORITY, HOME } = process.env) {
  const numero = DISPLAY.match(/^(?:unix)?:(\d+)/)?.[1];
  if (!numero) throw new Error(`entrada-x11: não sei falar com a tela "${DISPLAY}"`);
  let senha = null;
  try { senha = lerSenha(readFileSync(XAUTHORITY || `${HOME}/.Xauthority`), numero); } catch { /* servidor sem senha */ }

  const soquete = connect(`/tmp/.X11-unix/X${numero}`);
  let chegou = Buffer.alloc(0), avisar = () => {}, erro = null;
  soquete.on('data', d => { chegou = Buffer.concat([chegou, d]); avisar(); });
  soquete.on('error', e => { erro = e; avisar(); });
  soquete.on('close', () => { erro ??= new Error('entrada-x11: o servidor X desligou'); avisar(); });
  const ler = async n => {
    while (chegou.length < n) { if (erro) throw erro; await new Promise(r => { avisar = r; }); }
    const b = chegou.subarray(0, n); chegou = chegou.subarray(n);
    return b;
  };

  soquete.write(pedidoDeConexao(senha));
  const cabeca = await ler(8), resto = await ler(cabeca.readUInt16LE(6) * 4);
  if (cabeca[0] !== 1) { soquete.destroy(); throw new Error(`entrada-x11: conexão recusada: ${resto.toString('latin1', 0, cabeca[1])}`); }
  soquete.write(pedidoDaExtensao('SHAPE'));
  const resposta = await ler(32);
  if (resposta[0] !== 1 || !resposta[8]) { soquete.destroy(); throw new Error('entrada-x11: o servidor X não tem a extensão SHAPE'); }
  const extensao = resposta[9];

  // ⚠️ Sem este empurrão, um porquinho às vezes não sente o mouse. O GNOME guarda o que está embaixo do mouse e só refaz a
  // conta quando alguma janela se mexe: mudar a área do clique não conta, e os movimentos seguem indo para a janela de
  // baixo. Esta janela de 1 ponto, do lado de fora da tela, existe para se mexer. Ela precisa de um fundo: sem nada
  // desenhado o GNOME a dá por escondida, e mexer nela não adianta.
  const raiz = resto.readUInt32LE(32 + ate4(resto.readUInt16LE(16)) + resto[21] * 8), empurrao = resto.readUInt32LE(4) + 1;
  soquete.write(pedidoDeJanela(empurrao, raiz)); soquete.write(pedidoDeMostrar(empurrao));
  let x = LA_FORA, relogio = null;
  const empurrar = () => { relogio = null; if (!erro) soquete.write(pedidoDeMover(empurrao, x = 2 * LA_FORA + 1 - x)); };

  // daqui em diante só chegariam avisos e erros, que não mudam nada
  soquete.removeAllListeners('data'); soquete.resume(); chegou = Buffer.alloc(0);
  return {
    pegarEm(janela, areas) {
      if (erro) return;
      soquete.write(pedidoDosRetangulos(extensao, janela, areas));
      // sem recomeçar a conta: com alguém andando a área muda o tempo todo, e o empurrão nunca viria
      relogio ??= setTimeout(empurrar, EMPURRAR_DEPOIS);
    },
    fechar() { clearTimeout(relogio); soquete.destroy(); },
  };
}
