// O acabamento do desenho: os porquinhos são desenhados com o dobro da resolução e reduzidos (cada cubinho tem menos de
// 2 pixels, e só o antialias do WebGL deixava as beiradas serrilhadas e as faces pontilhadas), e ganham em volta um
// traço da cor e da grossura da borda dos balões. É o traço que os separa de uma janela branca: a pele clara, sozinha,
// tem contraste de 1,6 para 1 com ela.
import * as THREE from 'three';

const TRACO = 2.4; // em pixels da página
const COR_TRACO = new THREE.Vector3(59, 42, 32).divideScalar(255);
// o dobro da resolução num pedaço grande (muita gente espalhada na tela) gastaria centenas de megabytes de vídeo
const PIXELS_MAX = 3e6;
const VOLTA = 12;

export function criarAcabamento(renderer) {
  const alvo = new THREE.WebGLRenderTarget(1, 1, { samples: 4 });
  const material = new THREE.ShaderMaterial({
    uniforms: { desenho: { value: alvo.texture }, raio: { value: new THREE.Vector2() }, cor: { value: COR_TRACO } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    // as cores já vêm multiplicadas pelo alfa; a sombra no chão, que é quase transparente, fica sem traço
    fragmentShader: `uniform sampler2D desenho; uniform vec2 raio; uniform vec3 cor; varying vec2 vUv;
      void main() {
        vec4 c = texture2D(desenho, vUv);
        float perto = 0.0;
        for (int i = 0; i < ${VOLTA}; i++) {
          float a = float(i) * ${(2 * Math.PI / VOLTA).toFixed(6)};
          vec2 d = vec2(cos(a), sin(a)) * raio;
          // o anel de dentro fecha o traço em volta das pontas mais finas que ele
          perto = max(perto, max(texture2D(desenho, vUv + d).a, texture2D(desenho, vUv + d * 0.5).a));
        }
        float traco = smoothstep(0.7, 1.0, perto) * (1.0 - c.a);
        gl_FragColor = c + vec4(cor * traco, traco);
      }`,
    blending: THREE.NoBlending, depthTest: false, depthWrite: false,
  });
  const cena = new THREE.Scene(), camera = new THREE.Camera();
  const folha = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  folha.frustumCulled = false;
  cena.add(folha);

  return {
    /** `w` e `h` em pixels da página */
    redimensionar(w, h) {
      const pw = w * devicePixelRatio, ph = h * devicePixelRatio, vezes = pw * ph * 4 <= PIXELS_MAX ? 2 : 1;
      alvo.setSize(Math.round(pw * vezes), Math.round(ph * vezes));
      material.uniforms.raio.value.set(TRACO / w, TRACO / h);
    },
    desenhar(cenaDeles, cameraDeles) {
      renderer.setRenderTarget(alvo); renderer.render(cenaDeles, cameraDeles);
      renderer.setRenderTarget(null); renderer.render(cena, camera);
    },
  };
}
