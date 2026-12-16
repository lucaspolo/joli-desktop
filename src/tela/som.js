// O oinc e a voz do Jaca são os da Joli Farm (Som.oinc e Som.jaca em src/jogo/som.js); o latido é daqui. Só tocam quando a
// pessoa mexe com eles: um porquinho que guincha sozinho no meio de uma reunião não dura um dia instalado.
let ctx;
function tom(f, dur, vol, f2, atraso = 0, onda = 'sawtooth') {
  ctx ||= new AudioContext();
  const t = ctx.currentTime + atraso, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = onda; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
}
export function voz(quem) {
  if (quem === 'luma') { tom(620, 0.09, 0.05, 380); tom(680, 0.1, 0.05, 400, 0.16); return; }
  if (quem === 'picoca') { tom(300, 0.22, 0.04, 390); tom(390, 0.26, 0.04, 320, 0.22); return; }
  if (quem === 'picolla') { tom(340, 0.18, 0.04, 450); tom(450, 0.16, 0.04, 380, 0.18); tom(380, 0.24, 0.04, 500, 0.34); return; }
  if (quem === 'kevin') { tom(230, 0.16, 0.05, 120); tom(170, 0.24, 0.05, 90, 0.17); return; }
  if (quem === 'lucia') { tom(720, 0.06, 0.03, 980); tom(980, 0.08, 0.03, 760, 0.08); return; }
  if (quem === 'jaca') { tom(520, 0.09, 0.07, 760, 0, 'triangle'); tom(640, 0.12, 0.07, 900, 0.11, 'triangle'); return; }
  const k = { hud: 1.35, milton: 1.35, popi: 1.2, popo: 0.85, dani: 0.72 }[quem] ?? 1;
  tom(330 * k, 0.12, 0.05, 180 * k); tom(300 * k, 0.14, 0.05, 160 * k, 0.15);
}
