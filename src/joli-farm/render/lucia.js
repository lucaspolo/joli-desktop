// A Lúcia, a dona do Nano Hostel: o trecho de src/render/bonecos.js da Joli Farm, sem mudança (o `bonecos.js` daqui ainda traz
// o desenho antigo dela).
import { Vox, hash } from './voxels.js';

const lerp = (a, b, t) => a + (b - a) * t;
// O desenho é o das ilustrações que o Lucas mandou (dezembro de 2026): cabelo castanho em duas marias-chiquinhas (a da
// esquerda alta, a da direita mais baixa, caindo do lado), com as chuquinhas de bolinhas amarelas e a franja de lado;
// camiseta branca de manga curta, jardineira amarela de short com a barra dobrada, os botões e os bolsos; descalça, de
// braços cruzados, e os óculos escuros de armação amarela (vLucia(false) tira os óculos e abre os olhos e o sorriso).
// O megafone (Missão NANO, artes) fica preso no braço cruzado, e o chapéu de festa no alto da cabeça (LUCIA.chapeu).
export const LUCIA = { escala: 1 / 224, megafone: [10, 34, 9], chapeu: 0.3,
  pele: 0xf8d9c2, sombra: 0xe9b89d, dobraPele: 0xdca085, bochecha: 0xf4a7a0, joelho: 0xf1bfb0, unha: 0xfbe8dc,
  cabelo: 0x5c3519, cabeloEscuro: 0x3d2110, brilho: 0x95603a, reflexo: 0xc08a5c,
  camiseta: 0xfcfbf8, camisetaSombra: 0xe3e0d9,
  macacao: 0xf7d44c, macacaoSombra: 0xe6bb2e, barra: 0xeec23a, costura: 0xc9971b, botao: 0xf0bd2c, botaoBrilho: 0xfde58a, botaoBorda: 0xb8861a,
  chuquinha: 0xf6cb2c, chuquinhaSombra: 0xdca716, chuquinhaBrilho: 0xfff1a8,
  armacao: 0xf3c62f, armacaoSombra: 0xd09f18, lente: 0x2e1a10, lenteBaixo: 0x6b4026, lenteBrilho: 0xd9b394,
  olho: 0x4a2814, iris: 0x8c5530, branco: 0xffffff, cilio: 0x1c120d, boca: 0x8f3434, lingua: 0xec7f86, preto: 0x141010 };
export function vLucia(oculos = true){
  const v = new Vox(), C = LUCIA;
  // um traço grosso de A a B (bolinhas de raio ra a rb ao longo do caminho), para braços, pernas e mechas
  const seg = (a, b, ra, c, rb = ra, cond) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * 2) + 1; for (let i = 0; i <= n; i++){ const t = i / n, r = lerp(ra, rb, t); v.ell(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), r, r, r, c, cond); } };
  // os fios do cabelo: listras que descem (mais claras e mais escuras), como as mechas do desenho
  const fio = (x, y, z) => { const h = hash(Math.round((x * 2 + z) / 2), Math.floor(y / 5), Math.round((z * 2 - x) / 3)); return h < 0.1 ? C.brilho : h > 0.92 ? C.cabeloEscuro : C.cabelo; };
  // a coluna (x, y) vista de frente: o cubinho mais à frente; poe(x, y, c, d) pinta d cubinhos à frente dele
  const zFrente = (x, y) => { for (let z = 40; z >= -40; z--) if (v.has(x, y, z)) return z; return null; };
  const poe = (x, y, c, d = 0) => { const z = zFrente(x, y); if (z != null) v.set(x, y, z + d, c); };

  // ----- os pés descalços, gordinhos, com os dedinhos e as unhas
  for (const s of [-1, 1]){
    v.ell(s * 4.6, 1.7, 1.4, 2.8, 1.9, 4.3, C.pele, (x, y) => y >= 0);
    for (const k of [-2, -1, 0, 1, 2]){ const x = Math.round(s * 4.6 + k); v.set(x, 0, 5, C.pele); v.set(x, 1, 5, k === -s * 2 ? C.unha : C.pele); }
    for (const k of [-1.5, -0.5, 0.5, 1.5]) v.set(Math.round(s * 4.6 + k), 1, 6, C.sombra);
    v.set(Math.round(s * 4.6), 0, -3, C.sombra);
  }
  // ----- as pernas: grossinhas, mais largas em cima, com o joelho rosado
  for (const s of [-1, 1]) for (let y = 3; y <= 17; y++){
    const r = 2.5 + (y - 3) * 0.1;
    v.ell(s * (4.5 + (y - 3) * 0.02), y, 0.4, r, 0.6, r, (x, yy, z) => (yy === 9 || yy === 10) && z >= 2 && Math.abs(x - s * 4.5) <= 1.2 ? C.joelho : C.pele);
  }
  // ----- a jardineira: o short amarelo com a barra dobrada, a costura do meio, os bolsos e os botões do lado
  v.ell(0, 21.5, 0.2, 9.4, 5.2, 7, C.macacao, (x, y) => y >= 17 && y <= 26);
  for (const s of [-1, 1]){
    v.ell(s * 4.8, 19.5, 0.4, 4.6, 3.2, 5, C.macacao, (x, y) => y >= 17);
    // a barra dobrada, mais larga e com a sombra de baixo
    for (let y = 15; y <= 17; y++) v.ell(s * 4.9, y, 0.4, 5 + (y === 16 ? 0.25 : 0), 0.6, 5.3, y === 15 ? C.macacaoSombra : C.barra);
  }
  for (let y = 17; y <= 22; y++) poe(0, y, C.costura);
  for (const s of [-1, 1]){
    // os bolsos da frente: a boca curva do bolso e a costura dupla
    for (let k = 0; k <= 4; k++) poe(s * (3 + k), 24 - Math.round(k * k * 0.22), C.costura);
    for (let y = 18; y <= 21; y++) poe(s * 8, y, C.macacaoSombra);
    // o botão da cintura, do lado
    v.ell(s * 9.4, 25, 1.5, 1.2, 1.2, 1, C.botao); v.set(s * 10, 25, 2, C.botaoBrilho);
  }
  // ----- o tronco: a camiseta branca por baixo, a cintura e o peitilho da jardineira, as alças cruzando o ombro
  v.ell(0, 31, 0, 8.6, 8.6, 6.4, (x, y) => y <= 26 ? C.macacao : C.camiseta, (x, y) => y >= 24 && y <= 39);
  for (const e of [...v.m.values()]) {
    if (e.y < 24 || e.y > 39 || e.c !== C.camiseta) continue;
    const peito = Math.abs(e.x) <= 6 && e.y <= 35 && e.z >= 2, alca = e.y >= 32 && Math.abs(Math.abs(e.x) - 5) <= 1.2;
    if (peito || alca) e.c = e.y === 35 && peito ? C.macacaoSombra : C.macacao;
  }
  for (let x = -8; x <= 8; x++) if (v.has(x, 26, zFrente(x, 26))) poe(x, 26, C.macacaoSombra);
  for (let x = -5; x <= 5; x++) poe(x, 33, C.costura);
  for (let y = 27; y <= 33; y++){ poe(-6, y, C.costura); poe(6, y, C.costura); }
  // o bolsinho do peito e os dois botões grandes do peitilho, com a borda e o brilho
  for (let x = -2; x <= 2; x++) poe(x, 30, C.costura);
  for (const x of [-2, 2]) for (let y = 27; y <= 29; y++) poe(x, y, C.costura);
  for (const s of [-1, 1]){
    v.ell(s * 4.6, 35, 4.6, 1.6, 1.6, 1.1, C.botao);
    v.set(s * 4.6 + (s < 0 ? -1 : 1), 35, 5, C.botaoBorda); v.set(Math.round(s * 4.6) - 1, 36, 5, C.botaoBrilho);
  }
  // ----- as mangas curtas, com a barra mais escura, e a gola em volta do pescoço
  for (const s of [-1, 1]) v.ell(s * 8.4, 35.3, 0.2, 3.7, 3.6, 3.9, (x, y) => y <= 32 ? C.camisetaSombra : C.camiseta);
  v.box(-2, 38, -1, 2, 42, 2, C.pele);
  for (let x = -3; x <= 3; x++) for (let z = -2; z <= 3; z++) if (Math.abs(x) === 3 || z === -2 || z === 3) v.set(x, 39, z, C.camisetaSombra);
  // ----- os braços cruzados: o braço desce do ombro até o cotovelo, e os antebraços cruzam na frente do peito. O de baixo
  // vai da esquerda para a mão escondida no braço direito; o de cima, da direita até a mão que segura o braço esquerdo
  for (const s of [-1, 1]) seg([s * 9.2, 33.5, 0.8], [s * 10.2, 28.2, 4.4], 2.5, C.pele, 2.4);
  seg([-10.2, 28.2, 4.4], [6.4, 31.2, 7.4], 2.4, C.pele, 2.2);
  v.ell(8.4, 32.4, 6.6, 2.1, 2.2, 1.9, C.pele);
  for (const y of [31, 33]) v.set(9, y, 8, C.sombra);
  seg([10.2, 28.6, 5.2], [-6.4, 33, 9.4], 2.5, C.pele, 2.3);
  v.ell(-8.3, 33.6, 8.4, 2.3, 2.4, 2.1, C.pele);
  for (const y of [32, 34]) for (const x of [-9, -8]) v.set(x, y, 10, C.sombra);
  // as dobras: onde um braço passa por cima do outro e o cotovelo
  for (let x = -6; x <= 8; x++) { const y = Math.round(lerp(31.2, 28.8, (x + 6) / 14)); poe(x, y, C.dobraPele); }
  for (let x = -6; x <= 8; x++) { const y = Math.round(lerp(31.8, 29.6, (x + 6) / 14)); poe(x, y, C.sombra); }
  for (const s of [-1, 1]) v.set(s * 11, 28, 4, C.sombra);
  // ----- a cabeça: grande e redonda, com as bochechas fofas e as orelhas
  v.ell(0, 53, 0.5, 12.4, 12, 11, C.pele);
  for (const s of [-1, 1]){
    v.ell(s * 6.6, 48, 5.2, 4.8, 4.3, 4.4, C.pele);
    v.ell(s * 12.1, 51, -0.6, 2, 3, 2.2, C.pele);
    v.set(s * 13, 51, 0, C.sombra); v.set(s * 13, 50, 0, C.sombra);
  }
  // ----- o cabelo: a capa por cima, curta atrás (na nuca), a franja de lado e as mechas em volta do rosto
  // a franja desce da risca (do lado direito, no alto) para o lado esquerdo, em pontas
  const franja = x => 59.6 + 0.16 * x - ((((x + 40) % 4) + 4) % 4 === 0 ? 1.4 : 0) - (x < -5 ? (-5 - x) * 0.25 : 0);
  const rosto = (x, y) => (x / 10.3) ** 2 + ((y - 50) / 12.5) ** 2 <= 1 && y <= franja(x);
  v.ell(0, 55.4, -0.4, 13.4, 13.3, 12.4, fio, (x, y, z) => !(z > 0 && rosto(x, y)) && (y >= 46 || z < -1 || Math.abs(x) > 10.5));
  v.ell(0, 49.5, -3.2, 12.9, 8.6, 9.6, fio, (x, y, z) => z < -2 && y >= 41 + hash(x, 3, z) * 3);
  for (const s of [-1, 1]){
    // as mechas que descem na frente da orelha, até a bochecha, com as pontas para fora
    seg([s * 10.4, 59, 4.6], [s * 11.4, 46.5, 4.2], 1.9, fio, 1.2);
    seg([s * 11.4, 47, 4.2], [s * 12.6, 43.6, 3.2], 1.2, fio, 0.8);
    seg([s * 9.2, 58, 6.2], [s * 9.8, 49, 6.4], 1.2, fio, 0.8);
  }
  // a risca e as mechas saindo dela, mais escuras
  for (let k = 0; k <= 7; k++){ v.set(5 - Math.round(k * 0.3), 68 - Math.round(k * 0.2), 3 - k, C.cabeloEscuro); }
  for (let x = -8; x <= 6; x += 4) for (let k = 0; k <= 2; k++) poe(x + Math.round(k * 0.4), Math.round(franja(x)) + 1 + k, C.cabeloEscuro);
  // o brilho: a faixa clara em volta da cabeça, como no desenho
  for (const e of v.m.values()) if (e.y >= 62 && e.y <= 63 && e.z > 0 && Math.abs(e.x) <= 9 && (e.c === C.cabelo || e.c === C.brilho || e.c === C.cabeloEscuro) && hash(Math.floor(e.x / 2), 1, 0) < 0.6) e.c = e.y === 62 ? C.reflexo : C.brilho;
  // fios rebeldes no alto
  for (const [x, y, z, dx, dy] of [[-3, 68, 2, -1, 1], [8, 66, -5, 2, 1]])
    for (let i = 0; i <= 2; i++) v.set(x + Math.round(dx * i / 2), y + Math.round(dy * i / 2), z, C.cabelo);
  // ----- as marias-chiquinhas: a da esquerda alta, subindo e abrindo para fora; a da direita mais baixa, caindo do lado.
  // Cada uma tem a chuquinha de duas bolinhas amarelas, com o brilho
  const rabo = (pts, r0, r1) => { for (let i = 1; i < pts.length; i++) seg(pts[i - 1], pts[i], lerp(r0, r1, (i - 1) / (pts.length - 1)), fio, lerp(r0, r1, i / (pts.length - 1))); };
  rabo([[-10, 65.5, -3], [-13, 68, -3.5], [-16.5, 68.4, -4], [-19.3, 66, -3.6], [-21, 62.4, -3], [-21.4, 59.4, -2.4]], 4.2, 1.1);
  for (const [a, b] of [[[-20, 63, -3], [-23.2, 61, -2]], [[-18, 67, -4], [-20.6, 69.4, -4]], [[-21, 60, -2.6], [-20, 56.6, -1.4]]]) seg(a, b, 0.9, fio, 0.5);
  rabo([[11.5, 58, -2.6], [14.2, 56, -3.2], [16, 52.2, -3.4], [16.6, 48, -3.2], [16.2, 44.4, -2.6], [17.6, 42, -2]], 4.1, 1.1);
  for (const [a, b] of [[[15.8, 46, -2.6], [19, 44.4, -2]], [[16.4, 50, -4], [19, 51.4, -4]]]) seg(a, b, 0.9, fio, 0.5);
  const bolinha = (x, y, z, r) => v.ell(x, y, z, r, r, r, (X, Y, Z) => (Y - y) > r * 0.45 && (Z - z) > 0 ? C.chuquinhaBrilho : (Y - y) < -r * 0.5 ? C.chuquinhaSombra : C.chuquinha);
  bolinha(-10.4, 66.6, -0.2, 2.4); bolinha(-7.8, 68, 0.4, 2.2);
  bolinha(12.6, 59.8, 0, 2.4); bolinha(13.8, 62.2, -0.6, 2.2);
  // ----- o rosto
  // as bochechas coradas, com as pintinhas mais claras
  for (const s of [-1, 1]) for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) if (x * x + y * y * 3 <= 5) poe(s * 7.2 + x, 49 + y, (x + y) % 3 === 0 && x ? C.joelho : C.bochecha);
  poe(0, 51, C.sombra); poe(-1, 50, C.sombra);
  if (oculos){
    // as sobrancelhas aparecendo por cima da armação
    for (const s of [-1, 1]) for (let k = 0; k <= 3; k++) poe(s * (3 + k), 59 + (k === 3 ? -1 : 0), C.cabeloEscuro);
    // os óculos: as lentes escuras (mais claras embaixo, com o reflexo), a armação amarela com a pontinha virada para cima,
    // a ponte no nariz e as hastes até a orelha
    for (const s of [-1, 1]){
      const cx = s * 5.4, cy = 54.6;
      for (let x = -6; x <= 6; x++) for (let y = -4; y <= 4; y++){
        const X = Math.round(cx) + x, Y = Math.round(cy) + y, dx = (X - cx) * s, dy = Y - cy - Math.max(0, dx) * 0.22;
        const d = (dx / 3.7) ** 2 + (dy / 2.7) ** 2;
        if (d > 1.3) continue;
        const borda = d > 0.86, cor = borda ? (dy < -1.4 ? C.armacaoSombra : C.armacao) : dy < -1.5 ? C.lenteBaixo : C.lente;
        poe(X, Y, cor, 1);
      }
      poe(Math.round(cx - s * 1.4), Math.round(cy + 1), C.lenteBrilho, 1);
      // a haste: por fora da cabeça, da armação até a orelha
      for (let z = 6; z >= -2; z--){ let x = s * 16; while (Math.abs(x) > 6 && !v.has(x, 56, z)) x -= s; if (Math.abs(x) > 6) v.set(x + s, 56, z, z > 3 ? C.armacao : C.armacaoSombra); }
    }
    for (let x = -1; x <= 1; x++) poe(x, 56, C.armacao, 1);
    // o sorrisinho de canto, satisfeito
    for (const [x, y] of [[-3, 47], [-2, 46], [-1, 46], [0, 46], [1, 46], [2, 46], [3, 47], [4, 48]]) poe(x, y, C.boca);
  } else {
    // os olhos grandes e castanhos, com dois brilhos, a linha dos cílios e o cílio puxado no canto
    for (const s of [-1, 1]){
      const cx = s * 5.2, cy = 53.6;
      for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++){
        const X = Math.round(cx) + x, Y = Math.round(cy) + y, dx = X - cx, dy = Y - cy;
        if ((dx / 2.9) ** 2 + (dy / 3.5) ** 2 > 1) continue;
        const r = Math.hypot(dx * 0.95, (dy + 0.3) * 0.85);
        poe(X, Y, r <= 1.1 ? C.cilio : dy < -1 ? C.iris : C.olho);
      }
      poe(Math.round(cx) - 1, Math.round(cy) + 1, C.branco); poe(Math.round(cx) - 1, Math.round(cy) + 2, C.branco); poe(Math.round(cx) + 1, Math.round(cy) - 2, C.branco);
      for (let x = -3; x <= 3; x++) poe(Math.round(cx) + x, Math.round(cy) + 4 - (Math.abs(x) === 3 ? 1 : 0), C.cilio);
      poe(Math.round(cx) + s * 4, Math.round(cy) + 4, C.cilio);
      for (let k = 0; k <= 3; k++) poe(s * (3 + k), 59 - (k === 3 ? 1 : 0), C.cabeloEscuro);
    }
    // o sorrisão aberto, com a língua
    const BOCA = ['D.......D', '.MMMMMMM.', '.MLLLLLM.', '..MMMMM..'];
    BOCA.forEach((l, i) => [...l].forEach((ch, k) => { if (ch !== '.') poe(k - 4, 47 - i, ch === 'L' ? C.lingua : C.boca); }));
  }
  return v;
}
