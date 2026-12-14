import * as T from 'three';
import { sun } from './shapes';

type Car = { group: T.Group };

// Pack the two trains as oriented footprints. Never reuse an absent train's
// positions when the passing loop disappears.
export function carFootprints() {
  const poses = Array.from({ length: 6 }, () => new T.Vector4());
  const count = { value: 0 };
  function update(cars: Car[], express: Car[]) {
    let n = 0;
    for (const train of [cars, express])
      for (const { group } of train) {
        if (!group.visible) continue;
        const yaw = group.rotation.y;
        poses[n++].set(group.position.x, group.position.z, Math.cos(yaw), Math.sin(yaw));
      }
    count.value = n;
  }
  return { update, uniforms: { carPose: { value: poses }, carCount: count } };
}

// Only nearby silhouettes need the extra pass. Keep sky, steam and the dense
// flower/ground meshes out of it. The main camera still sees layer zero.
export const casterLayer = 1;
export function sunlight() {
  const size = Math.min(1536, Math.max(512, Math.round(innerWidth * devicePixelRatio)));
  const active = { value: true };
  let slowFrames = 0;
  let economy = false;
  // Ignore isolated stalls. Keep the baked shading and broad cloud shadows
  // on devices that cannot sustain the extra depth pass during playback.
  function trackFrame(seconds: number) {
    if (economy || !active.value) return;
    slowFrames = seconds > 0.055 ? slowFrames + 1 : 0;
    if (slowFrames >= 8) active.value = false;
  }
  function setEconomy(enabled: boolean) {
    economy = enabled;
    active.value = !enabled && slowFrames < 8;
  }
  const depth = new T.DepthTexture(size, size, T.UnsignedIntType);
  const map = new T.WebGLRenderTarget(size, size, { depthTexture: depth });
  const camera = new T.OrthographicCamera(-46, 46, 46, -46, 1, 175);
  camera.layers.set(casterLayer);
  const silhouette = new T.MeshBasicMaterial({ side: T.DoubleSide, colorWrite: false });
  const projection = new T.Matrix4();
  const target = new T.Vector3();
  const direction = sun.clone(),
    sunset = new T.Vector3(0.2, 0.43, -0.98).normalize();
  const footprints = carFootprints();
  function draw(
    renderer: T.WebGLRenderer,
    scene: T.Scene,
    x: number,
    sky: T.Vector3,
    cars: Car[],
    express: Car[],
  ) {
    footprints.update(cars, express);
    direction.copy(sun).lerp(sunset, sky.x).normalize();
    if (!active.value) return;
    target.set(x, 3, -14);
    camera.position.copy(target).addScaledVector(direction, 94);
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
    setEconomy,
    uniforms: {
      ...footprints.uniforms,
      sunRay: { value: direction },
      castShadows: active,
      sunDepth: { value: depth },
      sunMatrix: { value: projection },
    },
  };
}

export const lightShader = /* glsl */ `
  uniform bool castShadows;
  uniform sampler2D sunDepth;
  uniform mat4 sunMatrix;
  uniform vec3 sunRay;
  uniform vec4 carPose[6];
  uniform int carCount;

  // Ambient occlusion stays in the economy path. The outer band receives
  // light from passenger windows only, including the reversed express.
  vec3 undercarriage(vec3 c,vec3 world,float lamps,float upward){
    float occlusion=0., spill=0.;
    for(int i=0;i<6;i++){
      if(i>=carCount)break;
      vec4 car=carPose[i];
      vec2 delta=world.xz-car.xy;
      if(dot(delta,delta)>52.)continue;
      float across=abs(dot(delta,vec2(car.z,-car.w)));
      float along=abs(dot(delta,car.wz));
      float edge=max(across-1.23,along-3.95);
      occlusion=max(occlusion,1.-smoothstep(-.38,.94,edge));
      if(i!=2 && i!=3){
        float light=smoothstep(1.05,1.68,across)*(1.-smoothstep(1.68,3.65,across));
        spill=max(spill,light*(1.-smoothstep(3.1,4.4,along))*(.8+.2*cos(along*5.818)));
      }
    }
    float floorMask=smoothstep(-1.5,-.35,world.y)*(1.-smoothstep(.04,.67,world.y));
    return c*(1.-floorMask*.64*occlusion)+vec3(.106,.046,.01)*spill*lamps*floorMask*smoothstep(.13,.72,upward);
  }

  float shadeAt(vec3 world, float slope){
    if(!castShadows)return 0.;
    vec3 q=(sunMatrix*vec4(world,1.)).xyz*.5+.5;
    float edge=max(abs(q.x-.5),abs(q.y-.5));
    if(edge>=.49)return 0.;
    vec2 size=vec2(textureSize(sunDepth,0));
    vec2 pixel=q.xy*size-.5;
    vec2 centre=floor(pixel+.5);
    float shade=0., weight=0.;
    // A continuous tent filter softens edges as the camera crosses texels.
    float bias=.00063+.0019*(1.-smoothstep(.04,.52,slope));
    for(int i=-1;i<=1;i++){
      for(int j=-1;j<=1;j++){
        vec2 at=centre+vec2(i,j);
        vec2 w=1.5-abs(pixel-at);
        float depth=texture2D(sunDepth,(at+.5)/size).r;
        shade+=w.x*w.y*smoothstep(bias,bias+.0011,q.z-depth);
        weight+=w.x*w.y;
      }
    }
    return shade/weight*(1.-smoothstep(.34,.49,edge));
  }

  vec3 daylight(vec3 base, vec3 world,vec3 n,vec3 view,float finish){
    vec2 p=vec2(world.x,world.z-travel);
    float cloud=sin(p.x*.078+p.y*.085)+.64*sin(p.y*.126-p.x*.041)+.34*cos(p.x*.2+p.y*.17);
    float drift=texture2D(vapour,p*.00083+wind()+.08).r;
    float penumbra=smoothstep(.43,1.68,cloud*.85+(drift-.48)*3.4);
    float shade=shadeAt(world,abs(dot(n,sunRay)));
    float sunlit=(1.-.84*shade)*(1.-.57*penumbra);
    float wet=atmosphere.z;
    // A broad cool fill on shaded slopes keeps the flat polygon facets legible.
    float facing=smoothstep(-.24,.68,dot(n,sunRay));
    if(finish<.5) {
      vec3 bounce=mix(vec3(.79,.86,1.05),vec3(1.03,1.02,.98),facing);
      base*=mix(bounce,vec3(1.),wet*.62);
    }
    vec3 direct=base*mix(vec3(.31,.49,.74),vec3(1.12,1.035,.91),sunlit);
    vec3 evening=base*mix(vec3(.24,.23,.41),vec3(1.13,.56,.29),sunlit)+vec3(.017,.009,.024);
    vec3 night=base*vec3(.092,.16,.31)+vec3(.003,.008,.022);
    vec3 lit=palette(direct,evening,night);
    vec3 diffuse=base*palette(vec3(.41,.55,.68),vec3(.47,.31,.29),vec3(.065,.105,.19));
    lit=mix(lit,diffuse+vec3(.008,.014,.023),.83*wet);
    if(finish>.5){
      float rim=pow(max(0.,1.-abs(dot(n,view))),3.);
      float spec=max(0.,dot(reflect(-view,n),sunRay));
      float gleam=smoothstep(.91,.99,spec);
      float gold=1.-step(.4,min(abs(finish-2.),abs(finish-5.)));
      float roof=1.-step(.4,abs(finish-3.));
      float day=(1.-atmosphere.y)*(1.-.83*wet);
      vec3 highlight=mix(vec3(.96,.94,.8),vec3(1.,.53,.23),atmosphere.x);
      lit+=highlight*sunlit*day*(gleam*(.068+.36*gold)+rim*(.095+.21*gold));
      // Sky reflected in lacquer and rain-darkened roof panels.
      vec3 sky=palette(vec3(.24,.47,.65),vec3(.59,.29,.26),vec3(.09,.18,.34));
      float up=max(0.,n.y);
      lit+=sky*(.18+wet*.45)*(.35*rim+roof*up*(.23+.74*rim));
      lit+=gold*vec3(.052,.027,.008)*atmosphere.y;
      lit*=.77+.23*smoothstep(.4,1.9,world.y);
    }
    return lit;
  }
`;
