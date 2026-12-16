// As coisas que eles trazem, usam e comem, em cubinhos. O que vem da Joli Farm sem mudança está em src/joli-farm/render/.
import { vBiscoito } from '../joli-farm/render/bonecos.js';
import { VI, vTrufa } from '../joli-farm/render/modelos.js';
import { Vox, geo, malha } from '../joli-farm/render/voxels.js';

/** uma malha de cubinhos guardada pela chave; `lado` é quantos cubinhos dão um ladrilho */
export const coisa = (chave, vox, lado, origem = [0.5, 0, 0.5]) => malha(geo('coisa' + chave, () => vox().build(1 / lado, { origin: origem })));
/** a melancia do Dani, do tamanho dele; `corte` é até que z ela ainda não foi comida, para o vermelho ficar de frente para quem olha */
export const vMelanciona = (corte = 99) => {
  const v = new Vox(), [a, b] = [21, 16];
  for (let x = -a; x <= a; x++) for (let y = -b; y <= b; y++) for (let z = -b; z <= Math.min(b, corte); z++) {
    const d = Math.hypot(x / a, y / b, z / b);
    if (d > 1) continue;
    const gomo = Math.sin(Math.atan2(z, y) * 7 + Math.sin(x * 0.5) * 0.6);
    const casca = gomo > 0.25 ? 0x2f7d32 : 0x58aa48, semente = (y * 3 + z * 5 + x) % 17 === 0 && d > 0.35 && d < 0.75;
    v.set(x, y + b, z, d > 0.93 ? casca : d > 0.84 ? 0xe9f2cf : semente ? 0x2d2a2a : 0xe2443f);
  }
  return v;
};
export const vTerrinha = () => { const v = new Vox(); v.ell(0, 0, 0, 6, 3.5, 5, 0x7a4e2e, (x, y) => y >= 0); return v; };
export const vCaixote = () => {
  const v = new Vox();
  v.box(-7, 0, -5, 7, 8, 5, (x, y, z) => (Math.abs(x) === 7 || Math.abs(z) === 5 || y === 0 ? (y % 3 === 2 ? 0x8a5a36 : 0xc99a66) : null));
  return v;
};
/** o prato da Picolla, e o macarrão separado dele, para ir sumindo a cada garfada */
export const vPrato = () => {
  const v = new Vox();
  for (let x = -11; x <= 11; x++) for (let z = -11; z <= 11; z++) {
    const r = Math.hypot(x, z);
    if (r <= 11.3) v.set(x, r > 8.5 ? 1 : 0, z, r > 10 ? 0xd8323a : 0xfdfdfb);
  }
  return v;
};
export const vMacarrao = () => {
  const v = new Vox(), fio = [0xf2cf6a, 0xe8bd4e, 0xf8dd8a], molho = [0xc8301f, 0xdc4630];
  // os fios dão voltas no monte: a cor muda com o ângulo e a altura, como num ninho
  v.ell(0, 1, 0, 8, 5, 8, (x, y, z) => (y < 1 ? null : fio[(Math.round(Math.atan2(z, x) * 5 + y * 1.6 + Math.hypot(x, z) * 0.9) % 3 + 3) % 3]));
  v.ell(0, 5, 0, 5.4, 1.9, 5.4, (x, y, z) => (Math.hypot(x, z) < 4.2 + Math.sin(Math.atan2(z, x) * 5) ? molho[(x + y + z) & 1] : null));
  for (const [x, z] of [[-2.5, 1.5], [2.5, 2], [0, -2.5]]) v.ell(x, 7, z, 1.9, 1.7, 1.9, 0xb57650);
  v.ell(0, 8, 0.5, 1.6, 0.7, 1, 0x62bb58);
  return v;
};
export const vFumaca = () => { const v = new Vox(); v.ell(0, 1, 0, 1.4, 1.4, 1.4, 0xffffff); return v; };

// ----- do Jaca: o presente, com a tampa separada, para ela voar, e a placa
const LACO = 0xe0463e, PAPEL = [0x6aa7da, 0x8fc0ea];
export const vPresente = () => {
  const v = new Vox();
  v.box(-7, 0, -7, 7, 9, 7, (x, y, z) => (y === 9 && Math.abs(x) < 6 && Math.abs(z) < 6 ? null : Math.abs(x) <= 1 || Math.abs(z) <= 1 ? LACO : PAPEL[(x + y + z) % 5 === 0 ? 1 : 0]));
  return v;
};
export const vTampa = () => {
  const v = new Vox();
  v.box(-8, 10, -8, 8, 12, 8, (x, y, z) => (Math.abs(x) <= 1 || Math.abs(z) <= 1 ? LACO : PAPEL[1]));
  for (const s of [-1, 1]) v.ell(s * 3.5, 15, 0, 3, 2.4, 1.4, (x, y) => (Math.hypot(x - s * 3.5, y - 15) < 1.2 ? 0xb8342c : LACO));
  v.box(-1, 13, -1, 1, 15, 1, 0xb8342c);
  return v;
};
/** a seta aponta para +x */
export const vPlaca = () => {
  const v = new Vox(), tabua = (x, y) => ((y * 3 + Math.floor(x / 7)) % 5 ? 0xd9a868 : 0xc99a5c);
  v.box(-1, 0, -1, 1, 26, 0, 0x8a5a36); v.ell(0, 0, 0, 5, 2, 4, 0x7a4e2e, (x, y) => y >= 0);
  v.box(-11, 14, 1, 11, 24, 2, tabua);
  for (let i = 1; i <= 5; i++) v.box(11 + i, 14 + i, 1, 11 + i, 24 - i, 2, tabua);
  v.box(-7, 18, 3, 6, 20, 3, 0xfdf6ea);
  for (let i = 0; i <= 3; i++) v.box(5 + i, 16 + i, 3, 5 + i, 22 - i, 3, 0xfdf6ea);
  return v;
};

// ----- a cozinha da Popi e os bombons do Popo
const ESCURO = [0x5a3020, 0x6b3a26];
/** o da forminha de papel, com o confeito em cima */
export const vBombom = () => {
  const v = new Vox();
  for (let y = 0; y <= 2; y++) v.ell(0, y, 0, 4 + y * 0.5, 0.6, 4 + y * 0.5, (x, _, z) => (Math.round(Math.atan2(z, x) * 5) % 2 ? 0xf2c9a0 : 0xe0a878));
  v.ell(0, 3, 0, 4, 4.2, 4, (x, y, z) => ESCURO[(x + y + z) & 1], (x, y) => y >= 2);
  for (const [x, z] of [[0, 0], [2, 1], [-2, 1], [0, -2]]) v.set(x, Math.round(7 - Math.hypot(x, z) * 0.4), z, 0xf6d08a);
  return v;
};
/** a tigela com a massa, e a colher de pau que mexe nela */
export const vTigela = () => {
  const v = new Vox();
  for (let y = 0; y <= 6; y++) { const r = 4.5 + y * 0.75; v.ell(0, y, 0, r, 0.6, r, (x, _, z) => (Math.hypot(x, z) > r - 1.6 || y === 0 ? (y === 4 ? 0xf28ab8 : 0xfdfaf2) : null)); }
  v.ell(0, 4, 0, 5.8, 1.2, 5.8, (x, y, z) => (Math.round(Math.atan2(z, x) * 2 + Math.hypot(x, z)) % 4 ? 0xf2d27a : 0xf9e3a0));
  return v;
};
export const vColherDePau = () => { const v = new Vox(); v.box(0, -9, 0, 0, 3, 0, 0xc9955a); v.ell(0, -11, 0, 1.8, 2.4, 0.9, 0xb57f48); return v; };
/** o forninho de barro, com a boca para a frente */
export const vForninho = () => {
  const v = new Vox(), barro = [0xd99a6a, 0xcf8c5c, 0xe0a678], pedra = [0xb8aca0, 0xa89c92];
  v.box(-13, 0, -11, 13, 4, 11, (x, y, z) => pedra[(Math.floor((x + (y > 2 ? 3 : 0)) / 5) + Math.floor(z / 5) + (y > 2 ? 1 : 0)) & 1]);
  v.ell(0, 5, 0, 12, 12.5, 10.5, (x, y, z) => barro[Math.abs(x * 3 + y * 5 + z * 7) % 3], (x, y) => y >= 5);
  v.box(-2, 15, -6, 2, 21, -2, (x, y) => (y === 21 ? 0xa86a42 : barro[y % 3]));
  // a boca: o arco de tijolo, o escuro de dentro e a brasa
  for (let x = -7; x <= 7; x++) for (let y = 5; y <= 13; y++) {
    const d = Math.hypot(x, Math.max(0, y - 7));
    if (d > 7.2) continue;
    for (let z = 4; z <= 12; z++) v.set(x, y, z, null);
    if (d > 5.4) v.box(x, y, 4, x, y, 11, 0xa8553a); else v.set(x, y, 3, y <= 6 ? ((x + y) & 1 ? 0xff9a2e : 0xffc94a) : y === 7 && x % 3 === 0 ? 0xe85a1c : 0x3a241c);
  }
  return v;
};
/** o bolo de fubá da Vovó: cobertura escorrendo e morangos em volta */
export const vBolo = () => {
  const v = new Vox(), massa = [0xeab54e, 0xe0a63e, 0xf2c56a], glace = 0xfdf3ea, rosa = 0xf7b6cf;
  for (let y = 1; y <= 7; y++) v.ell(0, y, 0, 8.4, 0.6, 8.4, (x, _, z) => (y === 4 ? 0xf7b6cf : massa[Math.abs(x * 5 + y * 3 + z * 7) % 3]));
  for (let x = -9; x <= 9; x++) for (let z = -9; z <= 9; z++) {
    const r = Math.hypot(x, z);
    if (r > 8.8) continue;
    v.box(x, 8, z, x, 9, z, glace);
    if (r > 7.6) for (let y = 7; y >= 7 - Math.round(1.6 + Math.sin(Math.atan2(z, x) * 7) * 1.6); y--) v.set(x, y, z, glace);
  }
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 2 * Math.PI + 0.3, x = Math.round(Math.cos(a) * 5.6), z = Math.round(Math.sin(a) * 5.6);
    v.ell(x, 10.6, z, 1.3, 1.5, 1.3, (X, Y, Z) => ((X + Y + Z) % 3 ? 0xe23a48 : 0xf2697a)); v.set(x, 12, z, 0x5ea341);
  }
  v.ell(0, 10, 0, 2, 1, 2, rosa);
  return v;
};
// ----- o pôr do sol do Popo e da Popi: o sol desce atrás do morro
export const vMorro = () => {
  const v = new Vox(), verde = [0x7cbf5a, 0x6fb24e, 0x8acb68];
  v.ell(0, 0, 0, 30, 13, 5, (x, y, z) => verde[Math.abs(x * 3 + y * 7 + z * 5) % 3], (x, y) => y >= 0);
  for (const [x, y] of [[-18, 6], [-9, 9], [7, 10], [17, 7]]) { v.set(x, y, 6, 0xfff3b0); v.set(x, y - 1, 6, 0x4f9a3d); }
  return v;
};
/** o sol no ponto mais alto, e a cada `desce` um cubinho mais baixo; o que passa do chão não aparece */
export const vSol = desce => {
  const v = new Vox(), meio = 25 - desce;
  for (let x = -12; x <= 12; x++) for (let y = Math.max(0, meio - 12); y <= meio + 12; y++) { const d = Math.hypot(x, y - meio); if (d <= 12.3) v.box(x, y, -1, x, y, 1, d > 10 ? 0xffb347 : d > 7 ? 0xffc65c : 0xffdb7d); }
  return v;
};

// ----- a Missão NANO da Lúcia (060-missao-nanos.js da v1): o foguete de garrafa, a plataforma de palito de picolé, o
// paraquedas de guardanapo e a tripulação
export const vFoguete = () => {
  const v = new Vox(), pet = (x, y, z) => (x <= -2 && z > 0 ? 0xeefaf6 : 0xcfe9e2), vermelho = 0xe0463e, aleta = 0xc9955a;
  v.ell(0, 2.5, 0, 1.6, 1, 1.6, 0x2f6fd6);
  for (let y = 3; y <= 16; y++) v.ell(0, y, 0, 3.3, 0.6, 3.3, y >= 8 && y <= 10 ? (x, _, z) => (y === 9 && (x + z) % 3 === 0 ? 0xffffff : vermelho) : pet);
  for (let i = 0; i <= 2; i++) v.ell(0, 17 + i, 0, 3 - i * 0.6, 0.6, 3 - i * 0.6, pet);
  v.box(-1, 12, 3, 1, 14, 3, 0xffffff); v.set(0, 13, 4, 0x6fb7e8); v.set(-1, 13, 4, 0x6fb7e8); v.set(0, 12, 4, 0x6fb7e8);
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = 3; k <= 6; k++) for (let y = 0; y <= 7 - k; y++) v.set(dx * k, y + 1, dz * k, aleta);
  for (let y = 19; y <= 25; y++) v.ell(0, y, 0, 2.6 - (y - 19) * 0.38, 0.6, 2.6 - (y - 19) * 0.38, y % 2 ? 0xf28fac : 0xf2d14a);
  v.ell(0, 26.5, 0, 1.2, 1.2, 1.2, 0xffffff);
  return v;
};
export const vChama = () => { const v = new Vox(); for (let y = 0; y <= 7; y++) { const r = 2.4 * Math.sin((y + 1.5) / 9.5 * Math.PI); v.ell(0, -y, 0, r, 0.6, r, y < 2 ? 0xfff3b0 : y < 5 ? 0xffc04a : 0xf2662e); } return v; };
export const vPlataforma = () => {
  const v = new Vox();
  v.box(-7, 0, -7, 7, 0, 7, (x, y, z) => ((x + z) % 5 === 0 ? 0xd9bf8c : 0xe8d0a0));
  for (let y = 1; y <= 22; y++) for (const x of [-5, 5]) v.set(x, y, -6, 0xe8d0a0);
  for (let y = 4; y <= 22; y += 6) v.box(-5, y, -6, 5, y, -6, 0xd9bf8c);
  return v;
};
export const vParaquedas = (cor, cor2) => {
  const v = new Vox();
  for (let x = -9; x <= 9; x++) for (let z = -9; z <= 9; z++) for (let y = 12; y <= 17; y++) {
    const d = (x / 9) ** 2 + ((y - 12) / 5) ** 2 + (z / 9) ** 2;
    if (d <= 1 && d >= 0.62) v.set(x, y, z, Math.floor((Math.atan2(z, x) + Math.PI) / (Math.PI / 4)) % 2 ? cor : cor2);
  }
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 0; i <= 11; i++) v.set(Math.round(dx * 8 * i / 11), i + 1, Math.round(dz * 8 * i / 11), 0xf2f2f2);
  return v;
};
/** uma nano da tripulação, de capacete de tampinha */
export const vTripulante = (roupa, cabelo, tampinha) => {
  const v = new Vox(), pele = 0xfbdfca, preto = 0x2a1a14;
  for (const s of [-1, 1]) { v.box(s * 2 - (s > 0 ? 1 : 0), 0, -1, s * 2 + (s < 0 ? 1 : 0), 4, 1, 0x5a78b8); v.box(s * 2 - (s > 0 ? 1 : 0), 0, -1, s * 2 + (s < 0 ? 1 : 0), 0, 2, 0xfdfdfb); }
  v.ell(0, 7, 0, 3.2, 3.6, 2.4, roupa);
  for (const s of [-1, 1]) { v.box(s * 4, 5, 0, s * 4, 9, 0, roupa); v.set(s * 4, 4, 0, pele); }
  v.ell(0, 14, -0.5, 4.4, 4.6, 3.8, cabelo); v.ell(0, 13.5, 0.8, 3.6, 3.6, 3, pele);
  v.frente(-2, 14, preto); v.frente(2, 14, preto); v.frente(-1, 12, 0xd8566a); v.frente(0, 12, 0xd8566a); v.frente(1, 12, 0xd8566a);
  v.box(-4, 17, -4, 4, 17, 4, (x, y, z) => ((x + z) & 1 ? 0xffffff : tampinha)); v.box(-3, 18, -3, 3, 19, 3, tampinha);
  return v;
};

const COMIDAS = { ...VI, trufa: vTrufa, biscoito: vBiscoito, bombom: vBombom };
// o lanche preferido de cada um
const LANCHES = { ed: 'abobora', hud: 'morango', milton: 'milho', beto: 'tomate', jaca: 'bombom', pelucio: 'cenoura', patrinho: 'trufa', maurinho: 'ovo', picoca: 'alface', picolla: 'tomate', dani: 'melancia', kevin: 'milho', luma: 'biscoito', popo: 'bombom', popi: 'bolo', lucia: 'morango' };
export const lancheDe = (quem, lado) => coisa('lanche' + LANCHES[quem], COMIDAS[LANCHES[quem]], lado);
