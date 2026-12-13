import * as T from 'three';
import { random } from './shapes';

// Camera-facing puffs with soft edges and two bands of light. Put all puffs
// in one mesh and order them from old to young so the fresh steam is denser.
export function steam() {
  const count = 35,
    rng = random(559);
  const offsets = Array.from({ length: count }, () => [rng() - 0.5, rng() - 0.5, rng()]);
  const material = new T.ShaderMaterial({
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
      varying vec2 xy;
      varying float age;
      void main(){
        float radius=length(xy);
        float alpha=(1.-smoothstep(.44,1.,radius))*pow(1.-age,1.7);
        float lit=smoothstep(-.4,.24,xy.y-.37*xy.x);
        gl_FragColor=vec4(mix(vec3(.63,.73,.8),vec3(1.,.982,.906),lit),alpha*.83);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.InstancedMesh(new T.PlaneGeometry(2, 2), material, count);
  mesh.frustumCulled = false;
  const matrix = new T.Matrix4();
  function update(s: number, x: number, y: number, z: number, trackX: (d: number) => number) {
    const phase = s * 0.066 * count;
    const emitted = Math.floor(phase);
    const atStack = s - z;
    const origin = trackX(atStack);
    for (let i = 0; i < count; i++) {
      const age = (phase - emitted + i) / count;
      const [a, b, r] = offsets[(emitted - i + count) % count];
      const size = 0.35 + age * (1.9 + r) + 0.11 * Math.sin(r * 12);
      // Use the track at the point of emission to leave a curved wake.
      matrix.makeScale(size, age, 1);
      matrix.setPosition(
        x + trackX(atStack - age * 12) - origin + age * (2 + a * 3),
        y + 0.05 + age ** 0.78 * 6.7 + age * b * 1.5,
        z + age * 11.8,
      );
      mesh.setMatrixAt(count - 1 - i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, update };
}
