// O que eles trazem e fica na tela: os bilhetes, os aplicativos de mentira e as fotos. Toda folha se arrasta, entorta, fecha no ×
// e some sozinha depois de um tempo.
import { criarApp } from './apps.js';

const DURA = { bilhete: 90, app: 150, foto: 150 }, MAX = 3;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

export function criarFolhas(palco) {
  const chao = document.getElementById('chao'), abertas = new Set();
  let frente = 0;

  function criarFolha(d, alca, falta, app = null) {
    const fechar = document.createElement('button');
    fechar.className = 'fechar'; fechar.textContent = '×'; fechar.setAttribute('aria-label', 'Fechar');
    alca.append(fechar);
    const f = {
      d, app, x: 0, y: 0, w: d.offsetWidth, h: d.offsetHeight, giro: 0, aberta: true,
      por(x, y) { f.x = x; f.y = y; f.arrumar(); },
      girar(graus) { f.giro = graus; f.arrumar(); },
      treme: 0,
      arrumar() { const salto = f.treme > 0 ? Math.sin(f.treme * 40) * f.treme * 14 : 0; d.style.transform = `translate(${Math.round(f.x)}px, ${Math.round(f.y + salto)}px) rotate(${f.giro}deg)`; },
      /** traz de volta para dentro da tela, inteira */
      caber() { f.por(limitar(f.x, 8, palco.tam.w - f.w - 8), limitar(f.y, 8, palco.tam.h - f.h - 8)); },
      fechar() { f.aberta = false; d.remove(); abertas.delete(f); },
      /** trocado por quem quer saber que foi a pessoa que fechou */
      aoFechar() {},
    };
    fechar.addEventListener('click', () => { f.fechar(); f.aoFechar(f); });
    d.addEventListener('pointerdown', () => { d.style.zIndex = ++frente; });
    alca.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      alca.setPointerCapture(e.pointerId);
      const dx = f.x - e.clientX, dy = f.y - e.clientY, arrasta = m => f.por(m.clientX + dx, m.clientY + dy);
      alca.addEventListener('pointermove', arrasta);
      alca.addEventListener('lostpointercapture', () => alca.removeEventListener('pointermove', arrasta), { once: true });
    });
    f.falta = falta;
    d.style.zIndex = ++frente;
    f.por(-9999, -9999);
    while (abertas.size >= MAX) abertas.values().next().value.fechar();
    abertas.add(f);
    return f;
  }

  return {
    criarBilhete(texto) {
      const d = document.createElement('div');
      d.className = 'bilhete'; d.textContent = texto;
      chao.append(d);
      return criarFolha(d, d, DURA.bilhete);
    },
    /** a foto revelada: `retrato` é um canvas */
    criarFoto(retrato, legenda) {
      const d = document.createElement('div'), b = document.createElement('b');
      d.className = 'foto'; b.textContent = legenda;
      d.append(retrato, b); chao.append(d);
      return criarFolha(d, d, DURA.foto);
    },
    /** `aoBotao(rotina)` é chamado com o que o botão do aviso manda fazer */
    criarApp(recado, quem, aoBotao) {
      const app = criarApp(recado, quem, chao);
      const f = criarFolha(app.d, app.barra, DURA.app, app);
      app.aoBotao = rotina => { f.fechar(); aoBotao(rotina); };
      return f;
    },
    /** as folhas tremem por `seg` segundos, até parar */
    tremer(seg) { for (const f of abertas) f.treme = seg; },
    passo(dt) { for (const f of abertas) { if (f.treme > 0) { f.treme -= dt; f.arrumar(); } f.app?.passo(dt); if ((f.falta -= dt) <= 0) f.fechar(); } },
    quantas: () => abertas.size,
    /** uma folha que passe no teste, ou null */
    achar: teste => [...abertas].find(teste) ?? null,
    em: (x, y) => [...abertas].some(f => x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h),
    * areas() { for (const f of abertas) yield { x: f.x - 6, y: f.y - 6, width: f.w + 12, height: f.h + 12 }; },
  };
}
