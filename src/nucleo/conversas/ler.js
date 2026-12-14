// As conversas são escritas como uma peça de teatro: uma fala por linha, com o nome de quem fala (a chave de FAMILIA), e
// uma linha em branco entre uma conversa e outra. Entre colchetes vai o que ele faz enquanto fala.
//
//   # o que começa com # é só para quem lê o arquivo
//   ed: Kevin, cadê o lençol do varal?
//   kevin [cocegas ♥]: Que lençol?
const LINHA = /^(\w+)(?: \[([^\]]+)\])?: (.+)$/;

/** o texto em conversas: [[quem, fala, gestos], ...] cada uma */
export function lerConversas(texto) {
  return texto.split(/\n\s*\n/).map(bloco => bloco.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')).map(linha => {
    const m = LINHA.exec(linha);
    if (!m) throw new Error(`linha de conversa sem quem fala: ${linha}`);
    return [m[1], m[3], m[2]?.split(' ') ?? []];
  })).filter(c => c.length);
}

/** quem participa, sempre na mesma ordem */
export const elenco = conversa => [...new Set(conversa.map(([quem]) => quem))].sort();
