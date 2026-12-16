// O acerto de cor dos porquinhos. Na fazenda eles andam na grama, e as cores claras deles se destacam sozinhas; aqui o
// fundo é a janela da pessoa, quase sempre branca ou preta, e sem isto o focinho e as bochechas somem na pele.
const CURVA = '2.0', SATURACAO = '1.05';

/** o desconto da curva, para uma cor copiada da fazenda não sair mais escura que lá */
export const clara = c => [16, 8, 0].reduce((s, b) => s + (Math.round(255 * (((c >> b) & 255) / 255) ** 0.62) << b), 0);

/** aprofunda as cores do material; chame antes do primeiro desenho */
export function realcar(material) {
  material.onBeforeCompile = shader => {
    const antes = shader.fragmentShader;
    // antes da luz: depois dela a curva exagerava a diferença entre as faces, e os cubinhos viravam um pontilhado
    shader.fragmentShader = antes.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb = pow(mix(vec3(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114))), diffuseColor.rgb, ${SATURACAO}), vec3(${CURVA}));`);
    if (shader.fragmentShader === antes) throw new Error('cor: o three.js mudou o trecho color_fragment; confira src/tela/cor.js');
  };
  return material;
}
