import * as T from 'three';
import { sun } from './shapes';

// Only nearby silhouettes need the extra pass. Keep sky, steam and the dense
// flower/ground meshes out of it. The main camera still sees layer zero.
export const casterLayer = 1;
export function sunlight() {
  const size = Math.min(1536, Math.max(512, Math.round(innerWidth * devicePixelRatio)));
  const active = { value: true };
  let slowFrames = 0;
  // Ignore isolated stalls. Keep the baked shading and broad cloud shadows
  // on devices that cannot sustain the extra depth pass during playback.
  function trackFrame(seconds: number) {
    slowFrames = seconds > 0.055 ? slowFrames + 1 : 0;
    if (slowFrames >= 8) active.value = false;
  }
  const depth = new T.DepthTexture(size, size, T.UnsignedIntType);
  const map = new T.WebGLRenderTarget(size, size, { depthTexture: depth });
  const camera = new T.OrthographicCamera(-46, 46, 46, -46, 1, 175);
  camera.layers.set(casterLayer);
  const silhouette = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false });
  const projection = new T.Matrix4();
  const target = new T.Vector3();
  function draw(renderer: T.WebGLRenderer, scene: T.Scene, x: number) {
    if (!active.value) return;
    target.set(x, 3, -14);
    camera.position.copy(target).addScaledVector(sun, 94);
    camera.lookAt(target);
    camera.updateMatrixWorld();
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    scene.overrideMaterial = silhouette;
    renderer.setRenderTarget(map);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    scene.overrideMaterial = null;
  }
  return {
    draw,
    trackFrame,
    uniforms: { castShadows: active, sunDepth: { value: depth }, sunMatrix: { value: projection } },
  };
}

export const lightShader = /* glsl */ `
  uniform bool castShadows;
  uniform sampler2D sunDepth;
  uniform mat4 sunMatrix;
  float shadeAt(vec3 world){
    if(!castShadows)return 0.;
    vec3 q=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    if(edge>=.49)return 0.;
    float shade=0.;
    vec2 texel=1./vec2(textureSize(sunDepth,0));
    for(int i=-1;i<=1;i++){
      for(int j=-1;j<=1;j++){
        float depth=texture2D(sunDepth,q.xy+vec2(i,j)*texel).r;
        shade+=smoothstep(.001,.002,q.z-depth);
      }
    }
    return shade/9.*(1.-smoothstep(.34,.49,edge));
  }

  vec3 daylight(vec3 base, vec3 world){
    vec2 p=vec2(world.x,world.z-travel);
    float cloud=sin(p.x*.078+p.y*.085)+.64*sin(p.y*.126-p.x*.041)+.34*cos(p.x*.2+p.y*.17);
    vec3 light=mix(vec3(1.09,1.035,.984),vec3(.68,.8,1.),smoothstep(.64,1.64,cloud));
    vec3 direct=base*light*mix(vec3(1.),vec3(.44,.55,.76),shadeAt(world));
    vec3 evening=direct*vec3(1.09,.53,.31)+vec3(.038,.014,.035);
    vec3 night=direct*vec3(.091,.157,.305)+vec3(.004,.011,.029);
    vec3 lit=palette(direct,evening,night);
    vec3 diffuse=base*palette(vec3(.41,.55,.68),vec3(.47,.31,.29),vec3(.065,.105,.19));
    return mix(lit,diffuse+vec3(.01,.017,.026),.83*atmosphere.z);
  }
`;
