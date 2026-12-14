// As falas das fotos.
import { emTres } from '../linguas.js';

// o fotógrafo é o Hud: as falas dele sobre as fotos vêm da v1 (FALAS_HUD_FOTO, 055-recanto-fundo-mata.js)
export const FOTO = {
  chama: emTres(['Hud! Vem tirar uma foto da gente!', 'Cadê o fotógrafo da família? Huuud!'],
    ['¡Hud! ¡Una fotito de nosotros!', '¿Dónde está el fotógrafo de la familia? ¡Huuud!'],
    ['Hud, piccolino! Una foto da famiglia!']),
  chega: ['Hud fotógrafo na área!', 'Deixa comigo, eu sei o que é um bom enquadramento!', 'Câmera no peito, chapéu na cabeça!'],
  pede: ['Faz uma pose, {n}!', 'Paradinho aí, {n}! Essa luz tá linda.', 'Olha o passarinho, {n}!'], pedeDois: ['Junta mais! Mais! Aí!', 'Todo mundo olhando pro passarinho!'],
  conta: '3... 2... 1...', xis: emTres(['Xiiis!', 'Digo xis ou digo abóbora?', 'Pega o meu lado bom!'],
    ['¡Whiskyyy!', '¡Mi mejor lado, por favor!'],
    ['Formaggiooo!', 'Esperem! Arruma o cabelo, gente!']),
  gostou: ['Que pose! Parece que sabia da câmera.', 'Pegou certinho!', 'Essa vai pra parede do quarto!', 'Essa ficou um pouco tremida, mas vale!', 'Que orgulho dessa foto!', 'Essa vai pra capa da revista!'],
  vocePede: ['E você aí? Faz uma pose!', 'Mexe a setinha pra eu fotografar!'], setinha: ['Uau, que flagra de setinha!', 'A setinha nem percebeu a câmera!'],
};
