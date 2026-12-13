// O que a página pode pedir à janela, e só isso. É .cjs porque o preload de uma página com sandbox não pode ser módulo ES.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ponte', {
  linux: process.platform === 'linux',
  /** (Linux) onde a janela existe: fora destes retângulos ela não desenha nem recebe o mouse */
  forma: areas => ipcRenderer.send('forma', areas),
  /** (Windows) se a janela recebe o mouse agora, ou se ele passa direto para o que está embaixo */
  pegarMouse: sim => ipcRenderer.send('pegar-mouse', sim),
  receber: (canal, f) => {
    if (!['familia', 'voce', 'novidade', 'mouse', 'chamar', 'nanar', 'escondida'].includes(canal)) throw new Error(`canal desconhecido: ${canal}`);
    ipcRenderer.on(canal, (_, dados) => f(dados));
  },
  pronta: () => ipcRenderer.send('pronta'),
  /** abre no navegador a página da versão nova */
  baixar: () => ipcRenderer.send('baixar'),
  /** (a janelinha do nome) como a pessoa quer ser chamada */
  nome: nome => ipcRenderer.send('nome', nome),
});
