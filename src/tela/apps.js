// Os aplicativos de mentira. Cada um nasce inteiro, para a janela já ter o tamanho certo, e em seguida é apagado e
// escrito de novo aos poucos, como se alguém estivesse digitando. Os textos são de src/nucleo/recados.js.
import { FAMILIA } from '../nucleo/familia.js';

const LETRAS_POR_SEG = 15;
const SVG = 'http://www.w3.org/2000/svg';
function no(pai, classe, texto = '', marca = 'div') {
  const d = document.createElement(marca);
  d.className = classe; d.textContent = texto; pai.append(d);
  return d;
}

// Cada tipo monta o corpo da janela e devolve os passos, na ordem em que aparecem: `mostra` sai do invisível, `digita`
// é escrito letra a letra, `risca` é um traço desenhado; `antes` é quanto esperar, em segundos.
const TIPOS = {
  notas(corpo, { texto }) {
    no(corpo, 'menu', 'Arquivo   Editar   Oinc   Ajuda');
    const folha = no(corpo, 'texto', texto);
    const linhas = texto.split('\n');
    no(corpo, 'rodape', `Linha ${linhas.length}, coluna ${linhas.at(-1).length + 1}   ·   PORCO-8`);
    return [{ digita: folha }];
  },
  terminal(corpo, { titulo, comandos }) {
    const passos = [];
    for (const [comando, resposta] of comandos) {
      const linha = no(corpo, 'linha');
      no(linha, 'pronto', `${titulo.split('@')[0]}:~$ `, 'span');
      passos.push({ mostra: linha, antes: 0.5 }, { digita: no(linha, '', comando, 'span'), antes: 0.4 }, { mostra: no(corpo, 'linha', resposta), antes: 0.7 });
    }
    return passos;
  },
  conversa(corpo, { falas }, quem) {
    const eu = FAMILIA[quem].nome;
    return falas.map(([de, texto], i) => {
      const fala = no(corpo, de === eu ? 'fala minha' : 'fala');
      no(fala, 'de', de, 'b'); no(fala, '', texto, 'span');
      return { mostra: fala, antes: i ? 1.2 + texto.length * 0.05 : 0.6 };
    });
  },
  planilha(corpo, { linhas }) {
    const tabela = no(corpo, '', '', 'table'), passos = [];
    const letras = no(tabela, '', '', 'tr');
    ['', ...linhas[0].map((_, i) => 'ABCDEF'[i])].forEach(l => no(letras, '', l, 'th'));
    linhas.forEach((celulas, i) => {
      const tr = no(tabela, i ? '' : 'titulos', '', 'tr');
      no(tr, '', String(i + 1), 'th');
      for (const c of celulas) passos.push({ digita: no(tr, '', c, 'td'), antes: 0.15 });
    });
    return passos;
  },
  painel(corpo, { numeros, barras, legenda }) {
    const linha = no(corpo, 'numeros'), passos = [];
    for (const [rotulo, valor] of numeros) { const n = no(linha, 'numero'); no(n, '', valor, 'b'); no(n, '', rotulo, 'span'); passos.push({ mostra: n, antes: 0.35 }); }
    // as barras são traços grossos, riscados de baixo para cima
    const vao = 282 / barras.length;
    const tracos = barras.flatMap(([rotulo, v], i) => { const x = vao * (i + 0.5); return [{ d: `M${x} 92 V${92 - v * 0.82}`, cor: ['#4a9a4e', '#4a7fb5', '#e08a2a', '#b5483a', '#7a4fb0'][i % 5], grosso: vao * 0.55 }, { texto: rotulo, x, y: 106 }]; });
    return [...passos, ...TIPOS.desenho(corpo, { tracos, legenda, alto: 112 })];
  },
  desenho(corpo, { tracos, legenda, alto = 170 }) {
    const svg = document.createElementNS(SVG, 'svg'), passos = [];
    svg.setAttribute('viewBox', `0 0 282 ${alto}`);
    corpo.append(svg);
    for (const { d, texto, x, y, cor, grosso } of tracos) {
      const t = document.createElementNS(SVG, texto ? 'text' : 'path');
      if (texto) { t.textContent = texto; t.setAttribute('x', x); t.setAttribute('y', y); } else { t.setAttribute('d', d); t.setAttribute('pathLength', 1); }
      if (cor) t.style.stroke = cor;
      if (grosso) t.style.strokeWidth = grosso;
      svg.append(t);
      passos.push(texto ? { mostra: t, antes: 0.5 } : { risca: t, antes: 0.2 });
    }
    return [...passos, { digita: no(corpo, 'legenda', legenda), antes: 0.4 }];
  },
  planta: (corpo, recado) => TIPOS.desenho(corpo, recado),
  radar(corpo, { texto }) {
    const tela = no(corpo, 'mostrador');
    for (const [x, y] of [[30, 34], [66, 26], [58, 70]]) { const p = no(tela, 'ponto'); p.style.left = `${x}%`; p.style.top = `${y}%`; }
    return [{ digita: no(corpo, 'texto', texto) }];
  },
  site(corpo, { endereco, chamada, texto }) {
    no(corpo, 'endereco', endereco);
    return [{ digita: no(corpo, 'chamada', chamada), antes: 0.6 }, { digita: no(corpo, 'texto', texto), antes: 0.4 }];
  },
  aviso(corpo, { texto, botoes }, quem, app) {
    const recado = no(corpo, 'recado');
    no(recado, 'focinho');
    const t = no(recado, 'texto', texto), linha = no(corpo, 'botoes');
    for (const [rotulo, rotina] of botoes) no(linha, '', rotulo, 'button').addEventListener('click', () => app.aoBotao(rotina));
    return [{ digita: t }, { mostra: linha, antes: 0.3 }];
  },
};

export function criarApp(recado, quem, pai) {
  const d = no(pai, `app ${recado.tipo}`), barra = no(d, 'barra', recado.titulo), corpo = no(d, 'corpo');
  const app = { d, barra, pronto: false, aoBotao() {}, passo };
  const passos = TIPOS[recado.tipo](corpo, recado, quem, app);
  // a largura com casas decimais: arredondada para baixo, a última palavra de uma linha caía para a de baixo
  const { width, height } = d.getBoundingClientRect();
  d.style.width = `${Math.ceil(width)}px`; d.style.height = `${Math.ceil(height)}px`;
  for (const p of passos) {
    if (p.digita) { p.texto = p.digita.textContent; p.digita.textContent = ''; }
    if (p.mostra) p.mostra.style.visibility = 'hidden';
    if (p.risca) { p.risca.style.strokeDasharray = 1; p.risca.style.strokeDashoffset = 1; p.risca.style.visibility = 'hidden'; }
  }

  let i = 0, t = 0, comecou = false;
  app.comecar = () => { comecou = true; };
  function passo(dt) {
    const p = passos[i];
    if (!comecou || !p) return;
    t += dt;
    const k = t - (p.antes ?? 0);
    if (k < 0) return;
    let fim = true;
    if (p.mostra) p.mostra.style.visibility = '';
    if (p.digita) {
      const letras = Math.floor(k * LETRAS_POR_SEG);
      p.digita.textContent = p.texto.slice(0, letras); p.digita.classList.add('digitando');
      fim = letras >= p.texto.length;
      if (fim) p.digita.classList.remove('digitando');
    }
    if (p.risca) { p.risca.style.visibility = ''; p.risca.style.strokeDashoffset = Math.max(0, 1 - k / 0.7); fim = k >= 0.7; }
    if (fim) { i++; t = 0; app.pronto = i >= passos.length; }
  }
  return app;
}
