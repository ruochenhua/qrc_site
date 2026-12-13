import * as T from 'three';
import { random } from './shapes';

// Camera-facing puffs with soft edges and two bands of light. Put all puffs
// in one mesh and order them from old to young so the fresh steam is denser.
function particles(count: number, atmosphere: T.Vector3) {
  const material = new T.ShaderMaterial({
    uniforms: { atmosphere: { value: atmosphere } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 xy;
      varying float age;
      void main(){
        vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
        center.xy+=position.xy*instanceMatrix[0][0];
        age=instanceMatrix[1][1];
        xy=uv*2.-1.;
        gl_Position=projectionMatrix*center;
      }`,
    fragmentShader: `
      uniform vec3 atmosphere;
      varying vec2 xy;
      varying float age;
      void main(){
        float radius=length(xy);
        float alpha=(1.-smoothstep(.44,1.,radius))*pow(1.-age,1.7);
        float lit=smoothstep(-.4,.24,xy.y-.37*xy.x);
        vec3 tint=vec3(1.)-atmosphere.x*vec3(.02,.43,.61)-atmosphere.y*vec3(.9,.82,.63);
        tint*=1.-.37*atmosphere.z;
        gl_FragColor=vec4(tint*mix(vec3(.63,.73,.8),vec3(1.,.982,.906),lit),alpha*.83);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.InstancedMesh(new T.PlaneGeometry(2, 2), material, count);
  mesh.frustumCulled = false;
  return mesh;
}
export function steam(atmosphere: T.Vector3) {
  const count = 35,
    rng = random(559);
  const offsets = Array.from({ length: count }, () => [rng() - 0.5, rng() - 0.5, rng()]);
  const mesh = particles(count, atmosphere);
  const matrix = new T.Matrix4();
  function update(
    s: number,
    x: number,
    y: number,
    z: number,
    trackX: (d: number) => number,
    direction = 1,
  ) {
    const phase = s * 0.066 * count;
    const haze = direction === 1 ? 0 : T.MathUtils.smoothstep(Math.abs(z), 110, 155);
    const emitted = Math.floor(phase);
    const atStack = s - z;
    const origin = trackX(atStack);
    for (let i = 0; i < count; i++) {
      const age = (phase - emitted + i) / count;
      const [a, b, r] = offsets[(emitted - i + count) % count];
      const size = 0.35 + age * (1.9 + r) + 0.11 * Math.sin(r * 12);
      // Use the track at the point of emission to leave a curved wake.
      matrix.makeScale(size, age + (1 - age) * haze, 1);
      matrix.setPosition(
        x + trackX(atStack - direction * age * 12) - origin + age * (2 + a * 3),
        y + 0.05 + age ** 0.78 * 6.7 + age * b * 1.5,
        z + direction * age * 11.8,
      );
      mesh.setMatrixAt(count - 1 - i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, update };
}

// All chimneys share one set of camera-facing sprites. Two stacks per
// foundry, two foundries per block and at most thirteen resident blocks.
export function foundrySteam(atmosphere: T.Vector3) {
  const mesh = particles(13 * 4 * 14, atmosphere),
    matrix = new T.Matrix4();
  function update(stacks: T.Vector3[], seconds: number) {
    let slot = 0;
    for (const p of stacks) {
      const phase = seconds * 0.31 + p.x * 0.57;
      const strength =
        (1 - T.MathUtils.smoothstep(Math.abs(p.z), 78, 137)) * (0.74 + 0.24 * Math.cos(phase * 2));
      for (let i = 13; i >= 0; i--) {
        const age = ((((phase % 1) + 1) % 1) + i) / 14;
        matrix.makeScale(0.69 + age * 3.15, 1 - (1 - age) * strength, 1);
        matrix.setPosition(
          p.x + age * (8 + 1.14 * Math.sin(phase * 4 - age * 6)),
          p.y + age * 11.5,
          p.z + 2.8 * age,
        );
        mesh.setMatrixAt(slot++, matrix);
      }
    }
    mesh.count = slot;
    mesh.visible = slot > 0;
    if (slot) mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, update };
}
