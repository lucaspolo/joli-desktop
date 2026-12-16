// O que eles conversam. Para acrescentar uma conversa, escreva no arquivo que preferir (como, está em ler.js): ela vale
// para quem fala nela, e entra no sorteio quando todos eles, e só eles, estão na roda.
import { ALPACAS_E_LUMA } from './alpacas-e-luma.js';
import { EM_TRIO } from './em-trio.js';
import { JACA, JACA_EM_TRIO } from './jaca.js';
import { elenco, lerConversas } from './ler.js';
import { POPO_POPI_LUCIA } from './popo-popi-lucia.js';
import { PORQUINHOS } from './porquinhos.js';

export { QUALQUER_DUPLA } from './qualquer-dupla.js';
export { QUALQUER_TRIO } from './qualquer-trio.js';
export const CONVERSAS = [PORQUINHOS, ALPACAS_E_LUMA, POPO_POPI_LUCIA, JACA, EM_TRIO, JACA_EM_TRIO].flatMap(lerConversas);

const POR_ELENCO = Map.groupBy(CONVERSAS, c => elenco(c).join('+'));
/** as conversas escritas para esses, na ordem que for */
export const conversasDe = (...quem) => POR_ELENCO.get(quem.toSorted().join('+')) ?? [];

const RODAS = [...POR_ELENCO.keys()].map(r => r.split('+')).filter(r => r.length > 2);
/** com quem `quem` tem conversa de roda escrita, entre os `presentes`: os outros de cada roda */
export const rodasDe = (quem, presentes) => RODAS.filter(r => r.includes(quem)).map(r => r.filter(q => q !== quem)).filter(r => r.every(q => presentes.includes(q)));
